Recommended: A. The test needs a file of its own to be found by the plain test command, and the function stays as small as you asked.

## Option A
Accept every recommended answer.

## Option B
Change some answers: write the number of each question and your answer to it.

## Questions

Q1. You asked for no change to any other file. May the test be a second new file, next to the greeting file?
Recommended: Yes, two new files and no change to a file that exists. A test inside the greeting file is not found by the plain test command, and it also runs each time another program uses the function.

Q2. What must the function return when the name is empty or missing?
Recommended: Set no rule for it. You asked only for "Hello, <name>", so the function puts in what it gets, and the test covers only a normal name. A missing name then gives "Hello, undefined".

## Default until the answer
The team writes no goal and no code. The research goes on.

## Details
What was checked on 27 December 2026, with Node.js 26.15.1, in a temporary copy:

- The two files would be `docs/greeting.mjs` and `docs/greeting.test.mjs`.
- With two files, `node --test` alone finds the test: 1 test, 1 pass.
- With the test inside `docs/greeting.mjs`, `node --test` alone finds 0 tests and still exits with 0, so it looks like a pass. `node --test docs/greeting.mjs` does run it.
- With the test inside `docs/greeting.mjs`, a program that imports the function also runs the test and prints its result.

What the project holds today:

- `README.md` is the only file outside the team's own records. There is no `docs` folder, so both files are new.
- "No other file" is read as the project's files. The team's own records in `.team/` still change, as in each goal.
- An earlier idea has the same name, gurukul-try-2: a to-do list tool, issue #4. Its last recorded answer is "Make it the next goal". This round is only about the greeting, issue #6, and changes nothing in that goal.

### Option B
For example: "Q1: keep the test in the same file. Q2: return Hello, friend."
