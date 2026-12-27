# Product

This file says what the product does now, for people.

## What it is, and for whom
A small tool that keeps a to-do list from the command line. It is for one person who works in a terminal.

## Commands
- `todo add buy milk` saves an open item, and prints its number and text.
- `todo list` shows the number and the text of each item, and whether it is open or done.

A command that cannot do its work says what is wrong, ends with an error, and leaves the list as it was. How each command works is in [commands](technical/commands/README.md).

## List file
- There is one list for each person. It is in the file `.todo.json` in the home folder. The setting `TODO_FILE` can name another file.
- When there is no list file, each command says so. Only `todo add` creates one.
- When the file is damaged or cannot be read, the command stops, names the file, and leaves it as it was.
- When a save is cut off, the file holds the whole old list or the whole new one.

What the file holds, and how a save works, is in [list file](technical/list-file/README.md).

## What it does not do
- It does not repair a damaged file.
- It does not protect the list when two commands run at the same moment: one of the changes can be lost.
- It is not published to npm.

## Open questions
None.
