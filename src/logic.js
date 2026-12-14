const logicModes=['maze','differences','shadows','odd'];
const circuits=[
 ['S...G','##.##','...##'],
 ['S#..G','...#.','.#.##'],
 ['S...#','.#.#G','##...'],
 ['S#...G','.#.##.','...#..','.#...#'],
 ['S...#G','###.#.','.#....','...#.#'],
 ['S#....#','.#.##.#','...#..#','.#.#.##','...#..G']
];
function logicBay(){
 return svg(oval(240,239,231,55,'#b3fbff')+oval(240,229,220,56,'#ffcc69')+oval(240,208,205,53,'#8adc5d')+pine(61,207,1.15)+pine(414,221,1.32)+group(gardenArt.bunny,242,56,1.65,4)+group(box(0,0,128,132,18,purple)+oval(68,0,26,26,purple)+box(12,10,100,108,13,'#fff2')+oval(128,65,27,27,gold)+box(125,0,110,132,18,gold)+oval(180,0,24,24,gold)+oval(120,65,25,25,purple),68,110,.89,-8)+group(gardenArt.carrot,236,154,.86,22),'0 0 480 310')
}
function logicMap(){
 guided=false;resetView('logic');returnArea='logic';document.body.classList.add('studio');
 stage.innerHTML='<h2>ლოგიკის კუნძული</h2><div id="activities"></div>';
 const images=[picture('bunny'),illustration('first'),picture('apple'),illustration('puzzle')];
 ['ლაბირინთი','იპოვე სხვაობა','ჩრდილები','რაა ზედმეტი?'].forEach((title,j)=>{
 action('activities','open-'+logicModes[j],images[j]+'<span>'+title+'</span>',()=>logicPlay(j,false))
 });
 action('stage','logicLesson','<strong>'+((state.logicLevel||0)+1)+'</strong>'+(state.logicStep?'გავაგრძელოთ':'ვისწავლოთ')+icon('next'),()=>logicPlay(state.logicStep||0,true),'cta');
 speak('logic')
}
function logicPlay(j,courseMode){
 guided=false;resetView(logicModes[j]);returnArea='logic';document.body.classList.add('thinking');
 const level=courseMode?(state.logicLevel||0):(state.rounds[mode]||0)%6;
 const amount=1+Math.floor(level/2);
 help(['მიიყვანე ბაჭია','იპოვე სხვაობა','ვისი ჩრდილია?','რომელია ზედმეტი?'][j],[j===1?'diff'+amount:mode]);
 stage.insertAdjacentHTML('beforeend','<section id="artPanel"><div id="taskBox"></div></section>');
 function win(){
 if(finished)return;
 finished=true;award();ding();
 const end=courseMode&&level===5&&j===3;
 if(courseMode){
 state.logicStep=(j+1)%4;
 if(j===3)state.logicLevel=(level+1)%6;
 save()
 }
 const explanation=j===3?'odd'+level:null;
 if(explanation)say(explanation);else say(end?'logicEnd':'win'+state.stars%4);
 timer=setTimeout(()=>{
 const c=$('cheer');c.hidden=false;
 c.innerHTML='<div class="prize">'+avatar()+'<div>⭐ '+(end?'შესანიშნავია!':'ყოჩაღ!')+'</div><div id="options"></div></div>';
 action('options','toMap','',logicMap);
 action('options','more',end?'დავისვენოთ':'შემდეგი '+icon('next'),()=>end?hub():logicPlay(courseMode?state.logicStep:j,courseMode),'primary');
 if(end)say('logicEnd')
 },j===3?1450:850)
 }
 if(j===0)rabbitMaze(level,win);
 if(j===1)comparePictures(level,amount,win);
 if(j===2||j===3)choosePicture(j,level,win)
}
function rabbitMaze(level,win){
 const layout=circuits[level],w=layout[0].length,h=layout.length,cells=layout.join(''),goal=cells.indexOf('G');
 const board=$('taskBox');let at=cells.indexOf('S'),held=null;
 board.style.setProperty('--cell','min('+(52/w)+'vw,'+(55/h)+'vh,6em)');
 board.style.gridTemplateColumns='repeat('+w+',var(--cell))';
 const near=n=>[n-w,n+w,n-1,n+1].filter(q=>cells[q]&&cells[q]!=='#'&&Math.abs(n%w-q%w)+Math.abs(Math.floor(n/w)-Math.floor(q/w))===1);
 const cell=n=>$('tile'+n);
 function refresh(){
 for(const b of board.children)b.classList.remove('available','glow');
 for(const n of near(at))cell(n).classList.add('available');
 cell(at).innerHTML=picture('bunny')
 }
 function walk(n){
 if(finished||n===at||!near(at).includes(n))return;
 cell(at).innerHTML='';cell(at).classList.add('trail');at=n;refresh();
 if(at===goal)win()
 }
 Array.from(cells).forEach((v,n)=>{
 const b=action('taskBox','tile'+n,v==='#'?svg(pine(50,96,.93),'0 0 100 100'):v==='G'?picture('carrot'):'',()=>walk(n),v==='#'?'hedge':'road');
 b.dataset.pos=n;b.setAttribute('aria-label',v==='G'?'სტაფილო':v==='S'?'ბაჭია':v==='#'?'ხე':'ბილიკი');
 if(v==='#')b.disabled=true
 });
 refresh();
 board.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 const b=e.target.closest('button');if(!b)return;
 held=e.pointerId;board.setPointerCapture(held);walk(+b.dataset.pos)
 };
 board.onpointermove=e=>{
 if(held!==e.pointerId)return;
 const b=document.elementFromPoint(e.clientX,e.clientY)?.closest('#taskBox button');if(b)walk(+b.dataset.pos)
 };
 board.onlostpointercapture=board.onpointercancel=board.onpointerup=()=>held=null;
 action('artPanel','mazeHelp','💡',()=>{
 if(finished)return;
 const queue=[goal],steps=new Map([[goal,goal]]);
 for(const q of queue)for(const n of near(q))if(!steps.has(n)){steps.set(n,q);queue.push(n)}
 cell(steps.get(at)).classList.add('glow');say('mazeTip')
 }).setAttribute('aria-label','მაჩვენე გზა')
}
function cottage(windowOn){
 return box(14,38,72,55,5,'#ffce6c')+pathArt('M4 42L50 5L96 42Z',red,red,5)+box(25,54,21,39,3,tanFarm)+(windowOn?box(56,52,21,23,3,blue)+pathArt('M66 52V75M56 64H77','none',white,3):'')
}
function comparePictures(level,count,win){
 const changes=[[0],[4],[2,6],[3,1],[0,5,7],[2,4,6]][level];
 const cloud=oval(50,60,46,22,white)+oval(42,44,26,26,white)+oval(67,47,20,17,white);
 const flower=c=>pathArt('M50 91V54M50 83L25 67','none','#189755',9)+[0,1,2,3,4,5].map(n=>oval(50+21*Math.cos(n*1.047),40+21*Math.sin(n*1.047),15,15,c)).join('')+oval(50,40,14,14,gold);
 const items=[[oval(50,49,34,34,gold),cloud],[cloud,illustration('balloon').replace('<svg ','<svg width="100" height="100" ')],[cloud,oval(50,49,34,34,gold)],[pine(50,98,.94),gardenArt.carrot],[cottage(true),cottage(false)],[pine(50,99,.91),flower(purple)],[gardenArt.bunny,gardenArt.chick],[flower(red),flower(blue)],[gardenArt.apple,gardenArt.apple]];
 let remaining=count,misses=0;
 const status=document.createElement('div');status.id='starsLeft';$('artPanel').append(status);
 function progress(){status.textContent='⭐'.repeat(count-remaining)+'☆'.repeat(remaining)}
 progress();
 for(const side of [0,1]){
 const panel=document.createElement('div');panel.className='scene';panel.id='scene'+side;$('taskBox').append(panel);
 items.forEach((pair,n)=>{
 const b=action(panel.id,'spot'+side+'-'+n,svg(pair[side&&changes.includes(n)?1:0],'0 0 100 100'),()=>{
 if(finished||b.disabled)return;
 if(!changes.includes(n)){
 miss(b);
 if(++misses%3===0){
 const q=changes.find(i=>!$('spot0-'+i).disabled);
 $('spot0-'+q).classList.add('glow');say('logicHint')
 }
 return
 }
 for(const s of [0,1])$('spot'+s+'-'+n).disabled=true;
 remaining--;progress();if(!remaining)win();else ding()
 });
 b.setAttribute('aria-label','სურათის ნაწილი '+(n+1))
 })
 }
}
const shadowArt=()=>[picture('apple'),picture('bunny'),picture('carrot'),farmImage(2,1),form(5,1),svg(cottage(true),'0 0 100 100')];
function oddImage(level,different,n){
 const normal=gardenArt.carrot;
 switch(level){
 case 0:return different?picture('apple'):farmImage(0,n%5);
 case 1:return form(different?0:1,2);
 case 2:return svg(different?normal:normal.replace('#ff8024',purple).replace('#ffa836','#be92ff').replaceAll('#e56819','#712dd5').replace('#df5918','#712dd5'),'0 0 100 100');
 case 3:return svg(different?group(gardenArt.chick,23,23,.54):gardenArt.chick,'0 0 100 100');
 case 4:return svg('<g transform="'+(different?'translate(160 0) scale(-1 1)':'')+'">'+fishArt('#ff9236')+'</g>');
 case 5:return svg(cottage(different),'0 0 100 100')
 }
}
function choosePicture(j,l,win){
 const shadow=j===2,art=shadowArt(),qty=shadow?3:l<2?4:6;
 const answer=Math.floor(Math.random()*qty);
 let misses=0;
 const others=shuffle(allSix.filter(n=>n!==l));
 if(shadow)$('artPanel').insertAdjacentHTML('afterbegin','<div id="silhouette">'+art[l]+'</div>');
 else $('taskBox').style.gridTemplateColumns='repeat('+(qty/2)+',1fr)';
 for(let q=0;q<qty;q++){
 const correct=q===answer;
 const b=action('taskBox','pick'+q,shadow?art[correct?l:others.pop()]:oddImage(l,correct,q),()=>{
 if(finished)return;
 if(shadow)remember('shadow',l,correct);
 if(correct){b.classList.add('picked');win()}
 else{miss(b);if(++misses===2){$('pick'+answer).classList.add('glow');say('logicHint')}}
 });
 b.setAttribute('aria-label','სურათი '+(q+1))
 }
}
