# GOAL (Guru writes this)

**Outcome:** The project has a small function that returns "Hello, <name>", and a test that proves it.
**Target user:** Guru, who tries Gurukul on a first small piece of code.
**Success metric:** On the main branch, `node --test` in the project's top folder shows 1 test run, 1 pass and 0 failures.
**Issue:** https://github.com/raunakkathuria/gurukul-try/issues/6

## Positioning (optional)
- **Who is it for:** Guru, who tries Gurukul with this project. This comes from the README, not from an answer of Guru.
- **What they want, and what makes it hard today:** they want to see the team deliver code with a test. Today the project holds no code and no test.
- **Why this over the alternatives:** the to-do list tool of issue #4 also tries the team on code, and a person can use it, but its time box is 3 hours. The greeting takes at most 30 minutes.

## Acceptance criteria (Given / When / Then)

Part A: The greeting and its test
1. Given `docs/greeting.mjs`, when a program imports `greeting` from it and calls `greeting("Asha")`, then it gets exactly `Hello, Asha`.
2. Given the main branch, when a person runs `node --test` in the project's top folder, then the output shows 1 test run, 1 pass and 0 failures. An exit code of 0 is not enough, because the command also exits with 0 when it finds no test.
3. Given a temporary copy where the function returns another text, when a person runs `node --test`, then the test fails.
4. Given the pull request, when a person lists its changed files, then it adds only `docs/greeting.mjs` and `docs/greeting.test.mjs`, and changes no other file.

## Non-goals
- A rule for an empty or missing name. The function puts in what it gets.
- A spec, a `package.json`, a README change, or automatic test runs on GitHub. Each needs another file.
- The to-do list tool of issue #4. This goal does not change or cancel it.

## Must never happen (a break is a P0)
- A file of the pull request shows a secret, or private data of a person or a company. The repository is public.

## Constraints
- One pull request, with no added packages.
- "No other file" does not cover the team's own records in `.team/`, which go in their own pull request.

**Time box:** 30 minutes
**Deadline:** none
