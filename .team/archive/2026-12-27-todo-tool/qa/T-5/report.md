# T-5: report of builder-shishya

Written 2026-12-27 11:04 UTC. The team has no qa-shishya, so the builder checked each point.
IDs in this file: T-n is a task. P3-1 and P3-2 are the points of review 6520755155, which issue #9 lists.

| Point | Result | Evidence |
|---|---|---|
| P3-1 | Pass | By hand with the file of the review: `add x` said that the file is damaged, ended with exit code 1, and the checksum of the file stayed the same |
| P3-2 | Pass | By hand with a list file name of 230 characters: `add x` saved item 1 and left no temporary file. A test makes the save and the cleanup both fail, and the message of the save still shows |
| Commit and pull request text | Pass | Commit f5fa947 names both points, and pull request #14 closes issue #9 |

`node --test` in the project folder, on Node.js 26.15.1: 298 tests, 298 passed, 0 skipped.
On Node.js 22.24.0: 296 tests, 296 passed, before I added the test of a save through a link. That run was in a copy with no `docs/` folder, so it left out the one test there.

Not tried: a real disk on which both the save and the cleanup fail, and any run on Windows or macOS.

## From the records: T-5, PR #14 at f5fa9475808d6835f3ea6e08255461dcbc146145

- Pull request: #14 https://github.com/raunakkathuria/gurukul-try/pull/14
- Last pushed commit: f5fa9475808d6835f3ea6e08255461dcbc146145
- Test run: passed, not counted
- Red record: no red, no testFiles setting
- Review of f5fa947: P0 0, P1 0, P2 0, P3 0: https://github.com/raunakkathuria/gurukul-try/pull/14#pullrequestreview-6520873625
- Files of the step (3):
  - docs/specs/technical/list-file/README.md
  - store.js
  - test/todo.test.js
