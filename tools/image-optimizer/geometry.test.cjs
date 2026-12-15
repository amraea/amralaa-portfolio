const test = require('node:test');
const assert = require('node:assert/strict');
const g = require('node:vm').runInThisContext(require('node:fs').readFileSync(require('node:path').join(__dirname,'geometry.js'),'utf8')+';geometry');
test('contain and no upscale', () => {
  assert.deepEqual(g(600,900,480,630), {sx:0,sy:0,cw:600,ch:900,width:420,height:630});
  assert.equal(g(32,18,480,Infinity).width,32);
});
test('landscape focal crop and clamps', () => {
  assert.equal(g(2000,630,1200,630,true,0).sx,0);
  assert.equal(g(2000,630,1200,630,true,1).sx,800);
  assert.equal(g(2000,630,1200,630,true,.5).sx,400);
});
test('portrait social crop moves vertically and keeps dimensions', () => {
  const a=g(1200,1800,1200,630,true,.5,1);
  assert.deepEqual([a.sy,a.width,a.height],[1170,1200,630]);
});
test('very small cover remains within original dimensions; invalid controls reject', () => {
  assert.deepEqual([g(320,168,1200,630,true).width,g(320,168,1200,630,true).height],[320,168]);
  assert.throws(()=>g(100,100,60,40,true,2), RangeError);
});
