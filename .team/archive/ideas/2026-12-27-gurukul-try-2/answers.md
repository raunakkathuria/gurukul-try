## Round 1 (E-one-1)

Q1. Do you want one to-do list for each person, or one for each folder?
Recommended: One for each person, kept in the home folder. The tool then shows the same list wherever you run it, and a list never ends up in a project by accident.

Q2. When the file is damaged, must the tool stop, or set the file aside and start a new list?
Recommended: Stop, say which file is damaged, and leave it exactly as it is. You can then repair it, and no command can write over it.

Q3. When the file is missing, must the tool stop, or start an empty list and say so?
Recommended: Start an empty list and say that no file was found. The first use looks the same as a deleted file, so a stop would block each new user.

Q4. When you remove an item, do the other items keep their numbers?
Recommended: Yes, and a removed number is not used again. If numbers moved up, a second remove from an old view of the list could delete the wrong item.

Q5. What matters most to you here: a tool that you will use, or a trial of how the team builds four steps in a row?
Recommended: The trial, with a tool that works. The project's README says that it exists to try Gurukul, but only you know if you also plan to use the tool. Your answer sets how we measure success.

Guru's answer: Accept every recommended answer.

## Answers that idea-product-shishya chose (not asked)
- The list is in `.todo.json` in the home folder. A setting, `TODO_FILE`, names another file, so that no test touches a person's real list. (not asked)
- The file also keeps the next free number, so a removed number is not used again, even when it was the highest. (not asked)
- When the file is missing, each command says so. Only the add command creates the file. (not asked)
- An item with no text is refused with a message. (not asked)
- Marking a done item as done again says that it is already done, and changes nothing. There is no undo command. (not asked)
- Each wrong command ends with a message and an exit code other than 0, and changes nothing. (not asked)
- Two commands that run at the same moment are outside this goal. (not asked)
- Time box: 3 hours, from the idea. Deadline: none. (not asked)
- The tool supports Node.js 22 and later: 22, 24 and 26 are the supported versions today. (not asked)
- Each change goes to a temporary file in the same folder, which then replaces the list, so a crash during a write leaves no half file. (not asked)
- The tool runs from a copy of the repository. The README shows how to run it there, and how to get the `todo` command without publishing. (not asked)
- Automatic test runs on GitHub are outside this goal. The team runs `node --test` for each step, and checks that the number of tests is not 0. (not asked)

## Idea done (E-one-2)

Guru's answer: Make it the next goal.
