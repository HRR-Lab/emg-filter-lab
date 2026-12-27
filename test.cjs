// Run with node test.cjs from this directory.
const assert = require('node:assert/strict');
const html = require('node:fs').readFileSync('index.html','utf8');
const script = html.split('<script>')[1].split('</script>')[0];
const fields = {};
const document = {querySelector:key=>fields[key]??={value:100,defaultValue:100,setAttribute(){}}};
require('node:vm').runInNewContext(script,{document});
assert(fields['#chart'].innerHTML.length>100);
assert(fields['#export'].href.startsWith('data:text/csv'));
const originalCSV = fields['#export'].href;
fields['#control'].value=60;
fields['#control'].oninput();
assert.notEqual(fields['#export'].href,originalCSV);
fields['#reset'].onclick();
assert.equal(fields['#export'].href,originalCSV);
require('node:vm').runInNewContext(script.split('const slider')[0]+`for(let f=50;f<=550;f+=10){
  const h=kernel(f);
  assert(Math.abs(gain(h,0)-1)<1e-10);
  assert(h.every((w,i)=>Math.abs(w-h[60-i])<1e-10));
  assert(Number.isFinite(filtered(0,h)));
}
assert(gain(kernel(250),60)>0.98);
assert(gain(kernel(250),420)<0.01);`,{assert});
console.log('All checks passed.');
