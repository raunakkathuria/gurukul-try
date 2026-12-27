#!/usr/bin/env node
import { TodoError, listPath, load, save } from './store.js';

// A line break or another control character in a text would break the list on the screen.
const oneLine = (text) => text.replace(/\p{Cc}+/gu, ' ');

function add(words) {
  const text = words.join(' ').trim();
  if (!text) throw new TodoError('An item needs a text, such as: todo add buy milk');
  const file = listPath();
  const found = load(file);
  const list = found ?? { nextNumber: 1, items: [] };
  const item = { number: list.nextNumber, text, done: false };
  save(file, { nextNumber: item.number + 1, items: [...list.items, item] });
  if (!found) console.log(`Found no list file at ${file}. Started a new list.`);
  console.log(`Added ${item.number}. ${oneLine(text)}`);
}

function list() {
  const file = listPath();
  const found = load(file);
  if (!found) console.log(`Found no list file at ${file}.`);
  else if (found.items.length === 0) console.log('The list is empty.');
  else for (const item of found.items) {
    console.log(`${item.number}. [${item.done ? 'done' : 'open'}] ${oneLine(item.text)}`);
  }
}

const commands = { add, list };

try {
  const [name, ...words] = process.argv.slice(2);
  if (!Object.hasOwn(commands, name)) throw new TodoError('The commands are: todo add <text>, and todo list');
  commands[name](words);
} catch (error) {
  if (!(error instanceof TodoError)) throw error;
  console.error(error.message);
  process.exitCode = 1;
}
