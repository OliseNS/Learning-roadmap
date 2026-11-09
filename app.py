#!/usr/bin/env python3
"""AI SWE OS desktop launcher.

Starts the local SQLite server (if needed) and opens the tracker in a
dedicated Chrome/Chromium app window — no tabs, no URL bar, its own profile.

    ./app.py              start server + app window
    ./app.py start --no-window   start only, print the URL
    ./app.py status       show health and database
    ./app.py stop         stop the background server
    ./app.py server       run the server in the foreground (Ctrl+C)

The database lives at .data/ai-swe-os.db. Everything is local.
"""
from __future__ import annotations

import argparse
import json
import os
import shutil
import signal
import socket
import subprocess
import sys
import time
import urllib.error
import urllib.request
import webbrowser
from pathlib import Path

APP = "ai-swe-os"
ROOT = Path(__file__).resolve().parent
DATA = ROOT / ".data"
DB = DATA / "ai-swe-os.db"
RUNTIME = DATA / "runtime.json"
LOG = DATA / "server.log"
DEFAULT_PORT = 8765
BROWSER_CANDIDATES = [
    "google-chrome-stable",
    "google-chrome",
    "chromium",
    "chromium-browser",
    "brave-browser",
    "microsoft-edge",
]


def get_json(url: str, timeout: float = 0.8):
    try:
        with urllib.request.urlopen(url, timeout=timeout) as response:
            return json.loads(response.read().decode("utf-8"))
    except (urllib.error.URLError, ValueError, OSError, json.JSONDecodeError):
        return None


def health(port: int):
    data = get_json(f"http://127.0.0.1:{port}/api/health")
    return data if data and data.get("app") == APP and data.get("ok") else None


def read_runtime() -> dict:
    try:
        return json.loads(RUNTIME.read_text())
    except (OSError, ValueError):
        return {}


def base_url(port: int) -> str:
    return f"http://127.0.0.1:{port}/"


def preferred_port(args) -> int:
    return int(args.port or read_runtime().get("port") or DEFAULT_PORT)


def server_command(port: int) -> list[str]:
    return [sys.executable, str(ROOT / "server.py"), "--port", str(port)]


def write_runtime(pid: int, port: int) -> None:
    DATA.mkdir(parents=True, exist_ok=True)
    RUNTIME.write_text(json.dumps({
        "pid": pid,
        "port": port,
        "url": base_url(port),
        "db": str(DB),
        "startedAt": time.strftime("%Y-%m-%dT%H:%M:%S"),
    }, indent=2) + "\n")


def clear_runtime() -> None:
    try:
        RUNTIME.unlink()
    except OSError:
        pass


def pid_alive(pid: int) -> bool:
    try:
        os.kill(pid, 0)
        return True
    except (OSError, ValueError):
        return False


def process_matches(pid: int, port: int) -> bool:
    try:
        raw = Path(f"/proc/{pid}/cmdline").read_bytes().replace(b"\0", b" ").decode("utf-8", "replace")
        cwd = Path(os.readlink(f"/proc/{pid}/cwd")).resolve()
    except OSError:
        return False
    return (
        "server.py" in raw
        and f"--port {port}" in raw
        and cwd == ROOT
    )


def find_server_pid(port: int) -> int | None:
    proc = Path("/proc")
    for entry in proc.iterdir():
        if not entry.name.isdigit():
            continue
        pid = int(entry.name)
        if process_matches(pid, port):
            return pid
    return None


def port_available(port: int) -> bool:
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as sock:
        sock.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        try:
            sock.bind(("127.0.0.1", port))
            return True
        except OSError:
            return False


def choose_port(preferred: int) -> tuple[int, str]:
    for port in range(preferred, preferred + 25):
        info = health(port)
        if info:
            return port, "existing"
        if port_available(port):
            return port, "free"
    raise RuntimeError("No free local port in the range. Stop another server or pass --port.")


def start_server(preferred: int) -> tuple[int, int | None]:
    port, state = choose_port(preferred)
    if state == "existing":
        pid = find_server_pid(port)
        if pid:
            write_runtime(pid, port)
        return port, pid

    DATA.mkdir(parents=True, exist_ok=True)
    log = open(LOG, "a", buffering=1)
    log.write(f"\n--- starting {time.strftime('%Y-%m-%d %H:%M:%S')} ---\n")
    log.flush()
    proc = subprocess.Popen(
        server_command(port),
        cwd=str(ROOT),
        stdin=subprocess.DEVNULL,
        stdout=log,
        stderr=log,
        start_new_session=True,
        close_fds=True,
    )
    deadline = time.time() + 8
    while time.time() < deadline:
        if health(port):
            write_runtime(proc.pid, port)
            return port, proc.pid
        if proc.poll() is not None:
            break
        time.sleep(0.12)
    try:
        proc.terminate()
    except OSError:
        pass
    raise RuntimeError(f"The server did not start. Read {LOG} for details.")


