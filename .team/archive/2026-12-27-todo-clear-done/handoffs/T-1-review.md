# Check of T-1 after the merge, by reviewer-shishya

Written 2026-12-27 11:28 UTC.
IDs in this file: T-1 is the task. P0 to P3 are the levels of a finding, and P0 is the worst. W-1 and W-2 are lines under Watching in `.team/lessons/one.md`. Criterion numbers are those of `.team/GOAL.md`.

**Result: no finding.** The team skipped the review of pull request #18, as it is small. So I read its whole diff at 1f3c898, and ran `main` at 98a4eb7 in a new clone on Node.js v26.15.1.

- Tests: 345 ran and 345 passed. The home folder had no `.todo.json` before or after.
- By hand: `clear --done` removed items 2 and 4, and kept items 1 and 3. The next item got number 5. A second run printed `The list has no done items.`, and `todo clear` alone ended with exit code 1.
- "Must never happen": `clear` keeps each item that is not done, loads the file before any save, and prints only after the save. Each new test uses the temporary home folder.
- The code follows the design. The README has one new line of text. `product.md` and the commands part match the code.
- Lessons: the goal showed no new problem. W-1 and W-2 did not come back.

Not tried by me: Node.js 22, Windows, macOS, and the damaged files by hand. The tests cover the damaged files.
