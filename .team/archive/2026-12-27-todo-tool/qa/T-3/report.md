# T-3: report of builder-shishya

Written 2026-12-27 10:54 UTC. The team has no qa-shishya, so the builder checked each criterion.
IDs in this file: T-n is a task. Criterion numbers are those of `.team/GOAL.md`.

All tests passed on Node.js 26 and on 22.24.0. I ran them in two parts, of 177 and 94 tests: 0 failed and 0 skipped on each version.
"By hand" means that I ran the real command with a temporary home folder.

| Criterion | Result | Evidence |
|---|---|---|
| 5 | Pass | 26 damaged files and 3 unreadable ones, each with `list --open` and `list --done` too. By hand with an empty file and `list --open`: exit code 1, the message names the file, and still 0 bytes |
| 13 | Pass | Its test, and by hand: `list --open` showed only item 1, and `list --done` only item 2, with their numbers |
| 14 | Pass | Its test, with the other kind only and with an empty list. By hand: `The list has no done items.` |
| 15 | Pass | 18 wrong commands in its test, each with exit code 1, the usage text and the same bytes in the file. By hand: no command, `list --all`, `add`, `done` and `remove` |
| 19 | Pass | Each criterion above has a test. Each run sets the home folder to a temporary one, and `~/.todo.json` does not exist on this computer after the runs |

Not tried: any run on Windows or macOS.

## From the records: T-3, PR #12 at 52bcb4f48f07c232585d5f05d344f482e8967d99

- Pull request: #12 https://github.com/raunakkathuria/gurukul-try/pull/12
- Last pushed commit: 52bcb4f48f07c232585d5f05d344f482e8967d99
- Test run: passed, not counted
- Red record: no red, no testFiles setting
- Review of 52bcb4f: P0 0, P1 0, P2 0, P3 0: https://github.com/raunakkathuria/gurukul-try/pull/12#pullrequestreview-6520817892
- Files of the step (4):
  - docs/specs/product.md
  - docs/specs/technical/commands/README.md
  - test/todo.test.js
  - todo.js