def find_browser() -> str | None:
    override = os.environ.get("AI_SWE_BROWSER")
    if override and Path(override).exists():
        return override
    for name in BROWSER_CANDIDATES:
        found = shutil.which(name)
        if found:
            return found
    return None


def open_window(url: str):
    if not os.environ.get("DISPLAY") and not os.environ.get("WAYLAND_DISPLAY"):
        print("No graphical session detected. Open this URL in a browser:")
        print(url)
        return None

    browser = find_browser()
    if not browser:
        print("No Chrome/Chromium found. Opening in the default browser instead.")
        webbrowser.open(url)
        return None

    profile = Path(os.environ.get("AI_SWE_PROFILE") or (DATA / "browser-profile")).expanduser()
    profile.mkdir(parents=True, exist_ok=True)
    args = [
        browser,
        f"--app={url}",
        f"--user-data-dir={profile}",
        "--no-first-run",
        "--no-default-browser-check",
        "--disable-features=Translate,MediaRouter",
        "--hide-crash-restore-bubble",
        "--window-size=1440,980",
        "--class=AI-SWE-OS",
    ]
    try:
        proc = subprocess.Popen(
            args,
            stdin=subprocess.DEVNULL,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.DEVNULL,
            start_new_session=True,
            close_fds=True,
        )
    except OSError as exc:
        print(f"Could not launch {browser}: {exc}")
        print("Open this URL manually:")
        print(url)
        return None

    print("Opened the AI SWE OS app window.")
    print(url)
    return proc


def command_start(args) -> int:
    try:
        port, pid = start_server(preferred_port(args))
    except RuntimeError as exc:
        print(str(exc))
        return 1
    url = base_url(port)
    info = health(port) or {}
    print(f"AI SWE OS is running at {url}")
    print(f"SQLite: {info.get('db', DB)}")
    if pid:
        print(f"Server PID: {pid}")
    if not args.no_window:
        window = open_window(url)
        if args.wait and window:
            print("Waiting for the app window to close. Ctrl+C leaves the server running.")
            try:
                window.wait()
            except KeyboardInterrupt:
                print("\nLauncher stopped. The server is still running; use ./app.py stop.")
    return 0


def command_stop(args) -> int:
    runtime = read_runtime()
    port = preferred_port(args)
    pid = runtime.get("pid") if runtime.get("port") == port else None
    if not pid or not process_matches(int(pid), port):
        pid = find_server_pid(port)
    if not pid:
        print("No AI SWE OS server is running.")
        clear_runtime()
        return 0
    try:
        os.kill(int(pid), signal.SIGTERM)
    except OSError as exc:
        print(f"Could not stop PID {pid}: {exc}")
        return 1
    deadline = time.time() + 5
    while time.time() < deadline:
        if not pid_alive(int(pid)):
            break
        time.sleep(0.1)
    if pid_alive(int(pid)):
        try:
            os.kill(int(pid), signal.SIGKILL)
        except OSError:
            pass
    clear_runtime()
    print(f"Stopped the AI SWE OS server (PID {pid}).")
    return 0


def command_status(args) -> int:
    runtime = read_runtime()
    port = preferred_port(args)
    info = health(port)
    if not info:
        print("AI SWE OS is not running.")
        print(f"Start it with: {sys.executable} {ROOT / 'app.py'}")
        return 1
    pid = runtime.get("pid") or find_server_pid(port)
    print("AI SWE OS — running")
    print(f"URL:  {base_url(port)}")
    print(f"DB:   {info.get('db')}")
    print(f"PID:  {pid or 'unknown'}")
    print(f"Saved: {info.get('updatedAt') or 'no writes yet'}")
    return 0


def command_server(args) -> int:
    port = int(args.port or DEFAULT_PORT)
    command = server_command(port)
    os.execv(command[0], command)


def main() -> int:
    parser = argparse.ArgumentParser(description="AI SWE OS desktop launcher")
    parser.add_argument("command", nargs="?", default="start", choices=["start", "stop", "status", "server"])
    parser.add_argument("--port", type=int, default=None, help="Preferred local port (default 8765)")
    parser.add_argument("--no-window", action="store_true", help="Start the server without opening a window")
    parser.add_argument("--wait", action="store_true", help="Wait for the app window to close (useful for busy launchers)")
    args = parser.parse_args()

    if args.command == "start":
        return command_start(args)
    if args.command == "stop":
        return command_stop(args)
    if args.command == "status":
        return command_status(args)
    return command_server(args)


if __name__ == "__main__":
    raise SystemExit(main())
