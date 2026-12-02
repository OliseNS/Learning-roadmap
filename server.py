#!/usr/bin/env python3
"""AI SWE OS — local server with SQLite persistence.

Serves the static tracker and a small JSON API:

    GET  /api/health      app + database status
    GET  /api/state       the full workspace state (or null)
    PUT  /api/state       replace the state (JSON object)
    POST /api/state       same, for navigator.sendBeacon flushes
    GET  /api/backup      download a consistent SQLite snapshot

The database lives inside the app folder by default:
    .data/ai-swe-os.db

No third-party dependencies. Bind to loopback only.
"""
from __future__ import annotations

import argparse
import io
import json
import os
import re
import signal
import sqlite3
import sys
import threading
import time
from datetime import datetime, timezone
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlparse

APP = "ai-swe-os"
VERSION = "1.2.0"
ROOT = Path(__file__).resolve().parent

# Keep the database inside the app folder by default: easy to back up,
# easy to move, no permissions surprises. Override with AI_SWE_HOME.
_default_data = ROOT / ".data"
DATA_DIR = Path(os.environ.get("AI_SWE_HOME") or _default_data).expanduser()
DB_PATH = Path(os.environ.get("AI_SWE_DB") or (DATA_DIR / "ai-swe-os.db")).expanduser()

JSON_LIMIT = 3 * 1024 * 1024
ID_RE = re.compile(r"^[A-Za-z0-9_-]{1,64}$")
DATE_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
WRITE_LOCK = threading.Lock()


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")


def is_date(value: object) -> bool:
    return isinstance(value, str) and bool(DATE_RE.match(value))


def valid_id(value: object) -> bool:
    return isinstance(value, str) and bool(ID_RE.match(value))


def text_value(value: object, limit: int = 50000) -> str:
    return str(value)[:limit] if value is not None else ""


def dict_value(value: object) -> dict:
    return value if isinstance(value, dict) else {}


def int_value(value: object, default: int | None = None) -> int | None:
    try:
        return int(value)
    except (TypeError, ValueError):
        return default


def clamp(value: int, low: int, high: int) -> int:
    return max(low, min(high, value))


SCHEMA = """
CREATE TABLE IF NOT EXISTS settings (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    started_at TEXT NOT NULL,
    hours_per_week INTEGER NOT NULL DEFAULT 20,
    theme TEXT,
    focus_target INTEGER NOT NULL DEFAULT 100
);
CREATE TABLE IF NOT EXISTS tasks (
    module_id TEXT NOT NULL,
    task_id TEXT NOT NULL,
    completed_at TEXT NOT NULL,
    PRIMARY KEY (module_id, task_id)
);
CREATE TABLE IF NOT EXISTS module_notes (
    module_id TEXT PRIMARY KEY,
    text TEXT NOT NULL,
    updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS projects (
    project_id TEXT PRIMARY KEY,
    status TEXT NOT NULL,
    repo TEXT NOT NULL DEFAULT ''
);
CREATE TABLE IF NOT EXISTS project_criteria (
    project_id TEXT NOT NULL,
    idx INTEGER NOT NULL,
    done INTEGER NOT NULL DEFAULT 0,
    PRIMARY KEY (project_id, idx)
);
CREATE TABLE IF NOT EXISTS habits (
    date TEXT NOT NULL,
    habit_id TEXT NOT NULL,
    PRIMARY KEY (date, habit_id)
);
CREATE TABLE IF NOT EXISTS logs (
    id TEXT PRIMARY KEY,
    at TEXT NOT NULL,
    text TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_logs_at ON logs(at DESC);
CREATE TABLE IF NOT EXISTS self_ratings (
    skill_id TEXT PRIMARY KEY,
    value INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS sessions (
    date TEXT PRIMARY KEY,
    minutes INTEGER NOT NULL
);
CREATE TABLE IF NOT EXISTS focus_sessions (
    id TEXT PRIMARY KEY,
    at TEXT NOT NULL,
    minutes INTEGER NOT NULL,
    task_key TEXT NOT NULL DEFAULT '',
    intention TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS idx_focus_at ON focus_sessions(at DESC);
CREATE TABLE IF NOT EXISTS parked (
    id TEXT PRIMARY KEY,
    at TEXT NOT NULL,
    text TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS task_evidence (
    module_id TEXT NOT NULL,
    task_id TEXT NOT NULL,
    text TEXT NOT NULL,
    PRIMARY KEY (module_id, task_id)
);
CREATE TABLE IF NOT EXISTS module_gates (
    module_id TEXT PRIMARY KEY,
    passed INTEGER NOT NULL DEFAULT 0,
    note TEXT NOT NULL DEFAULT '',
    at TEXT NOT NULL DEFAULT ''
);
CREATE TABLE IF NOT EXISTS certificates (
    cert_id TEXT PRIMARY KEY,
    earned INTEGER NOT NULL DEFAULT 0,
    url TEXT NOT NULL DEFAULT '',
    at TEXT NOT NULL DEFAULT ''
);
CREATE TABLE IF NOT EXISTS meta (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
);
"""


