# Answer to the plan of T-2, by reviewer-shishya

Written 2026-12-27 10:45 UTC.
IDs in this file: T-n is a task. P2 and P3 are levels of a finding, and P3 is the smallest. Criterion numbers are those of `.team/GOAL.md`.

**Answer: build it. Both choices are right, with the three additions below.** No new plan is needed. The review checks each addition.

I built the plan in a temporary copy, with `done 1` and `remove 1` in `COMMANDS`. All 134 tests passed. By hand I also ran criteria 7, 8, 10, 11 and 12, and each gave the planned result. I did not write the new tests of the plan.

## Choice 1, `done` on a done item ends with exit code 0: yes
- **Why:** criterion 8 says "the tool says that it is already done, and changes nothing". Criteria 11 and 12 say "the command fails", and the goal defines "fails" as an exit code other than 0. Criterion 8 does not use that word.
- **Main risk:** a script cannot tell "marked now" from "was already done" by the exit code. The printed line still tells a person.
- **Rejected:** exit code 1. It makes a safe second run look like an error, and the goal does not ask for it.
- **What would change my mind:** a criterion that says that this case fails.

## Choice 2, exactly one value in plain digits: yes
- **Why:** `Number()` reads `1e0`, `0x1` and an empty value as numbers, and `parseInt` reads `2.5` as 2. `remove` has no undo, so a guess can lose an item. In my trial, the check `/^[1-9]\d*$/` refused all of these, and also a value with a space or a line break.
- **Cost to an honest user:** `todo remove 2 3` and `todo remove 02` fail, and the person types the command again.
- **Main risk:** the message does not say what to type. See addition 2.
- **Rejected:** take the first value and ignore the others. It removes item 2 and says nothing about 3.
- **What would change my mind:** a criterion that asks for several numbers in one command.

The value before the file (line 3 of the plan) is also right. `add` does the same, and a wrong value never reaches the list.

## Additions
1. **P2: the message of an unknown command names all four commands.** `todo.js:33` says "The commands are: todo add <text>, and todo list". The plan does not name this line, and without a change it is wrong after this step. The full usage text can wait for T-3 (criterion 15).
2. **P3: a refused value gets a message with an example**, such as `Give the number of one item, such as: todo remove 2`. One message covers no value, two values and a wrong value.
3. **P3: each line that prints an item's text uses `oneLine`**, also the line "is already done". `docs/specs/technical/commands/README.md` promises one line for each item.

## Not needed
- No new function in `store.js`, and no change to the list file part of the spec. It already says that a number is not given again.
- No test of a read-only file or a cut-off write for `done` and `remove`. Both use the same `save`, which the tests of `add` cover.
