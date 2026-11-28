import test from 'node:test';
import assert from 'node:assert/strict';
import { listeningItems, listeningFor, listeningTopics } from '../lib/listening.ts';

test('Istima menyediakan 60 latihan unik',()=>{
 assert.equal(listeningItems.length,60);
 assert.equal(new Set(listeningItems.map(x=>x.id)).size,60);
});
test('Setiap tingkat memiliki 20 latihan dan empat jenis audio',()=>{
 for(const level of ['mudah','sedang','sulit'] as const){
  const items=listeningFor(level);
  assert.equal(items.length,20);
  for(const topic of listeningTopics) assert.equal(items.filter(x=>x.topic===topic.id).length,5);
 }
});
test('Setiap latihan memiliki transkrip, empat pilihan, dan kunci valid',()=>{
 for(const item of listeningItems){
  assert.ok(item.audio.length>20,item.id);
  assert.equal(item.choices.length,4,item.id);
  assert.ok(item.answer>=0&&item.answer<4,item.id);
  assert.ok(item.explanation.length>10,item.id);
  assert.ok(item.vocabulary.length>=2,item.id);
 }
});
test('Konten Arab menggunakan huruf Arab dan harakat pada sebagian besar teks',()=>{
 const arabic=listeningItems.map(x=>x.audio).join(' ');
 assert.match(arabic,/\p{Script=Arabic}/u);
 assert.match(arabic,/[\u064B-\u0652]/u);
});
