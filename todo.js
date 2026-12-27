#!/usr/bin/env node
import { TodoError, listPath, load, save } from './store.js';

const USAGE = `How to use it:
  todo add buy milk
  todo add -- -5 degrees  (put -- before a text that starts with -)
  todo list
  todo list --open
  todo list --done
  todo done 2
  todo remove 2
  todo clear --done`;

// A wrong command. The message also shows how to use the tool.
class UsageError extends TodoError {
  constructor(message) {
    super(`${message}\n${USAGE}`);
  }
}

// A line break or another control character in a text would break the list on the screen.
const oneLine = (text) => text.replace(/\p{Cc}+/gu, ' ');

// Splits the words of a command into its options and its values. The first "--" ends the options.
function parse(words, known = []) {
  const end = words.indexOf('--');
  const before = end === -1 ? words : words.slice(0, end);
  const after = end === -1 ? [] : words.slice(end + 1);
  const isOption = (word) => word.startsWith('-') && word !== '-';
  const options = before.filter(isOption);
  const unknown = options.find((option) => !known.includes(option));
  if (unknown !== undefined) throw new UsageError(`Unknown option: ${oneLine(unknown)}`);
  return { options, values: [...before.filter((word) => !isOption(word)), ...after] };
}

function add(words) {
  const text = parse(words).values.join(' ').trim();
  if (!text) throw new UsageError('An item needs a text.');
  const file = listPath();
  const found = load(file);
  const list = found ?? { nextNumber: 1, items: [] };
  const item = { number: list.nextNumber, text, done: false };
  save(file, { nextNumber: item.number + 1, items: [...list.items, item] });
  if (!found) console.log(`Found no list file at ${file}. Started a new list.`);
  console.log(`Added ${item.number}. ${oneLine(text)}`);
}

const stateOf = (item) => (item.done ? 'done' : 'open');

function list(words) {
  const { options, values } = parse(words, ['--open', '--done']);
  if (values.length > 0 || options.length > 1) {
    throw new UsageError('Give todo list only --open or --done, or nothing.');
  }
  const kind = options[0]?.slice(2);
  const file = listPath();
  const found = load(file);
  if (!found) {
    console.log(`Found no list file at ${file}.`);
    return;
  }
  const items = kind ? found.items.filter((item) => stateOf(item) === kind) : found.items;
  if (items.length === 0) console.log(kind ? `The list has no ${kind} items.` : 'The list is empty.');
  for (const item of items) console.log(`${item.number}. [${stateOf(item)}] ${oneLine(item.text)}`);
}

// The one item that the words name, with its list and file.
function find(words) {
  const { values } = parse(words);
  // Number() also reads "1e0", "0x1" and " 1", and a wrong guess could remove the wrong item.
  if (values.length !== 1 || !/^[1-9]\d*$/.test(values[0])) {
    throw new UsageError('Give the number of one item.');
  }
  const file = listPath();
  const list = load(file);
  if (!list) throw new TodoError(`Found no list file at ${file}.`);
  const item = list.items.find(({ number }) => number === Number(values[0]));
  if (!item) throw new TodoError(`The list has no item ${values[0]}.`);
  return { file, list, item };
}

function done(words) {
  const { file, list, item } = find(words);
  if (item.done) {
    console.log(`Item ${item.number} is already done: ${oneLine(item.text)}`);
    return;
  }
  save(file, { ...list, items: list.items.map((other) => (other === item ? { ...item, done: true } : other)) });
  console.log(`Done ${item.number}. ${oneLine(item.text)}`);
}

function remove(words) {
  const { file, list, item } = find(words);
  save(file, { ...list, items: list.items.filter((other) => other !== item) });
  console.log(`Removed ${item.number}. ${oneLine(item.text)}`);
}

function clear(words) {
  const { options, values } = parse(words, ['--done']);
  if (values.length > 0 || options.length !== 1) {
    throw new UsageError('Give todo clear the option --done, once, and nothing else.');
  }
  const file = listPath();
  const list = load(file);
  if (!list) throw new TodoError(`Found no list file at ${file}.`);
  const cleared = list.items.filter((item) => item.done);
  if (cleared.length === 0) {
    console.log('The list has no done items.');
    return;
  }
  save(file, { ...list, items: list.items.filter((item) => !item.done) });
  for (const item of cleared) console.log(`Removed ${item.number}. ${oneLine(item.text)}`);
}

const commands = { add, list, done, remove, clear };

try {
  const [name, ...words] = process.argv.slice(2);
  if (name === undefined) throw new UsageError('Give a command.');
  if (!Object.hasOwn(commands, name)) throw new UsageError(`Unknown command: ${oneLine(name)}`);
  commands[name](words);
} catch (error) {
  if (!(error instanceof TodoError)) throw error;
  console.error(error.message);
  process.exitCode = 1;
}
