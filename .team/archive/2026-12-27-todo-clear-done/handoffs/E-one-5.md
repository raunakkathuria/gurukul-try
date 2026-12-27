Recommended: A. Your idea already fixes the command, the test and the README line. These answers make it work like the remove command that you have, and show you each item that goes.

## Option A
Accept every recommended answer.

## Option B
Change some answers: write the number of each question and your answer to it.

## Questions

Q1. Must the command remove the finished items at once, or ask you first?
Recommended: At once. The remove command does the same today, and the word "done" in the command already says what goes. The tool has no undo, so Q2 matters more.

Q2. After it removes the items, must the tool show each removed item, or only how many went?
Recommended: Each item, on its own line, as the remove command does. With no undo, those lines are the only place where you can still read what went.

Q3. How much time may the team use?
Recommended: 30 minutes. It is one small step, and each step of the to-do tool was merged within about 10 minutes of the one before it.

## Default until the answer
The team writes no goal and no code. The research goes on.

## Details
What the project shows, read on 27 December 2026:

- The idea is issue 16. It has no comments.
- `todo.js` has `add`, `list`, `done` and `remove`. It has no `clear`, and no record of the team has decided anything about one.
- `todo remove 2` removes the item at once and prints `Removed 2. call Sam`.
- `docs/specs/product.md` says that the tool does not bring back a removed item.
- Pull requests #8, #11, #12 and #13 were merged at 10:43, 10:49, 10:55 and 10:59.

What each other choice is good for:

- **Q1, ask first:** a slip cannot empty your finished items. But a script that runs the command would stop at the question, and no other command of the tool asks.
- **Q2, only how many:** the screen stays short when many items go. But you cannot see which ones went.
- **Q3, more time:** it leaves room for a second review round.

What the team chose without asking, because the tool already works this way or you already said it:

- `todo clear` alone fails, shows how to use the tool, and removes nothing.
- When no item is done, the tool says `The list has no done items.`, changes nothing, and ends with no error.
- When the list file is missing, the command fails and says so, as `todo remove` does.
- Open items keep their numbers, and no new item gets the number of a removed one.
- The README gets one line, as you asked, and no example with output. The help text of the tool and `docs/specs/` also change, because they list each command.

idea-researcher is checking how other to-do tools do this. The result goes into the draft goal, and a new question comes only if it changes one of these answers.

### Option A
The team writes the draft goal from these answers, and you see it before anything is built.

### Option B
For example: "Q1: ask first. Q2: only how many."
