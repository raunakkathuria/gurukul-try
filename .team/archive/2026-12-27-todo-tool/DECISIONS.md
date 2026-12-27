# DECISIONS

The decisions of this goal, moved from .team/decisions/one.md when it ended.

## D-one-1 (2026-12-27 10:35, Guru, resolves E-one-3)
Decision: Build this goal.
Revisit if: not stated

## D-one-2 (2026-12-27 10:36, reviewer, answers T-1, T-2 and T-3: when a list file counts as missing)
Decision: Only a list file that does not exist counts as missing. After each other read error, such as no permission, the command fails, names the file and leaves it as it was. No decision of an earlier goal exists, so none carries over.
From: .team/gate/reviewer.md, The gap
Revisit if: a criterion of the goal says something else about a file that cannot be read

## D-one-3 (2026-12-27 10:37, reviewer, answers T-1, T-2 and T-3: the shape of the list file)
Decision: The list file is an object with exactly nextNumber and items, and each item has exactly number, text and done. Any other shape, or bytes that are not UTF-8, is damaged. Load and save run the same check.
From: .team/handoffs/T-1-plan-review.md, Line 2
Revisit if: a criterion needs one more field in the list file

## D-one-4 (2026-12-27 10:37, reviewer, answers T-1, T-2 and T-3: how a save writes the list file)
Decision: A save writes a new temporary file with a random name in the same folder, flushes it and renames it over the list file. It fails on a read-only list file, and never writes straight into the list file.
From: .team/handoffs/T-1-plan-review.md, Line 4
Revisit if: a person needs a list file in a folder where the tool cannot make a file

## D-one-5 (2026-12-27 10:45, reviewer, answers T-2: the exit code of done on a done item)
Decision: todo done on an item that is already done says so, does not save, and ends with exit code 0.
From: .team/handoffs/T-2-plan-review.md, Choice 1
Revisit if: a criterion says that this case fails

## D-one-6 (2026-12-27 10:45, reviewer, answers T-2: the values that done and remove take)
Decision: done and remove each take exactly one value, in plain digits with no zero in front. Any other value, no value or two values fail before the list file is read.
From: .team/handoffs/T-2-plan-review.md, Choice 2
Revisit if: a criterion asks for several numbers in one command

## D-one-7 (2026-12-27 10:51, reviewer, answers T-3: options in each command, and text that starts with a dash)
Decision: In each command, a word that starts with - is an option, and an unknown one fails, also in add. A single - is text. The first -- ends the options and is not saved.
From: .team/handoffs/T-3-plan-review.md, Choice 1
Revisit if: a criterion says that add takes each word as text

## D-one-8 (2026-12-27 10:51, reviewer, answers T-3: what todo list takes)
Decision: todo list takes no value and at most one option, --open or --done. Anything else fails before the list file is read.
From: .team/handoffs/T-3-plan-review.md, Choice 2
Revisit if: a criterion gives todo list a value or a second option

## D-one-9 (2026-12-27 11:13, Guru, resolves E-one-4)
Decision: Accept the goal.
Revisit if: not stated
