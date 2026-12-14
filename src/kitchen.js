function makeKitchen(garden,redraw){
 const pantry=garden.bag;
 const kitchen=garden.kitchen??={made:[0,0,0,0],index:null,added:{},turns:0,find:null};
 const meals=[
  ['ომლეტი',[[7,1],[8,1]]],
  ['ბოსტნეულის სუპი',[[0,2],[1,1]]],
  ['მარწყვის კოქტეილი',[[2,2],[8,1]]],
  ['ხილის სალათა',[[4,1],[5,1],[3,1]]]
 ];
 const foods=['სტაფილო','პომიდორი','მარწყვი','საზამთრო','ვაშლი','ატამი','','კვერცხი','რძე'];
 const f=orchard.fruits,ovalArt=oval,p=pathArt;
 const drawIcon=orchard.art;
 const bowl=p('M7 47Q9 88 49 91Q91 89 93 47Z','#1586b8')+p('M7 48Q10 84 48 84Q81 84 92 48Z','#29c4da')+ovalArt(50,46,44,13,'#c2f3ff')+ovalArt(50,46,39,10,'#378cb7')+p('M19 59Q25 72 36 74','none','#a7f9ff',4);
 const spoon=group(box(-3,-33,6,54,3,'#ac572b')+ovalArt(0,-34,8,12,'#ee973d')+ovalArt(0,-36,4,8,'#ffbe69'),61,39,1,32);
 const chef=drawIcon(box(23,46,54,40,9,'#f8faff','#946543')+box(23,73,54,13,4,'#ef6b56')+ovalArt(50,30,24,23,white)+ovalArt(26,41,18,17,white)+ovalArt(74,41,18,17,white)+p('M36 49V66M50 46V66M64 49V66','none','#d3dff6',5));
 function dish(n){
 const plate=ovalArt(50,62,49,30,'#69bbc7')+ovalArt(50,58,49,30,white)+ovalArt(50,57,39,22,'#caeff3');
 const pieces=(values)=>values.map((v,j)=>group(f[v],11+j*21,25-(j%2)*12,.37)).join('');
 const glint=p('M18 58Q22 67 36 70','none','#fff8',4);
 return drawIcon([
 plate+p('M10 59Q32 9 85 46Q91 63 76 66Q35 82 10 59','#f79228')+p('M10 54Q29 7 85 46Q76 62 28 65Z','#ffd136')+ovalArt(42,36,6,3,'#34a45a')+ovalArt(26,51,4,3,'#39a258')+group(f[1],54,40,.32),
 bowl+ovalArt(50,45,38,10,'#f78d36')+pieces([0,1,0])+glint,
 p('M22 26L29 91H71L78 26Z','#ff89a7','#9a5782',3)+p('M55 52L65 10L84 6','none','#7040c4',6)+ovalArt(50,29,28,9,'#fff3fa')+group(f[2],9,4,.4)+group(f[2],29,40,.41),
 bowl+pieces([3,5,4])+glint
 ][n])
 }
 function show(title,clip){
 const d=$('farmPanel');
 d.innerHTML='<section id="cook"><div id="cookTop"></div><div id="worktop"></div><div id="cookNav"></div></section>';
 if(!d.open)d.showModal();
 action('cookTop','chefTalk',icon('sound')+title,()=>say(clip));
 action('cookNav','leaveCook',icon('prev')+' ფერმაში',()=>{d.close();redraw()});
 if(clip)speak(clip)
 }
 function menu(){
 kitchen.find=null;
 show('ჩემი სამზარეულო','kitchen');
 for(const [i,[name,items]] of meals.entries()){
 const ready=items.every(([v,n])=>pantry[v]>=n);
 const b=action('worktop','recipe'+i,dish(i)+'<span>'+name+'</span><div class="recipeNeeds">'+items.map(([v,n])=>drawIcon(f[v]).repeat(n)).join('')+'</div>',()=>{
 if(kitchen.index!==i){kitchen.added={};kitchen.turns=0}
 kitchen.index=i;save();prepare()
 },'recipe');
 if(ready)b.classList.add('inStock');
 if(kitchen.made[i])b.insertAdjacentHTML('beforeend','<b>✓ '+kitchen.made[i]+'</b>')
 }
 save()
 }
 function guide(){
 const k=kitchen.find;
 if(k===null||!$('openCook'))return;
 const n=meals[kitchen.index][1].find(([id])=>id===k)[1];
 if(pantry[k]>=n){
 $('openCook').classList.add('returnCook');
 $('openCook').querySelector('span').textContent='მზადაა!';
 return
 }
 const all=[...document.querySelectorAll('#ranch .plot')];
 const item=k===7||k===8?$('stock'+(k-7)):$('fruitTree'+k)||all.find(b=>+b.dataset.kind===k)||all.find(b=>b.dataset.kind==='-1')||all.find(b=>garden.plots[+b.id.slice(3)]?.phase===2)||all[0];
 item?.classList.add('fieldHint','cookGuide')
 }
 function gather(v){
 kitchen.find=v;
 if(v<7)garden.seed=v;
 $('farmPanel').close();redraw();
 const crowded=v<7&&![...document.querySelectorAll('.plot')].some(b=>[-1,v].includes(+b.dataset.kind))&&!$('fruitTree'+v);
 speak('produce'+v,v===7?'findEgg':v===8?'findMilk':crowded?'kitchenHarvest':'findCrop')
 }
 function prepare(){
 kitchen.find=null;
 const i=kitchen.index,[name,items]=meals[i];
 const added=kitchen.added;
 // Ingredients stay in the basket until the dish is finished.
 for(const [v,n] of items)added[v]=Math.min(pantry[v],n,added[v]||0);
 const complete=()=>items.every(([v,n])=>added[v]===n);
 if(!complete())kitchen.turns=0;
 save();
 show(name,'dish'+i);
 action('cookNav','cookBook',chef+' სხვა კერძი',menu);
 $('worktop').innerHTML='<div id="foodList"></div><div id="mixArea"></div>';
 const stirButton=action('mixArea','spoon','',()=>{});
 const dots=document.createElement('div');dots.id='spoonDots';$('mixArea').append(dots);
 let served=false;
 function paint(){
 let inside='',j=0;
 for(const [v,n] of items){
 const b=$('ingredient'+v);
 b.querySelector('b').textContent=added[v]+' / '+n;
 b.classList.toggle('filled',added[v]===n);
 b.classList.toggle('missing',pantry[v]<n);
 b.querySelector('small').innerHTML=pantry[v]<n?drawIcon(orchard.basket)+icon('next'):added[v]===n?'✓':'+';
 for(let m=0;m<added[v];m++)inside+=group(f[v],12+20*j++,24-(j%2)*9,.37)
 }
 const turn=kitchen.turns;
 stirButton.innerHTML=drawIcon(bowl+inside+'<g transform="rotate('+[0,-54,-26][turn]+' 50 43)">'+spoon+'</g>');
 stirButton.classList.toggle('mixNow',complete());
 stirButton.setAttribute('aria-label','აურიე');
 dots.innerHTML=complete()?'<span>აურიე</span> '+'●'.repeat(turn)+'○'.repeat(3-turn):icon('sound')+' '+foods[items.find(([v,n])=>added[v]<n)[0]];
 }
 function serve(){
 if(served||!complete()||items.some(([v,n])=>pantry[v]<n))return;
 served=true;
 for(const [v,n] of items)pantry[v]-=n;
 kitchen.made[i]++;kitchen.index=null;kitchen.turns=0;kitchen.added={};
 state.stars+=2;redraw();ding();
 show('ყოჩაღ!','dishDone');
 $('worktop').innerHTML='<div id="served">'+dish(i)+'<div>'+name+'　⭐ +2</div></div>';
 action('cookNav','cookAgain',chef+' კიდევ',menu);
 // A fast touch after a circular drag may arrive without a synthetic click.
 for(const btn of cookNav.children)btn.addEventListener('touchend',e=>{
 const t=e.changedTouches[0];
 if(e.cancelable&&t&&btn.contains(document.elementFromPoint(t.clientX,t.clientY))){e.preventDefault();btn.click()}
 },{passive:false})
 }
 function mix(){
 if(served)return;
 if(!complete()){
 const [v,n]=items.find(([v,n])=>added[v]<n);
 $('ingredient'+v).classList.add('nextFood');
 speak('produce'+v,pantry[v]<n?(v===7?'findEgg':v===8?'findMilk':'findCrop'):'tryRecipe');return
 }
 kitchen.turns++;
 if(kitchen.turns>=3){serve();return}
 say('num'+kitchen.turns);save();paint()
 }
 for(const [v,n] of items){
 const b=action('foodList','ingredient'+v,drawIcon(f[v])+'<span>'+foods[v]+'</span><b></b><small></small>',()=>{
 if(served)return;
 if(pantry[v]<n){gather(v);return}
 if(added[v]>=n){say(complete()?'stir':'kitchenFull');return}
 b.classList.remove('nextFood');added[v]++;save();paint();
 const src=b.getBoundingClientRect(),dst=stirButton.getBoundingClientRect();
 const ghost=b.querySelector('svg').cloneNode(true);
 ghost.classList.add('flyingFood');ghost.style.left=src.left+'px';ghost.style.top=src.top+'px';
 $('cook').append(ghost);
 ghost.animate([{},{translate:(dst.left+dst.width*.38-src.left)+'px '+(dst.top+dst.height*.4-src.top)+'px',scale:.6,opacity:.25}],{duration:450}).onfinish=()=>ghost.remove();
 soundQueue(complete()?['num'+added[v],'stir']:['num'+added[v]])
 });
 b.setAttribute('aria-label',foods[v])
 }
 let prev=null,total=0,moved=false,finishOnRelease=false;
 function angle(e){const rect=stirButton.getBoundingClientRect();const x=e.clientX-rect.left-rect.width/2,y=e.clientY-rect.top-rect.height/2;return Math.hypot(x,y)<rect.width*.09?null:Math.atan2(y,x)}
 stirButton.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 moved=false;total=0;prev=angle(e);stirButton.setPointerCapture(e.pointerId)
 };
 stirButton.onpointermove=e=>{
 if(!complete()||served||!stirButton.hasPointerCapture(e.pointerId))return;
 const a=angle(e);
 if(a!==null&&prev!==null){
 const delta=Math.atan2(Math.sin(a-prev),Math.cos(a-prev));
 if(Math.abs(delta)<1.6)total+=delta;
 if(Math.abs(total)>=Math.PI*.60){moved=true;total=0;if(kitchen.turns===2){finishOnRelease=true;dots.textContent="●●●"}else mix()}
 }
 prev=a
 };
 stirButton.onpointerup=()=>{if(finishOnRelease)mix();finishOnRelease=false};
 stirButton.onpointercancel=()=>{finishOnRelease=false;paint()};
 stirButton.onclick=e=>{if(!moved||!e.detail)mix();moved=false};
 paint();if(complete())speak('stir')
 }
 function open(){if(kitchen.index===null)menu();else prepare()}
 function request(i){
 if(kitchen.index===null){kitchen.index=i;kitchen.added={};kitchen.turns=0}
 if(i===kitchen.index)prepare();
 else{menu();$('recipe'+i).classList.add('fieldHint');$('recipe'+i).style.outline='4px solid #ffb936'}
 }
 return {chef,dish,request,open,guide,stop:()=>{kitchen.find=null}}
}


