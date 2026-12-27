# Facts: gurukul-try-3, issue #6

Read on 2026-12-27 10:37 UTC. Sections 3 and 4 were checked again on 2026-12-27 10:39 UTC. The trials in sections 1 and 2 were not run again.
This idea was first named gurukul-try-2 (`IDEA.md` last changed at 10:39 UTC), and the title of issue #6 keeps that name.
"Checked" means that a primary source shows the fact, or that a command on this computer showed it.
IDs in this file: F-n is a fact. E-one-2 is the last question to Guru in the record of issue #4.

## Answers in short

1. A bare `node --test` finds `docs/greeting.test.mjs`. It does not find a test inside `docs/greeting.mjs`, and still exits 0.
2. Yes. An import of a `.mjs` file that holds its own test also runs that test.
3. No earlier answer and no dropped goal for this idea. Issue #4 and pull request #5 are about another idea, a to-do tool, with the same issue title.
4. No CI, no `package.json` and no code.

## 1. What `node --test` finds

The trials ran in a temporary copy, with Node.js v26.15.1. Other Node.js versions were not tried.

| Where the test is | Command | Tests run | Exit code |
|---|---|---|---|
| `docs/greeting.test.mjs` | `node --test` | 1, passed | 0 |
| `docs/greeting.test.mjs` | `node --test docs/greeting.test.mjs` | 1, passed | 0 |
| inside `docs/greeting.mjs` | `node --test` | 0 | 0 |
| inside `docs/greeting.mjs` | `node --test docs/greeting.mjs` | 1, passed | 0 |

- **F-1, checked.** A bare `node --test` finds the separate test file. Source: row 1.
- **F-2, checked.** A bare `node --test` does not find the test inside `docs/greeting.mjs`. It exits 0 with `tests 0`, so the exit code does not show the miss. Source: row 3.
- **F-3, checked.** The test inside `docs/greeting.mjs` runs when the command names the file. Source: row 4.
- **F-4, checked.** The reason is the file name. The default patterns include `**/*.test.{cjs,mjs,js}`, and none of them matches `docs/greeting.mjs`. Source: https://nodejs.org/docs/latest-v26.x/api/test.html#running-tests-from-the-command-line

## 2. Import of a file that holds its own test

- **F-5, checked.** The import runs the test. A script that only imported `greeting` and printed its result, run with plain `node`, also printed `✔ embedded test` and `tests 1`. Source: `node use.mjs` in the same temporary copy.
- **Not tried:** a guard in the file that registers the test only when the file is run directly.

## 3. Issue #4 and pull request #5

- **F-6, checked.** Issue #4 has the same title, "Idea: gurukul-try-2", but asks for a to-do command-line tool in four steps. It is open and has no comments. Source: `gh issue view 4`.
- **F-7, checked.** Pull request #5 is merged. It holds only the idea record of issue #4, in `.team/archive/ideas/2026-12-27-gurukul-try-2/`. Source: `gh pr view 5`.
- **F-8, checked.** That idea was not dropped. Guru's answer to E-one-2 was "Make it the next goal." Source: `answers.md` in that folder, through `gh pr diff 5`.
- **F-9, checked.** No to-do code is on GitHub's `main`, and no pull request for it exists. Sources: `gh api repos/{owner}/{repo}/git/trees/main?recursive=1` and `gh pr list --state all`.
- **F-10, not found.** No source read says whether the to-do goal still holds, waits or was replaced by issue #6. Only Guru can say.
- **F-11, checked.** The local `main` is at c13e689, the merge of pull request #5, so the local files now hold the record of issue #4. Sources: `git log` and `git ls-files`.
- **F-12, checked.** The two ideas needed the same archive folder. Gurukul could not move `.team/idea/` to `.team/archive/ideas/2026-12-27-gurukul-try-2/`, and gave the error ENOTEMPTY. Source: `.team/LOG.md`, line 22. `IDEA.md` now has the name gurukul-try-3, and no archive folder has that name. The move with the new name was not tried.

## 4. What the repository holds today

- **F-13, checked.** GitHub's `main` holds only `README.md` and the records in `.team/archive/`. It has no `package.json`, no code, no test and no `docs/` folder. Source: the tree in F-9.
- **F-14, checked.** It has no CI: no `.github/` folder and 0 GitHub Actions workflows. Sources: the same tree and `gh api repos/{owner}/{repo}/actions/workflows`.

## 5. A point in the idea's words

- **F-15, checked.** The issue says "Add a file docs/greeting.mjs", "and a test for it with node --test", and "Change no other file". It names no file for the test. Source: `gh issue view 6`.
- **F-16, checked.** Guru settled this in round 1: two new files, and no change to a file that exists. Source: `.team/idea/answers.md`, Q1 and the answer below it.
- **F-17, checked.** With a template string, a missing name gives "Hello, undefined", as Q2 says, and an empty name gives "Hello, ". Source: a run of `greeting()` and `greeting('')` in the temporary copy.
