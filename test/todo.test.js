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
  ['list', '--open'],
  ['list', '--done'],
  ['done', '1'],
  ['remove', '1'],
  ['clear', '--done'],
];

const OPEN = { number: 1, text: 'buy milk', done: false };
const DONE = { number: 2, text: 'call Sam', done: true };
const LIST = { nextNumber: 3, items: [OPEN, DONE] };

const THIRD = { number: 3, text: 'water the plants', done: false };
const THREE_OPEN = { nextNumber: 4, items: [OPEN, { ...DONE, done: false }, THIRD] };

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
  // JSON.parse keeps only the last of two equal keys, so these files look like valid lists after it.
  const twice = {
    'the key items twice': `{"nextNumber":3,"items":[${JSON.stringify(OPEN)}],"items":[${JSON.stringify(DONE)}]}`,
    'the key items twice, once with an escape': `{"nextNumber":3,"\\u0069tems":[${JSON.stringify(OPEN)}],"items":[]}`,
    'the key nextNumber twice': '{"nextNumber":9,"nextNumber" : 3,"items":[]}',
    'the key text twice in an item': '{"nextNumber":3,"items":[{"number":1,"text":"a","text":"b","done":false}]}',
  };
  const damaged = {
    ...twice,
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
  const asText = new Set(['an empty file', 'only a space', 'not JSON', 'half a list', ...Object.keys(twice)]);
  for (const [name, content] of Object.entries(damaged)) {
    for (const args of COMMANDS) {
      await t.test(`${args.join(' ')}: ${name}`, (t) => {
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
    await t.test(`${args.join(' ')}: no read permission`, { skip: process.getuid?.() === 0 && 'root can read every file' }, (t) => {
      const place = setUp(t);
      write(place.file, LIST);
      fs.chmodSync(place.file, 0o200);
      const result = run(place, args);
      fs.chmodSync(place.file, 0o600);
      assertFails(result, /Cannot read/);
      assert.match(result.stderr, literal(place.file));
      assert.deepEqual(read(place.file), LIST);
    });
    await t.test(`${args.join(' ')}: a folder`, (t) => {
      const place = setUp(t);
      fs.mkdirSync(place.file);
      const result = run(place, args);
      assertFails(result, /Cannot read/);
      assert.match(result.stderr, literal(place.file));
      assert.ok(fs.statSync(place.file).isDirectory());
    });
    await t.test(`${args.join(' ')}: a link to nowhere`, (t) => {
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

// Replaces functions of node:fs in the command. The command sees them however it imports them.
const replaceAllFs = (bodies) => `
  import fs from 'node:fs';
  import { syncBuiltinESMExports } from 'node:module';
  ${Object.entries(bodies).map(([name, body]) => `{
    const real = fs.${name};
    fs.${name} = (...args) => { ${body} };
  }`).join('\n')}
  syncBuiltinESMExports();
`;
const replaceFs = (name, body) => replaceAllFs({ [name]: body });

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

test('a cleanup that fails keeps the message of the save, and names the file that is left', (t) => {
  const place = setUp(t);
  write(place.file, LIST);
  const fail = (code) => `throw Object.assign(new Error('${code}'), { code: '${code}' });`;
  const preload = replaceAllFs({ renameSync: fail('EIO'), rmSync: fail('EACCES') });
  const result = run(place, ['add', 'water the plants'], { preload });
  assertFails(result, /Cannot save to .* \(EIO\)\. Nothing was changed\./);
  assert.deepEqual(read(place.file), LIST);
  const [left, ...others] = fs.readdirSync(place.folder).filter((name) => name !== 'list.json');
  assert.deepEqual(others, []);
  assert.match(result.stderr, literal(path.join(place.folder, left)));
});

test('a list file with a very long name can be saved', (t) => {
  const place = setUp(t);
  const file = path.join(place.folder, `${'a'.repeat(250)}.json`);
  assertWorks(run({ ...place, file }, ['add', 'buy milk']));
  assertWorks(run({ ...place, file }, ['done', '1']));
  assert.deepEqual(read(file).items, [{ ...OPEN, done: true }]);
  assert.deepEqual(fs.readdirSync(place.folder), [path.basename(file)]);
});

test('a text that looks like keys of the list file is not a damaged file', (t) => {
  const place = setUp(t);
  const texts = ['"items": [], "number": 1', 'a \\" : b \\', '{"text":"x"}', '\\', '":'];
  for (const text of texts) assertWorks(run(place, ['add', '--', text]));
  assertWorks(run(place, ['list']));
  assert.deepEqual(read(place.file).items.map((item) => item.text), texts);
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

test('a save through a link writes only in the folder of the real file', { skip: process.getuid?.() === 0 && 'root can write in every folder' }, (t) => {
  const place = setUp(t);
  const links = path.join(place.folder, 'links');
  const real = path.join(place.folder, 'real.json');
  const file = path.join(links, 'list.json');
  write(real, LIST);
  fs.mkdirSync(links);
  fs.symlinkSync(real, file);
  fs.chmodSync(links, 0o500);
  const result = run({ ...place, file }, ['add', 'water the plants']);
  fs.chmodSync(links, 0o700);
  assertWorks(result);
  assert.equal(read(real).items.length, 3);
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

test('criterion 7: done marks only the item with that number', (t) => {
  const place = setUp(t);
  write(place.file, THREE_OPEN);
  const result = run(place, ['done', '2']);
  assertWorks(result);
  assert.equal(result.stdout, 'Done 2. call Sam\n');
  assert.deepEqual(read(place.file), { nextNumber: 4, items: [OPEN, DONE, THIRD] });
  assert.equal(run(place, ['list']).stdout, '1. [open] buy milk\n2. [done] call Sam\n3. [open] water the plants\n');
});

test('criterion 8: done on a done item says so, and does not write the file', (t) => {
  const place = setUp(t);
  write(place.file, LIST);
  const before = fs.readFileSync(place.file);
  const { ino, mtimeMs } = fs.statSync(place.file);
  const result = run(place, ['done', '2']);
  assertWorks(result);
  assert.equal(result.stdout, 'Item 2 is already done: call Sam\n');
  assert.deepEqual(fs.readFileSync(place.file), before);
  const after = fs.statSync(place.file);
  assert.deepEqual({ ino: after.ino, mtimeMs: after.mtimeMs }, { ino, mtimeMs });
});

test('criterion 9: remove takes out only the item with that number', (t) => {
  const place = setUp(t);
  write(place.file, THREE_OPEN);
  const result = run(place, ['remove', '2']);
  assertWorks(result);
  assert.equal(result.stdout, 'Removed 2. call Sam\n');
  assert.deepEqual(read(place.file), { nextNumber: 4, items: [OPEN, THIRD] });
  assert.equal(run(place, ['list']).stdout, '1. [open] buy milk\n3. [open] water the plants\n');
});

test('criterion 10: a new item never gets the number of a removed one', async (t) => {
  await t.test('after the item with the highest number goes', (t) => {
    const place = setUp(t);
    write(place.file, THREE_OPEN);
    assertWorks(run(place, ['remove', '3']));
    assert.equal(run(place, ['add', 'call Kim']).stdout, 'Added 4. call Kim\n');
    assert.deepEqual(read(place.file).items.map((item) => item.number), [1, 2, 4]);
  });
  await t.test('after the only item goes', (t) => {
    const place = setUp(t);
    write(place.file, { nextNumber: 2, items: [OPEN] });
    assertWorks(run(place, ['remove', '1']));
    assert.equal(run(place, ['list']).stdout, 'The list is empty.\n');
    assert.equal(run(place, ['add', 'call Kim']).stdout, 'Added 2. call Kim\n');
  });
});

test('criterion 11: done and remove fail on a wrong number, and change nothing', async (t) => {
  const refused = [
    [], ['1', '2'], ['1', 'x'], [''], [' '], ['milk'], ['0'], ['-1'], ['+1'], ['01'], ['1.0'], ['1.5'],
    ['1e0'], ['0x1'], ['1x'], [' 1'], ['1\n'], ['\u0661'],
  ];
  const notInList = ['4', '99999999999999999999'];
  for (const name of ['done', 'remove']) {
    const check = (label, values, message) => t.test(`${name}: ${label}`, (t) => {
      const place = setUp(t);
      write(place.file, THREE_OPEN);
      const before = fs.readFileSync(place.file);
      const result = run(place, [name, ...values]);
      assertFails(result, message);
      assert.deepEqual(fs.readFileSync(place.file), before);
    });
    for (const values of refused) await check(JSON.stringify(values), values, literal(`todo ${name} 2`));
    for (const value of notInList) await check(`${value} is not in the list`, [value], literal(`no item ${value}`));
  }
});

test('criterion 12: done and remove with no file fail, say so, and create none', (t) => {
  const place = setUp(t);
  for (const name of ['done', 'remove']) {
    assertFails(run(place, [name, '1']), literal(`Found no list file at ${place.file}.`));
    assert.deepEqual(fs.readdirSync(place.folder), []);
  }
});

test('done and remove show an item with a line break on one line', (t) => {
  const place = setUp(t);
  write(place.file, { nextNumber: 2, items: [{ ...OPEN, text: 'buy\nmilk' }] });
  assert.equal(run(place, ['done', '1']).stdout, 'Done 1. buy milk\n');
  assert.equal(run(place, ['done', '1']).stdout, 'Item 1 is already done: buy milk\n');
  assert.equal(run(place, ['remove', '1']).stdout, 'Removed 1. buy milk\n');
});

test('criterion 13: a filter shows only the items of its kind, with their numbers', (t) => {
  const place = setUp(t);
  write(place.file, { nextNumber: 5, items: [OPEN, DONE, THIRD, { number: 4, text: 'call Kim', done: true }] });
  const open = run(place, ['list', '--open']);
  assertWorks(open);
  assert.equal(open.stdout, '1. [open] buy milk\n3. [open] water the plants\n');
  const done = run(place, ['list', '--done']);
  assertWorks(done);
  assert.equal(done.stdout, '2. [done] call Sam\n4. [done] call Kim\n');
});

test('criterion 14: a filter says that there is no item of its kind', async (t) => {
  const cases = [
    ['open', 'only done items', [DONE]],
    ['done', 'only open items', [OPEN]],
    ['open', 'an empty list', []],
    ['done', 'an empty list', []],
  ];
  for (const [kind, label, items] of cases) {
    await t.test(`list --${kind}: ${label}`, (t) => {
      const place = setUp(t);
      write(place.file, { nextNumber: 3, items });
      const result = run(place, ['list', `--${kind}`]);
      assertWorks(result);
      assert.equal(result.stdout, `The list has no ${kind} items.\n`);
    });
  }
});

test('criterion 4: a filter with no file says so, and creates none', (t) => {
  const place = setUp(t);
  for (const option of ['--open', '--done']) {
    const result = run(place, ['list', option]);
    assertWorks(result);
    assert.equal(result.stdout, `Found no list file at ${place.file}.\n`);
    assert.deepEqual(fs.readdirSync(place.folder), []);
  }
});

test('criterion 15: a wrong command fails, shows how to use the tool, and does not read the list', async (t) => {
  const examples = [
    'todo add buy milk', 'todo add -- -5 degrees', 'todo list', 'todo list --open', 'todo list --done',
    'todo done 2', 'todo remove 2', 'todo clear --done',
  ];
  const wrong = [
    [[], 'Give a command.'],
    [['delete', '1'], 'Unknown command: delete'],
    [['toString'], 'Unknown command: toString'],
    [['--help'], 'Unknown command: --help'],
    [['add', 'milk', '--urgent'], 'Unknown option: --urgent'],
    [['add', '-5', 'degrees'], 'Unknown option: -5'],
    [['add', '--open', 'milk'], 'Unknown option: --open'],
    [['list', '--all'], 'Unknown option: --all'],
    [['list', '--open=yes'], 'Unknown option: --open=yes'],
    [['done', '1', '--open'], 'Unknown option: --open'],
    [['remove', '1', '-f'], 'Unknown option: -f'],
    [['add'], 'An item needs a text.'],
    [['add', '--'], 'An item needs a text.'],
    [['done'], 'Give the number of one item.'],
    [['remove'], 'Give the number of one item.'],
    [['list', '--open', '--done'], 'Give todo list only --open or --done, or nothing.'],
    [['list', 'done'], 'Give todo list only --open or --done, or nothing.'],
    [['list', '--', '--open'], 'Give todo list only --open or --done, or nothing.'],
    [['clear', '--open'], 'Unknown option: --open'],
    [['clear', '--done=yes'], 'Unknown option: --done=yes'],
    [['clear'], 'Give todo clear the option --done, once, and nothing else.'],
    [['clear', 'done'], 'Give todo clear the option --done, once, and nothing else.'],
    [['clear', '--done', '--done'], 'Give todo clear the option --done, once, and nothing else.'],
    [['clear', '--done', '2'], 'Give todo clear the option --done, once, and nothing else.'],
    [['clear', '--', '--done'], 'Give todo clear the option --done, once, and nothing else.'],
  ];
  for (const [args, message] of wrong) {
    await t.test(['todo', ...args].join(' '), (t) => {
      const place = setUp(t);
      // A command that read this file would say that it is damaged.
      fs.writeFileSync(place.file, 'not a list');
      const result = run(place, args);
      assertFails(result, /./);
      const [first, ...usage] = result.stderr.trimEnd().split('\n');
      assert.equal(first, message);
      for (const example of examples) {
        assert.ok(usage.some((line) => line.trim().split(/ {2,}/)[0] === example), `the usage text has ${example}`);
      }
      assert.equal(fs.readFileSync(place.file, 'utf8'), 'not a list');
    });
  }
});

test('clear --done removes each done item, and keeps each open item as it was', (t) => {
  const place = setUp(t);
  const fourth = { number: 4, text: 'call\nKim', done: true };
  // The numbers are not in order, so the output shows that it follows the list.
  write(place.file, { nextNumber: 5, items: [fourth, THIRD, DONE, OPEN] });
  const result = run(place, ['clear', '--done']);
  assertWorks(result);
  assert.equal(result.stdout, 'Removed 4. call Kim\nRemoved 2. call Sam\n');
  assert.deepEqual(read(place.file), { nextNumber: 5, items: [THIRD, OPEN] });
});

test('a new item never gets the number of a cleared one', (t) => {
  const place = setUp(t);
  write(place.file, { nextNumber: 3, items: [{ ...OPEN, done: true }, DONE] });
  assertWorks(run(place, ['clear', '--done']));
  assert.equal(run(place, ['list']).stdout, 'The list is empty.\n');
  assert.equal(run(place, ['add', 'call Kim']).stdout, 'Added 3. call Kim\n');
});

test('clear --done with no done item says so, and does not write the file', async (t) => {
  for (const [label, items] of [['only open items', [OPEN, THIRD]], ['an empty list', []]]) {
    await t.test(label, (t) => {
      const place = setUp(t);
      write(place.file, { nextNumber: 4, items });
      const before = fs.readFileSync(place.file);
      const { ino, mtimeMs } = fs.statSync(place.file);
      const result = run(place, ['clear', '--done']);
      assertWorks(result);
      assert.equal(result.stdout, 'The list has no done items.\n');
      assert.deepEqual(fs.readFileSync(place.file), before);
      const after = fs.statSync(place.file);
      assert.deepEqual({ ino: after.ino, mtimeMs: after.mtimeMs }, { ino, mtimeMs });
    });
  }
});

test('clear --done with no file fails, says so, and creates none', (t) => {
  const place = setUp(t);
  assertFails(run(place, ['clear', '--done']), literal(`Found no list file at ${place.file}.`));
  assert.deepEqual(fs.readdirSync(place.folder), []);
});

test('clear --done does not say that an item went when the save fails', (t) => {
  const place = setUp(t);
  write(place.file, LIST);
  const preload = replaceFs('renameSync', `throw Object.assign(new Error('EIO: i/o error'), { code: 'EIO' });`);
  assertFails(run(place, ['clear', '--done'], { preload }), /Cannot save/);
  assert.deepEqual(read(place.file), LIST);
});

test('a message shows a wrong word with control characters on one line', (t) => {
  const place = setUp(t);
  for (const [args, message] of [
    [['de\n\u001blete'], 'Unknown command: de lete'],
    [['list', '--o\n\u001bpen'], 'Unknown option: --o pen'],
  ]) {
    const result = run(place, args);
    assertFails(result, /./);
    assert.equal(result.stderr.split('\n')[0], message);
  }
});

test('add takes each word after the first -- as text, and a single - too', (t) => {
  const place = setUp(t);
  for (const [words, text] of [
    [['--', '-5', 'degrees'], '-5 degrees'],
    [['call', 'Sam', '-', 'urgent'], 'call Sam - urgent'],
    [['milk', '--', '--urgent', '--', 'now'], 'milk --urgent -- now'],
  ]) {
    assertWorks(run(place, ['add', ...words]));
    assert.equal(read(place.file).items.at(-1).text, text);
  }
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
