# T-2: report of builder-shishya

Written 2026-12-27 10:47 UTC. The team has no qa-shishya, so the builder checked each criterion.
IDs in this file: T-n is a task. Criterion numbers are those of `.team/GOAL.md`.

`node --test` ran 184 tests on Node.js 26.15.1 and on 22.24.0: 184 passed, 0 failed, 0 skipped on each.
"By hand" means that I ran the real command with a temporary home folder.

| Criterion | Result | Evidence |
|---|---|---|
| 5 | Pass | 26 damaged files and 3 unreadable ones, each with `done` and `remove` too. By hand with an empty file: exit code 1, the message names the file, and still 0 bytes |
| 7 | Pass | Its test, and by hand: `Done 2. call Sam`, and items 1 and 3 stay open |
| 8 | Pass | Its test, and by hand: `Item 2 is already done: call Sam`, exit code 0. The test checks that the file is not written again |
| 9 | Pass | Its test, and by hand: items 1 and 3 stay, with their numbers |
| 10 | Pass | Its test, and by hand: after `remove 3`, the new item got number 4 |
| 11 | Pass | 18 refused values and 2 numbers that are not in the list, each with `done` and `remove`. By hand with `9`, `abc` and `1 4`: exit code 1 |
| 12 | Pass | Its test, and by hand: `Found no list file at <path>.`, exit code 1, and no file |
| 19 | Pass | Each criterion above has a test. Each run sets the home folder to a temporary one, and `~/.todo.json` does not exist on this computer after the runs |

Not tried: any run on Windows or macOS.

## From the records: T-2, PR #11 at d32e7cdf6393c613e7106f06c99ac8b0d7d6579d

- Pull request: #11 https://github.com/raunakkathuria/gurukul-try/pull/11
- Last pushed commit: d32e7cdf6393c613e7106f06c99ac8b0d7d6579d
- Test run: passed, not counted
- Red record: no red, no testFiles setting
- Review of d32e7cd: P0 0, P1 0, P2 0, P3 0: https://github.com/raunakkathuria/gurukul-try/pull/11#pullrequestreview-6520781754
- Files of the step (4):
  - docs/specs/product.md
  - docs/specs/technical/commands/README.md
  - test/todo.test.js
  - todo.js
