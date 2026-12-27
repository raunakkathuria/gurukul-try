# T-4: report of builder-shishya

Written 2026-12-27 10:57 UTC. The team has no qa-shishya, so the builder checked each criterion.
IDs in this file: T-n is a task. Criterion numbers are those of `.team/GOAL.md`.

I followed the README in temporary copies, with a temporary home folder and npm folder, on Node.js 26.15.1 and 22.24.0.

| Criterion | Result | Evidence |
|---|---|---|
| Criterion 16 | Pass | A script ran the 9 example commands in order and compared the output with the README: 0 differences on each version, apart from the made-up home folder |
| Criterion 17 | Pass | `git clone` and `node todo.js list` ran from GitHub. In a copy, `npm link` gave a `todo` command that ran in another folder. The uninstall line removed it. The alias ran too, from a folder with a space in its path |
| Criterion 18 | Pass | The README has each point. By hand with a missing file: `list` created nothing, and `done` and `remove` failed. With an empty file: `add`, `list`, `done` and `remove` failed, named the file and left 0 bytes. After a move of that file, `add` started a new list |

`node --test` in the project folder: 270 tests, 270 passed, 0 skipped.

Not tried: a computer where `npm link` fails with `EACCES`, two commands at the same moment, and any run on Windows or macOS.

## Second check, 2026-12-27 10:59 UTC

After a context clear, I repeated the main checks in a new clone at 26dafe6, on Node.js 26.15.1 only.

- Criterion 16: 9 commands, 0 differences.
- Criterion 17: `node todo.js list`, `npm link`, the `todo` command and the uninstall line worked. The clone was a local one. I did not repeat the alias or Node.js 22.
- Criterion 18: with a missing file, `list` created nothing, and `done` and `remove` failed. With an empty file, `add`, `list`, `list --open`, `done` and `remove` failed, and the file kept 0 bytes.
- `node --test` in the clone: 270 tests, 270 passed, 0 skipped. The recorded run of 26dafe6 has the same count.

## From the records: T-4, PR #13 at 26dafe6c2e084528a5973752d58cd516fa1b64aa

- Pull request: #13 https://github.com/raunakkathuria/gurukul-try/pull/13
- Last pushed commit: 26dafe6c2e084528a5973752d58cd516fa1b64aa
- Test run: passed, not counted
- Red record: none needed
- Review of 26dafe6: none, as the pull request is small
- Files of the step (2):
  - README.md
  - docs/specs/product.md
