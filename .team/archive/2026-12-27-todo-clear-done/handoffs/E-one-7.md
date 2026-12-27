Recommended: A. The goal is clear, each point can be checked, and a trial in a temporary copy worked.

## Option A
Build this goal.

## Option B
Change the goal first: write what must be different, and the team checks it again.

## Seats
- Keep the default seats. The goal is one local command with no sign-in, no network and no added package, so a builder and a reviewer are enough.

## Details
The score is green on every point that applies. The full score is in `.team/gate/reviewer.md`.

**What was tried.** I built the command in a temporary copy, on Node.js 26.15.1. It removed only the done items, kept the numbers of the open ones, and gave the next new item a new number. All 330 tests passed there, against 298 on main now. Node.js 22 was not tried.

**The time box.** One small step should fit in 30 minutes. The trial needed one new function and no change to how the list is saved.

### Option A
The best argument: each criterion can be checked, the trial worked, and the goal names its risks. The team starts at once.

### Option B
The best argument: the command has no undo and asks no question, so this is the last cheap moment to change that. The cost is one more goal check before any code.

## Default until the answer
None, only Guru can answer this.
