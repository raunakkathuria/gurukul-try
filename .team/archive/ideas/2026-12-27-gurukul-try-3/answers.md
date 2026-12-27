## Round 1 (E-two-1)

Q1. You asked for no change to any other file. May the test be a second new file, next to the greeting file?
Recommended: Yes, two new files and no change to a file that exists. A test inside the greeting file is not found by the plain test command, and it also runs each time another program uses the function.

Q2. What must the function return when the name is empty or missing?
Recommended: Set no rule for it. You asked only for "Hello, <name>", so the function puts in what it gets, and the test covers only a normal name. A missing name then gives "Hello, undefined".

Guru's answer: Accept every recommended answer.

## Answers that idea-product-shishya chose (not asked)
- The files are `docs/greeting.mjs` and `docs/greeting.test.mjs`. (not asked)
- The function is a named export, `greeting(name)`. (not asked)
- The text is exactly "Hello, " and the name, with no full stop or exclamation mark. (not asked)
- Both files go in one pull request. Automatic test runs on GitHub are outside this goal, because they need another file. (not asked)
- Time box: 30 minutes. Deadline: none. (not asked)
- The aim is a trial of the team on code, as the README suggests. (not asked)
- A spec and a `package.json` are outside this goal. (not asked)
- The to-do list goal of issue #4 stays open, and this goal does not change it. (not asked)

## Idea done (E-two-2)

Guru's answer: Make it the next goal.

## Idea done (E-two-3)

Guru's answer: Make it the next goal. The greeting comes first, and the to-do list goal that you approved earlier stays open.
