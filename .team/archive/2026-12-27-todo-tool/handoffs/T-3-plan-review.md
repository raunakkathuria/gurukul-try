# Answer to the plan of T-3, by reviewer-shishya

Written 2026-12-27 10:51 UTC.
IDs in this file: T-n is a task. D-one-n is a decision in `.team/decisions/one.md`. P2 and P3 are levels of a finding, and P3 is the smallest. Criterion numbers are those of `.team/GOAL.md`.

**Answer: build it. Both choices are right, with the four additions below.** No new plan is needed. The review checks each addition.

I built the plan in a temporary copy, with `list --open` and `list --done` in `COMMANDS`. All 242 tests passed. By hand I also ran both filters, the wrong commands and the texts with `-` and `--`. I did not write the new tests of the plan, and did not run a filter by hand with an empty or missing list.

## Choice 1, an unknown option also fails in `add`, and `--` ends the options: yes
- **Why:** criterion 15 says "an unknown option" fails, and it makes no exception for `add`. Without the rule, `todo add milk --urgent` saves the option as a part of the text.
- **Cost to an honest user:** `todo add -5 degrees` worked before and now fails. Quotes do not help: in my trial `todo add "-5 degrees"` fails too. The person must type `todo add -- -5 degrees`.
- **Main risk:** the first `--` goes away with no message. In my trial `todo add call Sam -- urgent` saved `call Sam urgent`. The printed line shows the saved text, and quotes around the whole text keep the `--`. This is acceptable. `parseArgs` of Node.js also drops the first `--`.
- **Rejected:** each word after `add` is text. It is simpler, but it breaks criterion 15.
- **What would change my mind:** a criterion that says that `add` takes each word as text.

## Choice 2, `todo list` refuses a word that is not an option: yes
- **Why:** `todo list done` shows the full list today, and a person can read it as the done items. D-one-6 is as strict for `done` and `remove`.
- **Cost to an honest user:** the person types the command again, with the usage text on the screen.
- **Main risk:** small. The command only reads, so a refusal loses nothing.
- **Rejected:** ignore the word, as now. It is less code, but the answer misleads.
- **What would change my mind:** a criterion that gives `todo list` a value, such as a word to search for.

Your own split in place of `parseArgs` (line 3 of the plan) is also right. It is about ten lines in my trial, and every message stays in our words.

## Additions
1. **P2: the usage text has the line `todo add -- -5 degrees`.** Line 2 of the plan says that the message tells about `--`, but line 4 gives the usage text only one line for each command and filter. The usage text is the right place, because advice about `--` in the line for `todo done -1` would be wrong.
2. **P2: a word that the message repeats goes through `oneLine`** (`todo.js:5`), such as an unknown command or option. If not, a control character in it reaches the screen. `docs/specs/technical/commands/README.md` promises the space only for the text of an item, so extend that line.
3. **P3: the subtests of criterion 5 use the whole command in their names.** `test/todo.test.js:146`, `:163`, `:173` and `:181` use `args[0]`, so three subtests get the same name `list: an empty file`. Use `args.join(' ')`.
4. **P3: the specs say what `--` does.** `product.md` says that a text that starts with `-` needs `--` before it. The commands part says that only the first `--` ends the options, and that it is not saved.

## Not needed
- No `--help` command. The goal does not ask for one, and the unknown command already shows the usage text.
- No table of options for each command. Only `list` has options.
- No change to `store.js`.