def connect() -> sqlite3.Connection:
    conn = sqlite3.connect(str(DB_PATH), timeout=8.0)
    conn.row_factory = sqlite3.Row
    conn.execute("PRAGMA foreign_keys = ON")
    conn.execute("PRAGMA busy_timeout = 8000")
    return conn


def init_db() -> None:
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    conn = connect()
    try:
        conn.execute("PRAGMA journal_mode = WAL")
        conn.execute("PRAGMA synchronous = NORMAL")
        conn.executescript(SCHEMA)
        columns = {row["name"] for row in conn.execute("PRAGMA table_info(settings)")}
        if "focus_target" not in columns:
            conn.execute("ALTER TABLE settings ADD COLUMN focus_target INTEGER NOT NULL DEFAULT 100")
        conn.execute(
            "INSERT INTO meta(key, value) VALUES('schema', '1') "
            "ON CONFLICT(key) DO NOTHING"
        )
        conn.commit()
    finally:
        conn.close()


def updated_at() -> str | None:
    conn = connect()
    try:
        row = conn.execute("SELECT value FROM meta WHERE key = 'updated_at'").fetchone()
        return row["value"] if row else None
    finally:
        conn.close()


def load_state() -> dict | None:
    conn = connect()
    try:
        settings = conn.execute(
            "SELECT started_at, hours_per_week, theme, focus_target FROM settings WHERE id = 1"
        ).fetchone()
        if not settings:
            return None

        tasks: dict[str, dict] = {}
        for row in conn.execute("SELECT module_id, task_id, completed_at FROM tasks"):
            tasks[f"{row['module_id']}.{row['task_id']}"] = {"at": row["completed_at"]}

        notes: dict[str, dict] = {}
        for row in conn.execute("SELECT module_id, text, updated_at FROM module_notes"):
            notes[row["module_id"]] = {"text": row["text"], "at": row["updated_at"]}

        projects: dict[str, dict] = {}
        for row in conn.execute("SELECT project_id, status, repo FROM projects"):
            projects[row["project_id"]] = {
                "status": row["status"],
                "repo": row["repo"],
                "criteria": {},
            }
        for row in conn.execute("SELECT project_id, idx, done FROM project_criteria"):
            project = projects.setdefault(
                row["project_id"], {"status": "todo", "repo": "", "criteria": {}}
            )
            project["criteria"][str(row["idx"])] = bool(row["done"])

        habits: dict[str, list[str]] = {}
        for row in conn.execute("SELECT date, habit_id FROM habits ORDER BY date"):
            habits.setdefault(row["date"], []).append(row["habit_id"])

        logs = [
            {"id": row["id"], "at": row["at"], "text": row["text"]}
            for row in conn.execute("SELECT id, at, text FROM logs ORDER BY at DESC, rowid DESC LIMIT 5000")
        ]

        self_ratings = {
            row["skill_id"]: row["value"]
            for row in conn.execute("SELECT skill_id, value FROM self_ratings")
        }
        sessions = {
            row["date"]: row["minutes"]
            for row in conn.execute("SELECT date, minutes FROM sessions")
        }
        focus_sessions = [
            {
                "id": row["id"],
                "at": row["at"],
                "minutes": row["minutes"],
                "task": row["task_key"],
                "intention": row["intention"],
            }
            for row in conn.execute(
                "SELECT id, at, minutes, task_key, intention FROM focus_sessions "
                "ORDER BY at DESC, rowid DESC LIMIT 2000"
            )
        ]
        parked = [
            {"id": row["id"], "at": row["at"], "text": row["text"]}
            for row in conn.execute("SELECT id, at, text FROM parked ORDER BY at DESC, rowid DESC LIMIT 500")
        ]

        evidence = {
            f"{row['module_id']}.{row['task_id']}": row["text"]
            for row in conn.execute("SELECT module_id, task_id, text FROM task_evidence")
        }
        gates = {
            row["module_id"]: {
                "passed": bool(row["passed"]),
                "note": row["note"],
                "at": row["at"],
            }
            for row in conn.execute("SELECT module_id, passed, note, at FROM module_gates")
        }
        certs = {
            row["cert_id"]: {
                "earned": bool(row["earned"]),
                "url": row["url"],
                "at": row["at"],
            }
            for row in conn.execute("SELECT cert_id, earned, url, at FROM certificates")
        }

        return {
            "v": 1,
            "startedAt": settings["started_at"],
            "hoursPerWeek": settings["hours_per_week"],
            "theme": settings["theme"],
            "focusTarget": settings["focus_target"],
            "tasks": tasks,
            "notes": notes,
            "projects": projects,
            "habits": habits,
            "logs": logs,
            "self": self_ratings,
            "sessions": sessions,
            "focusSessions": focus_sessions,
            "parked": parked,
            "evidence": evidence,
            "gates": gates,
            "certs": certs,
        }
    finally:
        conn.close()


