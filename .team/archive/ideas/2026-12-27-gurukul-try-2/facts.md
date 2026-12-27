# Facts: gurukul-try-2, issue 4

Read on 2026-12-27 10:27 UTC.
"Checked" means that a primary source shows the fact, or that a command on this computer showed it.
IDs in this file: F-n is a fact. Q1 to Q5 are the questions in `round-1.md`.

## Answers in short

1. Node.js 22, 24 and 26 are supported. This computer has 26.15.1. `node --test` is stable from 20.0.0.
2. Write a temporary file in the same folder, flush it, then rename it over the old file.
3. `bin` plus `npm link` works. On this computer, the default global folder needs root, so set another prefix. No `todo` command exists here.
4. todo.txt-cli and Taskwarrior default to the home folder. After a remove, todo.txt-cli keeps the other numbers by default. Taskwarrior renumbers at the next report.
5. No CI and no `package.json`. A ruleset makes `main` need a pull request, but no approval and no test run.

## 1. Node.js versions

- **F-1, checked.** On 2026-12-27 the supported release lines are 22 (maintenance, ends 2027-04-30), 24 (maintenance since 2026-10-20, ends 2028-04-30) and 26 (active LTS since 2026-10-28, ends 2029-04-30). Version 20 ended on 2026-04-30, and 25 on 2026-06-01. Source: https://raw.githubusercontent.com/nodejs/Release/main/schedule.json
- **F-2, checked.** Version 27 is only an alpha, "not for production use". Its first full release is planned for 2027-04-22. Sources: the schedule in F-1 and https://github.com/nodejs/Release/blob/main/README.md
- **F-3, checked.** This computer has Node.js v26.15.1 and npm 11.21.3. v26.15.1 is the newest 26 release, dated 2026-12-17. Sources: `node --version`, `npm --version` and https://nodejs.org/dist/index.json
- **F-4, checked.** The test runner is stable from v20.0.0. The `--test` flag came in v18.1.0 and v16.17.0, as experimental. So it is stable in each supported line. Sources: https://nodejs.org/api/cli.html#--test and https://nodejs.org/api/test.html
- **F-5, checked.** With no file names, `node --test` finds files such as `*.test.js` and each `.js` file below a `test` folder. Source: https://nodejs.org/api/test.html#running-tests-from-the-command-line
- **F-6, checked.** `node --test` in a folder with no tests reports `tests 0` and exits 0. So exit code 0 alone does not prove that a test ran. Source: a trial in a temporary folder, with v26.15.1.

## 2. Replace a JSON file safely

- **F-7, checked.** A plain write to the file is not safe. `fs.writeFileSync` uses the flag `w`, which empties the file first: in a trial, its size was 0 right after the open. A crash at that moment leaves an empty file. Sources: https://nodejs.org/api/fs.html and the trial.
- **F-8, checked.** On Linux, a rename replaces an existing file atomically: another process always finds the old or the new file. Source: https://man7.org/linux/man-pages/man2/rename.2.html
- **F-9, checked.** Both files must be on the same mounted filesystem, or the rename fails with `EXDEV`. So the temporary file belongs in the same folder as the list, not in `/tmp`. Source: as F-8.
- **F-10, checked.** Node.js has all the parts built in: `fs.writeFileSync(tmp, data, { flush: true })`, then `fs.renameSync(tmp, file)`. `flush` calls `fsync` after the write, and exists from v20.10.0 and v21.0.0. Source: https://nodejs.org/api/fs.html
- **F-11, checked.** npm's own package `write-file-atomic` uses the same order: temporary file beside the target, write, `fsync`, close, rename. It also removes the temporary file after an error, copies the file's mode, and follows a symbolic link to the real file first. Source: https://github.com/npm/write-file-atomic/blob/main/lib/index.js
- **F-12, checked.** `fsync` on the file does not ensure that its folder entry is on the disk. That needs an `fsync` on the folder too. Source: https://man7.org/linux/man-pages/man2/fsync.2.html
- **F-13, inference from F-8 and F-12.** Without the folder `fsync`, a power cut just after a command can bring back the old, whole list. The last change is then lost, but the file is not half written.
- **F-14, inference from the method.** A rename does not protect against two commands at the same time. Both can read the old list, and the last one to write wins.
- **Not tried:** a real crash or power cut during a write, and any run on Windows or macOS.

