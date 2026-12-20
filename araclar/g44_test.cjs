// node araclar/g44_test.cjs — yerel veri ve oyuna gömülü G44 kodu, dış bağımlılık yok.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const read=name=>fs.readFileSync(__dirname+'/../oyna/'+name,'utf8');
const text=read('overheard.json'),feed=JSON.parse(text);
const game=read('index.html').split('// ===== G44 ·')[1].split('// ===== G44 sonu =====')[0];
const source=game.slice(game.indexOf('const G44='));
const noop=()=>{},events={},saved=new Map(),printed=[],tails=[],colors=[],boxes=[];
let incoming='not JSON';
const env={
 window:null,LF:{day:1},TIME:30,CLOCK:1370,cam:{x:11.5,y:15.5},P:{x:11.5,y:15.5,inside:-1},
 TURNS:[{x:10,y:10,dorm:'fsm'}],RIDE:null,INTRO:null,PRL:{on:false},TITLE_ON:false,mapOn:false,
 INT:[],G33:{here:()=>false},BA:[],VEN:[],Kampus128:{cell:()=>0},DOOR:[0],BI:[-1],BLK:[0],T:[2],
 nearGate128:()=>false,PEOPLE:['a','b','c'],TS:16,Z:2,DPR:1,VW:390,VH:760,
 PAUSED:()=>false,anyModal:()=>false,lifeStart:noop,overlayDraw:noop,campusActors:noop,
 phoneApp:noop,APPS:[],IPAL:{},ICONS:{},document:{addEventListener:noop},
 location:{protocol:'https:'},addEventListener:(name,cb)=>events[name]=cb,
 localStorage:{getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)},
 fetch:async()=>({ok:true,text:async()=>incoming}),
 ctx:{save:noop,restore:noop,measureText:s=>({width:s.length*7}),fillRect(...b){colors.push(this.fillStyle);boxes.push(b)},
  fillText:t=>printed.push(t),beginPath:noop,moveTo:noop,lineTo:(x,y)=>tails.push(x),fill:noop}
};
env.window=env;
const api=vm.runInNewContext(source+'\nG44',env);
assert(text.length<=70000&&api.valid(feed)&&api.valid(api.data));
const sample={...feed.cards[0],id:77,place:'fsm',lines:['Merhaba','Selam','Görüşürüz'],at:'22:50',tone:'gold'};
delete sample.period;
for(const delta of [{id:0},{place:'constructor'},{location:'<b>'},{tone:'red'},{lines:[]},{at:'24:01'},{period:'sabah'}])
 assert.equal(api.valid({...feed,cards:[{...sample,...delta}]}),false);
assert(!api.valid({...feed,cards:[sample,sample]}));
assert(!api.valid({...feed,updated:'2026-02-30'}));
assert(api.timeOK({at:'00:08'},1433)&&!api.timeOK({at:'00:08'},1432));
assert(api.timeOK({period:'sabah'},719)&&!api.timeOK({period:'sabah'},720));
assert(api.timeOK({period:'gece'},5)&&!api.timeOK({period:'gece'},720));
const draw=()=>{const list=[];env.campusActors(list);env.overlayDraw(.016);return list};
async function fetchTest(){
 const orig=api.data,refresh=async data=>{incoming=data;events.online();await new Promise(setImmediate)};
 await refresh('bad');assert.equal(api.data,orig);
 await refresh(JSON.stringify({...feed,updated:'2099-01-01',cards:[sample]}));assert.equal(api.data.cards[0].id,77);
 await refresh(JSON.stringify({...feed,updated:'2099-01-02',cards:[]}));await refresh(text);
 assert.equal(api.data.cards[0].id,77);assert.equal(saved.size,1);
 env.CLOCK=1354;const duo=draw();assert.equal(duo.length,2);assert(!api.current);
 assert.notEqual(duo[0].x,duo[1].x);assert.equal(duo[0].n.d,1);assert.equal(duo[1].n.d,2);
 env.CLOCK=1355;
 for(let i=0;i<3;i++){draw();assert.equal(api.current.i,i);assert.equal(printed.at(-2),sample.lines[i]);env.TIME+=8}
 assert(colors.includes('#a29061')&&colors.includes('#262262'));
 assert(tails[1]<tails[3]&&tails[1]===tails[5]);
 draw();env.TIME+=20;draw();assert(!api.current);
 await refresh(JSON.stringify({...feed,updated:'2099-01-03',cards:[sample,{...sample,id:78,at:'12:00'}]}));
 draw();assert(!api.current,'Seçki yenilenince dinlenen kart aynı gün başa dönmemeli');
 env.document.getElementById=id=>id==='stat'?{getBoundingClientRect:()=>({left:14,right:140,top:104,bottom:156,width:126,height:52})}:null;
 env.cam.y=env.P.y=15.5;env.VW=360;env.VH=614;env.LF.day++;draw();assert(api.current);
 const [x,y,w,h]=boxes.at(-2);
 assert(x>=0&&y>=0&&x+w<=env.VW&&y+h<=env.VH);
 assert(x>=140||y>=156||y+h<=104,'Enerji göstergesi balonu kapatmamalı');
 env.VW=780;env.VH=360;draw();
 assert(boxes.at(-2)[1]>=0,'Ekran dönünce balon kesilmemeli');
 env.VW=390;env.VH=760;
 env.TIME+=6;env.LF.day++;draw();assert(api.current);env.P.x=100;draw();assert(!api.current);
 console.log('G44 OK · '+feed.cards.length+' kart · veri, zaman, konum, renk, iki NPC, tekrar ve bağlantı hatası');
}
fetchTest().catch(e=>{console.error(e);process.exitCode=1});
