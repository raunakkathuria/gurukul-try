# Facts: gurukul-try, issue #1

Read on 2026-12-27 08:36 UTC. "Checked" means that a primary source shows the fact. The IDs in this file: F-n is a fact. E-try-1 is the first question to Guru.

## Answer in short
"A small test project" came before the issue. The README and the GitHub description both have it. No source says what the project tests.

## 1. What the project already says it is

- **F-1, checked.** `README.md` has two lines: `# gurukul-try` and `A small test project`. Source: `README.md:1-2`.
- **F-2, checked.** The GitHub description is `A small test project`, the same words. Source: `gh repo view --json description`.
- **F-3, checked.** The git history has one commit, `6554252`, with the message `Initial commit` and no body. It adds only `README.md`, with 2 lines. Source: `git log --all --stat`.
- **F-4, checked.** The line came before the issue, by about 10.5 hours. `git blame README.md` gives both lines to `6554252`. GitHub records its push at 2026-12-26T22:00:59Z and the issue at 2026-12-27T08:33:09Z. Sources: `gh api repos/{owner}/{repo}/activity` and `gh issue view 1`.
- **F-5, checked.** The issue asks for "one line to the README that says what this project is". It does not mention the present line, and it has no comments. Source: `gh issue view 1`.

## 2. What the project holds and is used for

- **F-6, checked.** Git tracks one file, `README.md`. There is no code, test, licence or configuration for a build. Source: `git ls-files`.
- **F-7, checked.** The only other files are the team's records in `.team/`, which git does not track yet. Source: `git status --short`.
- **F-8, checked.** The only recorded work is this idea, in Gurukul. Source: `.team/LOG.md`, which starts at 2026-12-27 08:33.
- **F-9, not found.** No source in the project or on its GitHub page states its purpose beyond "test project". "A project to try Gurukul" is an inference from the name and from F-8. Only Guru can confirm it.

## 3. Who can see it

- **F-10, checked.** The repository is public. A request with no sign-in returned HTTP 200 and `"visibility": "public"`. Source: `curl https://api.github.com/repos/raunakkathuria/gurukul-try`.
- **F-11, checked.** It belongs to a personal account, not an organization. It has 1 collaborator and 0 forks. Sources: `gh repo view` and `gh api repos/{owner}/{repo}/collaborators`.

## 4. Where the description is repeated

- **F-12, checked.** The GitHub description repeats it (F-2). A change to the README does not change it: they are separate fields.
- **F-13, checked.** No other project file repeats it, apart from the team's notes on this idea: `.team/idea/` and `.team/handoffs/E-try-1.md`. Source: `grep -rniE "test project" . --exclude-dir=.git`.
- **F-14, checked.** The repository has no GitHub Pages site, homepage link, topics, releases or pull requests. Sources: `gh api repos/{owner}/{repo}/pages` (404), `gh repo view`, `gh release list` and `gh pr list`.
- **F-15, checked.** The wiki is turned on, but `git ls-remote` on its address found no wiki repository. So no wiki page was found.
- **F-16, checked.** The owner's account has no profile README that could list the project. Source: `gh api repos/raunakkathuria/raunakkathuria/readme` (404).
- **F-17, not checked.** A GitHub code search of the owner's repositories for `gurukul-try` gave no result. It also missed this README, so it does not prove that no other page has the name.
- **Not tried:** a web search for pages outside GitHub.
