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

// The one item that the values name, with its list and file. "command" is for the example in the message.
function find(command, values) {
  // Number() also reads "1e0", "0x1" and " 1", and a wrong guess could remove the wrong item.
  if (values.length !== 1 || !/^[1-9]\d*$/.test(values[0])) {
    throw new TodoError(`Give the number of one item, such as: todo ${command} 2`);
  }
  const file = listPath();
  const list = load(file);
  if (!list) throw new TodoError(`Found no list file at ${file}.`);
  const item = list.items.find(({ number }) => number === Number(values[0]));
  if (!item) throw new TodoError(`The list has no item ${values[0]}.`);
  return { file, list, item };
}

function done(values) {
  const { file, list, item } = find('done', values);
  if (item.done) {
    console.log(`Item ${item.number} is already done: ${oneLine(item.text)}`);
    return;
  }
  save(file, { ...list, items: list.items.map((other) => (other === item ? { ...item, done: true } : other)) });
  console.log(`Done ${item.number}. ${oneLine(item.text)}`);
}

function remove(values) {
  const { file, list, item } = find('remove', values);
  save(file, { ...list, items: list.items.filter((other) => other !== item) });
  console.log(`Removed ${item.number}. ${oneLine(item.text)}`);
}

const commands = { add, list, done, remove };

try {
  const [name, ...words] = process.argv.slice(2);
  if (!Object.hasOwn(commands, name)) {
    throw new TodoError('The commands are: todo add <text>, todo list, todo done <number>, and todo remove <number>');
  }
  commands[name](words);
} catch (error) {
  if (!(error instanceof TodoError)) throw error;
  console.error(error.message);
  process.exitCode = 1;
}