def sanitize_state(raw: object) -> dict:
    """Validate and normalize the front-end state before writing it."""
    if not isinstance(raw, dict):
        raise ValueError("State must be a JSON object.")

    started_at = raw.get("startedAt")
    if not is_date(started_at):
        started_at = datetime.now().strftime("%Y-%m-%d")

    hours = clamp(int_value(raw.get("hoursPerWeek", 20), 20), 1, 80)

    theme = raw.get("theme")
    if theme not in ("dark", "light", None):
        theme = None

    focus_target = clamp(int_value(raw.get("focusTarget", 100), 100), 15, 600)

    tasks: list[tuple[str, str, str]] = []
    for key, meta in dict_value(raw.get("tasks")).items():
        if not isinstance(key, str) or key.count(".") != 1:
            continue
        module_id, task_id = key.split(".", 1)
        if not (valid_id(module_id) and valid_id(task_id)):
            continue
        at = meta.get("at") if isinstance(meta, dict) else None
        tasks.append((module_id, task_id, text_value(at, 64) or now_iso()))

    notes: list[tuple[str, str, str]] = []
    for module_id, note in dict_value(raw.get("notes")).items():
        if not valid_id(module_id):
            continue
        if isinstance(note, str):
            body, at = note, now_iso()
        elif isinstance(note, dict):
            body, at = note.get("text", ""), text_value(note.get("at"), 64) or now_iso()
        else:
            continue
        body = text_value(body).strip()
        if body:
            notes.append((module_id, body, at))

    projects: dict[str, dict] = {}
    for project_id, project in dict_value(raw.get("projects")).items():
        if not valid_id(project_id) or not isinstance(project, dict):
            continue
        status = project.get("status")
        if status not in ("todo", "building", "shipped"):
            status = "todo"
        repo = text_value(project.get("repo"), 2000).strip()
        criteria: dict[int, bool] = {}
        for idx, value in dict_value(project.get("criteria")).items():
            i = int_value(idx)
            if i is not None and 0 <= i <= 50 and value:
                criteria[i] = True
        projects[project_id] = {"status": status, "repo": repo, "criteria": criteria}

    habits: list[tuple[str, str]] = []
    for date, ids in dict_value(raw.get("habits")).items():
        if not is_date(date) or not isinstance(ids, list):
            continue
        seen = set()
        for habit_id in ids:
            if valid_id(habit_id) and habit_id not in seen:
                seen.add(habit_id)
                habits.append((date, habit_id))

    logs: list[tuple[str, str, str]] = []
    seen_logs = set()
    for entry in raw.get("logs") if isinstance(raw.get("logs"), list) else []:
        if not isinstance(entry, dict):
            continue
        body = text_value(entry.get("text")).strip()
        if not body:
            continue
        log_id = text_value(entry.get("id"), 120) or f"log-{time.time_ns()}"
        if log_id in seen_logs:
            continue
        seen_logs.add(log_id)
        at = text_value(entry.get("at"), 64) or now_iso()
        logs.append((log_id, at, body))
        if len(logs) >= 5000:
            break

    self_ratings: list[tuple[str, int]] = []
    for skill_id, value in dict_value(raw.get("self")).items():
        v = int_value(value)
        if valid_id(skill_id) and v is not None and 0 <= v <= 5:
            self_ratings.append((skill_id, v))

    sessions: list[tuple[str, int]] = []
    for date, minutes in dict_value(raw.get("sessions")).items():
        m = int_value(minutes)
        if is_date(date) and m is not None and 0 <= m <= 1440:
            sessions.append((date, m))

    focus_sessions: list[tuple[str, str, int, str, str]] = []
    seen_focus = set()
    for entry in raw.get("focusSessions") if isinstance(raw.get("focusSessions"), list) else []:
        if not isinstance(entry, dict):
            continue
        session_id = text_value(entry.get("id"), 120) or f"focus-{time.time_ns()}"
        if session_id in seen_focus:
            continue
        seen_focus.add(session_id)
        at = text_value(entry.get("at"), 64) or now_iso()
        minutes = int_value(entry.get("minutes", 0))
        if minutes is None or not 1 <= minutes <= 600:
            continue
        task = text_value(entry.get("task"), 120)
        intention = text_value(entry.get("intention"), 2000)
        focus_sessions.append((session_id, at, minutes, task, intention))
        if len(focus_sessions) >= 2000:
            break

    parked: list[tuple[str, str, str]] = []
    seen_parked = set()
    for entry in raw.get("parked") if isinstance(raw.get("parked"), list) else []:
        if not isinstance(entry, dict):
            continue
        parked_id = text_value(entry.get("id"), 120) or f"parked-{time.time_ns()}"
        if parked_id in seen_parked:
            continue
        seen_parked.add(parked_id)
        body = text_value(entry.get("text"), 4000).strip()
        if not body:
            continue
        at = text_value(entry.get("at"), 64) or now_iso()
        parked.append((parked_id, at, body))
        if len(parked) >= 500:
            break

    evidence: list[tuple[str, str, str]] = []
    for key, value in dict_value(raw.get("evidence")).items():
        if not isinstance(key, str) or key.count(".") != 1:
            continue
        module_id, task_id = key.split(".", 1)
        if not (valid_id(module_id) and valid_id(task_id)):
            continue
        body = text_value(value, 4000).strip()
        if body:
            evidence.append((module_id, task_id, body))

    gates: list[tuple[str, int, str, str]] = []
    for module_id, gate in dict_value(raw.get("gates")).items():
        if not valid_id(module_id) or not isinstance(gate, dict):
            continue
        gates.append(
            (
                module_id,
                1 if gate.get("passed") else 0,
                text_value(gate.get("note"), 2000),
                text_value(gate.get("at"), 64),
            )
        )

    certs: list[tuple[str, int, str, str]] = []
    for cert_id, cert in dict_value(raw.get("certs")).items():
        if not valid_id(cert_id) or not isinstance(cert, dict):
            continue
        certs.append(
            (
                cert_id,
                1 if cert.get("earned") else 0,
                text_value(cert.get("url"), 2000).strip(),
                text_value(cert.get("at"), 64),
            )
        )

    return {
        "v": 1,
        "startedAt": started_at,
        "hoursPerWeek": hours,
        "theme": theme,
        "focusTarget": focus_target,
        "tasks": tasks,
        "notes": notes,
        "projects": projects,
        "habits": habits,
        "logs": logs,
        "self": self_ratings,
        "sessions": sessions,
        "focusSessions": focus_sessions,
        "parked": parked,
        "evidence": evidence,
        "gates": gates,
        "certs": certs,
    }


