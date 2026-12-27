# T-1: report of builder-shishya

Written 2026-12-27 11:25 UTC, and checked again by hand at commit 1f3c898, 2026-12-27 11:26 UTC. The team has no qa-shishya, so the builder checked each criterion.
IDs in this file: T-1 is the task. Criterion numbers are those of `.team/GOAL.md`.

`node --test` ran 345 tests on Node.js 22.24.0: 345 passed, 0 skipped. On 26.15.1, `test/todo.test.js` alone ran 344 tests: 344 passed. `main` had 298 tests, as `.team/gate/reviewer.md` says.
"By hand" means that I ran the real command on 26.15.1 with a temporary home folder.

| Criterion | Result | Evidence |
|---|---|---|
| Criterion 1 | Pass | Its test compares the whole file. By hand: items 1 and 3 stayed open, with the same numbers and texts |
| Criterion 2 | Pass | Its test, and by hand: `Removed 2. call Sam`, then `Removed 4. call Kim`, exit code 0 |
| Criterion 3 | Pass | Its test, and by hand: item 4 was cleared, and the next item got number 5 |
| Criterion 4 | Pass | Its test, with open items only and with an empty list: the same bytes, inode and time of change. By hand, with open items and with an empty list: the message and exit code 0 |
| Criterion 5 | Pass | Seven wrong forms in the tests, each with the usage text. By hand, four of them ended with exit code 1 |
| Criterion 6 | Pass | Its test, and by hand: the message, exit code 1, and no file |
| Criterion 7 | Pass | The tests run the command on each damaged and unreadable file. By hand with an empty file, a cut-off file and a file with no read permission: exit code 1, the message named the file, and the bytes stayed the same |
| Criterion 8 | Pass | The diff of `README.md` adds one line of text and one blank line, and removes none |
| Criterion 9 | Pass | Its test, and by hand: the usage text lists `todo clear --done` |
| Criterion 10 | Pass | Criteria 1 to 7 and 9 each have a test. Each run sets a temporary home folder, and `~/.todo.json` does not exist on this computer after the runs |

Not tried: any run on Windows or macOS.

## From the records: T-1, PR #18 at 1f3c898001c853020c44cc5df52896947cbded85

- Pull request: #18 https://github.com/raunakkathuria/gurukul-try/pull/18
- Last pushed commit: 1f3c898001c853020c44cc5df52896947cbded85
- Test run: passed, not counted
- Red record: no red, no testFiles setting
- Review of 1f3c898: none, as the pull request is small
- Files of the step (5):
  - README.md
  - docs/specs/product.md
  - docs/specs/technical/commands/README.md
  - test/todo.test.js
  - todo.js
