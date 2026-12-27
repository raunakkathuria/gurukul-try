## Round 1 (E-one-5)

Q1. Must the command remove the finished items at once, or ask you first?
Recommended: At once. The remove command does the same today, and the word "done" in the command already says what goes. The tool has no undo, so Q2 matters more.

Q2. After it removes the items, must the tool show each removed item, or only how many went?
Recommended: Each item, on its own line, as the remove command does. With no undo, those lines are the only place where you can still read what went.

Q3. How much time may the team use?
Recommended: 30 minutes. It is one small step, and each step of the to-do tool was merged within about 10 minutes of the one before it.

Guru's answer: Accept every recommended answer.

## Answers that idea-product-shishya chose (not asked)
- `todo clear` alone, with another option or with a value fails, shows how to use the tool, and removes nothing. (not asked)
- When no item is done, the tool says `The list has no done items.`, saves nothing, and ends with exit code 0. (not asked)
- When the list file is missing, the command fails, says so, and creates none. (not asked)
- Open items keep their numbers, and no new item gets the number of a removed one. (not asked)
- The README gets exactly one new line. The help text and `docs/specs/` change too. (not asked)
- One step, with one pull request. Deadline: none. (not asked)
- The README line about a missing list file stays as it is, so it does not name `todo clear --done`. (not asked)
- `todo clear --done --done` fails too, as `todo list --done --done` does. (not asked)

## Idea done (E-one-6)

Guru's answer: Make it the next goal.
