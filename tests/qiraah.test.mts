import test from 'node:test';
import assert from 'node:assert/strict';
import {readingItems,readingFor,readingTopics,readingDifficultyLabels,readingSkillLabels} from '../lib/reading.ts';

test('bank Qira\'ah berisi tepat 60 bacaan',()=>{
  assert.equal(readingItems.length,60);
  assert.equal(new Set(readingItems.map(item=>item.id)).size,60);
});

test('setiap tingkat kesulitan memiliki 20 bacaan',()=>{
  for(const level of Object.keys(readingDifficultyLabels) as ('mudah'|'sedang'|'sulit')[]){
    assert.equal(readingItems.filter(item=>item.difficulty===level).length,20,level);
  }
});

test('empat jenis bacaan memiliki lima bacaan pada setiap tingkat',()=>{
  assert.equal(readingTopics.length,4);
  for(const level of ['mudah','sedang','sulit'] as const){
    for(const topic of readingTopics){
      assert.equal(readingFor(level,topic.id).length,5,`${level}/${topic.id}`);
    }
  }
});

test('setiap soal memiliki empat opsi dan kunci yang valid',()=>{
  for(const item of readingItems){
    assert.equal(item.choices.length,4,item.id);
    assert.ok(Number.isInteger(item.answer)&&item.answer>=0&&item.answer<4,item.id);
    assert.ok(item.passage.trim().length>20,item.id);
    assert.ok(item.translation.trim().length>10,item.id);
    assert.ok(item.explanation.trim().length>10,item.id);
    assert.ok(item.vocabulary.length>=2,item.id);
  }
});

test('filter semua topik dan satu topik menghasilkan jumlah yang benar',()=>{
  assert.equal(readingFor('mudah','all').length,20);
  assert.equal(readingFor('sedang','academic').length,5);
  assert.equal(readingFor('sulit','narrative').length,5);
});

test('semua keterampilan membaca mempunyai label',()=>{
  assert.equal(Object.keys(readingSkillLabels).length,5);
  for(const item of readingItems) assert.ok(readingSkillLabels[item.skill],item.id);
});

test('setiap bacaan memuat teks Arab dan tanda harakat',()=>{
  for(const item of readingItems){
    assert.match(item.passage,/[\u0600-\u06FF]/,item.id);
    assert.match(item.passage,/[\u064B-\u0652]/,item.id);
  }
});

test('opsi jawaban tidak berulang dalam satu soal',()=>{
  for(const item of readingItems){
    assert.equal(new Set(item.choices).size,4,item.id);
  }
});
