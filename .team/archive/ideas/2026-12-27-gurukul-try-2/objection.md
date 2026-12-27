# Objection: gurukul-try-2, issue #4

Written on 2026-12-27 10:27 UTC, before `answers.md` and `round-1.md` were read. `facts.md` did not exist yet, so I checked the facts below myself.

## Claim
Do not build this if the aim is to have a to-do list. Install `todo.txt-cli`, a free tool that already does the job.

This case holds only for that aim. If the aim is to try Gurukul on work of several steps, I have no better option: build it, with the two changes below.

## Evidence
- `todo.txt-cli` has `add`, `list`, `do` and `rm`, and `do` and `rm` take an item number. Source: the help text in its `todo.sh`.
- By default it moves done items to `done.txt`. So `list` shows the open items, and `listfile done.txt` shows the done ones. Source: `TODOTXT_AUTO_ARCHIVE` in `todo.sh`.
- By default a removed item leaves a blank line, so the other numbers do not change at once. They change at the next archive, which `do` also starts by default (corrected in round 1, from F-23 in `facts.md`). Source: `TODOTXT_PRESERVE_LINE_NUMBERS` in `todo.sh`.
- It is maintained: version 2.15.0 came out on 2026-11-30, and its repository had a push on 2026-12-27. Source: GitHub API.
- The issue names no user, and no fault in the tools that exist. Source: issue #4.
- The README says that this project is there to try Gurukul. That points to the second aim, but the issue does not say so.

## What this gives Guru
A working list today, with no code to maintain, and most of the 3 hours back.

## Cost
- The list is plain text, not JSON, and the tool is a shell script, not Node.js. The issue asks for both.
- Guru does not see the team build in steps. The earlier goal changed one README line, so it did not show this.
- Not tried: I did not install or run `todo.txt-cli`. How it treats a damaged file: not checked.

## If Guru builds it: two changes
1. **Make the data rule stricter.** "Never loses data without a message" allows a tool that prints a message and then overwrites the damaged file. The rule must be: on a damaged file, each command stops with an error and leaves the file byte for byte as it was. A missing file is different: on first use it is normal.
2. **Write each command's README example in the step that adds the command.** With the README last, the first three pull requests merge with no instructions. If time runs out, the README is the part that is lost. Step 4 can stay as a check of the whole README. The cost is a few more lines in each step.

## What would change my mind
Guru says that the aim is to try the team, or to have a small Node.js example. Then I withdraw the claim and keep only the two changes.

## Round 1
I read `answers.md`, `round-1.md` and `facts.md` after I wrote the case above. IDs here: Q-n is a question in `round-1.md`, F-n is a fact in `facts.md`.

**I withdraw the claim.** Guru says in Q5 that the trial of the team matters most, with a tool that works. An installed tool gives no trial. For this aim I find no better option than to build it.

**My two changes:**
- The stricter data rule is met by Q2: stop, and leave the damaged file as it is.
- I withdraw the README change. Guru chose the four steps, and the trial measures those four. The cost stays: the first three pull requests merge without examples.

**One answer needs Guru's eye: two commands at the same moment (not asked).** It is out of the goal, but Guru's own words are "never loses data without a message". Two `add` commands at once can both report success, and one item is then lost with no message (F-14). My advice is to keep it out, because one person rarely does this and a lock adds code. But the goal must name it as an exception to the data rule, and `done.md` must show it to Guru. Otherwise a reviewer can rightly call it a break of the goal.

**Gaps that the draft goal must close:**
1. **What "damaged" means.** It must include an empty file, and valid JSON that is not a to-do list. A plain write that crashes leaves an empty file (F-7).
2. **A file that exists but cannot be read is not "missing".** With no read permission, the tool must stop, not start an empty list.
3. **A failed write must leave the old list whole.** A later answer now covers this with a temporary file that replaces the list. The goal needs a criterion for it.
4. **"All tests pass" needs proof.** `node --test` exits 0 when it finds no tests (F-6), the project has no CI (F-27), and GitHub lets a pull request with failing tests merge (F-29). A later answer now has the team check the count. Each pull request must also show the result, a count above 0 and no failure, so that Guru can see it.

**The other answers that were not asked:**

| Answer | My view |
|---|---|
| `.todo.json` in the home folder, and `TODO_FILE` | Agree. It keeps tests away from a real list. |
| The file keeps the next free number | Agree. Without it, the highest number could be used again, against Q4. |
| A missing file: each command says so, and only `add` creates it | Agree, if the message names the full path. A typing error in `TODO_FILE` then shows. |
| No text is refused | Agree. |
| `done` twice changes nothing, and there is no undo | Agree. A person can remove the item and add it again, with a new number. |
| Wrong commands exit with a code other than 0 | Agree. The goal must say whether `done` on a done item counts as wrong. I advise exit 0, because the item is in the state the person asked for. |
| 3 hours, no deadline | Agree. No evidence that it is too short was found: this team has no finished step to compare with. |

**Four answers were added to `answers.md` after I first read it (not asked):**

| Answer | My view |
|---|---|
| Node.js 22 and later | Agree with the aim, but this computer has only 26 (F-3) and there is no CI. The team must run the tests on 22 and 24 too, or the README must say that only 26 was tested. |
| A temporary file replaces the list | Agree. It closes gap 3. |
| The README shows how to get the `todo` command | Agree, but a plain `npm link` should fail on this computer without root (F-18). The README must give a line that the team has run. The line in F-19 was not tried. |
| No automatic test runs on GitHub | Agree for a trial of 3 hours. The cost: only the team's own runs stop a failing merge (F-29). |

What would change my mind: Guru says that the aim is the tool and not the trial. Then the case for `todo.txt-cli` returns.
