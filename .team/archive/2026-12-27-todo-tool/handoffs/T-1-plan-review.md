# Answer to the plan of T-1, by reviewer-shishya

Written 2026-12-27 10:37 UTC.
IDs in this file: T-n is a task. D-one-2 is the decision on when a list file counts as missing. P0 to P3 are levels of a finding, and P0 is the worst. Criterion numbers are those of `.team/GOAL.md`.

**Answer: build it. Lines 2 and 4 are right, with the five additions below.** No new plan is needed. The review checks each addition.

I tried the file claims on Node.js 26.15.1, in a temporary folder. I did not try them on Node.js 22.

## Line 2, the shape: yes
- **Why:** `nextNumber` is the simplest shape that meets criterion 10. The simpler option, a bare array with "highest number plus 1", gives a removed highest number out again.
- **Main risk:** the tool saves a file that its own next command calls damaged.

Additions:
1. **One check for load and save.** `save` runs the same shape check as `load`, before it writes. Without it, `todo add ""` or a number above the safe integer limit can lock a person out of the list. This is a P1 if it is missing.
2. **State the shape in full** in `docs/specs/technical/list-file/README.md`, and test each line of it:
   - The file has exactly the keys `nextNumber` and `items`, and each item has exactly `number`, `text` and `done`. An extra key is damaged, because a save would drop it without a message.
   - Each number is a safe integer from 1, no two items have the same one, and `nextNumber` is above them all.
   - `text` is a string that is not blank, and `done` is true or false. So `add` with no text or blank text must fail in this step already. Its message with the usage can wait for T-3 (criterion 15).
3. **Bytes that are not UTF-8 are damaged.** `readFileSync(path, 'utf8')` changed a wrong byte to U+FFFD with no error in my trial, so the next save would change the item's text for good. Use `new TextDecoder('utf-8', { fatal: true })`, which threw an error on the same file. This breaks a "Must never happen" line, so it is a P0 if it is missing.

## Line 4, the save: yes, also for the read-only file
- **Why:** in my trial, a rename replaced a file of mode 444 with no error. A check with `accessSync(path, constants.W_OK)` stopped it.
- **Cost to an honest user:** a person who made the file read-only must change that before `add` works. The message must say that the file is read-only.
- **Rejected, the simpler option:** no check. It overrides a protection that the person set.
- **Main risk:** a later "fallback" that writes straight into the real file when the temporary file cannot be made. Do not add one: it breaks criterion 6. The command fails.

Additions:
4. **The temporary file gets a new random name and the flag `wx`.** A process that is killed leaves its temporary file behind. With a fixed name, each later save then fails with `EEXIST`. Without `wx`, the write can follow a link that someone put there.
5. **The stop tests must prove that the stop happened.** In my trial, a preload that replaced `fs.renameSync` did nothing to `import { renameSync } from 'node:fs'`: the rename ran, and the exit code was 0. It worked after `syncBuiltinESMExports()` from `node:module`. So each stop test also checks that the process ended by the stop, and that the stop halfway left a part of the new file.

## Smaller points (P3)
- An empty `HOME` gives an empty home folder, so the list would land in the current folder. Fail, as for an empty `TODO_FILE`.
- "Started a new list" prints only after the save worked.
- Write the criterion 5 tests as a loop over a list of commands, so that T-2 and T-3 add only their commands.
- Line 3 of the plan is D-one-2. Commit to it in the handoff.
