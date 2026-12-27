# gurukul-try
A small project to try Gurukul, which runs a team of AI coding agents.

The team built `todo`, a tool that keeps a to-do list from the command line. This page shows how to run it and what each command does.

## Run it
You need Node.js 22 or later. The tool uses no other packages, so there is nothing more to install.

```sh
git clone https://github.com/raunakkathuria/gurukul-try.git
cd gurukul-try
node todo.js list
```

On the first run, the last line says that it found no list file. That is correct: `add` creates the file.

## Get the `todo` command
The tool is not published to npm. To type `todo` in place of `node todo.js`, in any folder, run this in your copy of the repository:

```sh
npm link
```

The command uses the files of your copy, so keep that folder. To take the command away again, run `npm uninstall --global gurukul-try`.

If `npm link` fails with `EACCES`, npm has no permission to write to its global folder. On Linux or macOS, you can use an alias, which lasts until you close the terminal:

```sh
alias todo="node '$PWD/todo.js'"
```

## Use it
These commands follow each other, from the first item on. The lines that start with `$` are what you type.

Add an item. Only the first `add` says that it started a new list:

```console
$ todo add buy milk
Found no list file at /home/asha/.todo.json. Started a new list.
Added 1. buy milk
$ todo add call Sam
Added 2. call Sam
```

Mark an item as done, by its number:

```console
$ todo done 2
Done 2. call Sam
```

Show the whole list, only the open items, or only the done ones:

```console
$ todo list
1. [open] buy milk
2. [done] call Sam
$ todo list --open
1. [open] buy milk
$ todo list --done
2. [done] call Sam
```

Remove an item. The other items keep their numbers, and no new item gets the number of a removed one:

```console
$ todo remove 2
Removed 2. call Sam
$ todo add water the plants
Added 3. water the plants
```

To remove all done items at once, run `todo clear --done`. It asks no question, and you cannot undo it.

A word that starts with `-` is an option. For a text that starts with `-`, put `--` before it:

```console
$ todo add -- -5 degrees tonight
Added 4. -5 degrees tonight
```

A wrong command, such as `todo` alone, shows how to use the tool.

## Where your list is
The list is in one file, `.todo.json` in your home folder. To use another file, set `TODO_FILE` to its full path. On Linux or macOS, this holds until you close the terminal:

```sh
export TODO_FILE="$HOME/work-list.json"
```

- **When the file is missing**, each command says so. `todo add` starts a new list, and `todo list` creates nothing. `todo done` and `todo remove` fail.
- **When the file is damaged**, such as an empty file, each command fails, names the file and leaves it as it was. The tool cannot repair it. Repair it yourself, or move it to another place: the next `todo add` then starts a new list.
- **When two commands run at the same moment**, one of the two changes can be lost, with no message. Run one command at a time.
