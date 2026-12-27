# Product

This file says what the product does now, for people.

## What it is, and for whom
A small tool that keeps a to-do list from the command line. It is for one person who works in a terminal.

## Commands
- `todo add buy milk` saves an open item, and prints its number and text.
- `todo list` shows the number and the text of each item, and whether it is open or done.
- `todo list --open` shows only the open items, and `todo list --done` only the done ones. The numbers are the same as in the full list. When there is no item of that kind, the command says so.
- `todo done 2` marks item 2 as done. When it is already done, the command says so and changes nothing.
- `todo remove 2` removes item 2. The other items keep their numbers, and a new item never gets the number of a removed one.
- `todo clear --done` removes all done items at once, with no question, and prints each one. The open items stay as they are. When there is no done item, the command says so and changes nothing.

A word that starts with `-` is an option. For a text that starts with `-`, put `--` before it: `todo add -- -5 degrees`.

A wrong command, such as an unknown command or option, also shows how to use the tool. A command that cannot do its work says what is wrong, ends with an error, and leaves the list as it was. How each command works is in [commands](technical/commands/README.md).

## List file
- There is one list for each person. It is in the file `.todo.json` in the home folder. The setting `TODO_FILE` can name another file.
- When there is no list file, each command says so. Only `todo add` creates one. The commands `todo done`, `todo remove` and `todo clear --done` fail.
- When the file is damaged or cannot be read, the command stops, names the file, and leaves it as it was.
- When a save is cut off, the file holds the whole old list or the whole new one.

What the file holds, and how a save works, is in [list file](technical/list-file/README.md).

## What it does not do
- It does not repair a damaged file.
- It does not bring back a removed item, or open a done item again.
- It does not protect the list when two commands run at the same moment: one of the changes can be lost.
- It is not published to npm. The [README](../../README.md) shows how to get the `todo` command from a copy of the repository.

## Open questions
None.
