# Design of T-1, `todo clear --done`, by reviewer-shishya

Written 2026-12-27 11:23 UTC.
IDs in this file: T-n is a task. D-one-n is a decision, and D-one-2 to D-one-8 are in `.team/archive/2026-12-27-todo-tool/DECISIONS.md`. P0 is the worst level of a finding. Criterion numbers are those of `.team/GOAL.md`.

**Answer: add one function, `clear`, to `todo.js`. Do not change `store.js`.** T-1 needs a design because it touches each "Must never happen" line of the goal.

I built this in a temporary copy, on the Node.js of this computer. With `['clear', '--done']` in `COMMANDS`, all 331 tests passed. By hand, criteria 1 to 6 gave the results that the goal asks for. Not tried: Node.js 22, and the new tests below.

## The function, in this order
1. `parse(words, ['--done'])`. Any value, or a number of options other than one, is a `UsageError`. This comes before the file is read, as in `list` (`todo.js:55`).
2. `load(file)`. When it gives `null`, fail with `Found no list file at <path>.`, as `find` does.
3. Take the items with `done`. When there are none, print `The list has no done items.` and return with no save.
4. Save `{ ...list, items: <the open items> }`. `nextNumber` stays, so criterion 3 holds.
5. Print one `Removed` line for each item, with `oneLine`, only after the save.

## How it keeps the "Must never happen" lines
| Line | Guard |
|---|---|
| It removes or changes an open item | One filter on `item.done`. `load` accepts only `true` or `false` there, and the open items are saved as they were read. |
| It changes a damaged file | `load` throws before any save. |
| A test changes a real list | Each test uses `run`, which sets a temporary home folder. |

## Tests to add
- `['clear', '--done']` in `COMMANDS`: this covers criterion 7.
- Done items between open ones, and a done item with the highest number: compare the whole file and the whole output, then add an item (criteria 1 to 3).
- No done item, and an empty list: the inode and the time of the last change stay the same (criterion 4).
- `clear`, `clear --open`, `clear --done --done`, `clear --done 2` and `clear -- --done` (criterion 5).
- No file: it fails and creates none (criterion 6).
- The usage text lists `todo clear --done` (criterion 9).
- A save that fails, such as on a read-only file: no `Removed` line.

## Text to change
- `docs/specs/technical/commands/README.md`: "Only `todo list` has options" becomes false. Add the command, and its wrong forms under "Wrong commands".
- `docs/specs/product.md`: add the command, and name it in the line on a missing list file. "It does not bring back a removed item" stays true.
- `README.md`: exactly one new line of text. Its line on a missing file stays as it is.

## Main risk
There is no undo, so a wrong filter loses items. The test with done items between open ones guards this.

## Rejected
- A call of `remove` for each item: a stop between two saves leaves half of the done items, and the file is read and written many times.
- A shared helper for "load or fail", for `find` and `clear`: it saves one line in two places. Not a finding if builder-shishya adds it.

## Answer to the plan in T-1.md
Written 2026-12-27 11:24 UTC.

**The plan is right. Build it.** I read the plan, the tests in 4c28f1e and the changes in the project folder that are not committed yet. I did not run the tests on those changes: the review of the pull request does that.

- Steps 1 to 3 follow the design above: the check of the words, the load, one save, then the output.
- The tests cover criteria 1 to 7 and 9, and a save that fails. Criterion 8 needs only the diff.
- Step 4, `openList()`: leave it out. It saves one line in two places, and the code in the folder now does not have it. Then take step 4 and `find` out of `T-1.md`, so that the plan matches the code. This is not a condition: with `openList()` the plan is also correct.
- Step 5: the README has one new line of text, as criterion 8 asks.
