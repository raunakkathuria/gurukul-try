# T-1: report of builder-shishya

Written 2026-12-27 10:41 UTC. The team has no qa-shishya, so the builder checked each criterion.
IDs in this file: T-n is a task. Criterion numbers are those of `.team/GOAL.md`.

`node --test` ran 76 tests on Node.js 26.15.1 and on 22.24.0: 76 passed, 0 failed, 0 skipped on each.
"By hand" means that I ran the real command with a temporary home folder.

| Criterion | Result | Evidence |
|---|---|---|
| 1 | Pass | Its test, and by hand: `Added 2. call Sam` |
| 2 | Pass | Its test, and by hand for open items. No command sets an item to done yet, so only the test shows a done one |
| 3 | Pass | Its test, and by hand: the tool said that it found no file and started a new list, then `Added 1. buy milk` |
| 4 | Pass | Its test, and by hand: the message, exit code 0, and no file |
| 5 | Pass | 26 damaged files and 3 unreadable ones, each with `add` and `list`. By hand with an empty file: exit code 1, and still 0 bytes |
| 6 | Pass | The tests kill the command halfway through the write, and again before the rename. The old list stays whole |
| 19 | Pass | Each criterion above has a test. Each run sets the home folder to a temporary one, and `~/.todo.json` does not exist on this computer after the runs |

Not tried: a real power cut, and any run on Windows or macOS.

## From the records: T-1, PR #8 at 0866f395b1a20a409ccbe422569fef7025527875

- Pull request: #8 https://github.com/raunakkathuria/gurukul-try/pull/8
- Last pushed commit: 0866f395b1a20a409ccbe422569fef7025527875
- Test run: passed, not counted
- Red record: no red, no testFiles setting
- Review of 0866f39: P0 0, P1 0, P2 0, P3 2: https://github.com/raunakkathuria/gurukul-try/pull/8#pullrequestreview-6520755155
  - P3-1: in the goal's P2 issue https://github.com/raunakkathuria/gurukul-try/issues/9
  - P3-2: in the goal's P2 issue https://github.com/raunakkathuria/gurukul-try/issues/9
- Files of the step (9):
  - docs/specs/product.md
  - docs/specs/technical/README.md
  - docs/specs/technical/commands/README.md
  - docs/specs/technical/list-file/README.md
  - docs/specs/terms.md
  - package.json
  - store.js
  - test/todo.test.js
  - todo.js
