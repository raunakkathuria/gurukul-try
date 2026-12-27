# Goal check of `todo clear --done`, by reviewer-shishya

Written 2026-12-27 11:22 UTC. The team has no product-shishya, so this is the only score.
IDs in this file: P0 is the worst level of a fault. D-one-n is a decision of the archived goal, in `.team/archive/2026-12-27-todo-tool/DECISIONS.md`. Criterion numbers are those of `.team/GOAL.md`.

**Result: green. Build the goal as it is.**

| Point | Score | Evidence |
|---|---|---|
| Clear outcome | Green | One command, and a success metric that a run on main can check. The number of tests to beat is 298: `node --test` on `main` at `2c2f3bd`, all passed. |
| Testable criteria | Green | Each of the 10 criteria can be checked from a command, the list file or the diff. |
| Fits the time box | Green | One small step in 30 minutes. My trial needed one new function in `todo.js` and no change in `store.js`. |
| Technically possible | Green | I built a trial in a temporary copy, on Node.js 26.15.1. By hand, criteria 1 to 6 gave the results that the goal asks for. With the command added to the shared list of commands in the tests, which covers criterion 7, all 330 tests passed. |
| Risks named | Green | Loss of an open item, a damaged file, a test on a real list, no undo, and two commands at once are all in the goal. |
| Follows `docs/specs/principles.md` | Not scored | The file does not exist. |
| Fits the work of others | Green | `.team/gate/repo.md` shows no open pull request. The merged ones built the parts that this command uses. |

Not tried: Node.js 22. This computer has only version 26 on its path.

## What the review will check
- An open item is the same before and after, also when it stands between done items.
- `nextNumber` does not change, so criterion 3 holds after a restart of the tool.
- With no done item, the file is not written: the test compares the inode and the time of the last change, as the test for `todo done` on a done item does.
- `clear --done` is in `COMMANDS` in `test/todo.test.js`, so the damaged and unreadable files run against it.
- The lines are printed after the save, so a failed save never says that an item went.
- `docs/specs/technical/commands/README.md` says "Only `todo list` has options." That sentence must change. `docs/specs/product.md` needs the command, and its line on a missing file must name it.
- The README gets one new line of text, and its line on a missing file stays (non-goal 4).

## Earlier decisions
D-one-2 to D-one-8 fit this goal. I record that they still hold once Guru says to build.

## Seats
Keep builder-shishya and reviewer-shishya only. The goal is one local command with no sign-in, no network and no added package, and tests can check each criterion except the README line, which the diff shows.
