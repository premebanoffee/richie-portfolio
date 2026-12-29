"use strict";

// Static concept demo. No backend, network calls, real transactions or AI inference.
const STORAGE_KEY = "richie-demo-v1";
const initialState = () => ({ completed: ["budget"], focus: "foundations", claimed: [], goal: 200 });
const lessons = [
  { id:"budget", title:"Budgeting basics", category:"foundations", tag:"Foundations", time:"4 min", xp:80, art:"intro.png", color:"gold", desc:"Understand where your money goes.", body:"A budget is a plan for income and expenses. Categorizing spending makes it easier to understand recurring obligations, variable expenses and available cash.", question:"What does a budget help you understand?", options:["Where income and expenses go","The exact future value of stocks","Whether every purchase earns cash back"], answer:0, explanation:"A budget organizes income and expenses; it cannot predict markets." },
  { id:"dca", title:"Intro to dollar-cost averaging", category:"foundations", tag:"Foundations", time:"5 min", xp:80, symbol:"↗", color:"green", desc:"Explore how regular contributions work.", body:"Dollar-cost averaging means spreading purchases over time rather than making one purchase at once. A fixed amount buys different quantities at different prices. It does not guarantee a profit or prevent losses.", question:"What is a defining feature of dollar-cost averaging?", options:["A guaranteed positive return","Investing a fixed amount at regular intervals","Buying only when prices rise"], answer:1, explanation:"Regular fixed-amount purchases are the defining feature, regardless of price changes." },
  { id:"crypto", title:"Crypto fundamentals", category:"digital", tag:"Digital assets", time:"6 min", xp:80, art:"bitcoin.png", color:"gold", desc:"Learn the basics of digital assets and risk.", body:"Cryptocurrencies are digital assets that commonly use distributed ledgers. Their prices can be highly volatile, and losses can be substantial. Custody and transaction security also matter.", question:"Which statement is true about crypto assets?", options:["Their prices are guaranteed stable","They are always insured against loss","Their market value can change significantly"], answer:2, explanation:"Crypto assets can be volatile and may lose value." },
  { id:"compound", title:"The power of compounding", category:"foundations", tag:"Foundations", time:"5 min", xp:80, symbol:"%", color:"pink", desc:"Understand how interest can accumulate.", body:"Compounding means calculating interest on both principal and previously accumulated interest. A fixed hypothetical rate illustrates the concept; actual investment returns will vary and can be negative.", question:"What is compound interest calculated on?", options:["Principal and accumulated interest","Only the initial deposit","Only your most recent contribution"], answer:0, explanation:"Compounding includes earned interest in the base for future interest." },
  { id:"blockchain", title:"Blockchain and smart contracts", category:"digital", tag:"Digital assets", time:"7 min", xp:80, symbol:"◈", color:"purple", desc:"Learn what distributed ledgers and smart contracts do.", body:"A blockchain records transactions across a network. Smart contracts execute instructions according to code and are not inherently risk-free: bugs, design flaws and other risks can remain.", question:"What is a smart contract?", options:["A guarantee against any loss","Code that executes programmed rules","An agreement requiring a physical bank visit"], answer:1, explanation:"A smart contract executes programmed rules; it cannot eliminate all risk." },
  { id:"risk", title:"Understanding risk and diversification", category:"risk", tag:"Risk & markets", time:"6 min", xp:80, symbol:"◒", color:"green", desc:"Explore concentration, uncertainty and diversification.", body:"Diversification means spreading exposure across different assets or risks. It may reduce concentration risk, but it does not eliminate the possibility of loss.", question:"What does diversification attempt to reduce?", options:["All possible investment risk","Every future market change","Concentration risk"], answer:2, explanation:"Diversification spreads exposure; it does not eliminate losses." }
];
const offers = [
  {id:"coffee", title:"Coffee shop", category:"Food & drink", rate:5, purchase:20, credit:1, symbol:"☕", color:"gold"},
  {id:"books", title:"Bookstore", category:"Learning", rate:10, purchase:30, credit:3, symbol:"▤", color:"purple"},
  {id:"market", title:"Grocery market", category:"Everyday", rate:4, purchase:50, credit:2, symbol:"▧", color:"green"}
];
const focusOptions = {foundations:"Money foundations",digital:"Digital assets",risk:"Risk & markets"};
const pages = [
  {id:"home",file:"index.html",label:"Overview",icon:"⌂"},
  {id:"learn",file:"course.html",label:"Learn",icon:"▤"},
  {id:"calculator",file:"calculator.html",label:"Calculator",icon:"▦"},
  {id:"deals",file:"deals.html",label:"Rewards",icon:"◇"},
  {id:"wallet",file:"portfolio.html",label:"Wallet",icon:"▱"},
  {id:"project",file:"project.html",label:"Project",icon:"◎"}
];
const byId = id => document.getElementById(id);
const money = n => new Intl.NumberFormat("en-US",{style:"currency",currency:"USD",maximumFractionDigits:2}).format(n);
function loadState() {
  const base = initialState();
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || typeof saved !== "object") return base;
    return {
      completed: Array.isArray(saved.completed) ? [...new Set(saved.completed.filter(id=>lessons.some(l=>l.id===id)))] : base.completed,
      claimed: Array.isArray(saved.claimed) ? [...new Set(saved.claimed.filter(id=>offers.some(o=>o.id===id)))] : base.claimed,
      focus: Object.hasOwn(focusOptions,saved.focus) ? saved.focus : base.focus,
      goal: Number.isFinite(saved.goal) && saved.goal >= 1 && saved.goal <= 100000 ? saved.goal : base.goal
    };
  } catch { return base; }
}
let state = loadState();
let storageAvailable = true;
function saveState() {
  try { localStorage.setItem(STORAGE_KEY,JSON.stringify(state)); }
  catch { storageAvailable = false; }
}
function earnedXP(){return 40 + lessons.filter(l=>state.completed.includes(l.id)).reduce((sum,l)=>sum+l.xp,0);}
function cashback(){return 120+offers.filter(o=>state.claimed.includes(o.id)).reduce((sum,o)=>sum+o.credit,0);}
function getLevel(){return Math.floor(earnedXP()/100)+1;}
function recommendation(){return lessons.find(l=>l.category===state.focus&&!state.completed.includes(l.id)) || lessons.find(l=>!state.completed.includes(l.id));}
function progress(value,label){const pct=Math.min(100,Math.max(0,value));return `<div class="progress" role="progressbar" aria-label="${label}" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100"><span style="width:${pct}%"></span></div>`;}
function brand(){return `<a href="index.html" class="brand"><span class="brand-mark"><img src="images/newtree.png" alt=""></span><span>richie<span class="brand-sub">WEALTHMEUP CONCEPT</span></span></a>`;}
function nav(page,mobile=false){return pages.filter(p=>!mobile||p.id!=="project").map(p=>`<a class="nav-link" href="${p.file}" ${p.id===page?'aria-current="page"':''}><span class="nav-icon" aria-hidden="true">${p.icon}</span><span>${p.label}</span></a>`).join("");}
function shell(page){
  const current=pages.find(p=>p.id===page)||pages[0];
  return `<div class="app"><aside class="sidebar">${brand()}<div><div class="nav-label">Your journey</div><nav class="nav-list" aria-label="Main navigation">${nav(page)}</nav></div><div class="sidebar-bottom"><div class="demo-note"><strong>ProdHacks · Finalist</strong><p>A financial learning concept, built in February 2025.</p><a class="text-link" href="project.html">View project notes →</a></div><button class="reset-link" data-action="reset">Reset demo data</button></div></aside><main id="main" class="main" tabindex="-1"><header class="topbar"><div class="breadcrumb">Richie <span aria-hidden="true">/</span> <b>${current.label}</b></div><div class="mobile-brand">${brand()}</div><div class="top-actions"><span class="demo-pill"><span class="demo-dot"></span> Interactive demo</span><span class="avatar" aria-label="Demo learner">R</span></div></header><div id="page-content"></div><footer class="footer"><span>Richie · ProdHacks 2025 · Educational prototype, sample data only</span><span><a class="text-link" href="project.html">Project notes</a> · <button class="reset-link" data-action="reset">Reset demo</button></span></footer></main></div><nav class="mobile-nav" aria-label="Mobile navigation">${nav(page,true)}</nav><dialog class="dialog" id="lesson-dialog" aria-labelledby="dialog-title"></dialog><div class="toast" id="toast" hidden role="status" aria-live="polite"></div>`;
}
function head(title,copy,action=""){return `<div class="page-head"><div><h1>${title}</h1><p>${copy}</p></div>${action}</div>`;}
function stat(symbol,color,label,value,detail){return `<div class="card stat"><span aria-hidden="true" class="stat-icon ${color}">${symbol}</span><div><div class="stat-label">${label}</div><div class="stat-value">${value}</div><div class="stat-detail">${detail}</div></div></div>`;}
function lessonCard(l){
  const done=state.completed.includes(l.id);
  return `<article class="card lesson-card"><div class="lesson-art ${l.color}">${l.art?`<img src="images/${l.art}" alt="">`:`<span aria-hidden="true" class="art-symbol">${l.symbol}</span>`}</div><div class="meta"><span class="pill ${done?"green":""}">${done?"✓ Completed":l.tag}</span><span class="small">${l.time}</span></div><h3>${l.title}</h3><p>${l.desc}</p><button class="button secondary full" data-lesson="${l.id}">${done?"Review lesson":`Start · +${l.xp} XP`} <span aria-hidden="true">→</span></button></article>`;
}
function home(){
  const next=recommendation();
  const picks=lessons.filter(l=>!state.completed.includes(l.id)).slice(0,3);
  const rec=next?`<div class="insight-top"><span class="insight-icon" aria-hidden="true">✦</span><div><div class="eyebrow">Richie's learning insight</div><div class="small">Preference-based recommendation</div></div></div><div><h2>${next.title}</h2><p>${next.desc} This is your next unfinished lesson based on your learning focus: ${focusOptions[state.focus]}.</p></div><div><span class="pill">${next.time} · +${next.xp} XP</span></div><button class="button full" data-lesson="${next.id}">Continue learning <span aria-hidden="true">→</span></button>`:`<div class="insight-top"><span class="insight-icon" aria-hidden="true">✓</span><div class="eyebrow">Learning complete</div></div><div><h2>Look how far you've grown.</h2><p>You finished all six demo lessons. Revisit any topic to reinforce your understanding.</p></div><a class="button full" href="course.html">Review lessons →</a>`;
  return head("Grow your financial confidence.","Make progress on financial concepts, one lesson at a time.",'<a class="button secondary" href="project.html">About this project ↗</a>')+
  `<section class="stats" aria-label="Learning and wallet summary">${stat("✦","","Learning XP",earnedXP(),"Earned through lessons")}${stat("✓","green","Lessons completed",`${state.completed.length} / ${lessons.length}`,"Your learning progress")}${stat("$","gold","Demo cashback",money(cashback()),"Simulated balance")}</section>
  <section class="hero-grid"><article class="card tree-card"><div><div class="eyebrow">Your money tree</div><h2>Meet Richie.</h2><p>Build your knowledge to help your tree grow. Every completed lesson earns XP and moves you toward the next level.</p><div class="tree-level"><span>Level ${getLevel()}</span><span>${earnedXP()%100} / 100 XP</span></div>${progress(earnedXP()%100,"XP toward next level")}<p class="small">${100-earnedXP()%100} XP to level ${getLevel()+1}</p></div><img class="tree-art" src="images/newtree.png" alt="Richie, a smiling money tree growing gold coins"></article>
  <article class="card insight">${rec}</article></section>
  <div class="section-head"><div><h2>${picks.length?"Explore courses":"Review your learning"}</h2><p>Short lessons built for everyday learning.</p></div><a class="text-link" href="course.html">All lessons →</a></div>
  <section class="lesson-grid" aria-label="Featured courses">${(picks.length?picks:lessons.slice(0,3)).map(lessonCard).join("")}</section>`;
}
function learn(){
  return head("Your learning path","Choose a focus, unlock knowledge, and track your progress.")+
    `<div class="card focus-box"><div><h2>Personalize your next lesson</h2><p class="small">The demo prioritizes unfinished lessons in your selected topic.</p></div><div class="field"><label for="focus">Learning focus</label><select id="focus">${Object.entries(focusOptions).map(([key,label])=>`<option value="${key}" ${state.focus===key?"selected":""}>${label}</option>`).join("")}</select></div></div>
    <div class="card"><div class="tree-level" style="color:var(--ink);margin:0 0 8px"><span>${state.completed.length} of ${lessons.length} lessons completed</span><span>${Math.round(100*state.completed.length/lessons.length)}%</span></div>${progress(100*state.completed.length/lessons.length,"Course completion")}</div>
    <div class="section-head"><h2>All lessons</h2><span class="small">80 XP per new lesson</span></div><section class="lesson-grid">${lessons.map(lessonCard).join("")}</section>`;
}
function calculator(){
  return head("Compound interest calculator","Experiment with hypothetical inputs to understand how compounding works.")+
  `<div class="calculator-layout"><article class="card stack"><h2>Scenario inputs</h2><p class="small">All figures are illustrative. Change any input to recalculate immediately.</p><form id="calc-form" class="form-grid">
    <div class="field"><label for="principal">Starting balance ($)</label><input id="principal" type="number" min="0" max="1000000" step="any" value="1000" required></div>
    <div class="field"><label for="monthly">Monthly contribution ($)</label><input id="monthly" type="number" min="0" max="100000" step="any" value="100" required></div>
    <div class="field"><label for="rate">Hypothetical annual rate (%)</label><input id="rate" type="number" min="0" max="30" step="any" value="5" required></div>
    <div class="field"><label for="years">Time (years)</label><input id="years" type="number" min="1" max="40" step="1" value="5" required></div>
  </form><div class="notice">Assumes a constant nominal annual rate, monthly compounding, and end-of-month contributions. Excludes fees, inflation, taxes and market volatility.</div></article>
  <article class="card result-card" id="calc-result" aria-live="polite"></article></div>`;
}
function updateCalc(){
  if(!byId("calc-form"))return;
  const inputs=[...byId("calc-form").querySelectorAll("input")];
  const result=byId("calc-result");
  if(inputs.some(el=>!el.validity.valid||el.value==="")){result.innerHTML="<h2>Check your inputs</h2><p>Enter values within the labeled input limits.</p>";return;}
  const [p,m,rate,years]=inputs.map(el=>Number(el.value));
  const n=years*12,r=rate/1200;
  // Iterate rather than divide by a near-zero rate; also handles 0% exactly.
  let final=p;
  for(let i=0;i<n;i++)final=final*(1+r)+m;
  const deposits=p+m*n,interest=Math.max(0,final-deposits);
  const depositPercent=final?100*deposits/final:0;
  result.innerHTML=`<div class="eyebrow">Hypothetical future balance</div><div class="result-number">${money(final)}</div><p class="small">After ${years} year${years===1?"":"s"} at ${rate}% nominal annual rate</p><div><div class="split-bar" aria-hidden="true"><span style="width:${depositPercent}%"></span><span style="width:${final?100-depositPercent:0}%"></span></div><div class="legend"><span><i></i>Contributions</span><span><i></i>Illustrative interest</span></div></div><div><div class="result-row"><span>Total contributed</span><b>${money(deposits)}</b></div><div class="result-row"><span>Interest earned</span><b>${money(interest)}</b></div></div><p class="small">Educational calculation, not a forecast or investment recommendation.</p>`;
}
function deals(){
  return head("Learning rewards","Explore how a cashback incentive could connect everyday spending with education.")+
    `<div class="card focus-box"><div><h2>${money(cashback())} in simulated cashback</h2><p class="small">These fictional offers are not from real merchants. Claiming one creates a sample wallet entry; no purchase or account connection occurs.</p></div><a class="button secondary" href="portfolio.html">View wallet →</a></div>
    <div class="section-head"><h2>Sample offers</h2><span class="small">Demo only</span></div><section class="deal-grid">${offers.map(o=>{const claimed=state.claimed.includes(o.id);return `<article class="card deal-card"><div class="offer-top"><span class="deal-icon" aria-hidden="true">${o.symbol}</span><span class="pill">${o.category}</span></div><h3>${o.title}</h3><div class="rate">${o.rate}% cashback</div><p class="small">Example: ${money(o.purchase)} purchase → ${money(o.credit)} simulated credit.</p><button class="button ${claimed?"secondary":""} full" data-claim="${o.id}" ${claimed?"disabled":""}>${claimed?"✓ Claimed":`Simulate claim · +${money(o.credit)}`}</button></article>`}).join("")}</section>`;
}
function wallet(){
  const balance=cashback(),remaining=Math.max(0,state.goal-balance),pct=100*balance/state.goal;
  return head("Your wallet","Track simulated rewards and see progress toward a sample savings goal.")+
    `<div class="wallet-layout"><article class="card stack"><div class="eyebrow">Demo cashback balance</div><div class="wallet-balance">${money(balance)}</div><p class="small">No real money is held, transferred or invested.</p><div><div class="tree-level" style="color:var(--ink);margin:0 0 8px"><span>Goal: ${money(state.goal)}</span><span>${Math.min(100,Math.round(pct))}%</span></div>${progress(pct,"Cashback goal progress")}<p class="small" style="margin-top:8px">${remaining===0?"Sample goal reached!":`${money(remaining)} remaining`}</p></div><form id="goal-form" class="goal-form"><div class="field"><label for="goal">Sample goal ($)</label><input id="goal" type="number" min="1" max="100000" step="0.01" value="${state.goal}" required></div><button class="button" type="submit">Update goal</button></form></article>
    <article class="card"><h2>Activity</h2><p class="small">Simulated ledger</p>${offers.filter(o=>state.claimed.includes(o.id)).map(o=>`<div class="ledger-row"><span><strong>${o.title}</strong><span class="small">Simulated reward</span></span><b>+${money(o.credit)}</b></div>`).join("")}<div class="ledger-row"><span><strong>Opening demo balance</strong><span class="small">Example data</span></span><b>+${money(120)}</b></div><a class="text-link" href="deals.html">Explore sample rewards →</a></article></div>`;
}
function project(){
  return head("From engagement to education","Richie · WealthMeUp.Ai product concept · ProdHacks finalist, February 2025",'<a class="button" href="index.html">Explore the demo →</a>')+
  `<div class="card stack"><div class="eyebrow">Product opportunity</div><h2>Make financial learning a repeatable habit.</h2><p class="muted">Richie was conceived as a money-tree companion that connects bite-size financial literacy lessons, progression-based rewards and educational insights. The finalist team aligned the concept with feedback from WealthMeUp.Ai’s CEO and technical team, explored customer pain points, and proposed a product roadmap and growth strategy.</p><div class="kpi-grid"><div class="kpi"><span class="small">Starting downloads<br>(pitch baseline)</span><strong>100K</strong></div><div class="kpi"><span class="small">Target downloads<br>(pitch projection)</span><strong>450K</strong><span class="pill green">4.5× target</span></div></div><div class="notice">The download figures were strategic pitch assumptions and targets, not verified or realized outcomes.</div></div>
  <div class="section-head"><h2>Technical approach</h2></div><div class="case-layout"><article class="card"><div class="eyebrow">Implemented in this portfolio demo</div><h2 style="margin-top:6px">Interactive frontend</h2><div class="step-list"><div class="step"><span class="step-number">1</span><div><h3>Responsive interface</h3><p>Semantic HTML, CSS and JavaScript with working navigation on desktop and mobile.</p></div></div><div class="step"><span class="step-number">2</span><div><h3>Learning state</h3><p>Quiz validation, XP, level progression and local browser persistence.</p></div></div><div class="step"><span class="step-number">3</span><div><h3>Recommendation logic</h3><p>Deterministic prioritization of unfinished lessons using a learner-selected focus.</p></div></div><div class="step"><span class="step-number">4</span><div><h3>Simulated wallet</h3><p>Illustrative cashback claims, goal tracking and a compound-interest calculator.</p></div></div></div></article>
  <article class="card"><div class="eyebrow">Proposed framework · Not implemented</div><h2 style="margin-top:6px">Open-weight Mistral LLM</h2><div class="step-list"><div class="step"><span class="step-number">1</span><div><h3>Curate educational examples</h3><p>Prepare reviewed financial education content and representative learner questions.</p></div></div><div class="step"><span class="step-number">2</span><div><h3>Fine-tune a Mistral model</h3><p>Adapt an open-weight model to the domain and use structured learner context.</p></div></div><div class="step"><span class="step-number">3</span><div><h3>Evaluate and add safeguards</h3><p>Check factual accuracy, relevance, privacy, and inappropriate financial recommendations.</p></div></div><div class="step"><span class="step-number">4</span><div><h3>Serve educational insights</h3><p>Expose validated outputs to the learner experience and monitor quality over time.</p></div></div></div><div class="notice">No LLM weights were tuned or deployed. This demo uses local rules and static educational content, not live model inference.</div></article></div>
  <div class="section-head"><h2>Proposed measurement plan</h2></div><div class="card"><div class="kpi-grid"><div class="kpi"><h3>Acquisition</h3><div class="small">New downloads and activation rate</div></div><div class="kpi"><h3>Engagement</h3><div class="small">Lesson starts, completion rate and XP activity</div></div><div class="kpi"><h3>Retention</h3><div class="small">Week-one and month-one return rates</div></div><div class="kpi"><h3>Learning quality</h3><div class="small">Quiz accuracy and recommendation usefulness</div></div></div><p class="small" style="margin-top:14px">Metrics are proposed success measures, not collected production results.</p></div>`;
}
const views={home,learn,calculator,deals,wallet,project};
const page=Object.hasOwn(views,document.body.dataset.page)?document.body.dataset.page:"home";
document.getElementById("app").innerHTML=shell(page);
function render(){byId("page-content").innerHTML=views[page]();if(page==="calculator")updateCalc();}
render();
let toastTimer;
function notify(message){
  const toast=byId("toast");toast.textContent=message+(storageAvailable?"":" (Progress cannot be saved in this browser.)");toast.hidden=false;
  clearTimeout(toastTimer);toastTimer=setTimeout(()=>{toast.hidden=true;},4300);
}
function openLesson(id){
  const l=lessons.find(x=>x.id===id);if(!l)return;
  const done=state.completed.includes(id),dialog=byId("lesson-dialog");
  dialog.innerHTML=`<div class="dialog-top"><span class="pill ${done?"green":""}">${done?"Completed":`+${l.xp} XP`} · ${l.time}</span><button class="dialog-close" type="button" data-action="close-lesson" aria-label="Close lesson">×</button></div><h2 id="dialog-title">${l.title}</h2><p>${l.body}</p><form class="quiz" id="quiz-form" data-id="${l.id}"><fieldset><legend>${l.question}</legend>${l.options.map((o,i)=>`<label class="quiz-option"><input type="radio" name="answer" value="${i}" required> ${o}</label>`).join("")}</fieldset><div id="quiz-feedback" role="status" hidden></div><button class="button full" type="submit">Check answer</button></form>`;
  dialog.showModal();
}
document.addEventListener("click",event=>{
  const btn=event.target.closest("button");if(!btn)return;
  if(btn.dataset.lesson)openLesson(btn.dataset.lesson);
  if(btn.dataset.claim){
    const o=offers.find(x=>x.id===btn.dataset.claim);if(!o||state.claimed.includes(o.id))return;
    state.claimed.push(o.id);saveState();render();notify(`Simulated ${money(o.credit)} added to your wallet.`);
  }
  if(btn.dataset.action==="close-lesson")byId("lesson-dialog").close();
  if(btn.dataset.action==="reset"&&window.confirm("Reset all Richie demo progress, rewards and preferences?")){
    state=initialState();saveState();render();notify("Demo reset.");
  }
});
document.addEventListener("change",event=>{
  if(event.target.id==="focus"&&Object.hasOwn(focusOptions,event.target.value)){state.focus=event.target.value;saveState();notify("Learning focus updated.");}
});
document.addEventListener("input",event=>{if(event.target.closest("#calc-form"))updateCalc();});
document.addEventListener("submit",event=>{
  const form=event.target;
  if(form.id==="calc-form"){event.preventDefault();updateCalc();}
  if(form.id==="goal-form"){
    event.preventDefault();const n=Number(byId("goal").value);if(!Number.isFinite(n)||n<1||n>100000)return;
    state.goal=n;saveState();render();notify("Sample goal updated.");
  }
  if(form.id==="quiz-form"){
    event.preventDefault();
    const l=lessons.find(x=>x.id===form.dataset.id),choice=new FormData(form).get("answer");
    if(!l||choice===null)return;
    const feedback=byId("quiz-feedback");feedback.hidden=false;
    if(Number(choice)!==l.answer){feedback.className="feedback";feedback.textContent="Not quite. Review the explanation above and try another answer.";return;}
    const already=state.completed.includes(l.id);
    if(!already){state.completed.push(l.id);saveState();render();}
    feedback.className="feedback success";feedback.textContent=`Correct! ${l.explanation} ${already?"XP already awarded for this lesson.":`You earned ${l.xp} XP!`}`;
    const submit=form.querySelector('button[type="submit"]');submit.type="button";submit.dataset.action="close-lesson";submit.textContent="Done";
    form.querySelectorAll("input").forEach(i=>i.disabled=true);
  }
});
byId("lesson-dialog").addEventListener("close",()=>{
  // The page can re-render after XP is awarded; restore focus to the updated trigger.
  const lessonId=byId("lesson-dialog").querySelector("#quiz-form")?.dataset.id;
  const trigger=lessonId&&document.querySelector(`button[data-lesson="${lessonId}"]`);
  (trigger||byId("main"))?.focus();
});
