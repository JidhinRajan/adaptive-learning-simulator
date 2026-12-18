const GROUPS=[...new Set(BANK.map(q=>q.group))];
const TIME_LABELS=["07:10","07:25","07:40","08:00","08:20","08:40","09:00","09:20","09:40","10:00","10:20","10:40","11:00","11:20","11:40","12:00","12:25","12:50","13:15","13:40","14:05","14:30","14:55","15:20","15:45","16:05","16:20","16:35","16:50","17:00"];
let state={mode:null,seed:null,questions:[],idx:0,answers:{},confidence:{},branches:[],pendingBranch:null,started:null};

function randFactory(seed){
  let x=seed>>>0;
  return ()=>{x+=0x6D2B79F5;let t=x;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296;}
}
function freshSeed(){
  if(window.crypto&&crypto.getRandomValues){const a=new Uint32Array(1);crypto.getRandomValues(a);return a[0];}
  return (Date.now()^Math.floor(Math.random()*1e9))>>>0;
}
function shuffle(arr,rng){let a=[...arr];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function selectBalanced(count,seed,weakGroups=null){
  const rng=randFactory(seed); const selected=[];
  if(weakGroups&&weakGroups.length){
    const weakPool=shuffle(BANK.filter(q=>weakGroups.includes(q.group)),rng);
    return weakPool.slice(0,Math.min(count,weakPool.length));
  }
  const per=Math.floor(count/GROUPS.length);
  GROUPS.forEach(g=>{
    const pool=shuffle(BANK.filter(q=>q.group===g),rng);
    selected.push(...pool.slice(0,Math.min(per,pool.length)));
  });
  const used=new Set(selected.map(q=>q.id));
  const rest=shuffle(BANK.filter(q=>!used.has(q.id)),rng);
  selected.push(...rest.slice(0,count-selected.length));
  return shuffle(selected,rng);
}
function enrichQuestions(list,seed){
  const rng=randFactory(seed^0x9e3779b9);
  return list.map((q,i)=>{
    const opts=shuffle(q.options.map((o,ix)=>({...o,origIndex:ix})),rng);
    return {...q,attemptOptions:opts,displayTime:TIME_LABELS[i]||"",position:i};
  });
}
function home(){
  renderHistory(); setupResume(); showPanel('landing');
}
function showPanel(id){
  document.querySelectorAll('section.card').forEach(x=>x.classList.add('hidden'));
  document.getElementById(id).classList.remove('hidden');
  window.scrollTo({top:0,behavior:'instant'});
}
function renderResidents(){
  document.getElementById('residentGrid').innerHTML=RESIDENTS.map(r=>`<div class="resident"><b>${r.name} · ${r.age}</b><span>${r.details}</span></div>`).join('');
}
function renderMaps(){
  document.getElementById('mapList').innerHTML=MAPS.map(m=>`<div class="mapcard"><h3>${m[0]}</h3><div class="flow">${m[1].map((s,i)=>`${i?'<span class="arrow">→</span>':''}<span class="step">${s}</span>`).join('')}</div></div>`).join('');
}
let sessionHistory=[];
function historyData(){try{const h=JSON.parse(localStorage.getItem('shiftDemo_v6_history')||'[]');return sessionHistory.length?sessionHistory:(Array.isArray(h)?h:[])}catch(e){return sessionHistory}}
function renderHistory(){
  const h=historyData(); const el=document.getElementById('history');
  el.innerHTML=h.length?h.slice(-5).reverse().map(x=>`<div><b>${x.score}/${x.total}</b> · ${x.critical} critical-risk choices · ${x.mode} · ${new Date(x.when).toLocaleString()}</div>`).join(''):'No completed shifts yet.';
  const last=h[h.length-1];
  const weak=document.getElementById('weakArea');
  if(last&&last.weakGroups&&last.weakGroups.length){
    weak.classList.remove('hidden'); weak.innerHTML=`<b>Weak-area drill available:</b> ${last.weakGroups.join(', ')} <div style="margin-top:8px"><button class="btn secondary" onclick="startWeakDrill()">Practise these topics</button></div>`;
  } else weak.classList.add('hidden');
}
function saveCurrent(){try{localStorage.setItem('shiftDemo_v6_current',JSON.stringify(state))}catch(e){}}
function clearCurrent(){try{localStorage.removeItem('shiftDemo_v6_current')}catch(e){}}
function setupResume(){
  let cur=null;try{cur=JSON.parse(localStorage.getItem('shiftDemo_v6_current')||'null')}catch(e){}
  const el=document.getElementById('resumeArea');
  if(cur&&cur.questions&&cur.questions.length&&cur.idx<cur.questions.length){
    el.classList.remove('hidden'); el.innerHTML=`<b>Saved shift:</b> decision ${cur.idx+1} of ${cur.questions.length}. <button class="btn secondary" style="margin-left:8px" onclick="resumeAttempt()">Resume</button>`;
  } else el.classList.add('hidden');
}
function startAttempt(mode,weakGroups=null){
  state={mode,seed:freshSeed(),questions:[],idx:0,answers:{},confidence:{},branches:[],pendingBranch:null,started:Date.now()};
  const count=weakGroups?10:30;
  const sample = ['A14','A21','C30'];
  const questions = mode==='preview' ? sample.map(id=>BANK.find(q=>q.id===id)) : selectBalanced(count,state.seed,weakGroups);
  state.questions=enrichQuestions(questions,state.seed);
  if(mode==='preview') state.questions.forEach((q,i)=>q.displayTime=['11:00','14:30','17:00'][i]);
  
  saveCurrent(); renderQuestion(); showPanel('quiz');
}
function resumeAttempt(){
  try{state=JSON.parse(localStorage.getItem('shiftDemo_v6_current'));if(state.pendingBranch){
    document.getElementById('branchTitle').textContent=state.pendingBranch.title+' · consequence';
    document.getElementById('branchText').textContent=state.pendingBranch.text;
    showPanel('branch');
  }else{renderQuestion();showPanel('quiz');}}catch(e){clearCurrent();home()}
}
function currentQ(){return state.questions[state.idx]}
function renderQuestion(){
  const q=currentQ(); if(!q){finishAttempt();return}
  document.getElementById('qEyebrow').textContent=`${q.displayTime} • Decision ${state.idx+1}/${state.questions.length} • ${q.group}`;
  document.getElementById('progressBar').style.width=`${Math.round((state.idx)/state.questions.length*100)}%`;
  document.getElementById('qTitle').textContent=q.title;
  document.getElementById('qTags').innerHTML=[q.resident,q.domain.replace(/\b\w/g,m=>m.toUpperCase())].filter(Boolean).map(t=>`<span class="tag">${t}</span>`).join('');
  document.getElementById('qVisual').innerHTML=q.visual||'';
  document.getElementById('qScene').textContent=q.scene;
  document.getElementById('qPrompt').textContent=q.prompt;
  const prev=state.answers[q.id];
  document.getElementById('choices').innerHTML=q.attemptOptions.map((o,i)=>`<button class="choice ${prev===o.origIndex?'selected':''}" onclick="chooseOption(${o.origIndex},this)"><span class="choice-letter">${String.fromCharCode(65+i)}</span><span>${o.text}</span></button>`).join('');
  document.getElementById('nextBtn').disabled=prev===undefined;
  document.getElementById('confidenceWrap').classList.toggle('hidden',prev===undefined);
  document.querySelectorAll('.confbtn').forEach(b=>b.classList.toggle('selected',state.confidence[q.id]===b.dataset.v));
  document.getElementById('mapBtn').style.display=state.mode==='study'?'inline-block':'none';
  saveCurrent();
}
function chooseOption(origIndex,el){
  const q=currentQ(); state.answers[q.id]=origIndex;
  document.querySelectorAll('#choices .choice').forEach(x=>x.classList.remove('selected')); el.classList.add('selected');
  document.getElementById('nextBtn').disabled=false; document.getElementById('confidenceWrap').classList.remove('hidden'); saveCurrent();
}
document.getElementById('confidence').addEventListener('click',e=>{
  const b=e.target.closest('.confbtn');if(!b)return; const q=currentQ(); state.confidence[q.id]=b.dataset.v;
  document.querySelectorAll('.confbtn').forEach(x=>x.classList.toggle('selected',x===b)); saveCurrent();
});
function showStudyMap(){
  const q=currentQ();
  const mapIndex={'Clinical observation':0,'Moving & falls':2,'Medication & scope':3,'Dementia & behaviour':1,'Infection prevention':5,'Rights & communication':6,'Nutrition & swallowing':7,'Skin & pressure care':8,'Palliative care':10,'Documentation & handover':11}[q.group]??0;
  const special={A21:4,C06:4,urinary:9,bowel:9};
  const m=MAPS[special[q.id]??special[q.domain]??mapIndex];
  alert(m[0]+"\n\n"+m[1].map((x,i)=>`${i+1}. ${x}`).join("\n"));
}
function advance(){
  const q=currentQ(); const sel=state.answers[q.id]; if(sel===undefined)return;
  const chosen=q.options[sel];
  if(q.branch && !chosen.correct){
    state.pendingBranch={qId:q.id,text:q.branch.wrong,title:q.title};
    state.branches.push(state.pendingBranch); saveCurrent();
    document.getElementById('branchTitle').textContent=q.title+' · consequence';
    document.getElementById('branchText').textContent=q.branch.wrong;
    showPanel('branch'); return;
  }
  state.idx++; saveCurrent(); if(state.idx>=state.questions.length)finishAttempt();else{renderQuestion();showPanel('quiz')}
}
function continueAfterBranch(){
  state.pendingBranch=null; state.idx++; saveCurrent(); if(state.idx>=state.questions.length)finishAttempt();else{renderQuestion();showPanel('quiz')}
}
function computeResults(){
  let score=0,critical=0; const dom={};
  state.questions.forEach(q=>{
    if(!dom[q.group])dom[q.group]={right:0,total:0,miss:[]};
    dom[q.group].total++;
    const si=state.answers[q.id], chosen=q.options[si], ok=chosen&&chosen.correct;
    if(ok){score++;dom[q.group].right++;} else dom[q.group].miss.push(q.id);
    if(chosen&&chosen.critical)critical++;
  });
  return {score,critical,dom};
}
function finishAttempt(){
  const r=computeResults(); clearCurrent();
  const total=state.questions.length, pct=Math.round(r.score/total*100);
  const weak=Object.entries(r.dom).filter(([,d])=>d.right<d.total).sort((a,b)=>(a[1].right/a[1].total)-(b[1].right/b[1].total)).slice(0,2).map(x=>x[0]);
  document.getElementById('weakBtn').hidden=!weak.length;
  const hist=historyData();hist.push({when:Date.now(),score:r.score,total,critical:r.critical,mode:state.mode,weakGroups:weak});sessionHistory=hist.slice(-10);try{localStorage.setItem('shiftDemo_v6_history',JSON.stringify(hist.slice(-10)))}catch(e){}
  document.getElementById('resultSummary').innerHTML=`<div class="notice"><b>${pct>=90?'Excellent prioritisation':pct>=77?'Strong shift':'Developing judgement'}</b><br>${r.score} of ${total} decisions correct. ${r.critical} critical-risk choice${r.critical===1?'':'s'}. This is a learning score, not a formal competency assessment.</div>`;
  document.getElementById('scoreGrid').innerHTML=`<div class="scorebox"><span>Overall</span><strong>${pct}%</strong></div><div class="scorebox"><span>Correct</span><strong>${r.score}/${total}</strong></div><div class="scorebox"><span>Critical-risk choices</span><strong>${r.critical}</strong></div>`;
  document.getElementById('domainBars').innerHTML=Object.entries(r.dom).sort((a,b)=>a[0].localeCompare(b[0])).map(([g,d])=>{const p=Math.round(d.right/d.total*100);return `<div class="mini" style="margin:7px 0"><b>${g} · ${d.right}/${d.total}</b><div class="bar"><span style="width:${p}%"></span></div></div>`}).join('');
  const highWrong=state.questions.filter(q=>state.confidence[q.id]==='high' && !q.options[state.answers[q.id]]?.correct).length;
  document.getElementById('confidenceNote').innerHTML=highWrong?`<b>Calibration:</b> ${highWrong} incorrect decision${highWrong===1?' was':'s were'} marked high confidence. Review those first.`:`<b>Calibration:</b> No high-confidence errors were recorded on this attempt.`;
  renderDebrief();
  showPanel('results'); renderHistory(); window.scrollTo(0,0);
}
function displayLetter(q,origIndex){
  const pos=q.attemptOptions.findIndex(o=>o.origIndex===origIndex); return pos>=0?String.fromCharCode(65+pos):'?';
}
function renderDebrief(){
  document.getElementById('debriefList').innerHTML=state.questions.map((q,n)=>{
    const si=state.answers[q.id], chosen=q.options[si], ci=q.options.findIndex(o=>o.correct), ok=chosen?.correct;
    const src=q.sources.map(k=>SOURCES[k]).filter(Boolean).map(s=>`<a href="${s.url}" target="_blank" rel="noopener">${s.name}</a>`).join('');
    return `<div class="debrief ${ok?'good':'bad'}"><h3>${n+1}. ${q.title} · <span class="${ok?'correct':'wrong'}">${ok?'Correct':'Review'}</span></h3>
      <div><b>Your answer:</b> ${displayLetter(q,si)} · ${chosen?chosen.text:'No answer'}</div>
      <div style="margin-top:6px"><b>Suggested answer:</b> ${displayLetter(q,ci)} · ${q.options[ci].text}</div>
      <div style="margin-top:8px">${q.rationale}</div>
      <div class="tempt"><b>Review point:</b> ${q.runnerUp}</div>
      <div class="small">Confidence: ${state.confidence[q.id]||'not rated'} · Domain: ${q.group}</div>
      <div class="source-links">${src}</div></div>`;
  }).join('');
}
function startWeakDrill(){
  const h=historyData(); const last=h[h.length-1]; if(!last||!last.weakGroups?.length){startAttempt('assessment');return} startAttempt('drill',last.weakGroups);
}
function newAttempt(){clearCurrent();startAttempt('assessment')}
function downloadReport(){
  const r=computeResults(); let lines=[`NZ Care Shift Simulator · Practice report`,`Score: ${r.score}/${state.questions.length}`,`Critical-risk choices: ${r.critical}`,`Attempt: ${new Date().toLocaleString()}`,``];
  state.questions.forEach((q,i)=>{const si=state.answers[q.id],ci=q.options.findIndex(o=>o.correct),chosen=q.options[si];lines.push(`${i+1}. ${q.title}`, `Your answer: ${chosen?chosen.text:'No answer'}`, `Suggested answer: ${q.options[ci].text}`, q.rationale,``)});
  const blob=new Blob([lines.join("\n")],{type:'text/plain'}); const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='nz-care-shift-v6-report.txt'; a.click(); setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
renderResidents();renderMaps();renderHistory();setupResume();
