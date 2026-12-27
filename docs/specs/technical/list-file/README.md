# List file

The code is in `store.js`. This part rests on D-one-2, D-one-3 and D-one-4.

## Path
1. When `TODO_FILE` is set, it is the path. A relative path starts at the current folder.
2. When `TODO_FILE` is set but empty, the command fails.
3. When `TODO_FILE` is not set, the path is `.todo.json` in the home folder. The command fails when the home folder has no name.

## Shape
The file is JSON in UTF-8:

```json
{
  "nextNumber": 3,
  "items": [
    { "number": 1, "text": "buy milk", "done": false },
    { "number": 2, "text": "call Sam", "done": true }
  ]
}
```

- The object has exactly the keys `nextNumber` and `items`. Each item has exactly the keys `number`, `text` and `done`. An extra key is not valid, because a save would remove it with no message.
- No key comes twice in the same object. JSON readers keep only the last of two equal keys, so a save would remove the first with no message.
- `nextNumber` and each `number` are whole numbers from 1 to 9007199254740991, the largest number that JavaScript keeps exact.
- Two items cannot have the same number. `nextNumber` is higher than the number of each item. The tool does not give a number again after its item goes.
- `text` is a string that is not blank.
- `done` is `true` or `false`.

A file with a different shape, or with bytes that are not UTF-8, is damaged.

## Load
| What is at the path | Result |
|---|---|
| Nothing | The file is missing, and the command decides what to do |
| A valid list | The command gets the list |
| A damaged file | The command fails |
| A file with no read permission, a folder, or a link to a file that does not exist | The command fails |

Each failure names the file and does not change it.

## Save
1. Do the same check of the shape as in a load. A list that is not valid is not saved.
2. When the path is a link, find the real file. The link stays.
3. Fail when the file is read-only, because a rename would replace it with no error.
4. Write the whole list to a new temporary file in the same folder, and flush it to the disk. Its name is `.todo-<random part>.tmp`, without the name of the list file, which can be too long to add to. An existing file with that name is an error.
5. Give the temporary file the permissions of the old file.
6. Rename the temporary file over the list file.

A stop before step 6 leaves the old list, and can leave the temporary file. A later save does not use that file. When a step fails, the tool removes the temporary file. When it cannot remove it, the message still says why the save failed, and also names the temporary file. The tool never writes directly into the list file.

## Risks
- Two commands at the same moment can both load the old list. The last save then removes the change of the other one, with no message.
- The tool flushes the file but not its folder. After a power cut, the old list can come back, and it is whole.
