import { randomUUID } from 'node:crypto';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

// A failure with a message for the person who runs the tool.
export class TodoError extends Error {}

export function listPath() {
  const { TODO_FILE } = process.env;
  if (TODO_FILE === '') throw new TodoError('The setting TODO_FILE is empty. Give it the path of a list file, or remove it.');
  if (TODO_FILE !== undefined) return path.resolve(TODO_FILE);
  const home = os.homedir();
  if (!home) throw new TodoError('Found no home folder. Set TODO_FILE to the path of a list file.');
  return path.join(home, '.todo.json');
}

const hasKeys = (value, keys) =>
  value !== null && typeof value === 'object' && !Array.isArray(value)
  && Object.keys(value).length === keys.length && keys.every((key) => Object.hasOwn(value, key));

const isNumber = (value) => Number.isSafeInteger(value) && value >= 1;

const isItem = (item) =>
  hasKeys(item, ['number', 'text', 'done']) && isNumber(item.number)
  && typeof item.text === 'string' && item.text.trim() !== '' && typeof item.done === 'boolean';

function isList(list) {
  if (!hasKeys(list, ['nextNumber', 'items']) || !isNumber(list.nextNumber)) return false;
  if (!Array.isArray(list.items) || !list.items.every(isItem)) return false;
  const numbers = new Set(list.items.map((item) => item.number));
  return numbers.size === list.items.length && list.items.every((item) => item.number < list.nextNumber);
}

// The list in the file, or null when no file exists. Any other problem is a TodoError: a file that
// is there but cannot be used must never look like a missing one, or the next save replaces it.
export function load(file) {
  let bytes;
  try {
    bytes = fs.readFileSync(file);
  } catch (error) {
    // A link to nowhere also gives ENOENT, but lstat finds the link itself.
    if (error.code === 'ENOENT' && !fs.lstatSync(file, { throwIfNoEntry: false })) return null;
    throw new TodoError(`Cannot read the list file ${file} (${error.code}). Nothing was changed.`);
  }
  let list;
  try {
    // "fatal" refuses bytes that are not UTF-8. Without it, the next save would change them.
    list = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
  } catch {
    list = null;
  }
  if (!isList(list)) throw new TodoError(`The list file ${file} is damaged. Nothing was changed.`);
  return list;
}

// The file that a save replaces, after any link, with its permissions. A new file has none yet.
function saveTarget(file) {
  if (!fs.lstatSync(file, { throwIfNoEntry: false })) return { target: file };
  const target = fs.realpathSync(file);
  try {
    // A rename replaces a read-only file with no error, so ask first.
    fs.accessSync(target, fs.constants.W_OK);
  } catch {
    throw new TodoError(`The list file ${file} is read-only. Nothing was changed.`);
  }
  return { target, mode: fs.statSync(target).mode & 0o777 };
}

// Writes the whole list beside the file, then renames it over the file. A stop at any moment leaves
// the whole old list or the whole new one.
export function save(file, list) {
  if (!isList(list)) throw new TodoError(`Cannot save to ${file}: the new list would not be valid. Nothing was changed.`);
  let temporary;
  try {
    const { target, mode } = saveTarget(file);
    temporary = `${target}.${randomUUID()}.tmp`;
    fs.writeFileSync(temporary, `${JSON.stringify(list, null, 2)}\n`, { flag: 'wx', flush: true, mode });
    if (mode !== undefined) fs.chmodSync(temporary, mode);
    fs.renameSync(temporary, target);
  } catch (error) {
    if (temporary) fs.rmSync(temporary, { force: true });
    if (error instanceof TodoError) throw error;
    throw new TodoError(`Cannot save to ${file} (${error.code}). Nothing was changed.`);
  }
}
