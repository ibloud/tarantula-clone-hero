const test = require('node:test');
const assert = require('node:assert/strict');
const { build, archive } = require('../groove.js');

test('four aligned bars differ only in offbeat hat windows', async () => {
  const files = build();
  const m = JSON.parse(Buffer.from(files['manifest.json']));
  assert.deepEqual([m.version, m.bpm, m.meter, m.startBar, m.bars], [1, 120, '4/4', 1, 4]);
  for (const key of ['source', 'credit', 'allowedUse', 'generationMethod']) assert.ok(m[key]);
  const [a, b] = m.files.map(({file, variant}) => {
    assert.equal(file, variant + '.wav');
    const data = Buffer.from(files[file]);
    assert.equal(data.toString('ascii', 0, 4), 'RIFF');
    assert.equal(data.readUInt32LE(24), 44100);
    assert.equal(data.length, 44 + 44100 * 8 * 2);
    return data.subarray(44);
  });
  for (let n = 0; n < 16; n++) {
    const start = n * 44100, off = start + 22050, end = off + 2 * (1764 + 2205);
    assert.ok(a.subarray(start, off).equals(b.subarray(start, off)));
    assert.ok(!a.subarray(off, end).equals(b.subarray(off, end)));
    assert.ok(a.subarray(end, start + 44100).equals(b.subarray(end, start + 44100)));
  }
  assert.equal(archive(files).type, 'application/zip');
});

test('ZIP local entries match the manifest and original payloads', async () => {
  const files = build();
  const zip = Buffer.from(await archive(files).arrayBuffer());
  const entries = new Map();
  let offset = 0;
  while (zip.readUInt32LE(offset) === 0x04034b50) {
    const length = zip.readUInt32LE(offset + 18);
    const nameLength = zip.readUInt16LE(offset + 26);
    const extraLength = zip.readUInt16LE(offset + 28);
    const name = zip.toString('ascii', offset + 30, offset + 30 + nameLength);
    const start = offset + 30 + nameLength + extraLength;
    const end = start + length;
    assert.ok(end <= zip.length, 'entry within archive');
    assert.equal(entries.has(name), false, 'no duplicate entry');
    entries.set(name, zip.subarray(start, end));
    offset = end;
  }
  assert.equal(zip.readUInt32LE(offset), 0x02014b50, 'central directory follows entries');
  assert.deepEqual([...entries.keys()].sort(), Object.keys(files).sort());
  for (const [name, bytes] of Object.entries(files)) {
    assert.ok(entries.get(name).equals(Buffer.from(bytes)), name + ' content unchanged');
  }
  const manifest = JSON.parse(entries.get('manifest.json'));
  assert.deepEqual(manifest.files.map(item => item.file), ['A.wav', 'B.wav']);
  for (const item of manifest.files) assert.ok(entries.has(item.file));
});
