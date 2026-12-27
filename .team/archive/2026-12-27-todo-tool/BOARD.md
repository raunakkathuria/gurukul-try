# BOARD (product-shishya owns it; other shishyas change only the status of their own task)

A command writes each row and each part of a row that a gate reads: `team task add` writes a new row, and `team task T-n` with the same flags changes a part (`team task add --help`). Set a status with `team task T-n STATUS`, not by hand. `team take` sets DOING, and `team done` sets DONE: team watch runs it once a step's checks pass. Other words, such as the words of a title, change by hand.

Status: TODO | DOING | REVIEW | QA | DONE | BLOCKED (E-n)

When only Guru can do a step of a task, its seat writes a line of its own in the task's handoff
with `team task T-n --guru-step "<step>"`, such as `Waits for the Guru: add the shop key in GitHub`. The page then shows that the task needs
Guru, and no seat gets a reminder for it. Guru presses Done on the page when the step is done, and
the line no longer counts. A step that opens an issue or writes a comment on GitHub gets a Send
button when it is one command in backticks, such as
`gh issue create --title "The total is wrong" --body "The cart adds the tax twice."`. It may name
`--repo` and `--label` too. Its words in quotes hold no $, backtick, \ or !.

Each task ID is T-1, T-2 and so on. `team watch` and the Gurukul page read only the rows that
start with `| T-`. Step is the task's step, such as S-3. A step is one row and one pull request:
`team take` refuses a task while another row of its step has started, or a TODO row of its step that
does not wait itself is above it. Task is a short title
that a person with no technical knowledge can read. The details go in the board notes. Owner
is the seat of the task. A new builder task has `builder`, with no number, so the first free
builder takes it with `team take`. A task that only Guru does has the Owner `Guru`: Done on the page
closes it, and no seat gets a reminder for it. The title of the last check starts with "Final", such as "Final check":
no reminder names it while another task is open. A task that waits for another task has the
note `after T-n` in its status, such as `TODO (after T-23)`. No reminder names it until T-n has ended.
A task that waits for the merge of #N, when the records cannot show it, gets the note `after #N`, such
as `TODO (after #610)`: `team task T-n TODO "after #N"`. No reminder names it until that merge.

The last cell of a row ends with the criteria of the task, such as "Criterion 9a." or "Criteria 22
and 23.". A goal part, a "Part X:" heading of the goal, can take one or more steps.

| ID | Step | Task | Owner | Status | Acceptance criteria |
|----|------|------|-------|--------|---------------------|
| T-1 | S-1 | Add items to the list and show them (needs design) | builder | DONE | Part A. Criteria 1, 2, 3, 4, 5, 6 and 19. |
| T-2 | S-2 | Mark an item as done, and remove an item (needs design) | builder | DONE (after T-1) | Part B. Criteria 5, 7, 8, 9, 10, 11, 12 and 19. |
| T-3 | S-3 | Show only open or done items, and help after a wrong command (needs design) | builder | DONE (after T-2) | Part C. Criteria 5, 13, 14, 15 and 19. |
| T-4 | S-4 | Explain in the README how to use the tool | builder | DONE (after T-3) | Part D. Criteria 16, 17 and 18. |
| T-5 | S-5 | Fix: A list file with the same key twice loses items with no message and A cleanup that fails hides the real error behind a stack trace | builder | DONE | Given the open points of https://github.com/raunakkathuria/gurukul-try/issues/9 (6520755155 P3-1, 6520755155 P3-2), then one step ends each one. It fixes each P2 point, and fixes or answers each P3 point. A commit names each point that it fixes, such as "6219249228 P2-1", and an answer says "6219249228 P3-2 answered: <why no fix helps>". Its pull request says "Closes https://github.com/raunakkathuria/gurukul-try/issues/9". |

## Step sizes

Sizes are lines of code, as the size limit counts them. `team status` gives the team's smallest step
size. A step that is expected to be under it joins another step of its module, unless no step of its
module is left, or another step must build on it first. The size is the guess before the build, and it
stays: the closing cost table counts the built size.

| Step | Size | Why a small step stays small |
|------|------|------------------------------|
| S-1 | 120 | The goal fixes four steps, one for each part, and S-2 builds on this one. |
| S-2 | 60 | The goal fixes four steps, and S-3 builds on this one. |
| S-3 | 50 | The goal fixes four steps, and no other step is left in this module but the README. |
| S-4 | 0 | The goal fixes four steps. This one changes only documents, which do not count. |
| S-5 | 40 | It ends the last two open points of issue #9, and no other step is left to join. |
