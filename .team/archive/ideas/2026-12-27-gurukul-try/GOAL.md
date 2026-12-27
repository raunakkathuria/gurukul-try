# GOAL (Guru writes this)

**Outcome:** A person who opens the project on GitHub reads in one line what the project is for.
**Target user:** A person who finds the public repository and does not know it.
**Success metric:** The README line and the GitHub description are both, word for word, "A small project to try Gurukul, which runs a team of AI coding agents."
**Issue:** https://github.com/raunakkathuria/gurukul-try/issues/1

## Positioning (optional)
- **Who is it for:** a person who opens the public repository for the first time.
- **What they want, and what makes it hard today:** they want to know what the project is. Today the README says only "A small test project", which does not say what it tests.
- **Why this over the alternatives:** the old line costs nothing to keep, but it leaves the question open. A longer README says more, but the project holds nothing else to describe.

## Acceptance criteria (Given / When / Then)

Part A: One line that says what the project is
1. Given the main branch, when a person opens the README, then it has the title and, below it, only this line: "A small project to try Gurukul, which runs a team of AI coding agents."
2. Given the README, when a person searches it for "A small test project", then they find nothing.
3. Given the README change is merged, when a person opens the repository page on GitHub, then its description is the same line, word for word.

## Non-goals
- More sections in the README, such as setup steps or a licence.
- Code, tests or a build.
- A change to any other GitHub setting.

## Must never happen (a break is a P0)
- The README or the description shows a secret, or private data of a person or a company. The repository is public.

## Constraints
- The README change is one pull request.
- The GitHub description is not a file, so it changes with a separate step after the merge.

**Time box:** 30 minutes
**Deadline:** none
