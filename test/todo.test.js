import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const TODO = fileURLToPath(new URL('../todo.js', import.meta.url));

// Each command that uses the list. The tests of a damaged or unreadable file run every one.
const COMMANDS = [
  ['add', 'buy milk'],
  ['list'],
];

const OPEN = { number: 1, text: 'buy milk', done: false };
const DONE = { number: 2, text: 'call Sam', done: true };
const LIST = { nextNumber: 3, items: [OPEN, DONE] };

// A temporary folder with the path of a list file in it. The file does not exist yet.
function setUp(t) {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'todo-test-'));
  t.after(() => fs.rmSync(folder, { recursive: true, force: true }));
  return { folder, file: path.join(folder, 'list.json') };
}

// The home folder is a temporary one in every run, so no test can reach the person's real list.
function run({ folder, file }, args, { env = {}, preload } = {}) {
  const nodeArgs = preload ? ['--import', `data:text/javascript,${encodeURIComponent(preload)}`] : [];
  return spawnSync(process.execPath, [...nodeArgs, TODO, ...args], {
    cwd: folder,
    encoding: 'utf8',
    env: { PATH: process.env.PATH, HOME: folder, USERPROFILE: folder, TODO_FILE: file, ...env },
  });
}

const write = (file, list) => fs.writeFileSync(file, JSON.stringify(list));
const read = (file) => JSON.parse(fs.readFileSync(file, 'utf8'));

function assertWorks(result) {
  assert.equal(result.stderr, '');
  assert.equal(result.status, 0);
}

function assertFails(result, message) {
  assert.match(result.stderr, message);
  assert.doesNotMatch(result.stderr, /\n\s+at /, 'a message for a person, not a stack trace');
  assert.equal(result.stdout, '');
  assert.equal(result.status, 1);
}

const literal = (text) => new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));

test('criterion 1: add saves an open item, and prints its number and text', (t) => {
  const place = setUp(t);
  write(place.file, LIST);
  const result = run(place, ['add', 'water', 'the plants']);
  assertWorks(result);
  assert.equal(result.stdout, 'Added 3. water the plants\n');
  assert.deepEqual(read(place.file), {
    nextNumber: 4,
    items: [OPEN, DONE, { number: 3, text: 'water the plants', done: false }],
  });
});

test('criterion 2: list shows the number, the text, and open or done', (t) => {
  const place = setUp(t);
  write(place.file, LIST);
  const result = run(place, ['list']);
  assertWorks(result);
  assert.equal(result.stdout, '1. [open] buy milk\n2. [done] call Sam\n');
});

test('list says that the list is empty', (t) => {
  const place = setUp(t);
  write(place.file, { nextNumber: 3, items: [] });
  const result = run(place, ['list']);
  assertWorks(result);
  assert.equal(result.stdout, 'The list is empty.\n');
});

test('an item with a line break shows on one line, and keeps its text in the file', (t) => {
  const place = setUp(t);
  const result = run(place, ['add', 'buy\nmilk']);
  assertWorks(result);
  assert.match(result.stdout, /^Added 1\. buy milk$/m);
  assert.equal(run(place, ['list']).stdout, '1. [open] buy milk\n');
  assert.equal(read(place.file).items[0].text, 'buy\nmilk');
});

test('criterion 3: add with no file says so, starts a list, and saves item 1', (t) => {
  const place = setUp(t);
  const result = run(place, ['add', 'buy', 'milk']);
  assertWorks(result);
  assert.equal(result.stdout, `Found no list file at ${place.file}. Started a new list.\nAdded 1. buy milk\n`);
  assert.deepEqual(read(place.file), { nextNumber: 2, items: [OPEN] });
});

test('criterion 4: list with no file says so, and creates none', (t) => {
  const place = setUp(t);
  const result = run(place, ['list']);
  assertWorks(result);
  assert.equal(result.stdout, `Found no list file at ${place.file}.\n`);
  assert.deepEqual(fs.readdirSync(place.folder), []);
});

