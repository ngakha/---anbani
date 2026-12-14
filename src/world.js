const stage=$('stage'),main=document.querySelector('main');
const games={paint:'გაფერადება',balloon:'ბუშტები',trace:'გამოწერა',forest:'დამალობანა',first:'პირველი ასო',fish:'თევზაობა',memory:'წყვილები',puzzle:'პაზლი',train:'მატარებელი'};
const course=['intro','paint','balloon','trace','first','review','train'];
const words='ია მზე ბუ ხე ჩაი გემი ნავი სოკო კატა დათვი თევზი ვაშლი'.split(' '),pics=['🌸','☀️','🦉','🌳','🍵','🚢','⛵','🍄','🐱','🐻','🐟','🍎'];
const pets=['🦊','🐰','🐼','🐱','🐻','🦄'],names=['ფუნჯი','ფუმფულა','პანდა','ფისო','დათუნა','ცისარტყელა'];
const state={stars:won.size,pet:0,names:[...names],level:0,step:0,brush:60,wear:{},rounds:{},...readSave()};
function readSave(){try{return JSON.parse(localStorage.getItem('island2'))||{}}catch{return {}}}
function save(){
 $('count').textContent=state.stars;
 try{localStorage.setItem('island2',JSON.stringify(state))}catch{}
}
const idx=n=>(n%33+33)%33;
const shuffle=a=>{a=a.slice();for(let n=a.length-1;n>0;n--){const m=Math.floor(Math.random()*(n+1));[a[n],a[m]]=[a[m],a[n]]}return a};
let mode='map',guided=false,target=0,finished=false,sounds=[],timer,winTimer,advance,order,dragCleanup=()=>{};
function speak(...keys){
 sounds=keys;soundQueue(keys)
}
function soundQueue(keys){
 say(keys[0]);if(!mute&&keys.length>1)voice.onended=()=>soundQueue(keys.slice(1))
}
function repeatVoice(){if(mute){voice.pause();return}if(!main.hidden)say(i);else if(sounds.length)soundQueue(sounds);else say('map')}
function resetView(k){
 attempted=new Set();
 clearTimeout(timer);clearTimeout(winTimer);dragCleanup();stopDemo();voice.onended=null;voice.pause();pid=null;mode=k;finished=false;
 document.body.className=k==='map'?'island':k;
 setupBack($('back'));$('back').hidden=false;main.hidden=true;$('world').hidden=k!=='map';
 stage.hidden=false;stage.innerHTML='';$('cheer').hidden=true;save();
}
function action(parent,id,html,fn,cls=''){
 let b=button(parent,'',fn);b.removeAttribute('aria-label');b.id=id;b.className=cls;if(id==='toMap')setupBack(b);else b.innerHTML=html;return b
}
const foxArt=$('fox').innerHTML;
function avatar(){
 return '<div class="avatar"><div class="bodyPet">'+(state.wear.shirt||'👕')+'</div><div class="face">'+pets[state.pet]+'</div><div class="cap">'+(state.wear.hat||'')+'</div><div class="shades">'+(state.wear.eyes||'')+'</div></div>'
}
$('world').innerHTML='<svg viewBox="0 0 1360 900" preserveAspectRatio="none">'+landscape()+'</svg>';
function map(announce=true){
 returnArea='alphabet';guided=false;resetView('map');
 Object.keys(games).forEach((k,j)=>{
 let b=action('stage','play-'+k,illustration(k)+'<span>'+games[k]+'</span>',()=>play(k),'place');
 b.style.left=[25,50,75][j%3]+'%';b.style.top=[24,49,74][Math.floor(j/3)]+'%';b.style.animationDelay=-j*.4+'s';
 });
 action('stage','lesson','<strong>'+letters[idx(state.level)][0]+'</strong> '+(state.step?'გავაგრძელოთ':'ვისწავლოთ')+' '+icon('next'),()=>lesson(),'cta');
 const home=action('stage','myPet',avatar()+'<span></span>',()=>room());home.lastChild.textContent=state.names[state.pet];
 if(announce)speak('map');else sounds=['map']
}
$('house').onclick=()=>room();
function lesson(){
 const k=course[state.step];
 play(k,true)
}
function increment(){
 state.step++;if(state.step===course.length){state.level=idx(state.level+1);state.step=0}
 save()
}
function award(){
 state.stars++;state.rounds[mode]=(state.rounds[mode]||0)+1;
 if(guided)increment();save()
}
function rewardDrawing(){
 if(guided&&course[state.step]!==mode)return;
 if(guided&&(i!==state.level||free!==(mode==='paint')))guided=false;
 award();
 if(guided)$('guide').innerHTML='⭐ ყოჩაღ! გავაგრძელოთ '+icon('next')
}
function advanceDrawing(){if(guided&&done)lesson();else if(!guided)go(i+1);else demo()}
function success(){
 if(finished)return;finished=true;award();ding();const rest=guided&&state.step===0;
 const c=$('cheer');c.innerHTML='<div class="prize">'+avatar()+'<div>⭐ '+(rest?'დავისვენოთ!':'ყოჩაღ!')+'</div><div id="options"></div></div>';
 c.hidden=false;
 action('options','toMap','🏝️',()=>map());
 action('options','more',rest?'სახლში 🏡':'შემდეგი '+icon('next'),()=>rest?room():guided?lesson():play(mode),'primary');
 speak(rest?'rest':'win'+state.stars%4)
}
function help(txt,keys){
 action('stage','prompt',icon('sound')+txt,()=>soundQueue(keys));speak(...keys)
}
function miss(b){
 b.animate([{translate:'-7px'},{translate:'7px'},{translate:'0'}],{duration:260});
 if(voice.paused)say('retry')
}
function play(k,g=false){
 guided=g;resetView(k);
 const n=state.rounds[k]||0;
 target=g?state.level:idx(n);
 if(k==='review')target=Math.max(0,state.level-1);
 if(k==='trace'||k==='paint'){
 $('fox').innerHTML=state.pet||state.wear.hat||state.wear.shirt||state.wear.eyes?avatar():foxArt;
 $('fox').setAttribute('aria-label',state.names[state.pet]);
 main.hidden=false;stage.hidden=true;free=k==='paint';document.body.classList.toggle('guided',guided);
 go(target,false);speak(target,free?'free':'guide');return
 }
 const [l,name,w,pic]=letters[target];
 if(k==='intro'){
 help('გაიცანი ასო',[target]);action('stage','meet','<strong>'+l+'</strong><div>'+pic+'</div>'+w,()=>say(target));
 action('stage','learnNext','გავაფერადოთ '+icon('next'),()=>{increment();lesson()},'cta');return
 }
 if(k==='memory')return memory();
 if(k==='train'||k==='puzzle')return assemble(k,n);
 const first=k==='first',sea=k==='fish',dark=k==='forest';
 const keys=first?['ask'+target]:[k==='review'?'balloon':k,'find'+target];
 help(first?'რომელი ასოთი იწყება?':'იპოვე ასო <b>'+l+'</b>',keys);
 const choices=shuffle([target,...shuffle(Array.from({length:Math.min(32,Math.max(2,target))},(_,j)=>target<2?[0,1,2].filter(v=>v!==target)[j]:idx(target-1-j))).slice(0,2)]);
 if(sea||dark){
 let scenery='';
 for(let j=0;j<24;j++){
 let x=j*60,y=863+35*Math.sin(j*6.2);
 scenery+=sea?pathArt('M'+x+' 915q-65 -64 1 -130t0 -90','none',j%2?'#127c99':'#1ba8a1',20)+oval(x,900,57,35,'#435b91')+oval(x,120+j*71%675,8+j%9,8+j%9,'#ffffff45'):pine(x,y,3+j%4,j%2?'#24516c':'#19415a')
 }
 stage.insertAdjacentHTML('afterbegin','<svg class="scenery" viewBox="0 0 1360 900" preserveAspectRatio="none">'+scenery+'</svg>')
 }
 if(first)action('stage','picture',pic,()=>soundQueue(keys));
 const a=document.createElement('div');a.id='answers';stage.append(a);
 choices.forEach((v,j)=>{
 const b=action('answers','choice'+j,(sea?svg(fishArt([red,blue,'#ff9c34'][j])):'')+'<em>'+letters[v][0]+'</em>',()=>{
 if(finished||a.classList.contains('busy'))return;remember('letter',target,v===target);if(v===target){a.classList.add('busy');b.classList.add('pop');timer=setTimeout(success,330)}else miss(b)
 },'choice');
 b.style.setProperty('--c',[red,purple,'#00ad97'][j]);b.style.animationDelay=-j+'s';
 if(dark)b.style.marginTop=[-10,15,-4][j]+'vh';
 });
 if(dark){
 a.insertAdjacentHTML('beforeend','<div id="shade"></div>');
 const light=e=>{let r=a.getBoundingClientRect();$('shade').style.background='radial-gradient(circle at '+(e.clientX-r.left)+'px '+(e.clientY-r.top)+'px, transparent 7vw,#19163cbf 15vw)'};
 a.onpointerdown=a.onpointermove=light;
 a.onpointerup=e=>{if(e.pointerType==='touch'&&e.target===a){document.elementFromPoint(e.clientX,e.clientY)?.closest('.choice')?.click()}}
 }
}
function memory(){
 help('იპოვე წყვილები',['memory']);
 const n=state.rounds.memory||0;
 const deck=shuffle([0,1,2,0,1,2]);let open=null,busy=false,pairs=0;
 stage.insertAdjacentHTML('beforeend','<div id="cards"></div>');
 deck.forEach((v,j)=>{
 const letter=idx(n+v),b=action('cards','card'+j,'★',()=>{
 if(busy||b.disabled||open===b)return;
 b.textContent=letters[letter][0];b.classList.add('turned');say(letter);
 if(!open){open=b;return}
 if(open.textContent===b.textContent){
 open.disabled=b.disabled=true;open=null;ding();if(++pairs===3)timer=setTimeout(success,500)
 }else{
 busy=true;timer=setTimeout(()=>{for(const item of [b,open]){item.textContent='★';item.classList.remove('turned')}open=null;busy=false},1150)
 }
 })
 })
}
function assemble(k,n){
 const train=k==='train',num=(guided?state.level:n)%words.length;
 const w=train?words[num]:letters[target][0],count=train?w.length:3;
 help(train?pics[num]+' '+w:'ააწყვე ასო '+w,train?['train','word'+num]:['puzzle',target]);
 stage.insertAdjacentHTML('beforeend','<div id="slots"></div><div id="pieces"></div>');
 if(train)$('slots').insertAdjacentHTML('beforeend','<span>🚂</span>');
 const ids=Array.from({length:count},(_,j)=>j);
 const measure=document.createElement('canvas').getContext('2d');
 measure.font='212px Round';
 const m=measure.measureText(w),sx=265/(m.actualBoundingBoxLeft+m.actualBoundingBoxRight),sy=235/(m.actualBoundingBoxAscent+m.actualBoundingBoxDescent);
 const trans='translate('+(17+sx*m.actualBoundingBoxLeft)+' '+(22+sy*m.actualBoundingBoxAscent)+') scale('+sx+' '+sy+')';
 const tile=j=>train?w[j]:svg('<text transform="'+trans+'" font-size="212" fill="currentColor">'+w+'</text>',(j*100)+' 0 100 280');
 let selected=null,filled=0;
 function drop(slot){
 if(!selected||slot.disabled)return;
 if(selected.dataset.key!==slot.dataset.key){miss(slot);return}
 slot.disabled=true;selected.style.visibility='hidden';selected.disabled=true;selected=null;ding();
 if(++filled===count){say(train?'word'+num:target);timer=setTimeout(success,1550)}
 }
 for(let j of ids){
 const b=action('slots','slot'+j,tile(j),()=>drop(b));b.dataset.key=train?w[j]:j
 }
 let seq=shuffle(ids);if(seq.every((v,j)=>v===j))seq.push(seq.shift());
 for(let j of seq){
 const choose=()=>{selected?.classList.remove('chosen');selected=b;b.classList.add('chosen')};
 const b=action('pieces','piece'+j,tile(j),choose);b.dataset.key=train?w[j]:j;
 b.onpointerdown=e=>{
 if(e.button!==0||!e.isPrimary)return;
 choose();b.setPointerCapture(e.pointerId);let x=e.clientX,y=e.clientY;
 b.onpointermove=t=>{b.style.translate=(t.clientX-x)+'px '+(t.clientY-y)+'px'};
 b.onpointerup=t=>{
 b.style.pointerEvents='none';const slot=document.elementFromPoint(t.clientX,t.clientY)?.closest('#slots button');
 b.style.pointerEvents='';b.style.translate='';b.onpointermove=null;if(slot)drop(slot)
 };
 b.onpointercancel=()=>{b.style.translate='';b.onpointermove=null}
 }
 }
}
function room(announce=true){
 guided=false;resetView('room');
 stage.innerHTML='<div id="den"><div id="decor">'+(state.wear.decor||'🪴')+'</div>'+avatar()+'<input id="petName" maxlength="14" aria-label="მეგობრის სახელი"><div id="feed"></div></div><div id="collection">ჩემი მეგობარი<div id="pets"></div>საჩუქრები<div id="gifts"></div></div>';
 $('petName').value=state.names[state.pet];
 $('petName').oninput=e=>{state.names[state.pet]=e.target.value.trim()||names[state.pet];save()};
 for(const fruit of ['🍎','🥕','🍓'])action('feed','',fruit,()=>{
 say('yum');document.querySelector('.avatar').animate([{rotate:'-10deg'},{translate:'0 -20px',rotate:'10deg'},{rotate:'0deg'}],{duration:600});
 const food=document.createElement('div');food.className='snack';food.textContent=fruit;$('den').append(food);food.animate([{translate:'0 10vh'},{translate:'0 -6vh',scale:.25}],{duration:500}).onfinish=()=>food.remove()
 });
 pets.forEach((p,j)=>{
 const locked=j===5&&state.stars<15;
 action('pets','pet'+j,p+(locked?'<small>⭐15</small>':''),()=>{if(locked)return miss($('pet'+j));state.pet=j;room(false);ding()},state.pet===j?'chosen':'')
 });
 [['hat','🎓',1],['shirt','👚',2],['eyes','🕶️',3],['decor','🧸',4],['brush','🖌️',5],['hat','👑',6],['shirt','🥋',7],['decor','🎄',8],['hat','🎩',9],['decor','🏰',10],['shirt','👗',11],['brush','🖍️',12]].forEach(([kind,item,cost],j)=>{
 const locked=state.stars<cost,active=state.wear[kind]===item;
 const b=action('gifts','gift'+j,item+(locked?'<small>⭐'+cost+'</small>':''),()=>{
 if(locked){b.animate([{scale:1},{scale:1.13},{scale:1}],{duration:350});return}
 state.wear[kind]=active?'':item;
 if(kind==='brush')state.brush=active?60:cost===5?94:42;
 room(false);if(!active)say('gift')
 },active?'chosen':'')
 });
 if(announce)speak('room');else sounds=['room']
}


