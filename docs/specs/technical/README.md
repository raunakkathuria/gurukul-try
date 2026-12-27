# Technical spec

This is the detailed spec. Each part is a folder with `README.md` as its entry. A term is in [`../terms.md`](../terms.md).

## Parts
- [`commands/`](commands/README.md): the commands, their output and their exit codes
- [`list-file/`](list-file/README.md): the path, the shape, the load and the save of the list file

## Tests
The command `node --test` runs all tests. It also passes when it finds no test, so look at the count of tests too.
Each test runs the real command. It sets the home folder and `TODO_FILE` to a temporary folder, so it cannot reach the list of a person.

## ID prefixes
There are none.