test('criterion 5: every command fails on a damaged file, names it, and keeps its bytes', async (t) => {
  const item = (change) => ({ nextNumber: 3, items: [{ ...OPEN, ...change }] });
  const damaged = {
    'an empty file': '',
    'only a space': ' ',
    'not JSON': 'buy milk',
    'half a list': JSON.stringify(LIST).slice(0, 30),
    'bytes that are not UTF-8': Buffer.from(JSON.stringify(LIST).replace('milk', 'm\xfflk'), 'latin1'),
    'null': null,
    'a string': 'buy milk',
    'an array': [OPEN],
    'an empty object': {},
    'no nextNumber': { items: [] },
    'no items': { nextNumber: 1 },
    'an extra key': { ...LIST, owner: 'Sam' },
    'items that are not an array': { nextNumber: 1, items: {} },
    'an item that is null': { nextNumber: 1, items: [null] },
    'an item with an extra key': item({ due: 'today' }),
    'an item with a missing key': item({ done: undefined }),
    'number 0': item({ number: 0 }),
    'a number that is not whole': item({ number: 1.5 }),
    'a number in quotes': item({ number: '1' }),
    'the same number twice': { nextNumber: 3, items: [OPEN, OPEN] },
    'nextNumber that an item has': { nextNumber: 1, items: [OPEN] },
    'nextNumber 0': { nextNumber: 0, items: [] },
    'nextNumber above the safe limit': { nextNumber: 2 ** 53, items: [] },
    'text that is not a string': item({ text: 5 }),
    'blank text': item({ text: ' ' }),
    'done that is not true or false': item({ done: 'no' }),
  };
  const asText = new Set(['an empty file', 'only a space', 'not JSON', 'half a list']);
  for (const [name, content] of Object.entries(damaged)) {
    for (const args of COMMANDS) {
      await t.test(`${args[0]}: ${name}`, (t) => {
        const place = setUp(t);
        const raw = asText.has(name) || Buffer.isBuffer(content);
        fs.writeFileSync(place.file, raw ? content : JSON.stringify(content));
        const before = fs.readFileSync(place.file);
        const result = run(place, args);
        assertFails(result, /damaged/);
        assert.match(result.stderr, literal(place.file));
        assert.deepEqual(fs.readFileSync(place.file), before);
        assert.deepEqual(fs.readdirSync(place.folder), ['list.json']);
      });
    }
  }
});

test('criterion 5: every command fails on a file that it cannot read, and leaves it as it was', async (t) => {
  for (const args of COMMANDS) {
    await t.test(`${args[0]}: no read permission`, { skip: process.getuid?.() === 0 && 'root can read every file' }, (t) => {
      const place = setUp(t);
      write(place.file, LIST);
      fs.chmodSync(place.file, 0o200);
      const result = run(place, args);
      fs.chmodSync(place.file, 0o600);
      assertFails(result, /Cannot read/);
      assert.match(result.stderr, literal(place.file));
      assert.deepEqual(read(place.file), LIST);
    });
    await t.test(`${args[0]}: a folder`, (t) => {
      const place = setUp(t);
      fs.mkdirSync(place.file);
      const result = run(place, args);
      assertFails(result, /Cannot read/);
      assert.match(result.stderr, literal(place.file));
      assert.ok(fs.statSync(place.file).isDirectory());
    });
    await t.test(`${args[0]}: a link to nowhere`, (t) => {
      const place = setUp(t);
      const target = path.join(place.folder, 'gone.json');
      fs.symlinkSync(target, place.file);
      const result = run(place, args);
      assertFails(result, /Cannot read/);
      assert.match(result.stderr, literal(place.file));
      assert.equal(fs.readlinkSync(place.file), target);
      assert.deepEqual(fs.readdirSync(place.folder), ['list.json']);
    });
  }
});

// Replaces one function of node:fs in the command. The command sees it however it imports it.
const replaceFs = (name, body) => `
  import fs from 'node:fs';
  import { syncBuiltinESMExports } from 'node:module';
  const real = fs.${name};
  fs.${name} = (...args) => { ${body} };
  syncBuiltinESMExports();
`;

test('criterion 6: a stop halfway through the write leaves the whole old list', (t) => {
  const place = setUp(t);
  write(place.file, LIST);
  const preload = replaceFs('writeFileSync', `
    const text = String(args[1]);
    real(args[0], text.slice(0, text.length / 2), args[2]);
    process.kill(process.pid, 'SIGKILL');
  `);
  const result = run(place, ['add', 'water the plants'], { preload });
  assert.equal(result.signal, 'SIGKILL');
  assert.deepEqual(read(place.file), LIST);
  const [part, ...others] = fs.readdirSync(place.folder).filter((name) => name !== 'list.json');
  assert.deepEqual(others, []);
  const text = fs.readFileSync(path.join(place.folder, part), 'utf8');
  assert.ok(text.length > 0, 'the stop came after a part of the new list was written');
  assert.throws(() => JSON.parse(text));

  assertWorks(run(place, ['add', 'water the plants']));
  assert.equal(read(place.file).items.length, 3);
});

