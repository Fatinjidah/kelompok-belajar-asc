import test from 'node:test';
import assert from 'node:assert/strict';
import {writingTasks,writingFor,writingModes,matchesWriting,normalizeWriting} from '../lib/kitabah.ts';
test('60 unique writing tasks with 5 per difficulty and mode',()=>{assert.equal(writingTasks.length,60);assert.equal(new Set(writingTasks.map(x=>x.id)).size,60);for(const d of ['mudah','sedang','sulit'] as const)for(const m of Object.keys(writingModes) as (keyof typeof writingModes)[]){assert.equal(writingFor(d,m).length,5);}assert.ok(writingTasks.every(t=>t.sample&&t.hint&&(t.mode==='dictation'||t.prompt)));});
test('writing comparison strips vowels and punctuation but preserves hamzah and letter forms',()=>{assert.ok(matchesWriting('ذهبت إلى الجامعة','ذَهَبْتُ إِلَى الْجَامِعَةِ.'));assert.ok(!matchesWriting('ذهبت الى الجامعه','ذَهَبْتُ إِلَى الْجَامِعَةِ.'));assert.ok(!matchesWriting('',''));assert.equal(normalizeWriting('  كِتَابٌ،  جَدِيدٌ! '),'كتاب جديد');});
test('all correction tasks actually differ without diacritics',()=>{for(const t of writingTasks.filter(t=>t.mode==='correction'))assert.ok(!matchesWriting(t.prompt,t.sample),t.id);});
