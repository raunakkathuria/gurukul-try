Recommended: A. The command is small and has clear rules, and the search for a better option found none.

## Option A
Make it the next goal.

## Option B
Drop the idea.

## Option C
Change it: write what must be different, and the team asks you one more round.

## Default until the answer
None, only Guru can answer this.

## Details
**Outcome of the draft:** a person can remove all done items from the to-do list with one command, `todo clear --done`. Success is one pull request merged within 30 minutes, with passing tests and more of them than before. The full draft is in `.team/idea/GOAL.md`.

**Main facts**, from `.team/idea/facts.md`:

- Other tools differ. `todo.txt-cli` moves finished items to a second file and does not ask. `todoman` deletes them, but asks once first. Taskwarrior needs two commands, and both ask.
- So your answer to remove at once, with no undo, is less careful than `todoman`. The printed lines are then the only trace of a removed item.
- When nothing is finished, `todo.txt-cli` and `todoman` end with no error, as the draft does.
- All 298 tests of the project pass today.
- Taskwarrior was not run. Its facts come from its code and manual.

**The best case against the idea**, from idea-advocate: build nothing, because one shell line that joins the list of done items to the remove command already does the job. The line is in `.team/idea/objection.md`. It worked in a test. But when nothing is done it prints the help text 6 times and ends with an error, and it is hard to remember. idea-advocate found no better option than building the command.

**Answers that the team chose, not asked:**

- `todo clear` alone, with another option, with `--done` twice, or with a value fails and removes nothing.
- When no item is done, the tool says `The list has no done items.` and ends with no error.
- When the list file is missing, the command fails and creates none.
- Open items keep their numbers, and no new item gets the number of a removed one.
- The README gets exactly one new line of text. Its line about a missing list file names `todo done` and `todo remove`, and will not name the new command.
- The help text of the tool and `docs/specs/` change too.
- The work is one step with one pull request, and there is no deadline.

### Option C
For example: "Ask once before the items go", or "Also change the README line about a missing list file."
