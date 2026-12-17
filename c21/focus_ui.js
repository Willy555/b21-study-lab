// ===== C2.1 EXAM FOCUS: proposal (220-260 words) + reading, units 3, 4 and 5 =====
WX_C21.push(...FX_TASKS);WXA.push(...FX_TASKS.map(x=>Object.assign(x,{lv:"C2.1"})));RX_C21.push(...FX_READ);
// word limits come from the task itself ("Write 220-260 words")
let FXLIM=null;
function taskLim(){if(FXLIM)return FXLIM;const x=document.querySelector("#wta")?WXA[WR.task]:(typeof X!=="undefined"&&X&&X.kind==="skills"&&document.querySelector("#sw")?WXL()[X.w]:null);const r=x&&/(\d{3})\s*-\s*(\d{3}) words/.exec(x.task);if(r)return [+r[1],+r[2]];if(document.querySelector("#wta")&&WR.fmt==="proposal"&&wrLv()==="C2.1")return [220,260];return null}
const _WLOfx=WLO,_WHIfx=WHI;WLO=function(){const l=taskLim();return l?l[0]:_WLOfx()};WHI=function(){const l=taskLim();return l?l[1]:_WHIfx()};

const FX={v:"learn",unit:0,t:0,r:0,model:false,ra:{},rc:false,mock:null,qz:null};
const FXU=[[33,"Ethics"],[34,"Fame & celebrity"],[35,"Money & finance"]];
const fxStrip=t=>t.replace(/\[\[|\]\]|\{\{|\}\}/g,"");
const fxRich=t=>esc(t).replace(/\[\[/g,'<mark class="fxp">').replace(/\]\]/g,"</mark>").replace(/\{\{/g,'<span class="fxg">').replace(/\}\}/g,"</span>");
const fxColor=n=>FX_PHRASES[n-1][2];
function fxStore(){if(!S.fx)S.fx={d:{},read:{}};return S.fx}
function fxHeadLine(l){return words(l)<=9&&!/[.!?,:;]$/.test(l)&&!/^•/.test(l)}
function fxModel(model){const parts=model.split(/\n\n/);let sec=0,k=0;return `<div class="fxmodel">${parts.map((p,i)=>{if(i===0)return `<h3>${esc(fxStrip(p))}</h3>`;const ls=p.split("\n");const plain=fxStrip(ls[0]);const isH=fxHeadLine(plain);
if(isH){if(/^Introduction/.test(plain))sec=1;else if(/^Recommendations/.test(plain))sec=4;else if(sec>=4)sec=5;else{k++;sec=k===1?2:3}}else if(sec===4)sec=5;
return `<div class="fxsec" style="--fc:${fxColor(sec||1)}">${isH?`<b>${esc(plain)}</b>`:""}${(isH?ls.slice(1):ls).map(l=>`<p>${fxRich(l)}</p>`).join("")}</div>`}).join("")}</div><p class="sub">${words(fxStrip(model))} words. <mark class="fxp">Yellow</mark> = phrases you can use in any proposal. <span class="fxg">Underlined</span> = advanced grammar.</p>`}

