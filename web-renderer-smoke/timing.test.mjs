import test from 'node:test';
import assert from 'node:assert/strict';
import {groupWords, pointAtFrame} from './timing.mjs';

test('groups words by natural pause and sentence end', () => {
  const words = [
    {text:'Cổ',start_ms:100,end_ms:250},
    {text:'mở?',start_ms:300,end_ms:500},
    {text:'Cổ',start_ms:560,end_ms:700},
    {text:'cao',start_ms:740,end_ms:950},
    {text:'nhé',start_ms:1500,end_ms:1700},
  ];
  assert.deepEqual(groupWords(words).map(group => group.map(word => word.text)), [['Cổ','mở?'],['Cổ','cao'],['nhé']]);
});
test('rejects invalid timings and out-of-order words', () => {
  assert.throws(() => groupWords([{text:'x',start_ms:4,end_ms:3}]));
  assert.throws(() => groupWords([{text:'a',start_ms:10,end_ms:30},{text:'b',start_ms:20,end_ms:40}]));
});
test('holds and interpolates supplied positions', () => {
  const frames=[{frame:0,x:10,y:30},{frame:10,x:30,y:70}];
  assert.equal(pointAtFrame(frames,-1).x,10);
  assert.deepEqual(pointAtFrame(frames,5),{frame:5,x:20,y:50});
  assert.equal(pointAtFrame(frames,20).y,70);
  assert.throws(() => pointAtFrame([{frame:1,x:0,y:0},{frame:1,x:1,y:1}],1));
});