def save_state(raw: object) -> str:
    clean = sanitize_state(raw)
    stamp = now_iso()
    with WRITE_LOCK:
        conn = connect()
        try:
            with conn:
                conn.execute("DELETE FROM settings")
                conn.execute("DELETE FROM tasks")
                conn.execute("DELETE FROM module_notes")
                conn.execute("DELETE FROM projects")
                conn.execute("DELETE FROM project_criteria")
                conn.execute("DELETE FROM habits")
                conn.execute("DELETE FROM logs")
                conn.execute("DELETE FROM self_ratings")
                conn.execute("DELETE FROM sessions")
                conn.execute("DELETE FROM focus_sessions")
                conn.execute("DELETE FROM parked")
                conn.execute("DELETE FROM task_evidence")
                conn.execute("DELETE FROM module_gates")
                conn.execute("DELETE FROM certificates")

                conn.execute(
                    "INSERT INTO settings(id, started_at, hours_per_week, theme, focus_target) "
                    "VALUES(1, ?, ?, ?, ?)",
                    (clean["startedAt"], clean["hoursPerWeek"], clean["theme"], clean["focusTarget"]),
                )
                conn.executemany(
                    "INSERT INTO tasks(module_id, task_id, completed_at) VALUES(?, ?, ?)",
                    clean["tasks"],
                )
                conn.executemany(
                    "INSERT INTO module_notes(module_id, text, updated_at) VALUES(?, ?, ?)",
                    clean["notes"],
                )
                for project_id, project in clean["projects"].items():
                    conn.execute(
                        "INSERT INTO projects(project_id, status, repo) VALUES(?, ?, ?)",
                        (project_id, project["status"], project["repo"]),
                    )
                    conn.executemany(
                        "INSERT INTO project_criteria(project_id, idx, done) VALUES(?, ?, 1)",
                        [(project_id, idx) for idx in project["criteria"]],
                    )
                conn.executemany(
                    "INSERT INTO habits(date, habit_id) VALUES(?, ?)", clean["habits"]
                )
                conn.executemany(
                    "INSERT INTO logs(id, at, text) VALUES(?, ?, ?)", clean["logs"]
                )
                conn.executemany(
                    "INSERT INTO self_ratings(skill_id, value) VALUES(?, ?)",
                    clean["self"],
                )
                conn.executemany(
                    "INSERT INTO sessions(date, minutes) VALUES(?, ?)", clean["sessions"]
                )
                conn.executemany(
                    "INSERT INTO focus_sessions(id, at, minutes, task_key, intention) VALUES(?, ?, ?, ?, ?)",
                    clean["focusSessions"],
                )
                conn.executemany(
                    "INSERT INTO parked(id, at, text) VALUES(?, ?, ?)", clean["parked"]
                )
                conn.executemany(
                    "INSERT INTO task_evidence(module_id, task_id, text) VALUES(?, ?, ?)",
                    clean["evidence"],
                )
                conn.executemany(
                    "INSERT INTO module_gates(module_id, passed, note, at) VALUES(?, ?, ?, ?)",
                    clean["gates"],
                )
                conn.executemany(
                    "INSERT INTO certificates(cert_id, earned, url, at) VALUES(?, ?, ?, ?)",
                    clean["certs"],
                )
                conn.execute(
                    "INSERT INTO meta(key, value) VALUES('updated_at', ?) "
                    "ON CONFLICT(key) DO UPDATE SET value = excluded.value",
                    (stamp,),
                )
            return stamp
        finally:
            conn.close()