## 3. The `todo` command without publishing

- **F-15, checked.** `"bin": { "todo": "todo.js" }` in `package.json` maps the command name to a file. The file must start with `#!/usr/bin/env node`. Source: https://docs.npmjs.com/cli/configuring-npm/package-json#bin
- **F-16, checked.** `npm link` in the project folder makes a link in the global folder and links the command into `{prefix}/bin`. Source: https://docs.npmjs.com/cli/commands/npm-link
- **F-17, checked.** A trial with a temporary prefix and npm offline worked: `todo add milk` ran the script, with nothing published. npm also made the script executable. `npm unlink -g <package name>` removed the command.
- **F-18, checked.** On this computer the global prefix is `/usr`, and this user cannot write to `/usr/lib/node_modules` or `/usr/bin`. So a plain `npm link` should fail here without root. That exact command was not tried. Sources: `npm prefix -g` and `test -w`.
- **F-19, checked in parts.** This user can write to `~/.local`, and `~/.local/bin` is on the `PATH` of this shell. So `npm_config_prefix=~/.local npm link` should give a `todo` command with no root. F-17 shows the method with another prefix. This exact line was not tried, because it changes the computer.
- **F-20, checked.** With no link at all, `node todo.js <command>` and `npm exec -- todo <command>` both ran in the project folder. Source: the trial of F-17.
- **F-21, checked.** No `todo` or `todo.sh` command is on the `PATH` of this shell. Source: `which -a todo todo.sh` and `type -a todo`. Guru's own computer, if it is another one, was not checked.

## 4. Similar tools

| Tool | Where the list is | Numbers after a remove |
|---|---|---|
| todo.txt-cli | `todo.txt` in the home folder, in the sample configuration. `TODO_DIR` changes it. | Kept by default |
| Taskwarrior | `~/.task`. `TASKDATA` changes it. | Change at the next report |
| t, by Steve Losh | The folder given with `--task-dir`. Its README shows `~/tasks`, and `.` for one list in each project. | No numbers: it uses hashes as IDs |

- **F-22, checked.** todo.txt-cli leaves a blank line where the item was, "preserves line numbers" in its code. The option `-n` removes the line, and the numbers then change. Source: https://github.com/todotxt/todo.txt-cli/blob/master/todo.sh, lines 647 and 1302-1316. File place: `todo.cfg`, lines 5-9, in the same repository.
- **F-23, checked.** The `archive` command of todo.txt-cli removes the blank lines, so the numbers change then. Source: `todo.sh`, lines 1286-1288.
- **F-24, checked.** Taskwarrior numbers its current tasks with no gaps. It renumbers only just before a report that shows the numbers, so several commands can use the numbers of one report. It calls changing numbers a "downside". Source: https://taskwarrior.org/docs/ids/
- **F-25, checked.** Taskwarrior's place: https://taskwarrior.org/docs/configuration/. The tool `t`: https://github.com/sjl/t
- **F-26, checked.** The XDG standard for Linux names a folder for a user's data files: `$XDG_DATA_HOME`, or `~/.local/share` when it is not set. It is not set in this shell. Source: https://specifications.freedesktop.org/basedir/latest/

For Q1, two of the three tools default to the home folder. For Q4, todo.txt-cli supports the recommended answer. Taskwarrior is the case for the other one.

## 5. The repository today

- **F-27, checked.** No CI: there is no `.github` folder, and GitHub shows 0 workflows and 0 runs. Source: `gh api repos/{owner}/{repo}/actions/workflows` and `/actions/runs`.
- **F-28, checked.** No `package.json` and no code. `main` holds `README.md` and `.team/`. Sources: `git ls-files` and `gh api .../contents`.
- **F-29, checked.** The ruleset "main needs a pull request" is active on `main`. It needs a pull request, and it blocks a delete and a force push. It needs 0 approvals and no status check, so GitHub lets a pull request with failing tests merge. Source: `gh api .../rulesets/30586134`.

Could not do: read the older "branch protection" setting of `main`. GitHub answered 403, "Resource not accessible by integration". So a rule there, apart from the ruleset, is not excluded.
