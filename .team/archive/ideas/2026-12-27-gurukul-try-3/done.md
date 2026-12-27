Recommended: A. You already chose this, but Gurukul could not save the idea, so it needs your answer once more. The draft goal has not changed.

## Option A
Make it the next goal. The greeting comes first, and the to-do list goal that you approved earlier stays open.

## Option B
Drop the idea. No greeting is built, and the to-do list goal stays open.

## Option C
Change it: write what must be different, for example that the greeting replaces the to-do list goal.

## Default until the answer
None, only Guru can answer this.

## Details
**Why you see this again:** you answered "Make it the next goal" to E-two-2. The save then failed, because this idea and the to-do list idea had the same name and date, so both needed the folder `.team/archive/ideas/2026-12-27-gurukul-try-2/`. That folder holds the to-do list record and is not changed.

**What changed since:** only the name of this idea, in `.team/idea/IDEA.md`, from gurukul-try-2 to gurukul-try-3. The title of issue #6 and the start line in the log keep the old name. The save with the new name was not tried.

**Outcome of the draft:** the project has a small function that returns "Hello, <name>", and a test that proves it. The full draft is in `.team/idea/GOAL.md`.

**Main facts**, from `.team/idea/facts.md`:

- The project has no code, no test and no automatic test runs on GitHub today.
- `node --test` finds a test in its own file. It finds 0 tests when the test is inside the greeting file, and still exits with 0. So the draft asks for 1 test run and 1 pass.
- You approved a to-do list tool, issue #4, as the next goal earlier. No code of it is on GitHub. No record was found that says whether it still holds.

**The best case against the idea**, from idea-advocate: build the to-do list tool and drop the greeting. It also tries the team on code and tests, and it leaves a tool that a person can use. Nobody uses the greeting. The cost is time: 3 hours against 30 minutes. If you say that the greeting comes first or replaces the tool, idea-advocate has no better option.

**Answers that the team chose, not asked:**

- The files are `docs/greeting.mjs` and `docs/greeting.test.mjs`, in one pull request.
- The function is a named export, `greeting(name)`.
- The text is exactly "Hello, " and the name, with no full stop or exclamation mark.
- Automatic test runs on GitHub are outside this goal. So are a spec and a `package.json`.
- The time box is 30 minutes, with no deadline.
- The aim is a trial of the team on code. This comes from the README, and you did not confirm it.
