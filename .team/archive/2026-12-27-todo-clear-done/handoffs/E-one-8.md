Recommended: A. The pull request merged about 5 minutes after you approved the goal, the command removes only done items on main, and all 345 tests pass.

## Name
todo-clear-done

## Option A
Accept the goal.

## Option B
Not right yet: write what must change, and the team adds one step for it.

## Details
Open: .team/gate/done.md
# The goal is done: `todo clear --done` removes all done items with one command

Written 2026-12-27 11:27 UTC by builder-shishya.
IDs in this file: T-1 is the task of the board. Criterion numbers are those of `.team/GOAL.md`.

**Result: the success metric is met.** The pull request merged about 5 minutes after you approved the goal, inside the time box of 30 minutes. On `main` after the merge, the command removes each done item and no open item, and all tests pass.

## Success metric
You approved the goal at 11:22 UTC on 2026-12-27. For this check, I used fresh copies of `main` from before and after the merge, on Node.js 26.15.1.

| What the metric asks | Result | Evidence |
|---|---|---|
| One pull request is merged inside the time box | Met | https://github.com/raunakkathuria/gurukul-try/pull/18 merged at 11:26 UTC. `main` is then at 98a4eb7 |
| The command removes each done item and no open item | Met | With items 1 and 3 open, and 2 and 4 done, it printed `Removed 2. call Sam` and `Removed 4. call Kim`. The list then showed items 1 and 3, both open |
| `node --test` passes with more tests than before | Met | 298 tests before and 345 after. None failed, and none was skipped |

## Acceptance criteria
| Criteria | Result | Evidence |
|---|---|---|
| 1 to 7, and 9 | Met | Tests in `test/todo.test.js`, and a check by hand of each one in `.team/qa/T-1/report.md` |
| 8 | Met | The diff of `README.md` adds one line of text and one blank line, and removes none |
| 10 | Met | The run above. Each test sets a temporary home folder, and the real home folder has no `.todo.json` after the runs |

## What to know before you accept
- reviewer-shishya checked the code only after the merge, because the team skips the code review of a small pull request. It read the whole diff, ran all 345 tests on `main`, and found nothing to fix. Its report is `.team/handoffs/T-1-review.md`.
- The command asks no question, and a person cannot undo it. The goal asks for this, and the README says it.
- The README line about a missing list file does not name the new command, as the goal says. The command itself says that it found no file.
- The tool was not tried on Windows or macOS.
- Issue https://github.com/raunakkathuria/gurukul-try/issues/16 is still open.

## Try it
```sh
git clone https://github.com/raunakkathuria/gurukul-try.git
cd gurukul-try
export TODO_FILE=/tmp/my-list.json
node todo.js add buy milk
node todo.js done 1
node todo.js clear --done
```

## Cost and minutes per step

From `team cost --close`: LOG.md for the minutes, each tool's own records for the cost, since the goal's start.

| Step | Tasks | Minutes |
| --- | --- | --- |
| #18 | T-1 | 4 |

| Seat | Tool | Calls | Cost | Credits | Tokens |
| --- | --- | --- | --- | --- | --- |
| builder | Claude | 29 | $1.39 | - | 1442563 |
| idea-researcher | Claude | 12 | $1.03 | - | 813580 |
| reviewer | Claude | 20 | $0.97 | - | 755362 |
| idea-product | Claude | 20 | $0.75 | - | 891821 |
| idea-advocate | Claude | 9 | $0.47 | - | 320787 |

| Tool | Seats | Calls | Cost | Credits | Tokens |
| --- | --- | --- | --- | --- | --- |
| Claude | 5 | 90 | $4.61 | - | 4224113 |

This goal: 1 delivered step, per step 90 calls, $4.61 of priced cost (no cost here is a bill).
10 Nov, per delivered step: gurukul 281 calls ($32), brain 370 calls ($27), cashier 877 calls ($77), champion 3,183 calls ($261).
Smallest step size for the next goal: 300 lines of code. The team's records have 4 merged steps with their lines and minutes. With fewer than 30 steps of two sizes, the size is 300 lines of code.

