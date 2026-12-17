(() => {
  'use strict';
  const rate = 44100, beat = rate / 2, frames = beat * 16;
  const encode = text => new TextEncoder().encode(text);
  const brief = 'Which groove leaves more room for the melody? A plays straight eighths. B delays only the offbeat hi-hats by 40 ms. Melody, levels and tempo stay fixed. Import both WAVs on separate tracks at bar 1, 120 BPM, 4/4. Alternate solo through bar 5. Revise B and export a mix. Keep these four files together. Private testing only.';
  const manifest = {
    version: 1, bpm: 120, meter: '4/4', startBar: 1, bars: 4, sampleRate: rate,
    source: 'Original synthetic tones and seeded noise', credit: 'Johnson groove exercise',
    allowedUse: 'Private alignment and revision testing only',
    generationMethod: 'Rule-based sine oscillators and deterministic noise',
    files: ['A', 'B'].map(variant => ({ variant, file: variant + '.wav' }))
  };

  function wav(delay) {
    const bytes = new Uint8Array(44 + frames * 2);
    const view = new DataView(bytes.buffer);
    bytes.set(encode('RIFF    WAVEfmt '));
    bytes.set(encode('data'), 36);
    for (const [offset, value] of [[4, bytes.length - 8], [16, 16], [24, rate], [28, rate * 2], [40, frames * 2]])
      view.setUint32(offset, value, true);
    for (const [offset, value] of [[20, 1], [22, 1], [32, 2], [34, 16]])
      view.setUint16(offset, value, true);

    const notes = [220, 330, 392, 294, 220, 262, 330, 196];
    let seed = 42;
    for (let i = 0; i < frames; i++) {
      const n = Math.floor(i / beat), phase = i % beat, t = phase / rate;
      const tone = Math.sin(2 * Math.PI * notes[n % notes.length] * t);
      const kick = Math.sin(2 * Math.PI * 60 * t) * Math.exp(-22 * t);
      const hat = phase < beat / 2 ? phase : phase - beat / 2 - delay;
      let sample = 0.32 * tone * Math.min(1, t * 200, (0.5 - t) * 100) * Math.exp(-4 * t) + 0.35 * kick;
      if (hat >= 0 && hat < 2205) {
        seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
        sample += 0.28 * (seed / 2147483648 - 1) * Math.exp(-hat / 400);
      }
      view.setInt16(44 + i * 2, Math.round(sample * 32767), true);
    }
    return bytes;
  }

  // Stored ZIP entries with fixed ASCII filenames and a DOS date of 1980-01-01.
  function archive(files) {
    const local = [], directory = [];
    let offset = 0, size = 0;
    function words(...values) {
      const bytes = new Uint8Array(values.length * 2);
      values.forEach((value, i) => new DataView(bytes.buffer).setUint16(i * 2, value, true));
      return bytes;
    }
    for (const [name, data] of Object.entries(files)) {
      let crc = -1;
      for (const byte of data) {
        crc ^= byte;
        for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
      }
      crc = ~crc;
      const len = data.length, filename = encode(name);
      const common = [20, 0, 0, 0, 33, crc, crc >>> 16, len, len >>> 16, len, len >>> 16, filename.length, 0];
      const header = words(0x4b50, 0x0403, ...common);
      const entry = words(0x4b50, 0x0201, 20, ...common, 0, 0, 0, 0, 0, offset, offset >>> 16);
      local.push(header, filename, data);
      directory.push(entry, filename);
      offset += header.length + filename.length + len;
      size += entry.length + filename.length;
    }
    const count = Object.keys(files).length;
    return new Blob([...local, ...directory, words(0x4b50, 0x0605, 0, 0, count, count, size, size >>> 16, offset, offset >>> 16, 0)], { type: 'application/zip' });
  }

  function build() {
    return { 'A.wav': wav(0), 'B.wav': wav(1764), 'brief.txt': encode(brief), 'manifest.json': encode(JSON.stringify(manifest, null, 2)) };
  }
  if (typeof module !== 'undefined') { module.exports = { build, archive }; return; }
  const get = id => document.getElementById('groove-' + id);
  const status = message => { get('status').textContent = message; };
  get('brief').textContent = brief;
  let files;
  get('panel').addEventListener('toggle', () => {
    if (!get('panel').open) { get('audio').pause(); return; }
    if (files) return;
    try {
      const pack = build();
      get('save').href = URL.createObjectURL(archive(pack));
      files = pack;
      status('Ready. Choose A or B, or download the ZIP.');
    } catch { status('Could not prepare files. Close and reopen to retry.'); }
  });
  const player = get('audio');
  for (const variant of ['A', 'B']) get(variant).onclick = () => {
    if (!files) return;
    URL.revokeObjectURL(player.src);
    player.src = URL.createObjectURL(new Blob([files[variant + '.wav']], { type: 'audio/wav' }));
    player.setAttribute('aria-label', 'Groove ' + variant);
    player.play().then(() => status('Playing ' + variant)).catch(error => {
      if (error.name !== 'AbortError') status('Playback unavailable. Try the downloaded WAV.');
    });
  };
  get('stop').onclick = () => { player.pause(); player.currentTime = 0; status('Stopped.'); };
  player.onended = () => status('Finished. Choose either groove to replay.');
  get('save').onclick = () => status('Download requested. Extract Johnson-groove.zip in Files.');
})();
