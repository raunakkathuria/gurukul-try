Recommended: A. The four pull requests merged in the order A to D, 24 minutes after you approved the goal, and the tests pass on main after each merge.

## Name
todo-tool

## Option A
Accept the goal.

## Option B
Not right yet: write what must change, and the team adds one step for it.

## Details
Open: .team/gate/done.md
# The goal is done: the to-do list tool, built in four steps

Written 2026-12-27 11:08 UTC by builder-shishya.
IDs in this file: T-n is a task of the board, P0 is the worst level of a review finding and P3 is the smallest. Criterion numbers are those of `.team/GOAL.md`.

**Result: the success metric is met.** The four pull requests merged in the order A, B, C, D. The last one merged 24 minutes after you approved the goal, inside the time box of 3 hours. The tests pass on `main` after each merge.

## Success metric
You approved the goal at 10:35 UTC on 2026-12-27. For this check, I ran `node --test` again on a copy of `main` as it was after each merge, on Node.js 26.15.1.

| Order | Part | Pull request | Merged (UTC) | `main` after it | Tests | Failed | Skipped |
|---|---|---|---|---|---|---|---|
| 1 | A: add and list | https://github.com/raunakkathuria/gurukul-try/pull/8 | 10:43 | b40f599 | 76 | 0 | 0 |
| 2 | B: done and remove | https://github.com/raunakkathuria/gurukul-try/pull/11 | 10:49 | bb844db | 185 | 0 | 0 |
| 3 | C: filters and wrong commands | https://github.com/raunakkathuria/gurukul-try/pull/12 | 10:55 | a323181 | 270 | 0 | 0 |
| 4 | D: README | https://github.com/raunakkathuria/gurukul-try/pull/13 | 10:59 | ad36e59 | 270 | 0 | 0 |
| 5 | Fixes from the review | https://github.com/raunakkathuria/gurukul-try/pull/14 | 11:06 | 4304198 | 298 | 0 | 0 |

The fifth pull request is an addition to the four steps. It fixes the two small points that the review of Part A found. The newest `main` also passes all 298 tests on Node.js 22.24.0.

## Acceptance criteria
| Criteria | Result | Evidence |
|---|---|---|
| 1 to 15 | Met | Tests in `test/todo.test.js`, and the reports in `.team/qa/T-1/`, `T-2/` and `T-3/` |
| 16 to 18 | Met | The report in `.team/qa/T-4/`. On the newest `main`, I ran the 9 README examples again: 0 differences |
| 19 | Met | Each test sets the home folder and `TODO_FILE` to a temporary folder. After all runs, the real home folder has no `.todo.json` |

## Review findings
The reviews of the five pull requests found no P0, P1 or P2, and two P3 points. Both are fixed, and https://github.com/raunakkathuria/gurukul-try/issues/9 is closed.

- A list file with the same key twice lost items with no message. The tool now says that the file is damaged and leaves it as it was.
- A failed cleanup hid the real error behind a stack trace. The message now says why the save failed.

## What to know before you accept
- Two commands at the same moment can still lose a change with no message. The goal leaves this out, and the README says it.
- The tool was not tried on Windows or macOS.
- GitHub runs no tests on a pull request, as the goal says. The team ran them for each step.
- Pull request #10, a small greeting function, merged between Parts A and B. It belongs to issue #6, not to this goal.

## Try it
```sh
git clone https://github.com/raunakkathuria/gurukul-try.git
cd gurukul-try
export TODO_FILE=/tmp/my-list.json
node todo.js add buy milk
node todo.js list
```

## Cost and minutes per step

From `team cost --close`: LOG.md for the minutes, each tool's own records for the cost, since the goal's start.

| Step | Tasks | Minutes |
| --- | --- | --- |
| #8 | T-1 | 8 |
| #11 | T-2 | 5 |
| #12 | T-3 | 6 |
| #13 | T-4 | 3 |
| #14 | T-5 | 6 |

| Seat | Tool | Calls | Cost | Credits | Tokens |
| --- | --- | --- | --- | --- | --- |
| builder | Claude | 102 | $5.72 | - | 5179302 |
| reviewer | Claude | 62 | $3.45 | - | 2610534 |
| idea-researcher | Claude | 9 | $0.71 | - | 426984 |
| idea-product | Claude | 15 | $0.65 | - | 514406 |
| idea-advocate | Claude | 11 | $0.49 | - | 351213 |

| Tool | Seats | Calls | Cost | Credits | Tokens |
| --- | --- | --- | --- | --- | --- |
| Claude | 5 | 199 | $11.01 | - | 9082439 |

This goal: 5 delivered steps, per step 40 calls, $2.20 of priced cost (no cost here is a bill).
10 Nov, per delivered step: gurukul 281 calls ($32), brain 370 calls ($27), cashier 877 calls ($77), champion 3,183 calls ($261).
Smallest step size for the next goal: 300 lines of code. The team's records have 4 merged steps with their lines and minutes. With fewer than 30 steps of two sizes, the size is 300 lines of code.

## Where the goal's time went

From `team cost --close`: only the lines of LOG.md. Landed is time on a commit that landed, not landed on one that did not, and before is time before the first line that names a commit.
The window is from 2026-12-27 10:35, the goal's start, to 2026-12-27 11:06, its newest DONE line.

| Row | Total | Landed | Not landed | Before the first commit |
|---|---|---|---|---|
| Clock | 0h31 | 0h21 | 0h07 | 0h03 |
| Reviewed steps | 4 | 4 | 0 | - |
| Test runs | 8, 0h01 | 5, 0h01 | 3, 0h00 | - |
| Condition check | 0h00 | 0h00 | 0h00 | - |
| Review rounds | 4 | 4 | 0 | - |
| Questions open | 0, 0h00 | 0h00 | 0h00 | 0h00 |
| Quiet time | 0, 0h00 | 0h00 | 0h00 | 0h00 |