## Where the goal's time went

From `team cost --close`: only the lines of LOG.md. Landed is time on a commit that landed, not landed on one that did not, and before is time before the first line that names a commit.
The window is from 2026-12-27 11:22, the goal's start, to 2026-12-27 11:26, its newest DONE line.

| Row | Total | Landed | Not landed | Before the first commit |
|---|---|---|---|---|
| Clock | 0h04 | 0h01 | 0h02 | 0h01 |
| Reviewed steps | 0 | 0 | 0 | - |
| Test runs | 2, 0h00 | 1, 0h00 | 1, 0h00 | - |
| Condition check | 0h00 | 0h00 | 0h00 | - |
| Review rounds | 0 | 0 | 0 | - |
| Questions open | 1, 0h00 | 0h00 | 0h00 | 0h00 |
| Quiet time | 0, 0h00 | 0h00 | 0h00 | 0h00 |

### Review rounds of each step

A round is one reviewed commit of the step. The marks count the P0 and P1 points of its later reviews: no mark is a P0 or P1 with none.

No step has a review in the window.

## Acts of a person since the approval

From `team cost --close`: each press on the Gurukul page, and each command that a person ran outside a seat, after the line where Guru first approved the goal.

0 acts of a person since 2026-12-27 11:22.

## This goal next to the goal before it

From `team cost --close`. One method counts both goals, from LOG.md, git, GitHub and the Claude Code transcripts.

