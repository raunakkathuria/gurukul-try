# GOAL (Guru writes this)

**Outcome:** A person can keep a to-do list from the command line with a small Node.js tool, which the team built in four steps, one pull request after the other.
**Target user:** Guru, who tries how a Gurukul team builds several steps in a row. The tool itself is for one person who works in a terminal.
**Success metric:** Four pull requests are merged in the order of Parts A to D, inside the time box. On main after each merge, `node --test` passes, and its count of tests is not 0.
**Issue:** https://github.com/raunakkathuria/gurukul-try/issues/4
**From idea:** .team/archive/ideas/2026-12-27-gurukul-try-2/

## Positioning (optional)
- **Who is it for:** Guru, who wants to see a team build and merge four steps that depend on each other.
- **What they want, and what makes it hard today:** they want to judge the team on real code. The project's earlier goal changed one README line, so it did not show this.
- **Why this over the alternatives:** `todo.txt-cli` is a free tool that already keeps a to-do list. It is the better choice for a person who only wants a list, but it does not show how the team builds.

## Acceptance criteria (Given / When / Then)
"The list file" is `.todo.json` in the home folder, or the file that the setting `TODO_FILE` names. "Fails" means that the command prints a message that says what is wrong, ends with an exit code other than 0, and does not change the list file.

Part A: Add and list (step 1)
1. Given a list file, when a person runs `todo add buy milk`, then the item is saved as open, and the tool prints its number and text.
2. Given a list with items, when a person runs `todo list`, then each item shows its number, its text, and whether it is open or done.
3. Given no list file, when a person runs `todo add buy milk`, then the tool says that it found no file and started a new list, and saves the item as number 1.
4. Given no list file, when a person runs `todo list`, then the tool says that it found no file, and creates none.
5. Given a damaged list file, when a person runs any command that uses the list, then the command fails, its message names the file, and the file stays the same, byte for byte. Damaged means empty, not valid JSON, or JSON that is not a to-do list. This holds for the commands of each later step too.
6. Given a write that stops before it is complete, when a person opens the list file, then it holds the whole old list or the whole new one.

Part B: Done and remove (step 2)
7. Given an open item 2, when a person runs `todo done 2`, then item 2 shows as done, and no other item changes.
8. Given a done item 2, when a person runs `todo done 2`, then the tool says that it is already done, and changes nothing.
9. Given items 1, 2 and 3, when a person runs `todo remove 2`, then only item 2 goes, and the others keep the numbers 1 and 3.
10. Given that the item with the highest number was removed, when a person adds an item, then it gets a new number, not the removed one.
11. Given a number that is not in the list, or a value that is not a number, when a person runs `todo done` or `todo remove` with it, then the command fails.
12. Given no list file, when a person runs `todo done 1` or `todo remove 1`, then the command fails, says that it found no file, and creates none.

Part C: Filters and wrong commands (step 3)
13. Given open and done items, when a person runs `todo list --open` or `todo list --done`, then only the items of that kind show, with the same numbers as in the full list.
14. Given no item of the kind asked for, when a person runs a filtered list, then the tool says that there is none.
15. Given an unknown command, an unknown option, no command, an add with no text, or a done or remove with no number, when a person runs it, then the command fails, and its message shows how to use the tool.

Part D: README (step 4)
16. Given the README, when a person reads it, then it has an example, with its output, of `add`, `list`, `list --open`, `list --done`, `done` and `remove`.
17. Given a copy of the repository and Node.js 22 or later, when a person follows the README, then the tool runs. The README also shows how to get the `todo` command without publishing.
18. Given the README, when a person reads it, then it says where the list file is, what the tool does when that file is missing or damaged, and that two commands at the same moment can lose a change.

Tests, in Parts A, B and C
19. Given the pull request of one of these parts, when a person runs `node --test`, then each command and each criterion of the part has a test that passes, and no test reads or writes the list file in the person's home folder.

## Non-goals
- A web page, user accounts, a database, or publishing to npm.
- An undo command, or a repair of a damaged file.
- Protection when two commands run at the same moment.
- Automatic test runs on GitHub.

## Must never happen (a break is a P0)
- A command changes or replaces a damaged list file.
- An item is lost without a message when the list file is missing or damaged.
- A test changes a person's real list.

## Constraints
- Node.js 22 or later, with no added packages.
- Four steps, each with its own pull request, one after the other, in the order A, B, C, D.
- The repository is public, so it holds no secret and no private data.

**Time box:** 3 hours
**Deadline:** none
