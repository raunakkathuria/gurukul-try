# Commands

The code is in `todo.js`. The [list file](../list-file/README.md) part tells how a command loads and saves the list. This part rests on D-one-5, D-one-6, D-one-7, D-one-8 and D-one-11.

## Output and exit codes
- A command that does its work writes to the standard output. Its exit code is 0.
- A command that fails writes one message to the standard error. Its exit code is 1, and it does not change the list file.
- Each item is on one line. In the output, a space replaces each group of control characters in a text, such as a line break. The list file keeps the text as it is. A message does the same with an unknown command or option that it repeats.

## Options and values
- A word that starts with `-` is an option. A single `-` is a value.
- The first `--` ends the options, and the command does not save it. Each word after it is a value, also a second `--`.
- An unknown option fails, in each command. Only `todo list` and `todo clear` have options.

## Wrong commands
These cases fail before the command reads the list file:
- no command, or an unknown one, such as `todo --help`
- an unknown option
- `todo add` with no text
- `todo done` or `todo remove` without exactly one valid number
- `todo list` with a value, or with more than one option
- `todo clear` with a value, or without exactly one option `--done`

The message has one line that says what is wrong, such as `Unknown option: --all`. After it comes the usage text, with an example of each command and filter.

## `todo add <text>`
1. The command joins the words with spaces, and removes the space at the start and at the end.
2. It fails when no text is left.
3. It saves a new open item with the next number.
4. It prints `Added 3. water the plants`.

When the list file is missing, the command starts a list and the item gets number 1. After the save, it prints `Found no list file at <path>. Started a new list.` before the line of the item.

## `todo list [--open | --done]`
The command prints one line for each item, in the order of the list file:

```
1. [open] buy milk
2. [done] call Sam
```

- With `--open` or `--done`, it prints only the items of that kind, with the same numbers. When there are none, also in an empty list, it prints `The list has no open items.` or `The list has no done items.` Its exit code is 0.
- Without an option, when the list has no items, it prints `The list is empty.`
- When the list file is missing, it prints `Found no list file at <path>.` It does not create the file, and its exit code is 0.

## `todo done <number>` and `todo remove <number>`
The two commands find the item in the same way:

1. The command takes exactly one value: a number in plain digits, with no zero in front. With no value, two values or a different value, such as `1.0` or `0x1`, it is a [wrong command](#wrong-commands).
2. It fails when the list file is missing, with `Found no list file at <path>.` It does not create the file.
3. It fails when no item has the number, with `The list has no item 7.`

Then `todo done` marks the item as done, and prints `Done 2. call Sam`. When the item is already done, it prints `Item 2 is already done: call Sam`. It does not save then, and its exit code is 0.

`todo remove` removes the item, and prints `Removed 2. call Sam`. It does not change `nextNumber`, so no new item gets the number.

## `todo clear --done`
1. The command takes exactly the option `--done`. Any other form is a [wrong command](#wrong-commands).
2. It fails when the list file is missing, with `Found no list file at <path>.` It does not create the file.
3. When no item is done, also in an empty list, it prints `The list has no done items.` It does not save then, and its exit code is 0.
4. It removes all done items in one save. The open items and `nextNumber` stay as they are, so no new item gets the number of a removed one.
5. After the save, it prints one line for each removed item, in the order of the list file, such as `Removed 2. call Sam`.