### Review rounds of each step

A round is one reviewed commit of the step. The marks count the P0 and P1 points of its later reviews: no mark is a P0 or P1 with none.

| Step | Rounds | Listed again | Changed line | Listed case | Outside the bar | No mark |
|---|---|---|---|---|---|---|
| PR #8 | 1 | 0 | 0 | 0 | 0 | 0 |
| PR #11 | 1 | 0 | 0 | 0 | 0 | 0 |
| PR #12 | 1 | 0 | 0 | 0 | 0 | 0 |
| PR #14 | 1 | 0 | 0 | 0 | 0 | 0 |

## Acts of a person since the approval

From `team cost --close`: each press on the Gurukul page, and each command that a person ran outside a seat, after the line where Guru first approved the goal.

0 acts of a person since 2026-12-27 10:35.

## This goal next to the goal before it

From `team cost --close`. One method counts both goals, from LOG.md, git, GitHub and the Claude Code transcripts.

| Row | open goal |
| --- | --- |
| Cost of the Claude Code seats | $11.01 |
| Calls over 200,000 tokens | 0.0% |
| Calls that the guard refused | 4.1% |
| Calls with no tool | 7.4% |
| Text loaded again, as the cache was lost | 0.0% |
| Work done again: fix rounds | 0.0% |
| Builders: work that a command could do | 34.2% |
| Helpers of a seat (subagents) | 0.0% |
| Code that the seats read | $0.76, 7% |
| Text that an earlier session of the same seat had read | $1.62, 15% |
| Team records | $2.84, 26% |
| Comments in the code that was read | $0.12, 1% |
| The same lines read twice in one session | $0.35, 3% |
| Lines of lessons | $0.00, 0% |
| New output | $3.66, 33% |
| Role, tools and system text | $1.40, 13% |
| Reviewer: First review of a pull request | $1.60, 46%. Over 300,000 tokens: 0 calls, $0.00 |
| Reviewer: Later review | $0.00, 0%. Over 300,000 tokens: 0 calls, $0.00 |
| Reviewer: Plan or decision | $0.28, 8%. Over 300,000 tokens: 0 calls, $0.00 |
| Reviewer: Goal check, messages and questions | $1.56, 45%. Over 300,000 tokens: 0 calls, $0.00 |
| A command could do: Look for the state of a run, a review or a commit | Builders $0.04, 1 calls. Reviewer $0.00, 0 calls |
| A command could do: Write or move notes, the report or the reply | Builders $0.41, 8 calls. Reviewer $0.00, 0 calls |
| A command could do: Commit, push, worktree, pull request | Builders $0.83, 12 calls. Reviewer $0.00, 0 calls |
| A command could do: Find where a rule or a name is used | Builders $0.00, 0 calls. Reviewer $0.00, 0 calls |
| A command could do: Run tests | Builders $0.64, 9 calls. Reviewer $0.00, 0 calls |
| A command could do: Tell a seat, set a status, take a task | Builders $0.03, 1 calls. Reviewer $0.00, 0 calls |
| A command could do: All | Builders $1.95, 34%. Reviewer $0.00, 0% |
| Merged steps | 5, $7.84 |
| Cost for each 100 changed lines | $0.68 |
| Steps under 500 lines | 4, $1.25 each, $0.87 for each 100 lines |
| Steps 500 to 1,199 lines | 1, $2.84 each, $0.49 for each 100 lines |
| Steps 1,200 lines or more | 0 |
| Cost for each 100 lines of code, with no tests and no documents | $2.77 |
| Lines of code | 283 |
| Lines of tests | 582 |
| Serious points on lines that an earlier step of the goal merged | 0 |
| From the approval to the last merge | 32 minutes |
| Time of builder | AI 12 min (38%), commands 8 min (25%), idle or waiting 12 min (37%) |
| Time of reviewer | AI 7 min (22%), commands 2 min (7%), idle or waiting 23 min (71%) |
| Test runs | 8, 1 minutes. 3 failed |
| Test runs of commits that did not land | 3, 0 minutes |
| Builders with the 5-minute cache, not the 1-hour one | 18.3% less |

The cost has no Saathi and no seat on another tool. The price of a text is its load, plus its share of each later call of its session. The rows of texts overlap, so they do not add up. The job of the reviewer and the work that a command could do come from words, so they are rough.

| Goal | Step | Tasks | Cost | Lines | Guess of the code | Code | Tests | Rounds |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| open goal | #8 | T-1 | $2.84 | 583 | 120 | 141 | 302 | 1 |
| open goal | #11 | T-2 | $1.35 | 156 | 60 | 36 | 100 | 1 |
| open goal | #12 | T-3 | $1.46 | 219 | 50 | 71 | 114 | 1 |
| open goal | #13 | T-4 | $1.09 | 91 | 0 | 0 | 0 | 0 |
| open goal | #14 | T-5 | $1.10 | 106 | 40 | 35 | 66 | 1 |


## Costs that came back

From `team cost --close`. A row is clearly worse when at most 1 of 100 splits of the transcripts or steps of both goals rises as much, and it is at least 1.5 times the goal before. The cost for each 100 lines of code is also worse above $6.52 in a goal of 10 merged steps or more. The goal-done note names each row below.

No row is compared: the record has no goal before this one.
None.

## Default until the answer
None, only Guru can answer this.
