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