test('criterion 6: a stop before the new list takes its place leaves the whole old list', (t) => {
  const place = setUp(t);
  write(place.file, LIST);
  const preload = replaceFs('renameSync', `process.kill(process.pid, 'SIGKILL');`);
  const result = run(place, ['add', 'water the plants'], { preload });
  assert.equal(result.signal, 'SIGKILL');
  assert.deepEqual(read(place.file), LIST);
  const [whole] = fs.readdirSync(place.folder).filter((name) => name !== 'list.json');
  assert.equal(read(path.join(place.folder, whole)).items.length, 3);
});

test('a save that fails says so, keeps the old list, and leaves no other file', (t) => {
  const place = setUp(t);
  write(place.file, LIST);
  const preload = replaceFs('renameSync', `throw Object.assign(new Error('EIO: i/o error'), { code: 'EIO' });`);
  const result = run(place, ['add', 'water the plants'], { preload });
  assertFails(result, /Cannot save/);
  assert.match(result.stderr, literal(place.file));
  assert.deepEqual(read(place.file), LIST);
  assert.deepEqual(fs.readdirSync(place.folder), ['list.json']);
});

test('add with no file does not say that it started a list when the save fails', (t) => {
  const place = setUp(t);
  const file = path.join(place.folder, 'no-such-folder', 'list.json');
  assertFails(run({ ...place, file }, ['add', 'buy milk']), /Cannot save/);
  assert.deepEqual(fs.readdirSync(place.folder), []);
});

test('add fails on a read-only file, and keeps it', { skip: process.getuid?.() === 0 && 'root can write every file' }, (t) => {
  const place = setUp(t);
  write(place.file, LIST);
  fs.chmodSync(place.file, 0o444);
  const result = run(place, ['add', 'water the plants']);
  assertFails(result, /read-only/);
  assert.match(result.stderr, literal(place.file));
  assert.deepEqual(read(place.file), LIST);
  assertWorks(run(place, ['list']));
});

test('add keeps the permissions of the file, and a link to it', (t) => {
  const place = setUp(t);
  const real = path.join(place.folder, 'real.json');
  write(real, LIST);
  fs.chmodSync(real, 0o600);
  fs.symlinkSync(real, place.file);
  assertWorks(run(place, ['add', 'water the plants']));
  assert.equal(fs.readlinkSync(place.file), real);
  assert.equal(read(real).items.length, 3);
  assert.equal(fs.statSync(real).mode & 0o777, 0o600);
});

test('add with no text or blank text fails, and changes nothing', (t) => {
  const place = setUp(t);
  for (const args of [['add'], ['add', ''], ['add', ' ', '\n']]) {
    assertFails(run(place, args), /text/);
    assert.deepEqual(fs.readdirSync(place.folder), []);
  }
});

test('add never saves a list that the next command calls damaged', (t) => {
  const place = setUp(t);
  const full = { nextNumber: Number.MAX_SAFE_INTEGER, items: [OPEN] };
  write(place.file, full);
  assertFails(run(place, ['add', 'one more']), /Cannot save/);
  assert.deepEqual(read(place.file), full);
});

test('with no TODO_FILE, the list is .todo.json in the home folder', (t) => {
  const place = setUp(t);
  const result = run(place, ['add', 'buy milk'], { env: { TODO_FILE: undefined } });
  assertWorks(result);
  assert.deepEqual(fs.readdirSync(place.folder), ['.todo.json']);
  assert.deepEqual(read(path.join(place.folder, '.todo.json')).items, [OPEN]);
});

test('an empty TODO_FILE or an empty home folder setting fails, and creates nothing', (t) => {
  const place = setUp(t);
  for (const args of COMMANDS) {
    assertFails(run(place, args, { env: { TODO_FILE: '' } }), /TODO_FILE/);
    assertFails(run(place, args, { env: { TODO_FILE: undefined, HOME: '', USERPROFILE: '' } }), /home folder/);
  }
  assert.deepEqual(fs.readdirSync(place.folder), []);
});
