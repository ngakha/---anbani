// Remember only aggregate activity in the same local save as the stars.
const practiceLimits={letter:33,number:10,colour:6,shape:6,animal:6,shadow:6};
const record=state.practice??={clock:0,topics:{},visits:0};
let attempted=new Set();
function remember(kind,n,ok){
 const key=kind+'-'+n;
 if(attempted.has(key))return;
 attempted.add(key);
 const prev=record.topics[key]||{strength:0};
 const strength=ok?Math.min(4,prev.strength+1):0;
 record.clock++;
 record.topics[key]={strength,due:record.clock+[1,4,9,18,36][strength]};
 save()
}
function chooseTopic(){
 const recent=record.used||[];
 const topics=Object.entries(record.topics).filter(([key])=>!recent.slice(-2).includes(key));
 const sortDue=([a,x],[b,y])=>x.strength-y.strength||x.due-y.due;
 const weak=topics.filter(([,s])=>!s.strength).sort(sortDue);
 const due=topics.filter(([,s])=>s.due<=record.clock).sort(sortDue);
 const num=record.visits%6;
  function nextBasic(kind,start){
  const base=kind==='number'?1:0;
  for(let j=0;j<practiceLimits[kind];j++){
   const key=kind+'-'+(base+(start-base+j)%practiceLimits[kind]);
   if((record.topics[key]?.strength||0)<2)return key
  }
  return kind+'-'+start
 }
 const basics=[nextBasic('letter',idx(state.level)),nextBasic('number',state.numberLevel||1),nextBasic('colour',state.artLevel||0),nextBasic('animal',state.farmLevel||0),nextBasic('shadow',state.logicLevel||0),nextBasic('shape',state.artLevel||0)];
 const candidates=[...basics.slice(num),...basics.slice(0,num)].filter(k=>!recent.includes(k));
 const fresh=candidates.find(k=>!record.topics[k]);
 return weak[0]?.[0]||(record.visits%2===0&&fresh)||due[0]?.[0]||fresh||topics.sort(sortDue)[0]?.[0]||candidates[0]||basics[num]
}
function practice(){
 guided=false;resetView('practice');returnArea='hub';
 record.used??=[];
 const key=record.pending??=chooseTopic();
 const [kind,raw]=key.split('-'),n=Number(raw);
 const lastTry=record.topics[key],easy=!lastTry?.strength||record.helped;
 save();
 const definitions={
  letter:['იპოვე ასო','find'+n,n],number:['რამდენი ვაშლია?','practiceNumber','num'+n],
  colour:['იპოვე ფერი','look'+n,'colour'+n],animal:['ვისი ხმაა?','call'+n,'animal'+n],
  shape:['იპოვე ფორმა','pickShape'+n,'figure'+n],shadow:['ვისი ჩრდილია?','shadows','win1']
 };
 const [title,question,answer]=definitions[kind];
 const prompts=kind==='animal'?['listenAnimal',question]:[question];
 help(title,prompts);
 if(!record.visits)soundQueue(['practiceStart',...prompts]);
 stage.insertAdjacentHTML('beforeend','<section id="artPanel"><div id="practiceStars"></div><div id="sample"></div><div id="tray"></div></section>');
 function stars(){
 $('practiceStars').textContent='⭐'.repeat(record.used.length)+'☆'.repeat(5-record.used.length)
 }
 stars();
 const art=shadowArt();
 function face(v){
 switch(kind){
 case 'letter':return letters[v][0];
 case 'number':return String(v);
 case 'colour':return dropArt(v);
 case 'shape':return form(v,2);
 case 'animal':return farmImage(0,v);
 case 'shadow':return art[v]
 }
 }
 const sample=$('sample');
 if(kind==='number'){
 sample.className='apples';let count=0;
 for(let q=0;q<n;q++){
 const b=action('sample','apple'+q,picture('apple'),()=>{
 if(b.disabled||finished)return;
 b.disabled=true;b.insertAdjacentHTML('beforeend','<b>'+ ++count+'</b>');say('num'+count)
 });
 b.setAttribute('aria-label','ვაშლი')
 }
 }else{
 const show=kind==='shadow'||(easy&&kind!=='animal');
 const cue=action('sample','cue',show?face(n):icon('sound'),()=>say(question));
 cue.className=kind+(show?'':' audioCue');cue.setAttribute('aria-label','მოუსმინე')
 }
 let errors=0;
 const size=kind==='number'&&n<=5?5:kind==='letter'?Math.max(n+1,3):practiceLimits[kind];
 const alternatives=shuffle(Array.from({length:size},(_,j)=>j+(kind==='number'?1:0)).filter(v=>v!==n));
 const choices=shuffle([n,...alternatives.slice(0,easy?1:2)]);
 for(const v of choices){
 const b=action('tray','pickPractice'+v,face(v),()=>{
 if(finished)return;
 if(v!==n){
 record.helped=true;remember(kind,n,false);miss(b);b.disabled=true;
 const right=$('pickPractice'+n);
 if(++errors===choices.length-1||kind==='animal')right.classList.add('suggest');
 if(kind!=='number'&&kind!=='shadow'&&kind!=='animal'){$('cue').innerHTML=face(n);$('cue').classList.remove('audioCue')}
 soundQueue(['practiceHint',question]);return
 }
 finished=true;
 if(!record.helped)remember(kind,n,true);
 record.used.push(key);record.pending=null;record.helped=false;record.visits++;
 stars();b.classList.add('picked');award();ding();say(answer);
 const doneRound=record.used.length===5;
 if(doneRound){record.used=[];save()}
 timer=setTimeout(()=>{
 if(!doneRound){practice();return}
 const c=$('cheer');c.hidden=false;
 c.innerHTML='<div class="prize">'+avatar()+'<div>⭐⭐⭐⭐⭐</div><div>ყოჩაღ!</div><div id="options"></div></div>';
 action('options','toMap','',()=>hub());
 action('options','more','სახლში 🏡',()=>room(),'primary');
 speak('practiceEnd')
 },1800)
 },kind);
 b.setAttribute('aria-label',kind==='animal'?farmNames[v]:kind==='colour'?colourNames[v]:kind==='shape'?shapeNames[v]:kind==='shadow'?'სურათი '+(v+1):face(v))
 }
}