| Row | open goal | 2026-12-27-todo-tool |
| --- | --- | --- |
| Cost of the Claude Code seats | $4.61 | $11.44 |
| Calls over 200,000 tokens | 0.0% | 0.0% |
| Calls that the guard refused | 2.4% | 3.9% |
| Calls with no tool | 10.0% | 7.6% |
| Text loaded again, as the cache was lost | 0.0% | 0.0% |
| Work done again: fix rounds | 0.0% | 0.0% |
| Builders: work that a command could do | 32.9% | 33.7% |
| Helpers of a seat (subagents) | 0.0% | 0.0% |
| Code that the seats read | $0.44, 10% | $0.81, 7% |
| Text that an earlier session of the same seat had read | $0.26, 6% | $1.72, 15% |
| Team records | $1.77, 38% | $3.01, 26% |
| Comments in the code that was read | $0.09, 2% | $0.12, 1% |
| The same lines read twice in one session | $0.21, 4% | $0.36, 3% |
| Lines of lessons | $0.00, 0% | $0.00, 0% |
| New output | $1.14, 25% | $3.76, 33% |
| Role, tools and system text | $0.47, 10% | $1.44, 13% |
| Reviewer: First review of a pull request | $0.00, 0%. Over 300,000 tokens: 0 calls, $0.00 | $1.60, 42%. Over 300,000 tokens: 0 calls, $0.00 |
| Reviewer: Later review | $0.00, 0%. Over 300,000 tokens: 0 calls, $0.00 | $0.00, 0%. Over 300,000 tokens: 0 calls, $0.00 |
| Reviewer: Plan or decision | $0.24, 24%. Over 300,000 tokens: 0 calls, $0.00 | $0.28, 7%. Over 300,000 tokens: 0 calls, $0.00 |
| Reviewer: Goal check, messages and questions | $0.74, 76%. Over 300,000 tokens: 0 calls, $0.00 | $1.91, 50%. Over 300,000 tokens: 0 calls, $0.00 |
| A command could do: Look for the state of a run, a review or a commit | Builders $0.03, 1 calls. Reviewer $0.00, 0 calls | Builders $0.04, 1 calls. Reviewer $0.00, 0 calls |
| A command could do: Write or move notes, the report or the reply | Builders $0.18, 4 calls. Reviewer $0.00, 0 calls | Builders $0.41, 8 calls. Reviewer $0.00, 0 calls |
| A command could do: Commit, push, worktree, pull request | Builders $0.13, 3 calls. Reviewer $0.00, 0 calls | Builders $0.83, 12 calls. Reviewer $0.00, 0 calls |
| A command could do: Find where a rule or a name is used | Builders $0.00, 0 calls. Reviewer $0.00, 0 calls | Builders $0.00, 0 calls. Reviewer $0.00, 0 calls |
| A command could do: Run tests | Builders $0.11, 2 calls. Reviewer $0.05, 1 calls | Builders $0.64, 9 calls. Reviewer $0.02, 1 calls |
| A command could do: Tell a seat, set a status, take a task | Builders $0.01, 1 calls. Reviewer $0.01, 1 calls | Builders $0.03, 1 calls. Reviewer $0.00, 0 calls |
| A command could do: All | Builders $0.46, 33%. Reviewer $0.06, 6% | Builders $1.95, 34%. Reviewer $0.02, 1% |
| Merged steps | 1, $1.46 | 5, $7.84 |
| Cost for each 100 changed lines | $1.47 | $0.68 |
| Steps under 500 lines | 1, $1.46 each, $1.47 for each 100 lines | 4, $1.25 each, $0.87 for each 100 lines |
| Steps 500 to 1,199 lines | 0 | 1, $2.84 each, $0.49 for each 100 lines |
| Steps 1,200 lines or more | 0 | 0 |
| Cost for each 100 lines of code, with no tests and no documents | $6.62 | $2.77 |
| Lines of code | 22 | 283 |
| Lines of tests | 60 | 582 |
| Serious points on lines that an earlier step of the goal merged | 0 | 0 |
| From the approval to the last merge | 5 minutes | 32 minutes |
| Time of builder | AI 2 min (45%), commands 1 min (31%), idle or waiting 1 min (23%) | AI 12 min (38%), commands 8 min (25%), idle or waiting 12 min (37%) |
| Time of reviewer | AI 1 min (29%), commands 0 min (8%), idle or waiting 3 min (63%) | AI 7 min (22%), commands 2 min (7%), idle or waiting 23 min (71%) |
| Test runs | 2, 0 minutes. 1 failed | 8, 1 minutes. 3 failed |
| Test runs of commits that did not land | 1, 0 minutes | 3, 0 minutes |
| Builders with the 5-minute cache, not the 1-hour one | 20.6% less | 18.2% less |

The cost has no Saathi and no seat on another tool. The price of a text is its load, plus its share of each later call of its session. The rows of texts overlap, so they do not add up. The job of the reviewer and the work that a command could do come from words, so they are rough.

| Goal | Step | Tasks | Cost | Lines | Guess of the code | Code | Tests | Rounds |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| open goal | #18 | T-1 | $1.46 | 99 | 20 | 22 | 60 | 0 |
| 2026-12-27-todo-tool | #8 | T-1 | $2.84 | 583 | 120 | 141 | 302 | 1 |
| 2026-12-27-todo-tool | #11 | T-2 | $1.35 | 156 | 60 | 36 | 100 | 1 |
| 2026-12-27-todo-tool | #12 | T-3 | $1.46 | 219 | 50 | 71 | 114 | 1 |
| 2026-12-27-todo-tool | #13 | T-4 | $1.09 | 91 | 0 | 0 | 0 | 0 |
| 2026-12-27-todo-tool | #14 | T-5 | $1.10 | 106 | 40 | 35 | 66 | 1 |


## Costs that came back

From `team cost --close`. A row is clearly worse when at most 1 of 100 splits of the transcripts or steps of both goals rises as much, and it is at least 1.5 times the goal before. The cost for each 100 lines of code is also worse above $6.52 in a goal of 10 merged steps or more. The goal-done note names each row below.

None.
Too few to test: Cost for each 100 lines of code, with no tests and no documents.

## Default until the answer
None, only Guru can answer this.
