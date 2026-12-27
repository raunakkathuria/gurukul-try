# LESSONS

reviewer-shishya checks each change against these lessons, and keeps the list short:

- At most 15 lessons. To add one when the list is full, merge two or drop one.
- A lesson goes in only after the same problem happened twice, or when Guru decided it.
- One line each: a rule you can check in a diff, then its first source. `team learn` keeps each later source in a file of its own.
  Example: `L-1 Every new API route has a test for a bad request. Why: PR #12.`
- When a command, such as a test or a hook, can check a lesson, ask for a board task that adds the check. Delete the lesson when the check merges.
- A problem seen once waits under Watching as one line: `W-n <rule>.` `team learn --watch` adds it with the next free ID, and `team learn W-n` moves it up. A problem seen again: `team learn <ID> --from <source>`.
- At most 10 Watching lines. When the list is full, `team learn --watch` drops the line seen the fewest times, the oldest first. To choose the line yourself, first drop a line that a test or check now covers.
- A lesson of another team keeps its ID, such as L-abc-4. When you merge it into a lesson, add "Merges <ID>" to that line. To drop it for good, add a line "Not taken: <ID>". Else it comes back at the next team-up.

## Lessons

## Watching (seen once; at most 10)

W-1 A file that the tool parses and saves again is refused when the parse drops part of it, such as a JSON key that comes twice, so that nothing is lost with no message.
W-2 Cleanup code in a catch or finally block has its own guard, so that a failed cleanup never replaces the first error.