class Handler(SimpleHTTPRequestHandler):
    server_version = "AISWEOS/" + VERSION

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(ROOT), **kwargs)

    # ---------- helpers ----------

    @property
    def port(self) -> int:
        return self.server.server_address[1]

    def allowed_hosts(self) -> set[str]:
        return {
            f"127.0.0.1:{self.port}",
            f"localhost:{self.port}",
            f"[::1]:{self.port}",
        }

    def check_host(self) -> bool:
        host = self.headers.get("Host", "")
        if host not in self.allowed_hosts():
            self.send_json(HTTPStatus.MISDIRECTED_REQUEST, {"error": "Invalid Host header."})
            return False
        return True

    def check_origin(self) -> bool:
        origin = self.headers.get("Origin")
        if not origin:
            return True
        allowed = {f"http://{h}" for h in self.allowed_hosts()}
        if origin in allowed:
            return True
        self.send_json(HTTPStatus.FORBIDDEN, {"error": "Cross-origin writes are not allowed."})
        return False

    def send_json(self, status: int, payload: object) -> None:
        body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        if self.command != "HEAD":
            self.wfile.write(body)

    def read_json(self) -> object:
        length_header = self.headers.get("Content-Length")
        if not length_header:
            raise ValueError("Missing Content-Length.")
        try:
            length = int(length_header)
        except ValueError:
            raise ValueError("Invalid Content-Length.")
        if length <= 0 or length > JSON_LIMIT:
            raise ValueError("Request body is empty or too large.")
        content_type = (self.headers.get("Content-Type") or "").split(";")[0].strip().lower()
        if content_type != "application/json":
            raise ValueError("Content-Type must be application/json.")
        raw = self.rfile.read(length)
        try:
            return json.loads(raw.decode("utf-8"))
        except (UnicodeDecodeError, json.JSONDecodeError):
            raise ValueError("Request body is not valid JSON.")

    def end_headers(self) -> None:
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header(
            "Content-Security-Policy",
            "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; "
            "img-src 'self' data:; connect-src 'self'; font-src 'self'; "
            "object-src 'none'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
        )
        if not urlparse(self.path).path.startswith("/api/"):
            self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    # ---------- API ----------

    def handle_health(self) -> None:
        self.send_json(
            HTTPStatus.OK,
            {
                "ok": True,
                "app": APP,
                "version": VERSION,
                "storage": "sqlite",
                "db": str(DB_PATH),
                "updatedAt": updated_at(),
                "serverTime": now_iso(),
            },
        )

    def handle_get_state(self) -> None:
        self.send_json(
            HTTPStatus.OK, {"state": load_state(), "updatedAt": updated_at()}
        )

    def handle_write_state(self) -> None:
        if not self.check_origin():
            return
        try:
            payload = self.read_json()
            stamp = save_state(payload)
        except ValueError as exc:
            self.send_json(HTTPStatus.BAD_REQUEST, {"error": str(exc)})
            return
        except sqlite3.Error as exc:
            self.send_json(HTTPStatus.INTERNAL_SERVER_ERROR, {"error": f"Database error: {exc}"})
            return
        self.send_json(HTTPStatus.OK, {"ok": True, "updatedAt": stamp})

    def handle_backup(self) -> None:
        tmp = DB_PATH.parent / f".backup-{os.getpid()}-{int(time.time())}.db"
        try:
            conn = connect()
            try:
                if tmp.exists():
                    tmp.unlink()
                conn.execute("VACUUM INTO ?", (str(tmp),))
            finally:
                conn.close()
            data = tmp.read_bytes()
            name = "ai-swe-os-" + datetime.now().strftime("%Y%m%d-%H%M") + ".db"
            self.send_response(HTTPStatus.OK)
            self.send_header("Content-Type", "application/vnd.sqlite3")
            self.send_header("Content-Disposition", f'attachment; filename="{name}"')
            self.send_header("Content-Length", str(len(data)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(data)
        except (sqlite3.Error, OSError) as exc:
            self.send_json(HTTPStatus.INTERNAL_SERVER_ERROR, {"error": str(exc)})
        finally:
            if tmp.exists():
                try:
                    tmp.unlink()
                except OSError:
                    pass

    # ---------- HTTP ----------

    def do_GET(self) -> None:
        if not self.check_host():
            return
        path = urlparse(self.path).path
        if path == "/api/health":
            self.handle_health()
        elif path == "/api/state":
            self.handle_get_state()
        elif path == "/api/backup":
            self.handle_backup()
        elif path.startswith("/api/"):
            self.send_json(HTTPStatus.NOT_FOUND, {"error": "Unknown API endpoint."})
        else:
            super().do_GET()

    def do_HEAD(self) -> None:
        if not self.check_host():
            return
        if urlparse(self.path).path.startswith("/api/"):
            self.send_json(HTTPStatus.METHOD_NOT_ALLOWED, {"error": "Use GET."})
            return
        super().do_HEAD()

    def handle_state_route(self) -> None:
        if not self.check_host():
            return
        if urlparse(self.path).path != "/api/state":
            self.send_json(HTTPStatus.NOT_FOUND, {"error": "Unknown API endpoint."})
            return
        self.handle_write_state()

    def do_PUT(self) -> None:
        self.handle_state_route()

    def do_POST(self) -> None:
        self.handle_state_route()

    def do_DELETE(self) -> None:
        self.send_json(HTTPStatus.METHOD_NOT_ALLOWED, {"error": "Method not allowed."})

    def do_OPTIONS(self) -> None:
        self.send_json(HTTPStatus.METHOD_NOT_ALLOWED, {"error": "CORS is not enabled."})

    def log_message(self, fmt: str, *args) -> None:
        sys.stderr.write("[ai-swe-os] %s - %s\n" % (self.address_string(), fmt % args))


def main() -> None:
    parser = argparse.ArgumentParser(description="AI SWE OS local server")
    parser.add_argument("--host", default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8765)
    parser.add_argument("--no-banner", action="store_true")
    args = parser.parse_args()

    if args.host not in ("127.0.0.1", "localhost", "::1"):
        raise SystemExit("Refusing to bind outside loopback. Use 127.0.0.1.")

    init_db()
    httpd = ThreadingHTTPServer((args.host, args.port), Handler)
    httpd.daemon_threads = True

    def stop(signum, frame):
        threading.Thread(target=httpd.shutdown, daemon=True).start()

    signal.signal(signal.SIGTERM, stop)
    signal.signal(signal.SIGINT, stop)

    if not args.no_banner:
        print(
            f"AI SWE OS {VERSION} — http://{args.host}:{args.port}\n"
            f"SQLite: {DB_PATH}",
            flush=True,
        )
    try:
        httpd.serve_forever(poll_interval=0.25)
    finally:
        httpd.server_close()


if __name__ == "__main__":
    main()