// live checklist
function fxChecks(t){const low=t.toLowerCase();const lines=t.split("\n").map(x=>x.trim()).filter(Boolean);const heads=lines.slice(1).filter(l=>fxHeadLine(l)&&!/^[-*]/.test(l));const n=words(t);const contr=t.match(/\b\w+['’](t|re|ve|ll|m|d)\b/g);
return [[n>=220&&n<=260,`Length: ${n} words (220-260)`],
[!!lines[0]&&fxHeadLine(lines[0])&&!/^introduction$/i.test(lines[0]),"A title"],
[heads.length>=4,`Headings: ${heads.length} of 4 (Introduction, problem, solution, Recommendations)`],
[/(aims?|objectives?|purpose) of this proposal|this proposal (is intended|aims)|in this proposal,? i /.test(low),"Purpose in the introduction"],
[/survey|questionnaire|interview|respondents|were invited to/.test(low),"Where your information comes from (survey, interviews)"],
[/recommend|should be|propose that/.test(low)&&lines.filter(l=>/^[•\-*]/.test(l)).length>=2,"Recommendations in bullet points"],
[/\b(if|should|were) [^.]*\b(bound to|will|would)\b/.test(low),"What will happen if they accept (If... bound to...)"],
[/\bunless\b|it is unlikely that/.test(low),"What will happen if they do not (Unless...)"],
[/not only (do|does|did|is|are|has|have|can|will)\b|\bhad (they|he|she|it|we|the|such|this)\b|what [^.,]{3,60} (is|was) (that|not)|under no circumstances|rarely (do|does)|(^|[.\n] ?)(should|were) (the|this|these|such|a|it)\b|only (when|if|by)|if [^.]* had [^.]* would|if [^.]* were [^.]* (would|might)|the more [^.]*, the more|(^|[.\n] ?)so \w+ (is|are|was|were)/.test(low),"One advanced structure (Not only do..., Had..., What... is that...)"],
[!contr&&n>0,contr?`No contractions (change ${[...new Set(contr)].slice(0,3).join(", ")})`:"No contractions"],
[n>0&&!/\[[^\]]*\]/.test(t),"No empty gaps from the template"]]}
function fxCheckHtml(t){const c=fxChecks(t);return `<div class="row"><b>Live checklist</b><span class="sub">${c.filter(x=>x[0]).length}/${c.length} done</span></div><ul class="fxcl">${c.map(([ok,x])=>`<li class="${ok?"on":""}"><span aria-hidden="true">${ok?"✓":""}</span>${esc(x)}</li>`).join("")}</ul>`}
// fewer false alarms in the automatic checker, for every level
(function(){const wrap=(find,skip)=>{const e=ERR.find(x=>x.msg.startsWith(find));if(!e)return;const old=e.test;e.test=m=>!skip(m,m.input.slice(0,m.index),m.input.slice(m.index+m[0].length))&&(!old||old(m))};
wrap("Possible comma splice",(m,before)=>/^[\s•"'(]*(if|unless|although|though|even though|when|whenever|while|whereas|since|because|as|after|before|once|until|had|should|were|following|without|with|in|on|at|by|for|from|to|however|therefore|moreover|nevertheless|despite|according|given|not only)\b/i.test(before.split(/[.!?:;\n]/).pop()));
wrap("After these / those",(m,b,after)=>/(ed|ly|al|ive|ous|able|ible|ful|less|ic|already)$/i.test(m[1])||/^\s+[a-z]+s\b/.test(after)&&!/^\s+(is|was|has|does|this|its|as)\b/.test(after));
wrap("General ideas take no article",(m,b,after)=>/money/i.test(m[0])&&/^\s+(is|was|should|would|could|will|can|has)\b/.test(after))})();
function fxScore(t,task){FXLIM=[220,260];try{const r=checkWriting(t,"proposal",task.notes);r.html=r.html.replace("Assessed like Cambridge B2 First","Automatic estimate").replace(/(<h3>)[^<]*(<\/h3>)/,"$1"+(r.score>=8?"Ready: format and language are in place":r.score>=6?"Good base: fix the points below":"Keep working: start with the missing parts")+"$2");return r}finally{FXLIM=null}}

function fxTaskCard(x,label){return `<span class="label">${label}</span><h2>${esc(x.title)}</h2><p>${esc(x.task)}</p><div class="grid2"><div class="textbox"><b>Include</b><div class="notes">${x.notes.map(n=>`<span>${esc(n)}</span>`).join("")}</div></div><div class="textbox"><b>Useful language</b><ul class="clean">${x.useful.map(n=>`<li>${esc(n)}</li>`).join("")}</ul></div></div>`}
function fxBindWrite(m,get,set){const ta=$("#fxta",m);const up=()=>{const n=words(ta.value);$("#fxwc",m).innerHTML=`${n} words <span class="${n>=220&&n<=260?"ok":"ko"}">(220-260)</span>`;const l=$("#fxlive",m);if(l)l.innerHTML=fxCheckHtml(ta.value);$$("[data-fxins]",m).forEach(b=>b.disabled=!!ta.value.trim())};
ta.oninput=()=>{set(ta.value);save();up()};up();
$$("[data-fxins]",m).forEach(b=>b.onclick=()=>{ta.value=b.dataset.fxins==="full"?FX_SKELETON:"Proposal: \n\nIntroduction\n\n\n[Heading about the problem]\n\n\n[Heading about the solution]\n\n\nRecommendations\n• \n• \n• \n\n";set(ta.value);save();up();ta.focus()});return ta}
function fxTimer(el,t0,mins){TIMERS.push(setInterval(()=>{const e=$(el);if(!e)return;const left=mins*60-((Date.now()-t0)/1000|0),t=Math.abs(left);e.textContent=(left<0?"+":"")+String(t/60|0).padStart(2,"0")+":"+String(t%60).padStart(2,"0");e.style.color=left<0?"var(--bad)":""},1000))}

// ----- reading component -----
function fxReadHtml(r,ans,done){const L="ABCD";return `<p>${esc(r.intro)}</p><h3 style="text-align:center">${esc(r.title)}</h3>${r.texts.map(t=>`<div class="textbox"><b>${esc(t[0])}</b><p class="paper" style="line-height:1.7">${esc(t[1])}</p></div>`).join("")}<p class="label">Which person...</p>${r.q.map((q,i)=>`<div class="qrow"><p><span class="gnum">${16+i}</span> ${esc(q[0])}</p><div class="abcd">${[0,1,2,3].map(k=>`<button class="ab ${done&&k===q[1]?"right":""} ${done&&ans[i]===k&&k!==q[1]?"wrong":""}" data-fxr="${i}" data-k="${k}" aria-pressed="${ans[i]===k}">${L[k]}</button>`).join("")}</div>${done&&q[2]?`<div class="why">${ans[i]===q[1]?"<b class='ok'>Correct.</b>":`<b class='ko'>Answer: ${L[q[1]]}.</b>`} ${esc(q[2])}</div>`:""}</div>`).join("")}`}
function fxBindRead(m,ans,done){$$("[data-fxr]",m).forEach(b=>b.onclick=()=>{if(done())return;ans[b.dataset.fxr]=+b.dataset.k;$$(`[data-fxr="${b.dataset.fxr}"]`,m).forEach(x=>x.setAttribute("aria-pressed",x===b))})}
const fxReadPts=(r,ans)=>r.q.filter((q,i)=>ans[i]===q[1]).length*2;

// ----- views -----
const FXV=[["learn","1 Learn"],["phr","2 Phrase quiz"],["write","3 Write"],["read","4 Reading"],["mock","5 Mock exam"]];
const fxUnits=()=>`<div class="pills" role="group" aria-label="Unit">${[[0,"Units 3, 4 and 5"]].concat(FXU.map(([n,t])=>[n,`${n-30} ${t}`])).map(([n,t])=>`<button class="upill uu${n}" data-fxu="${n}" aria-pressed="${FX.unit===n}">${esc(t)}</button>`).join("")}</div>`;
function viewFocus(m){stopAll();const st=fxStore();
m.innerHTML=`<section class="card"><span class="label">C2.1 · Units 3, 4 and 5</span><h2>Proposal and Reading</h2><p class="sub">Practise the proposal (220-260 words) and the reading part of the exam.</p><div class="subtabs">${FXV.map(([k,l])=>`<button class="st" data-fxv="${k}" aria-pressed="${FX.v===k}">${l}</button>`).join("")}</div></section><div id="fxbox" style="display:grid;gap:16px;min-width:0"></div>`;
$$("[data-fxv]",m).forEach(b=>b.onclick=()=>{FX.v=b.dataset.fxv;viewFocus(m)});
const box=$("#fxbox",m);({learn:fxLearn,phr:fxPhr,write:fxWrite,read:fxRead,mock:fxMock})[FX.v](box,st);
$$("[data-fxu]",box).forEach(b=>b.onclick=()=>{FX.unit=+b.dataset.fxu;FX.model=false;const f=i=>!FX.unit||i.unit===FX.unit;if(!f(FX_TASKS[FX.t]))FX.t=FX_TASKS.findIndex(f);if(!f(FX_READ[FX.r])){FX.r=FX_READ.findIndex(f);FX.ra={};FX.rc=false}viewFocus(m)})}

function fxLearn(box){const x=FX_TASKS[FX.t];
box.innerHTML=`<section class="card"><h2>What is a proposal?</h2><p>You write to a person who can decide (a director, a manager, the council). You describe a problem, suggest solutions and convince the reader to accept them. It is formal and it has headings.</p>
<h3>The plan: five parts</h3><div class="fxplan">${FX_PLAN.map((p,i)=>`<div class="fxsec" style="--fc:${fxColor(i+1)}"><b>${i+1}. ${esc(p[0])}</b><span class="sub">${esc(p[1])} · about ${esc(p[2])} words</span><p>${esc(p[3])}</p></div>`).join("")}</div></section>
<section class="card"><h2>Phrases to learn</h2><p class="sub">Most of these phrases come from class. Learn at least two from each group.</p>${FX_PHRASES.map(g=>`<div class="fxsec" style="--fc:${g[2]}"><b>${g[0]}. ${esc(g[1])}</b><ul class="clean">${g[3].map(p=>`<li>${esc(p)}</li>`).join("")}</ul></div>`).join("")}</section>
<section class="card"><h2>Template</h2><p>Change only the words in [brackets]. It works for any topic. Add your own details to reach 220-260 words.</p><div class="fxtpl">${esc(FX_SKELETON).replace(/\[[^\]]*\]/g,s=>`<span class="fxgap">${s}</span>`)}</div></section>
<section class="card"><h2>Grammar that gets marks</h2><p class="sub">Use two or three of these. One good sentence is better than three with mistakes.</p><div class="tbl"><table><tr><th>Structure</th><th>Example</th><th>Remember</th></tr>${FX_GRAM.map(g=>`<tr><td><b>${esc(g[0])}</b></td><td><i>${esc(g[1])}</i></td><td>${esc(g[2])}</td></tr>`).join("")}</table></div></section>
<section class="card"><h2>Model proposals</h2>${fxUnits()}<label style="display:grid;gap:4px"><span class="label">Choose a model</span><select id="fxsel">${fxOpts()}</select></label><div class="textbox"><b>Task</b><p>${esc(x.task)}</p></div>${fxModel(x.model)}<div class="actions"><button class="btn primary" id="fxgo">Write this one</button></div></section>`;
$("#fxsel",box).onchange=e=>{FX.t=+e.target.value;const y=scrollY;viewFocus($("#main"));scrollTo({top:y})};
$("#fxgo",box).onclick=()=>{FX.v="write";FX.model=false;viewFocus($("#main"));scrollTo({top:0})}}
function fxOpts(){return FX_TASKS.map((t,i)=>!FX.unit||t.unit===FX.unit?`<option value="${i}" ${i===FX.t?"selected":""}>Unit ${t.unit-30} · ${esc(t.title)}</option>`:"").join("")}

function fxPhr(box){if(!FX.qz)FX.qz={q:shuffle(FX_QUIZ).map(q=>({s:q[0],w:q[2],o:shuffle(q[1].map((t,i)=>[t,i===0]))})),i:0,ok:0,pick:null};const Z=FX.qz;
if(Z.i>=Z.q.length){box.innerHTML=`<section class="card"><h2>Finished</h2><span class="score">${Z.ok}/${Z.q.length}</span><p>${Z.ok>=Z.q.length-2?"Very good. Now use the phrases in a real proposal.":"Try again until you get at least 16. These phrases are easy marks in the exam."}</p><div class="actions"><button class="btn primary" id="fxq2">Try again</button><button class="btn" id="fxqw">Write a proposal</button></div></section>`;
$("#fxq2",box).onclick=()=>{FX.qz=null;viewFocus($("#main"))};$("#fxqw",box).onclick=()=>{FX.qz=null;FX.v="write";viewFocus($("#main"))};if(Z.ok>=Z.q.length-2)confetti();return}
const q=Z.q[Z.i];box.innerHTML=`<section class="card"><div class="row"><span class="label">Question ${Z.i+1} of ${Z.q.length}</span><span class="sub">${Z.ok} correct</span></div><div class="pbar"><i style="width:${Z.i/Z.q.length*100}%"></i></div><p style="font-size:1.15rem">${esc(q.s).replace("___","<span class='gap'>&nbsp;?&nbsp;</span>")}</p><div class="abcd">${q.o.map((o,k)=>`<button class="ab ${Z.pick!=null&&o[1]?"right":""} ${Z.pick===k&&!o[1]?"wrong":""}" data-fxq="${k}">${esc(o[0])}</button>`).join("")}</div>${Z.pick!=null?`<div class="why">${q.o[Z.pick][1]?"<b class='ok'>Correct.</b>":"<b class='ko'>Not quite.</b>"} ${esc(q.w)}</div><div class="actions"><button class="btn primary" id="fxn">Next</button></div>`:""}</section>`;
$$("[data-fxq]",box).forEach(b=>b.onclick=()=>{if(Z.pick!=null)return;Z.pick=+b.dataset.fxq;if(q.o[Z.pick][1])Z.ok++;fxPhr(box)});if($("#fxn",box))$("#fxn",box).onclick=()=>{Z.i++;Z.pick=null;fxPhr(box)}}

function fxWrite(box,st){const x=FX_TASKS[FX.t];
box.innerHTML=`<section class="card">${fxUnits()}<label style="display:grid;gap:4px"><span class="label">Task</span><select id="fxsel">${fxOpts()}</select></label>${fxTaskCard(x,"Unit "+(x.unit-30)+" · 220-260 words")}</section>
<section class="card"><h2>Your proposal</h2><div class="actions"><button class="btn small" data-fxins="full">Start with the template</button><button class="btn small" data-fxins="heads">Start with headings only</button></div><textarea id="fxta" class="fxta" aria-label="Your proposal" placeholder="Write here. It is saved on this device.">${esc(st.d[x.id]||"")}</textarea><div class="row"><span class="wc" id="fxwc"></span><button class="btn small" id="fxclr">Clear</button></div><div id="fxlive" class="textbox"></div><div class="actions"><button class="btn primary" id="fxchk">Check my writing</button><button class="btn" id="fxm">${FX.model?"Hide":"Show"} model answer</button></div><div id="fxfb"></div></section>${FX.model?`<section class="card">${fxModel(x.model)}</section>`:""}`;
const ta=fxBindWrite(box,()=>st.d[x.id],v=>{st.d[x.id]=v});
$("#fxsel",box).onchange=e=>{FX.t=+e.target.value;FX.model=false;viewFocus($("#main"))};
$("#fxchk",box).onclick=()=>{$("#fxfb",box).innerHTML=fxScore(ta.value,x).html};
$("#fxm",box).onclick=()=>{FX.model=!FX.model;const y=scrollY;viewFocus($("#main"));scrollTo({top:y})};
const c=$("#fxclr",box);c.onclick=()=>{if(c.dataset.sure){ta.value="";ta.oninput();c.textContent="Clear";delete c.dataset.sure;$("#fxfb",box).innerHTML=""}else{c.dataset.sure=1;c.textContent="Tap again to delete"}}}

function fxRead(box,st){const r=FX_READ[FX.r];const pts=fxReadPts(r,FX.ra);
box.innerHTML=`<section class="card"><h2>How to do it</h2>${howTo(["Read the five questions first and underline the key idea in each one.","Read each text once. After each text, look for questions that match it.","The same idea appears in different words. If you see the same word in the question and the text, be careful: it is often a trap.","Before you choose, find the exact sentence that proves your answer."])}</section>
<section class="card">${fxUnits()}<label style="display:grid;gap:4px"><span class="label">Text</span><select id="fxrs">${FX_READ.map((t,i)=>!FX.unit||t.unit===FX.unit?`<option value="${i}" ${i===FX.r?"selected":""}>Unit ${t.unit-30} · ${esc(t.title)}${st.read[i]!=null?` (best ${st.read[i]}/10)`:""}</option>`:"").join("")}</select></label>${FX.rc?`<span class="score">${pts}/10</span>`:""}${fxReadHtml(r,FX.ra,FX.rc)}<div class="actions">${FX.rc?`<button class="btn primary" id="fxrn">Next text</button><button class="btn" id="fxra">Try again</button>`:`<button class="btn primary" id="fxrc">Check answers</button>`}</div></section>`;
fxBindRead(box,FX.ra,()=>FX.rc);const go=i=>{FX.r=i;FX.ra={};FX.rc=false;viewFocus($("#main"));scrollTo({top:0})};
$("#fxrs",box).onchange=e=>go(+e.target.value);
if($("#fxrc",box))$("#fxrc",box).onclick=()=>{FX.rc=true;st.read[FX.r]=Math.max(st.read[FX.r]||0,fxReadPts(r,FX.ra));save();viewFocus($("#main"));$("#fxrs").closest(".card").scrollIntoView()};
if($("#fxrn",box))$("#fxrn",box).onclick=()=>{const l=FX_READ.map((t,i)=>i).filter(i=>!FX.unit||FX_READ[i].unit===FX.unit);go(l[(l.indexOf(FX.r)+1)%l.length])};
if($("#fxra",box))$("#fxra",box).onclick=()=>go(FX.r)}

function fxMock(box,st){const M=FX.mock;if(!M){box.innerHTML=`<section class="card"><h2>Mock exam</h2><p>One reading text and one proposal, chosen at random from units 3, 4 and 5. No template and no model until you finish.</p><div class="tbl"><table><tr><th>Part</th><th>Suggested time</th><th>Points</th></tr><tr><td>Reading, questions 16-20</td><td>12 minutes</td><td>10</td></tr><tr><td>Proposal: plan</td><td>5 minutes</td><td rowspan="3">10 (estimate)</td></tr><tr><td>Proposal: write</td><td>25 minutes</td></tr><tr><td>Proposal: check your grammar</td><td>5 minutes</td></tr></table></div>${st.mock?`<p class="sub">Last result: ${esc(st.mock)}</p>`:""}<div class="actions"><button class="btn primary big" id="fxms">Start</button></div></section>`;
$("#fxms",box).onclick=()=>{const t=nextVer("fxt",FX_TASKS.length),u=FX_TASKS[t].unit;const rs=FX_READ.map((r,i)=>i).filter(i=>FX_READ[i].unit!==u);FX.mock={t,r:rs[Math.random()*rs.length|0],ans:{},txt:"",t0:Date.now(),done:false};viewFocus($("#main"));scrollTo({top:0})};return}
const r=FX_READ[M.r],x=FX_TASKS[M.t],rp=fxReadPts(r,M.ans);
box.innerHTML=`<section class="card fxbar"><div class="row"><b>${M.done?`<span class="score">${rp+M.fb.score}/20</span>`:"Mock exam"}</b><div class="actions"><span class="timer" id="fxtm">${M.done?"Checked":"47:00"}</span><button class="btn small" id="fxmx">Exit</button></div></div>${M.done?`<span class="sub">Reading ${rp}/10 · Proposal ${M.fb.score}/10 (estimate)</span>`:""}</section>
<section class="card"><span class="label">Reading · Questions 16-20</span>${fxReadHtml(r,M.ans,M.done)}</section>
<section class="card">${fxTaskCard(x,"Writing · 220-260 words")}<textarea id="fxta" class="fxta" aria-label="Your proposal" ${M.done?"readonly":""}>${esc(M.txt)}</textarea><div class="row"><span class="wc" id="fxwc"></span></div>${M.done?`<div class="textbox">${fxCheckHtml(M.txt)}</div>${M.fb.html}`:""}</section>
${M.done?`<section class="card"><h2>Model answer</h2>${fxModel(x.model)}</section>`:""}<div class="actions">${M.done?`<button class="btn primary" id="fxma">New mock exam</button>`:`<button class="btn primary" id="fxmf">Finish and check</button>`}</div>`;
fxBindRead(box,M.ans,()=>M.done);fxBindWrite(box,()=>M.txt,v=>{M.txt=v});if(!M.done)fxTimer("#fxtm",M.t0,47);
$("#fxmx",box).onclick=()=>{FX.mock=null;viewFocus($("#main"))};
if($("#fxmf",box))$("#fxmf",box).onclick=()=>{const fb=fxScore(M.txt,x);M.fb={score:fb.score,html:fb.html};M.done=true;st.mock=`${fxReadPts(r,M.ans)+fb.score}/20 on ${new Date().toLocaleDateString("en-GB")}`;save();viewFocus($("#main"));scrollTo({top:0})};
if($("#fxma",box))$("#fxma",box).onclick=()=>{FX.mock=null;viewFocus($("#main"));$("#fxms").click()}}

ICON.focus='<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>';TABIC.focus="focus";
TABS.splice(1,0,["focus","Proposal + Reading"]);
const _renderFx=render;render=function(){if(S.tab==="focus"){try{lpStop()}catch(e){}tabs();stats();viewFocus($("#main"));return}_renderFx()};
const _viewBookFx=viewBook;viewBook=function(m){_viewBookFx(m);m.insertAdjacentHTML("afterbegin",`<button class="tile fxhero" id="fxhero"><b>C2.1 exam: Proposal and Reading</b><span>Units 3, 4 and 5. Template, phrases, 9 proposals with model answers, 6 reading texts and a mock exam.</span></button>`);$("#fxhero",m).onclick=()=>{S.tab="focus";save();render();scrollTo({top:0})}};
