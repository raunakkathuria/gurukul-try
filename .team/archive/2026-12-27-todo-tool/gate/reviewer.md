# Goal check of the to-do tool, by reviewer-shishya

Written 2026-12-27 10:34 UTC. The team has no product-shishya, so this is the only score.
IDs in this file: P0 is the worst level of a fault. Criterion numbers are those of `.team/GOAL.md`.

**Result: green, with one amber. Build the goal as it is.**

| Point | Score | Evidence |
|---|---|---|
| Clear outcome | Green | One tool, four named parts, and a success metric that counts merged pull requests and tests. |
| Testable criteria | Amber | Each of the 19 criteria can be checked from a command and its result. One case is missing: a list file that exists but cannot be read. See "The gap" below. |
| Fits the time box | Green | Four small steps in 3 hours. This is a judgement: the team has no merged step to compare with (`team status`). |
| Technically possible | Green | I ran a two-test trial on Node.js 22.24.0 and 26.15.1, and `node --test` passed on both. The trial wrote a temporary file, flushed it and renamed it over the old one. |
| Risks named | Green | Damaged file, missing file, half-finished write, tests on a real list, and two commands at once are all in the goal. |
| Follows `docs/specs/principles.md` | Not scored | The file does not exist. |
| Fits the work of others | Green | `.team/gate/repo.md` shows no open pull request, and the three merged ones changed only the README and the team's records. |

## The gap
Criterion 5 defines damaged as empty, not valid JSON, or JSON that is not a to-do list. A file with no read permission is none of these, and it is not missing. In my trial, a rename replaced such a file without an error. So a tool that treats "cannot read" as "missing" would destroy the list, which is close to a "Must never happen" line.

My answer: only a file that does not exist counts as missing. Each other read error makes the command fail and leaves the file as it was. This adds no scope, so the goal needs no change. The question to Guru says it.

## What the review will check
- An empty `TODO_FILE` must not lead a test to the real list in the home folder.
- The tests run on Node.js 22 as well as 26. This computer has only 26 installed, and the Node.js 22 download from nodejs.org works without an install.
- Each pull request shows its test count, above 0, because `node --test` also passes with no tests, and GitHub does not block a merge with failing tests.
- The README's line for the `todo` command is one that the team has run. A plain `npm link` should fail here without root (not tried).
- The four steps stay four, also when one is under the smallest step size of 300 lines. The goal fixes them, and each step builds on the one before.

## Seats
Keep builder-shishya and reviewer-shishya only. The tool has one local user, no sign-in, no network and no added package, and each criterion is a command that a test can run.
