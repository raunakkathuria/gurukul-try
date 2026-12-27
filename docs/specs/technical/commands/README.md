# Commands

The code is in `todo.js`. The [list file](../list-file/README.md) part tells how a command loads and saves the list. This part rests on D-one-5 and D-one-6.

## Output and exit codes
- A command that does its work writes to the standard output. Its exit code is 0.
- A command that fails writes one message to the standard error. Its exit code is 1, and it does not change the list file.
- Each item is on one line. In the output, a space replaces each group of control characters in a text, such as a line break. The list file keeps the text as it is.

## `todo add <text>`
1. The command joins the words with spaces, and removes the space at the start and at the end.
2. It fails when no text is left.
3. It saves a new open item with the next number.
4. It prints `Added 3. water the plants`.

When the list file is missing, the command starts a list and the item gets number 1. After the save, it prints `Found no list file at <path>. Started a new list.` before the line of the item.

## `todo list`
The command prints one line for each item, in the order of the list file:

```
1. [open] buy milk
2. [done] call Sam
```

- When the list has no items, it prints `The list is empty.`
- When the list file is missing, it prints `Found no list file at <path>.` It does not create the file, and its exit code is 0.

## `todo done <number>` and `todo remove <number>`
The two commands find the item in the same way:

1. The command takes exactly one value: a number in plain digits, with no zero in front. With no value, two values or a different value, such as `1.0` or `0x1`, it fails and shows an example. It does this check before it reads the list file.
2. It fails when the list file is missing, with `Found no list file at <path>.` It does not create the file.
3. It fails when no item has the number, with `The list has no item 7.`

Then `todo done` marks the item as done, and prints `Done 2. call Sam`. When the item is already done, it prints `Item 2 is already done: call Sam`. It does not save then, and its exit code is 0.

`todo remove` removes the item, and prints `Removed 2. call Sam`. It does not change `nextNumber`, so no new item gets the number.

## Other commands
A command with a different name, or no name, fails. The message names each command.
