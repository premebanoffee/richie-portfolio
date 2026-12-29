const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const root = path.resolve(__dirname, "..");
const code = fs.readFileSync(path.join(root, "app.js"), "utf8");

function harness(page="home", saved=null) {
  const elements = new Map(), events = {};
  const memory = new Map(saved===null ? [] : [["richie-demo-v1", JSON.stringify(saved)]]);
  const element = id => {
    if(!elements.has(id))elements.set(id,{innerHTML:"",hidden:true,textContent:"",addEventListener(){},showModal(){this.open=true;},close(){this.open=false;},focus(){}});
    return elements.get(id);
  };
  const doc = {body:{dataset:{page}},getElementById:element,addEventListener:(name,fn)=>events[name]=fn};
  let selectedAnswer;
  const ctx=vm.createContext({
    document:doc,
    localStorage:{getItem:key=>memory.get(key)||null,setItem:(key,value)=>memory.set(key,value)},
    window:{confirm:()=>true},
    setTimeout:()=>0,clearTimeout(){},
    FormData:class { get(){return selectedAnswer;} }
  });
  const run = script => vm.runInContext(script,ctx);
  if(page==="calculator") element("calc-form").querySelectorAll=()=>[
    {value:"1000",validity:{valid:true}},
    {value:"100",validity:{valid:true}},
    {value:"5",validity:{valid:true}},
    {value:"5",validity:{valid:true}}
  ];
  run(code);
  const click = dataset => events.click({target:{closest:()=>({dataset})}});
  const submitQuiz=(id,answer)=>{
    selectedAnswer=String(answer);
    const button={dataset:{}};
    const form={id:"quiz-form",dataset:{id},querySelector:()=>button,querySelectorAll:()=>[]};
    events.submit({target:form,preventDefault(){}});
    return {feedback:element("quiz-feedback").textContent,button};
  };
  return {element,run,click,events,memory,submitQuiz};
}
const home=harness();
assert.match(home.element("page-content").innerHTML,/Meet Richie/);
assert.equal(home.run("earnedXP()"),120);
assert.equal(home.run("recommendation().id"),"dca");
home.click({lesson:"dca"});
assert.equal(home.element("lesson-dialog").open,true);
assert.match(home.submitQuiz("dca",0).feedback,/Not quite/);
assert.equal(home.run("earnedXP()"),120);
assert.match(home.submitQuiz("dca",1).feedback,/80 XP/);
assert.equal(home.run("earnedXP()"),200);
assert.equal(home.run("getLevel()"),3);
assert.match(home.submitQuiz("dca",1).feedback,/already awarded/);
assert.equal(home.run("earnedXP()"),200);
assert.equal(home.run("recommendation().id"),"compound");

const learn=harness("learn",JSON.parse(home.memory.get("richie-demo-v1")));
learn.events.change({target:{id:"focus",value:"digital"}});
assert.equal(learn.run("recommendation().id"),"crypto");
const deals=harness("deals",JSON.parse(learn.memory.get("richie-demo-v1")));
deals.click({claim:"books"});
deals.click({claim:"books"});
assert.equal(deals.run("cashback()"),123);
assert.match(deals.element("page-content").innerHTML,/Claimed/);
const wallet=harness("wallet",JSON.parse(deals.memory.get("richie-demo-v1")));
assert.match(wallet.element("page-content").innerHTML,/\$123\.00/);
wallet.element("goal").value="150";
wallet.events.submit({target:{id:"goal-form"},preventDefault(){}});
assert.equal(wallet.run("state.goal"),150);
assert.match(wallet.element("page-content").innerHTML,/82%/);
wallet.click({action:"reset"});
assert.equal(wallet.run("cashback()"),120);
assert.equal(wallet.run("earnedXP()"),120);
assert.equal(wallet.run("state.goal"),200);

const calc=harness("calculator");
assert.match(calc.element("calc-result").innerHTML,/Hypothetical future balance/);
// 1000 initial + 100 per month for 5 years at 5% -> 8,083.48 (rounded).
const expected=(1000*Math.pow(1+0.05/12,60)+100*(Math.pow(1+0.05/12,60)-1)/(0.05/12));
assert.ok(calc.element("calc-result").innerHTML.includes(calc.run(`money(${expected})`)));
calc.element("calc-form").querySelectorAll=()=>["1000","100","0","5"].map(value=>({value,validity:{valid:true}}));
calc.run("updateCalc()");
assert.match(calc.element("calc-result").innerHTML,/\$7,000\.00/);
calc.element("calc-form").querySelectorAll=()=>["0","0","0","1"].map(value=>({value,validity:{valid:true}}));
calc.run("updateCalc()");
assert.match(calc.element("calc-result").innerHTML,/\$0\.00/);
assert.ok(!calc.element("calc-result").innerHTML.includes("NaN"));
calc.element("calc-form").querySelectorAll=()=>[{value:"",validity:{valid:false}}];
calc.run("updateCalc()");
assert.match(calc.element("calc-result").innerHTML,/Check your inputs/);

const invalid=harness("home",{completed:["budget","budget","not-real"],claimed:["not-real"],focus:"bogus",goal:-1});
assert.equal(invalid.run("state.completed.length"),1);
assert.equal(invalid.run("state.claimed.length"),0);
assert.equal(invalid.run("state.focus"),"foundations");
assert.equal(invalid.run("state.goal"),200);

// All routes render; every local navigation/media reference resolves to a file.
for(const [page,file] of [["home","index.html"],["learn","course.html"],["calculator","calculator.html"],["deals","deals.html"],["wallet","portfolio.html"],["project","project.html"]]){
  const h=harness(page), html=h.element("app").innerHTML+h.element("page-content").innerHTML+fs.readFileSync(path.join(root,file),"utf8");
  assert.match(h.element("page-content").innerHTML,/<h1>/);
  for(const match of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(match[1].startsWith("#"))continue;
    assert.ok(fs.existsSync(path.join(root,match[1])),`Missing ${match[1]} on ${file}`);
  }
}
assert.match(harness("project").element("page-content").innerHTML,/Not implemented/);
console.log("PASS: six routes, local assets, quiz correctness, duplicate XP, recommendation, local persistence, reward deduplication, goal, reset, calculator (including 0% and invalid inputs), and proposed-AI labeling.");
