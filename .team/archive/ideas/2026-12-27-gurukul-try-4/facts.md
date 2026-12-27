# Facts: the command `todo clear --done`, issue 16

Written 2026-12-27 11:18 UTC. "Checked" means that a primary source shows the fact: the tool's source code, its manual, or a run. The IDs in this file: F-n is a fact. D-one-n is a decision of the archived goal, in `.team/archive/2026-12-27-todo-tool/DECISIONS.md`.

## Answer in short
- The three tools differ. todo.txt-cli archives and does not ask. todoman deletes and asks. Taskwarrior keeps finished tasks, and removing them for good takes two commands that ask.
- When nothing is finished, todo.txt-cli and todoman end with exit code 0. Taskwarrior ends with 1 when its filter finds no task.
- No fact here goes against an answer in `answers.md`. The nearest objection: todoman also has no undo for this command, and it asks first (F-5).
- **For the draft goal:** criterion 8 lets no other README line change, but line 89 of the README then leaves out `todo clear` (F-13).

## Versions read
| Tool | Source | How checked |
|---|---|---|
| todo.txt-cli | [commit d987f15](https://github.com/todotxt/todo.txt-cli/tree/d987f15e47dd56cd8a49e9ec908c83dd752ede31) | Code read, and run on a temporary list |
| Taskwarrior | [commit 4acdfb7](https://github.com/GothenburgBitFactory/taskwarrior/tree/4acdfb73c74f3a6d304c0967a492905f14336588), version 3.6.0 in `CMakeLists.txt:7` | Code and manual read. Not run |
| todoman | [commit 78e3578](https://github.com/pimutils/todoman/tree/78e35788606a0add0c4f99ceb702c3ea0d0b1346) for the code. Version 4.7.0 from PyPI for the run | Code read, and run on a temporary list |

`Could not do: run Taskwarrior, it is not installed here and there is no cmake to build it.` Its facts come from the code and the manual.

## 1. How they remove finished items

- **F-1, checked. todo.txt-cli: archive, with no question.** `todo.sh archive` moves each finished line from `todo.txt` to `done.txt`. It prints each moved line, then `TODO: <path> archived.` Source: `todo.sh`, the `"archive")` case, and the run:
  ```
  x call Sam
  x call Kim
  TODO: <folder>/todo.txt archived.
  exit 0
  ```
- **F-2, checked.** By default, todo.txt-cli also archives after each `do`, so finished items leave the list without a separate command. Source: `todo.sh:648` and the end of the `"do" | "done"` case.
- **F-3, checked.** Its command for one item, `del`, does ask: `Delete '<item>'? (y/n)`. The option `-f` skips the question. Source: `todo.sh`, the `"del" | "rm"` case and `confirm()`.
- **F-4, checked. todoman: delete, with a question.** `todo flush` deletes the file of each finished task. It asks once for all of them, and `--yes` skips the question. It prints one line for each task. Sources: `todoman/cli.py:602-612`, `todoman/model.py:1155-1162`, and the run:
  ```
  Are you sure you want to delete all done tasks? [y/N]: Flushing "call Sam"
  exit 0
  ```
- **F-5, checked.** The answer "n", or no input as in a script, prints `Aborted!`, deletes nothing and gives exit code 1. The code of `flush` makes no copy before it deletes. Sources: the run, and `todoman/model.py:1148-1162`.
- **F-6, checked. Taskwarrior: no single command.** `purge` removes tasks for good, but only tasks that are already deleted. A completed task must first go through `delete`. Sources: `doc/man/task.1.in:446-453` and `src/commands/CmdPurge.cpp:139-153`.
- **F-7, checked.** Both commands ask for each task by default. For 3 tasks or more they ask even when `confirmation` is off, unless `bulk` is changed. The questions are `Delete task {1} '{2}'?` and `Permanently remove task {1} '{2}'?`. Sources: `src/commands/Command.cpp:353-394`, `doc/man/taskrc.5.in:359-399`, `CmdDelete.cpp` and `CmdPurge.cpp:149`.
- **F-8, checked.** `delete` prints a line for each task and then a count, such as `Deleted 2 tasks.` `purge` prints only a count, such as `Purged 2 tasks.` Sources: `CmdDelete.cpp` and `CmdPurge.cpp:165`.

## 2. When nothing is finished

| Fact | Tool | What it prints | Exit code |
|---|---|---|---|
| **F-9, checked** by a run | todo.txt-cli, `archive` | `TODO: <path> does not contain any done tasks.` | 0 |
| **F-10, checked** by a run | todoman, `flush` | It still asks. After "y" it prints nothing more. With `--yes` it prints nothing at all | 0 |
| **F-11, checked** in the code only | Taskwarrior, `delete` or `purge`, when the filter finds no task | `No tasks specified.` | 1 |
| **F-12, checked** in the code only | Taskwarrior, `purge`, when the filter finds tasks but none is deleted | `No deleted tasks specified. Maybe you forgot to delete tasks first?` and `Purged 0 tasks.` | 0 |

Sources for F-11 and F-12: `CmdPurge.cpp:131-136` and `161-166`, and the same check at the start of `CmdDelete::execute`.

This repo already has a case of its own: `todo list --done` prints `The list has no done items.` with exit code 0 (`todo.js:62`). D-one-5 gives exit code 0 to `todo done` on a done item.

## 3. What else changes in this repo
Read at commit `1d09a4e`. All 298 tests pass there: `node --test`, exit code 0.

### Text that becomes wrong or incomplete
- **F-13, checked. `README.md:89`** says of a missing file: "`todo done` and `todo remove` fail." `todo clear --done` fails there too, by criterion 6 of the draft goal. Criterion 8 allows one new line and no other change, so this line stays true but incomplete. The one new line could say it, or criterion 8 could allow this edit.
- **F-14, checked. `docs/specs/product.md`**: the list of commands (lines 9-13) needs the new command. Line 21 has the same sentence about a missing file.
- **F-15, checked. `docs/specs/technical/commands/README.md`**:
  - Line 13 says "Only `todo list` has options." That becomes false.
  - Lines 15-21, the wrong commands, need the cases of `todo clear`.
  - The file needs a section for `todo clear --done`. Lines 45-54 describe only commands that take a number.
- **F-16, checked. No change needed** in `terms.md`, `technical/README.md` or `technical/list-file/README.md`. The shape of the file and the save stay the same, and no term is new.

### Code, all in `todo.js`
- **F-17, checked.** `USAGE` (lines 4-11) needs a line, and `commands` (line 97) needs the new function. `store.js` needs no change: `load` and `save` already do the work.
- **F-18, checked.** `list` ends with exit code 0 when the file is missing (`todo.js:56-60`). The draft goal wants `clear` to fail there, as `find` does (`todo.js:75`). A copy of the code of `list` would get this wrong.

### Tests, all in `test/todo.test.js`
- **F-19, checked.** `COMMANDS` (lines 12-19) needs `['clear', '--done']`. That one line runs the command on 30 damaged files and 3 unreadable paths, and in the test of an empty `TODO_FILE` or home folder. Source: the test output has 33 such cases for `remove 1`.
- **F-20, checked.** `examples` in the test of criterion 15 (lines 476-479) needs `todo clear --done`. Without it, no test fails when the usage text leaves the command out.
- **F-21, checked.** `wrong` in the same test (lines 480-499) needs the wrong forms, such as `clear` alone, `clear --open` and `clear --done 2`.

### Not decided
- **F-22, checked.** `todo clear --done --done` has no rule in the draft goal. `todo list --done --done` fails today, because `list` takes at most one option (`todo.js:51`, D-one-8).

## Not found and not tried
- Not found: a CI file. The repo has no `.github/` folder, so the tests run only by hand.
- Not tried: other to-do tools, and what users of these three say about the question before a delete.
