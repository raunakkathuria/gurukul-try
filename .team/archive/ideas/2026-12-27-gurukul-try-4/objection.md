# Objection: gurukul-try-4, issue #16

Written on 2026-12-27 11:17 UTC, before I read `answers.md`, `round-1.md` or `GOAL.md`. There was no `facts.md` yet, so I checked the evidence below myself.

## Claim
I found no better option than building the command. The best other option is to build nothing, because one line in a shell already does the job. It is weaker than the new command, for the reasons below.

## The best other option: build nothing
This line removes all done items today:

```sh
todo list --done | cut -d. -f1 | xargs -n1 todo remove
```

- **What it gives Guru:** no new code, and no new way to lose many items at once.
- **It works.** I ran it in a temporary copy, with 5 items of which 2 were done. It removed those 2, printed each one, and kept the other 3.
- **It fails badly when nothing is done.** It printed the usage text 6 times and ended with exit code 123. The list stayed as it was.
- **It is slow on a long list.** 100 done items of 200 took 3 seconds, because each removal starts the tool and saves the file again.
- **It is hard to remember**, and it needs `cut` and `xargs`, which plain Windows does not have.

## Cost of building
- **Code:** small. `list` already filters on the state, and `remove` already saves a shorter list (`todo.js`).
- **More files than the idea names:** the usage text in `todo.js`, `docs/specs/product.md` and `docs/specs/technical/commands/README.md`. That last file says "Only `todo list` has options", which stops being true.
- **A real risk:** the tool has no undo, and `product.md` says that it does not bring back a removed item. This would be the first command that removes several items at once.

## What the goal must settle
1. **Print each removed item**, as `todo remove` does. With no undo, that output is the only trace of what went.
2. **`todo clear` without `--done` must fail** and change nothing. Otherwise a person can empty the whole list by mistake.
3. **Numbers stay as they are.** The open items keep theirs, and no new item gets the number of a removed one.
4. **The spec files and the usage text are in scope**, although the idea names only a test and one README line.

## Not tried or not found
- Moving done items to a second file, in place of removing them: not tried. It keeps a history, but it adds a second file to load, save and protect, and the idea does not ask for a history.
- Whether Guru has long lists of done items: not found. The issue names no such need.

## What would change my mind
- Guru wants to look back at finished items. Then moving them to a second file is better than removing them.
- Guru rarely has more than a few done items. Then `todo remove` is enough.

## Round 1
Written on 2026-12-27 11:17 UTC, after I read `answers.md`, `round-1.md` and the draft `GOAL.md`. There was still no `facts.md`.

- **No better option, so go on with the draft.** Guru chose to remove at once and to show each removed item. The draft also names an archive as a non-goal, so I drop the second file.
- **The draft settles my 4 points:** criteria 2, 5 and 3, and criterion 9 with the constraint on `docs/specs/`.

Two small corrections to the draft, neither of which needs a question to Guru:

1. **Criterion 8 can fail on a blank line.** It allows "exactly one new line" in the README. A new paragraph in Markdown also needs a blank line beside it, so a strict count gives 2. Say "one new line of text, and blank lines around it do not count".
2. **The README's missing-file rule becomes incomplete.** It says that `todo done` and `todo remove` fail when the file is missing. Criterion 6 makes `todo clear --done` fail too, but criterion 8 forbids a change to that line. Either let that line change too, or accept the gap openly in the goal. I recommend the gap: Guru asked for one line, and the command itself says that it found no file.

What would change my mind: a fact in `facts.md` that shows a common to-do tool losing data with this kind of command.
