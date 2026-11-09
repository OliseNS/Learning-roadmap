/* Deep task briefs — loaded after data/steps-*.js and layered on top.
   A brief may add per-step detail/check/read/min, plus pitfalls and terms.
   Keep step `do` text identical to the matching entry in steps-1.js. */
window.TASK_STEPS = Object.assign(window.TASK_STEPS || {}, {

  /* ---------------- m01 The Workbench ---------------- */

  "m01.t1": {
    steps: [
      {
        do: "Install uv: run `curl -LsSf https://astral.sh/uv/install.sh | sh`, then `uv --version`.",
        detail: "uv is the Python package and project manager used for the rest of the plan. The script drops one binary in ~/.local/bin.",
        check: "`uv --version` prints a version and `which uv` points at ~/.local/bin/uv.",
        read: [{ t: "uv install docs", u: "https://docs.astral.sh/uv/getting-started/installation/" }],
        min: 10
      },
      {
        do: "Install Node with fnm: run `curl -fsSL https://fnm.vercel.app/install | bash`, then `fnm install --lts` and `node -v`.",
        detail: "fnm installs Node versions side by side, so week 7 can pin a project to its own version without breaking the rest.",
        check: "`fnm --version`, `node -v` and `npm -v` work in a freshly opened terminal.",
        read: [{ t: "fnm setup", u: "https://github.com/Schniz/fnm" }],
        min: 15
      },
      {
        do: "Install git, docker, ripgrep, fd, jq and a terminal (Ghostty, WezTerm or kitty) with your package manager.",
        detail: "git records history, docker makes environments reproducible, rg and fd replace slow search, jq reads JSON, the terminal is where the work happens.",
        check: "`git --version`, `docker run --rm hello-world`, `rg --version`, `fd --version` and `jq --version` all succeed.",
        min: 30
      },
      {
        do: "Create `tools.md` in your dotfiles repo and paste the output of `uv --version`, `node -v`, `git --version`, `docker --version`, `rg --version`.",
        detail: "Recorded versions are the contract: when a build breaks in week 20 you need to know exactly what changed.",
        check: "tools.md has one line per tool with a real version string, committed to git.",
        min: 15
      }
    ],
    evidence: "tools.md lists the exact version of every installed tool.",
    pitfalls: [
      "`command not found` right after install: open a new terminal so your shell reloads PATH.",
      "Docker permission denied: add your user to the docker group, then log out and back in.",
      "fnm works in one shell but not the next: add `eval \"$(fnm env --use-on-cd)\"` to your shell rc file."
    ],
    terms: [
      { t: "uv", d: "Fast Python package and project manager; replaces pip, venv and pyenv for this plan." },
      { t: "fnm", d: "Node version manager; keeps one Node per project instead of one per machine." },
      { t: "dotfiles", d: "Your tracked home-directory config, so a new machine can be rebuilt from one repo." },
      { t: "pin", d: "Write down an exact version so future-you can reproduce today's environment." }
    ]
  },

  "m01.t2": {
    steps: [
      {
        do: "Open `https://missing.csail.mit.edu/` and watch Lecture 1 (Course overview + the shell). Take notes in `notes/missing-semester.md`.",
        detail: "The overview explains how the course works; the shell lecture is the base every later week assumes.",
        check: "You can explain what a pipeline does and why `cd` is a shell builtin.",
        read: [{ t: "Missing Semester — Lecture 1", u: "https://missing.csail.mit.edu/" }],
        min: 40
      },
      {
        do: "Do every shell exercise from the lecture notes, in your own terminal.",
        detail: "Watching is not learning; the exercises are where the commands become yours.",
        check: "Every exercise is checked off and none were copied from a solutions page.",
        min: 40
      },
      {
        do: "Watch Lecture 2 (Command-line environment) and finish its exercises on `find`, `xargs`, job control and dotfiles.",
        detail: "This is the lecture that makes the terminal fast; it also introduces the dotfiles idea used in task 5.",
        check: "You can run a `find ... | xargs ...` pipeline without looking it up.",
        read: [{ t: "Missing Semester — Lecture 2", u: "https://missing.csail.mit.edu/" }],
        min: 40
      },
      {
        do: "Watch Lecture 3 (Editors) and Lecture 4 (Data wrangling), and redo one exercise from each.",
        detail: "Editor fluency compounds: every later task is typed in that editor. Data wrangling shows how to reshape real files with pipes.",
        check: "One editor exercise and one data-wrangling exercise are finished and noted.",
        read: [{ t: "Missing Semester — Lectures 3 and 4", u: "https://missing.csail.mit.edu/" }],
        min: 30
      }
    ],
    evidence: "notes/missing-semester.md lists each lecture, the exercises done, and one thing that surprised you.",
    pitfalls: [
      "Watching without typing: pause every ten minutes and run the commands.",
      "Skipping exercises because they look easy; the reps are the point.",
      "Writing a transcript instead of notes: keep only what helps you redo the exercise."
    ],
    terms: [
      { t: "shell", d: "The program that reads your commands and runs them." },
      { t: "pipeline", d: "Connecting commands with | so one command's output is the next one's input." },
      { t: "job control", d: "Pausing, backgrounding and resuming processes in a shell (Ctrl-Z, bg, fg, jobs)." },
      { t: "dotfile", d: "A config file whose name starts with a dot, like .bashrc or .gitconfig." }
    ]
  },

  "m01.t3": {
    steps: [
      {
        do: "Create `drills/` and build this pipeline: `ls -la /usr/bin | sort | uniq -c | sort -rn | head -20`.",
        detail: "Counts duplicate lines in a directory listing; each pipe narrows the data further.",
        check: "You can name what each of the four pipes changes about the data.",
        read: [{ t: "Shell tools (Missing Semester)", u: "https://missing.csail.mit.edu/" }],
        min: 15
      },
      {
        do: "Practice `find` with `xargs`: `find . -name '*.py' -print0 | xargs -0 wc -l`.",
        detail: "-print0 and -0 make the pipeline safe for filenames containing spaces or newlines.",
        check: "The pipeline prints a line count per Python file, including one with a space in its name.",
        min: 15
      },
      {
        do: "Practice job control: run `sleep 300`, press `Ctrl-Z`, then `jobs`, `bg`, `fg`, and `kill %1`.",
        detail: "Job control lets you juggle a server, a test run and an editor in one terminal.",
        check: "You can explain the difference between `kill %1` and `kill 12345`.",
        min: 15
      },
      {
        do: "Create an SSH key with `ssh-keygen -t ed25519` and add the public key to a host you can test.",
        detail: "ed25519 is the modern default; the private key never leaves your machine.",
        check: "`ssh <host>` logs in without a password.",
        min: 20
      },
      {
        do: "Write `cheat-sheet.md` listing 20 commands you can run from memory.",
        detail: "The list is the proof; if you cannot explain a command, leave it off and learn it later.",
        check: "20 commands with one line each on what they do.",
        min: 25
      }
    ],
    evidence: "cheat-sheet.md contains 20 commands you typed from memory.",
    pitfalls: [
      "Piping `find` output without -print0 breaks on spaces and newlines.",
      "`kill %1` takes a job number; a PID needs `kill <pid>`.",
      "Copy-pasting the pipeline instead of typing it; the drills are muscle memory."
    ],
    terms: [
      { t: "pipe", d: "| sends stdout of the left command into stdin of the right command." },
      { t: "xargs", d: "Turns lines from stdin into arguments for another command." },
      { t: "-print0 / -0", d: "NUL-separated output and input, safe for any filename." },
      { t: "job", d: "A process started from your shell that the shell can manage." }
    ]
  },

  "m01.t4": {
    steps: [
      {
        do: "Open `https://learngitbranching.js.org/?locale=en_US` and finish Main: Introduction Sequence.",
        detail: "The visual levels build the mental model of commits, branches and HEAD before you touch a real repo.",
        check: "Every level in Main: Introduction Sequence is marked complete.",
        read: [{ t: "Learn Git Branching", u: "https://learngitbranching.js.org/?locale=en_US" }],
        min: 25
      },
      {
        do: "In a scratch repo run `git switch -c feature`, commit twice, then `git rebase main` and resolve the conflict by hand.",
        detail: "Rebase replays your commits on top of another branch; resolving the conflict by hand is the skill.",
        check: "`git log --oneline --graph` shows both commits on top of main.",
        min: 30
      },
      {
        do: "Break history on purpose: `git reset --hard HEAD~3`, then recover the commits with `git reflog`.",
        detail: "reflog is git's safety net: it records where HEAD has been, even after a reset.",
        check: "The three commits are back and `git log` shows them again.",
        read: [{ t: "Pro Git — Rewriting History", u: "https://git-scm.com/book/en/v2/Git-Tools-Rewriting-History" }],
        min: 20
      },
      {
        do: "Run `git bisect start`, mark `git bisect bad`, then `git bisect good <sha>` until git names the culprit.",
        detail: "Bisect binary-searches history for the commit that introduced a bug.",
        check: "git prints `<sha> is the first bad commit` and you can explain why.",
        read: [{ t: "Pro Git — Debugging with Git", u: "https://git-scm.com/book/en/v2/Git-Tools-Debugging-with-Git" }],
        min: 25
      },
      {
        do: "Read chapters 2 and 3 of `https://git-scm.com/book/en/v2` and redo the rebase with two real branches.",
        detail: "The book fills the gaps the game skips: what a commit object is, and what merge actually does.",
        check: "The second rebase succeeds without searching for the command.",
        read: [{ t: "Pro Git — chapters 2 and 3", u: "https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository" }],
        min: 20
      }
    ],
    evidence: "A commit recovered through reflog plus a hand-resolved conflict in the repo log.",
    pitfalls: [
      "`git reset --hard` discards uncommitted work; commit or stash first.",
      "Rebasing a shared branch rewrites other people's history; rebase local branches only.",
      "reflog entries expire (90 days by default), so it is a net, not a backup."
    ],
    terms: [
      { t: "HEAD", d: "A pointer to the commit or branch you are currently on." },
      { t: "rebase", d: "Replaying commits on a new base, producing a linear history." },
      { t: "reflog", d: "A local log of every position HEAD has had." },
      { t: "bisect", d: "Binary search through commits to find the one that introduced a bug." }
    ]
  },

  "m01.t5": {
    steps: [
      {
        do: "Create a dotfiles repo: `mkdir -p ~/dotfiles && cd ~/dotfiles && git init`.",
        detail: "One repo for your home-directory config is the unit that makes a machine reproducible.",
        check: "`git status` works in ~/dotfiles.",
        min: 10
      },
      {
        do: "Move your shell, git and editor config into it and symlink them from a single `install.sh`.",
        detail: "Symlinks keep the real files in the repo while the tools read them from $HOME.",
        check: "`bash install.sh` recreates every symlink from a clean checkout.",
        min: 45
      },
      {
        do: "Make `install.sh` idempotent: safe to run twice, and it exits non-zero on failure.",
        detail: "Idempotent scripts are what you can safely run on a new machine or in CI.",
        check: "Running it twice in a row succeeds and changes nothing the second time.",
        min: 30
      },
      {
        do: "Test in a fresh container: `docker run -it --rm -v $PWD:/dotfiles ubuntu:24.04 bash`, then run `install.sh`.",
        detail: "The container has none of your machine's packages, so it exposes every missing step.",
        check: "The script completes and a new shell inside the container has your prompt and aliases.",
        read: [{ t: "Docker — Get started", u: "https://docs.docker.com/get-started/" }],
        min: 60
      },
      {
        do: "Write `README.md` with the one command that rebuilds your machine.",
        detail: "If the README is wrong, the repo is not reproducible, no matter what the script does.",
        check: "Someone else could follow the README on a fresh VM without asking you anything.",
        min: 15
      }
    ],
    evidence: "A fresh container reaching a working shell from one clone and one command.",
    pitfalls: [
      "Absolute paths that only exist on your machine; use $HOME and detect the OS.",
      "Symlinking over an existing file fails; back up or check before linking.",
      "Testing on the same machine hides missing system packages; the container is the test."
    ],
    terms: [
      { t: "dotfiles repo", d: "A git repo that versions your home-directory config." },
      { t: "symlink", d: "A file that points at another file; the tool reads the repo copy through it." },
      { t: "idempotent", d: "Running it twice has the same effect as running it once." },
      { t: "container", d: "An isolated Linux environment built from an image." }
    ]
  },

  "m01.t6": {
    steps: [
      {
        do: "In your editor turn on format-on-save and wire Ruff (Python), Prettier and ESLint (TypeScript).",
        detail: "Formatting and linting on save removes a whole class of review comments.",
        check: "Saving a badly formatted file fixes it automatically.",
        min: 30
      },
      {
        do: "Set a breakpoint in a Python test, run it under the debugger and inspect one variable.",
        detail: "A debugger shows state at a point in time; print statements guess.",
        check: "You can read the variable's value and type at the breakpoint.",
        read: [{ t: "VS Code debugging", u: "https://code.visualstudio.com/docs/debugtest/debugging" }],
        min: 30
      },
      {
        do: "Set a breakpoint in a TypeScript file and step through it in Chrome DevTools or your editor.",
        detail: "The same breakpoint workflow works in the browser, in Node and in tests.",
        check: "You stepped over a line and saw the call stack change.",
        read: [{ t: "Chrome DevTools", u: "https://developer.chrome.com/docs/devtools/" }],
        min: 30
      },
      {
        do: "Screenshot both paused debug sessions and save them under `notes/screenshots/`.",
        detail: "The screenshot is evidence, and it forces you to notice what you actually looked at.",
        check: "Two images exist, each showing a paused breakpoint with visible variables.",
        min: 15
      },
      {
        do: "Document the keybindings you use in `notes/editor.md`.",
        detail: "Writing the bindings down is how they stick.",
        check: "The file lists at least 10 bindings with what they do.",
        min: 15
      }
    ],
    evidence: "Two screenshots showing a paused breakpoint in each debugger.",
    pitfalls: [
      "Format-on-save fights the repo's formatter version; pin the formatter in the project.",
      "Breakpoints never hit because the code runs in another process, such as Docker.",
      "The debugger attaches to the wrong interpreter; check the launch config path."
    ],
    terms: [
      { t: "breakpoint", d: "A marker that pauses execution so you can inspect state." },
      { t: "linter", d: "A tool that flags likely bugs and style problems without running the code." },
      { t: "formatter", d: "A tool that rewrites code to one canonical style." },
      { t: "launch config", d: "The editor file that tells the debugger what to run and how to attach." }
    ]
  }

});
