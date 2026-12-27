# GOAL (Guru writes this)

**Outcome:** A person can remove all done items from the to-do list with one command, `todo clear --done`.
**Target user:** A person who keeps a to-do list with `todo` in a terminal.
**Success metric:** One pull request is merged inside the time box. On main after the merge, `todo clear --done` removes each done item and no open item, and `node --test` passes with more tests than before.
**Issue:** https://github.com/raunakkathuria/gurukul-try/issues/16
**From idea:** .team/archive/ideas/2026-12-27-gurukul-try-4/

## Positioning (optional)
- **Who is it for:** a person whose list has collected done items.
- **What they want, and what makes it hard today:** they want a short list. Today `todo remove` takes one number at a time, so each done item needs its own command.
- **Why this over the alternatives:** `todo list --open` already hides the done items, but they stay in the file and in the full list. This command removes them in one go.

## Acceptance criteria (Given / When / Then)
"Fails" means that the command prints a message that says what is wrong, ends with exit code 1, and does not change the list file.

Part A: Clear the done items
1. Given open and done items, when a person runs `todo clear --done`, then each done item goes at once, with no question. Each open item keeps its number, text and place in the list.
2. Given done items, when the command removes them, then it prints one line for each, in the order of the list, such as `Removed 2. call Sam`, and ends with exit code 0.
3. Given that the item with the highest number was cleared, when a person adds an item, then it gets a new number, not the cleared one.
4. Given a list with no done item, also an empty list, when a person runs `todo clear --done`, then the tool prints `The list has no done items.`, does not write the file, and ends with exit code 0.
5. Given `todo clear` alone, with a different option, with `--done` twice, or with a value, when a person runs it, then the command fails and its message shows how to use the tool.
6. Given no list file, when a person runs `todo clear --done`, then the command fails, says that it found no file, and creates none.
7. Given a damaged list file, or one that cannot be read, when a person runs `todo clear --done`, then the command fails, its message names the file, and the file stays the same, byte for byte.
8. Given the README, when a person reads it, then exactly one new line of text says what `todo clear --done` does, and no other line of text changed. Blank lines around it do not count.
9. Given a wrong command, when the tool shows how to use it, then the text also lists `todo clear --done`.
10. Given the pull request, when a person runs `node --test`, then criteria 1 to 7 and 9 each have a test that passes, and no test reads or writes the list file in the person's home folder.

## Non-goals
- An undo, an archive of the cleared items, or a question before the command removes them.
- `todo clear` for open items or for the whole list.
- A README example with output for this command.
- A change to the README line about a missing list file. It names `todo done` and `todo remove`, and will not name `todo clear --done`. The command itself says that it found no file.
- Protection when two commands run at the same moment.

## Must never happen (a break is a P0)
- `todo clear --done` removes or changes an open item.
- A command changes or replaces a damaged list file.
- A test changes a person's real list.

## Constraints
- Node.js 22 or later, with no added packages.
- One step, with one pull request, which also updates `docs/specs/`.
- The repository is public, so it holds no secret and no private data.

**Time box:** 30 minutes
**Deadline:** none
