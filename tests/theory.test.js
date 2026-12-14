'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const load = lang => {
  const ctx = vm.createContext({document: {documentElement: {lang}}});
  for (const file of ['locales/'+lang+'.js','js/i18n.js','js/music-theory.js']) vm.runInContext(read(file), ctx, {filename:file});
  return vm.runInContext('({parse, definitions, roots, pc, mod, scaleDefs, scaleTones, generateShapes, chordVoicing, tuning, messages:ATLAS_MESSAGES})',ctx);
};
const ru = load('ru'), en = load('en');
const plain = v => JSON.parse(JSON.stringify(v));
test('both languages have identical keys and every translation is present', () => {
  assert.deepEqual(Object.keys(ru.messages).sort(), Object.keys(en.messages).sort());
  for (const [k,v] of Object.entries(ru.messages)) assert.ok(v && en.messages[k], k);
  for (const file of ['js/i18n.js','js/shell.js','js/music-theory.js','js/audio.js','js/chords.js','js/tools.js','site.js']) {
    new vm.Script(read(file), {filename:file});
    for (const m of read(file).matchAll(/atlasText\("([^"]+)"\)/g)) assert.ok(ru.messages[m[1]] && en.messages[m[1]],m[1]);
  }
});
test('all chord formulas and note spellings match across languages', () => {
  for (const root of ru.roots) for (const d of ru.definitions) {
    const a=ru.parse(root+d.s), b=en.parse(root+d.s);
    assert.deepEqual(plain(a.tones),plain(b.tones));
    assert.deepEqual(plain(a.def.ints),plain(b.def.ints));
    assert.deepEqual(plain(a.tones.map(t=>t.p)),plain(d.ints.map(n=>ru.mod(ru.pc(root)+n))));
  }
  assert.deepEqual(plain(ru.parse('Cdim').tones.map(t=>t.name)),['C','Eb','Gb']);
  assert.deepEqual(plain(ru.parse('Caug').tones.map(t=>t.name)),['C','E','G#']);
  assert.deepEqual(plain(ru.parse('Cmaj7').def.ints),[0,4,7,11]);
  assert.equal(ru.parse('D/F#').bass,'F#');
  assert.equal(ru.parse('C6/9').def.s,'6/9');
});
test('scale spelling and formulas match in both languages', () => {
  for (const root of ru.roots) for (const mode of Object.keys(ru.scaleDefs)) assert.deepEqual(plain(ru.scaleTones(root,mode)),plain(en.scaleTones(root,mode)));
  assert.deepEqual(plain(ru.scaleTones('A','pentminor').map(t=>t.name)),['A','C','D','E','G']);
});
test('computed guitar fingerings and bass notes are valid', () => {
  for (const name of ['C','Am','Cdim','Caug','G7','Cmaj7','F#m','D/F#','C6/9']) {
    const c=ru.parse(name), a=ru.generateShapes(c), b=en.generateShapes(en.parse(name));
    assert.ok(a.length,name);
    assert.deepEqual(plain(a),plain(b));
    for (const shape of a) {
      const pitches=shape.sounding.map(ru.mod);
      assert.ok(c.tones.every(t=>pitches.includes(t.p)),name);
      assert.equal(ru.mod(Math.min(...shape.sounding)),ru.pc(c.bass||c.root),name);
    }
    assert.deepEqual(plain(ru.chordVoicing(c)),plain(en.chordVoicing(en.parse(name))));
  }
});
test('both static entrypoints reference shared modules in order', () => {
  const list=['js/i18n.js','js/shell.js','js/music-theory.js','js/audio.js','js/chords.js','js/tools.js','site.js'];
  for(const [lang,prefix] of [['ru',''],['en','../']]) {
    const html=read(lang==='ru'?'index.html':'en/index.html');
    const refs=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]);
    assert.deepEqual(refs,[prefix+'locales/'+lang+'.js',...list.map(p=>prefix+p)]);
  }
});
