// Run with node test.cjs. The small DOM stub exercises the actual app logic offline.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const read = file => fs.readFileSync(__dirname + '/' + file, 'utf8');
const html = read('index.html');
const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map(m=>m[1]));
const elements = {}, store = new Map();
const document = {
  getElementById(id) {
    assert(ids.has(id), 'Missing element ' + id);
    return elements[id] ??= {style:{}, classList:{add(){},remove(){},toggle(){}},addEventListener(){}};
  },
  querySelectorAll(){return []}
};
const localStorage = { getItem:k=>store.get(k), setItem:(k,v)=>store.set(k,v), removeItem:k=>store.delete(k) };
function tests(){
  assert.equal(BANK.length,90);
  assert.equal(new Set(BANK.map(q=>q.id)).size,90);
  assert.equal(GROUPS.length,10);
  for(const q of BANK){
    assert.equal(q.options.length,4);
    assert.equal(q.options.filter(o=>o.correct).length,1);
    assert(!q.options.some(o=>o.correct && o.critical));
    assert(q.sources.length && q.sources.every(k=>SOURCES[k]?.url.startsWith('https://')));
  }
  for(let seed=0;seed<1000;seed++){
    const qs=selectBalanced(30,seed);
    assert.equal(new Set(qs.map(q=>q.id)).size,30);
    for(const group of GROUPS) assert.equal(qs.filter(q=>q.group===group).length,3);
    assert.deepEqual(qs,selectBalanced(30,seed));
  }
  function answer(i){
    chooseOption(i,document.getElementById('choices'));
    advance();
    if(state.pendingBranch){
      const text=state.pendingBranch.text;
      resumeAttempt();
      assert.equal(document.getElementById('branchText').textContent,text);
      assert(state.pendingBranch);
      continueAfterBranch();
    }
  }
  for(let path=0;path<64;path++){
    startAttempt('preview');
    let right=0,critical=0;
    for(let j=0;j<3;j++){
      const q=currentQ(), i=(path>>(2*j))&3;
      assert(q.visual.includes('<table>'));
      assert.equal(q.attemptOptions[displayLetter(q,i).charCodeAt(0)-65].origIndex,i);
      right+=Number(q.options[i].correct);
      critical+=Number(q.options[i].critical);
      answer(i);
    }
    assert.equal(state.idx,3);
    assert.equal(computeResults().score,right);
    assert.equal(computeResults().critical,critical);
    assert.equal(document.getElementById('weakBtn').hidden,right===3);
  }
  for(const mode of ['assessment','study']){
    startAttempt(mode);
    for(let i=0;i<30;i++){
      resumeAttempt(); assert.equal(state.idx,i);
      answer(currentQ().options.findIndex(o=>o.correct===(i%2===0)));
    }
    assert.equal(computeResults().score,15);
    const weak=historyData().at(-1).weakGroups;
    startWeakDrill();
    assert(state.questions.length>0 && state.questions.length<=10);
    assert(state.questions.every(q=>weak.includes(q.group)));
  }
  assert.equal(historyData().length,10);
}
vm.runInNewContext([read('scenarios.js'),read('simulator.js'),'('+tests.toString()+')()'].join('\n'),
  {assert,document,localStorage,window:{scrollTo(){}}});
console.log('Passed: 90 scenarios, 1000 full shift selections, 64 demo paths, assessment, study, resume, scoring, history and topic retries.');
