Recommended: A. Your main aim is to try how the team builds four steps in a row, and this goal tests that with a tool small enough for your 3 hours.

## Option A
Make it the next goal.

## Option B
Drop the idea.

## Option C
Change it: write what must be different, and the team asks you one more round.

## Default until the answer
None, only Guru can answer this.

## Details
**Outcome of the draft:** a person can keep a to-do list from the command line with a small Node.js tool, which the team built in four steps, one pull request after the other. Success is four pull requests merged in order inside 3 hours, with passing tests after each one.

**Main facts**, from `.team/idea/facts.md`:

- Node.js 22, 24 and 26 are the supported versions. This computer has 26.15.1.
- `node --test` also passes when it finds no tests. So the goal checks that the number of tests is not 0.
- A temporary file that replaces the list in one move prevents a half-written file. It does not protect against two commands at the same moment.
- A plain `npm link`, which gives the `todo` command, should fail on this computer without root. Another folder should work, but nobody ran that exact line yet.
- GitHub needs a pull request for `main`, but no approval and no passing test. So the team, not GitHub, must stop a merge with failing tests.

**The best case against the idea**, from idea-advocate: do not build it if you only want a to-do list. `todo.txt-cli` is free and maintained, and has add, list, done and remove. It would save most of the 3 hours. idea-advocate wrote this before it read your answers. It also wrote that it withdraws the case if your aim is to try the team, and that is the aim you accepted in round 1.

idea-advocate asks for two changes in any case:

- **A stricter rule for a damaged file:** in the draft. Each command stops and leaves the file as it was.
- **Each README example in the step that adds its command:** not in the draft, because you set the README as step 4. The gain is that instructions are there from the first merge, and are not lost if time runs out. To have this, choose Option C and say so.

**Answers that the team chose, not asked:**

- The list is in `.todo.json` in the home folder. A setting, `TODO_FILE`, names another file, so tests never touch your real list.
- A removed number is never used again, even when it was the highest.
- When the file is missing, each command says so, and only the add command creates it.
- An item with no text is refused.
- To mark a done item as done again changes nothing. There is no undo.
- Each wrong command gives a message and an error exit code, and changes nothing.
- Two commands at the same moment are outside the goal, so one change can be lost with no message. The README says so.
- The tool supports Node.js 22 and later.
- A crash during a write leaves no half file.
- The tool runs from a copy of the repository.
- Automatic test runs on GitHub are outside the goal. The team runs the tests for each step.
- There is no deadline.

### Option A
The full draft is in `.team/idea/GOAL.md`.

### Option B
The project stays as it is. For a to-do list, you can install `todo.txt-cli`.

### Option C
For example: "Put each README example in the step that adds its command."
