# Objection: gurukul-try-2, issue #6

Written on 2026-12-27 10:37 UTC, before I read `answers.md` or `round-1.md`. There was no `facts.md` yet, so I checked the evidence below myself.

## Claim
Do not build the greeting function for its own sake: nobody uses it. The best other option is to close the issue. This case is weak if the aim is to try Gurukul on a first piece of code, and the README suggests that aim.

## Evidence
- Nothing in the project can call the function. Git tracks only `README.md` and the team's archived records of the first idea (`git ls-files`).
- The issue names no user, no problem and no later use, and it has no comments (`gh issue view 6`).
- The README says that the project is "A small project to try Gurukul, which runs a team of AI coding agents." A small piece of code with a test fits that purpose.
- The idea works as written. In a temporary copy, a one-line function and a four-line test passed with plain `node --test` on Node 26.15.1. The test was in `docs/greeting.test.mjs`.

## What closing gives Guru
No pull request, no review, and no unused code in a public repository.

## Cost of closing
- Guru loses a cheap trial of the team on code. The archived first idea changed only the README and the GitHub description, so its record shows no trial of code or tests.
- The code is about five lines and easy to undo, so closing saves little.

## The next best option
Build it exactly as asked, and settle these points in the goal:

1. **The test is a second file.** "Change no other file" must allow it. I suggest `docs/greeting.test.mjs`, because `node --test` finds it with no setup.
2. **No other file means no spec, `package.json` or CI file.** The team's own rules can lead a builder to add these. The goal must list them as non-goals. The team's record in `.team/` needs its own exception.
3. **The test runs only by hand.** With no CI file, nothing runs it on a pull request. This is acceptable for a trial.

`docs/` is an unusual place for code, and `src/` is more common. Guru named the path, so this is no reason to change it.

## What would change my mind
- Guru says that the aim is to try the team on code. Then I withdraw the claim to close the issue.
- Guru names a person or a program that will use the function.

## Round 1
I read `answers.md`, `round-1.md` and `facts.md` after I wrote the case above. F-n is a fact in `facts.md`.

- **Settled:** Guru accepted a second new file for the test. This answers my points 1 and 2, apart from naming the non-goals.
- **I drop the claim to close the issue because nobody uses the function.** Guru saw the round and chose to go on. No answer names a user or says that the aim is a trial, so that aim is still my inference from the README.
- **I correct one point.** I looked only at the first idea, because the local `main` lacks the record of the second (F-11). Issue #4 is a to-do tool in four steps, with tests. Guru answered "Make it the next goal" for it (F-8). No code of it is on GitHub yet (F-9).

**My stronger case now: build the to-do tool, and drop the greeting.** The to-do tool also tries the team on code and `node --test`, and it leaves something that a person can use.

- **Cost:** its time box is 3 hours, against 30 minutes for the greeting. The greeting is the better choice for a quick first trial.
- **Not found:** whether the to-do goal still holds, waits, or was replaced by the greeting (F-10). Only Guru can say.

**For the goal check:** say plainly that the to-do goal was approved earlier, and that the greeting would come before it or replace it. The two ideas also share a name and a date, so their archive folders can collide (F-12).

What would change my mind: Guru says that the greeting comes first or replaces the to-do tool. Then I have no better option, and the draft should go on as answered.

## Round 2
Written on 2026-12-27 10:40 UTC, after Guru's answer to E-two-2, the first question that asked Guru to approve the draft goal. The idea now has the name gurukul-try-3.

- **New evidence:** Guru answered "Make it the next goal." The option that Guru chose says that the greeting comes first and the to-do goal stays open. That is what I said would change my mind.
- **I withdraw my case for the to-do tool.** I have no better option.
- **The draft goal answers my other points.** `.team/idea/GOAL.md` allows the second new file, and names a spec, a `package.json` and automatic test runs as non-goals. It also requires that 1 test runs.
- **Still an inference:** that the aim is a trial of the team on code. The draft says so openly.

What would change my mind: Guru drops or changes the idea in E-two-3, which asks the same question again because the save failed.
