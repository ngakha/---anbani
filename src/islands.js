
const gardenArt={
 carrot:group(pathArt('M42 37Q10 6 27 3Q37 0 46 24Q42 -2 56 2Q65 4 57 26Q75 5 82 14Q88 24 56 41Z','#30b769')+pathArt('M25 46C20 24 77 22 76 44Q74 72 54 96Q49 102 43 94Q28 73 25 46Z','#ff8024','#df5918',3)+pathArt('M27 45Q31 29 55 32L43 85Q30 64 27 45','#ffa836')+pathArt('M31 51L44 49M59 63L70 60M40 76L49 75','none','#e56819',4),0,0),
 apple:pathArt('M50 32Q52 15 43 9','none','#853f37',6)+pathArt('M51 25Q54 1 84 7Q79 27 51 25','#0fbc73')+pathArt('M50 31C-7 6 5 95 39 94Q50 90 61 94C96 96 109 5 50 31','#ef3d5c','#cc2445',3)+oval(38,54,23,26,'#ff5558')+oval(31,48,6,10,'#fff9'),
 chick:oval(50,92,35,6,'#63402326')+pathArt('M32 84L26 92M68 84L74 92','none','#ec7730',8)+pathArt('M46 21Q27 -3 49 6L56 15Q80 2 60 26','#ffad16')+oval(50,53,41,39,'#ffb621')+oval(50,50,39,36,'#ffde41')+oval(50,72,24,15,'#fff298')+oval(18,56,7,4,'#ff9072')+oval(82,56,7,4,'#ff9072')+pathArt('M39 50Q50 42 61 50L50 60Z','#ff7b23'),
 bunny:[29,71].map(x=>oval(x,29,12,29,'#e7cfe9')+oval(x,27,10,26,white)+oval(x,26,5,18,'#ffadbe')).join('')+oval(50,66,44,32,'#e1d2ed')+oval(50,63,43,31,white)+oval(20,70,8,5,'#ffadb8')+oval(80,70,8,5,'#ffadb8')+pathArt('M41 72Q46 77 50 71Q55 77 59 72','none',navy,2.5)+oval(50,68,5,4,'#ee7c93')
};
for(const animal of ['chick','bunny']){
 const y=animal==='chick'?43:59;
 for(const x of [30,70])gardenArt[animal]+=oval(x,y,5.4,7,navy)+oval(x+1,y-2,2,2,white)
}
const picture=k=>svg(gardenArt[k],'0 0 100 100');
function bay(math){
 const hues=math?['#fb7339','#04b794','#955cf3']:['#fa507a','#8654ed','#159ce6'];
 const land=oval(240,247,234,54,'#1498bd66')+oval(240,235,232,55,'#a8faff')+oval(240,228,222,54,'#f6ab48')+oval(240,218,222,55,'#ffdf85')+oval(240,209,203,47,'#58bf53')+oval(240,199,205,50,'#a2e659');
 let plants=pine(73,213,1.35)+pine(102,194,1.65,'#10977f')+pine(397,206,1.6,'#0daa77')+pine(428,224,1.1);
 for(const x of [70,104,365,405]){
 plants+=oval(x,220,19,10,'#35b653')+oval(x,211,8,8,white)+oval(x,211,4,4,gold)
 }
 const blocks=[...(math?'123':'აბგ')].map((l,j)=>group(box(-50,-48,100,110,20,'#52387255')+box(-50,-53,100,107,19,hues[j])+box(-48,-51,96,95,17,'#ffffff33')+box(-41,-43,82,80,12,hues[j])+'<text x="0" y="'+(math?22:13)+'" fill="white" font-size="74" text-anchor="middle">'+l+'</text>',138+101*j,j===1?119:151,1,(j-1)*11)).join('');
 const extra=math?group(gardenArt.chick,265,30,.74,8)+group(gardenArt.carrot,316,181,.66,34):group(illustration('paint').replace('<svg ','<svg width="160" height="120" '),281,153,.65,6);
 return svg(land+plants+blocks+extra,'0 0 480 310')
}
function seaScene(){
 let scene='';
 for(let j=0;j<16;j++){
 const x=j*100;
 scene+=oval(x,476,115,62+(j*27)%85,'#6bcddd')+oval(x,502,113,52+(j*36)%75,'#4eb8b8')
 }
 scene+=box(0,470,1500,430,0,'#31c6eb')+box(0,470,1500,8,0,'#a5f5fc');
 for(let j=0;j<86;j++)scene+=box(j*193%1450,490+j*147%407,24+(j*41)%85,5,3,'#ffffff42');
 for(const [x,y,z] of [[70,180,1.2],[1100,110,.8],[1270,285,1.5],[540,340,.7],[355,110,.56]]){
 scene+=group(oval(80,44,81,26,white)+oval(54,27,36,34,white)+oval(100,24,30,31,white)+box(7,44,147,23,12,white),x,y,z)
 }
 return '<svg class="scenery" viewBox="0 0 1440 900" preserveAspectRatio="none">'+scene+'</svg>'
}
let returnArea='hub';
function hub(announce=true){
 guided=false;resetView('hub');returnArea='hub';$('back').hidden=true;
 stage.innerHTML=seaScene()+'<h1><span>ფუნჯი</span> და მეგობრები</h1>';
 action('stage','alphabet',bay(false)+'<span>ანბანი '+icon('next')+'</span>',()=>map(),'bay');
 action('stage','numbers',bay(true)+'<span>რიცხვები '+icon('next')+'</span>',()=>numberMap(),'bay');
 action('stage','artBay',studioBay()+'<span>ფერები და ფორმები '+icon('next')+'</span>',studioMap,'bay');
 action('stage','animals',animalBay()+'<span>ცხოველები '+icon('next')+'</span>',animalMap,'bay');
 action('stage','sailor','<div id="boat">'+foxArt.replaceAll('id="','id="sea-').replaceAll('url(#','url(#sea-')+'</div><span>სად წავიდეთ?</span>',()=>speak('worlds'));
 if(announce)speak('worlds');else sounds=['worlds']
}
const numberGames=['chicks','carrots','compare'];
let numberLesson=false;
function numberMap(announce=true){
 guided=false;resetView('math');returnArea='math';
 stage.innerHTML='<h2>დავთვალოთ ერთად</h2><div id="activities"></div>';
 const level=state.numberLevel||1;
 ['წიწილები','ბაჭიას სადილი','მეტი თუ ნაკლები?'].forEach((name,j)=>{
 action('activities',numberGames[j],picture(['chick','bunny','apple'][j])+'<span>'+name+'</span>',()=>numbersGame(j,false))
 });
 action('stage','countLesson','<strong>'+level+'</strong>'+(state.numberStep?'გავაგრძელოთ':'ვისწავლოთ')+icon('next'),()=>numbersGame(state.numberStep||0,true),'cta');
 if(announce)speak('numbers');else sounds=['numbers']
}
function numbersGame(j,lessonMode){
 numberLesson=lessonMode;guided=false;resetView(numberGames[j]);returnArea='math';
 const round=state.rounds[mode]||0;
 const n=lessonMode?state.numberLevel||1:round%10+1;
 const limit=n<=5?5:10;
 stage.insertAdjacentHTML('beforeend','<div id="mathPanel"><div id="task"></div><div id="result" aria-live="polite"></div></div>');
 if(j===0){
 help('რამდენი წიწილაა?',['chicks']);
 let total=0;
 for(let k=0;k<n;k++){
 const item=action('task','chick'+k,picture('chick'),()=>{
 if(item.disabled||finished)return;
 item.disabled=true;total++;item.insertAdjacentHTML('beforeend','<b>'+total+'</b>');
 if(total===n)soundQueue(['num'+total,'chooseNum']);else say('num'+total)
 },'object');
 item.setAttribute('aria-label','წიწილა')
 }
 const choices=shuffle([n,...shuffle(Array.from({length:limit},(_,k)=>k+1).filter(x=>x!==n)).slice(0,2)]);
 for(const v of choices){
 const option=action('result','answer'+v,v,()=>{
 if(finished)return;
 if(v===n){completeNumber(j,n);return}
 miss(option);say(total<n?'hintCount':'num'+n);
 if(total===n)$('answer'+n).classList.add('hinted')
 })
 }
 }else if(j===1){
 help('ბაჭიასთვის <b>'+n+'</b> სტაფილო',['feed'+n]);
 $('task').innerHTML='<div id="rabbit">'+picture('bunny')+'<strong>0 / '+n+'</strong></div><div id="patch"></div>';
 let total=0;
 for(let k=0;k<Math.min(10,n+2);k++){
 const food=action('patch','food'+k,picture('carrot'),()=>{
 if(finished||food.disabled)return;
 const r=food.getBoundingClientRect(),q=$('rabbit').getBoundingClientRect();
 food.disabled=true;
 food.animate([{}, {translate:(q.left+q.width/2-r.left-r.width/2)+'px '+(q.top+q.height*.5-r.top-r.height/2)+'px',scale:.3,opacity:0}],{duration:420,fill:'forwards'});
 $('rabbit').firstChild.animate([{scale:1},{scale:1.12,rotate:'5deg'},{scale:1}],{duration:400});
 total++;$('rabbit').lastChild.textContent=total+' / '+n;say('num'+total);
 $('result').children[total-1].classList.add('full');
 if(total===n)completeNumber(j,n)
 },'object');
 food.setAttribute('aria-label','სტაფილო')
 }
 $('result').innerHTML='<i></i>'.repeat(n)
 }else{
 const larger=round%2===0;
 const other=n===1?2:n-1;
 help(larger?'სად არის მეტი?':'სად არის ნაკლები?',[larger?'larger':'smaller']);
 for(const v of shuffle([n,other])){
 const pile=action('task','pile'+v,'<div>'+picture('apple').repeat(v)+'</div><strong>'+v+'</strong>',()=>{
 if(finished)return;
 if(v===(larger?Math.max(n,other):Math.min(n,other)))completeNumber(j,v);
 else {miss(pile);speak('checkAgain',larger?'larger':'smaller');pile.querySelectorAll('svg').forEach((el,q)=>el.animate([{scale:1},{scale:1.2},{scale:1}],{delay:q*260,duration:255}))}
 },'pile')
 }
 }
}
function completeNumber(j,n){
 if(finished)return;finished=true;award();
 const end=numberLesson&&j===2&&state.numberLevel===10;
 const halfway=numberLesson&&j===2&&state.numberLevel===5;
 if(numberLesson){
 state.numberStep=(j+1)%3;
 if(!state.numberStep)state.numberLevel=(state.numberLevel||1)%10+1;
 save()
 }
 say('num'+n);
 timer=setTimeout(()=>{
 const c=$('cheer');ding();
 c.innerHTML='<div class="prize">'+avatar()+'<div>⭐ '+(end?'ათამდე დავთვალეთ!':halfway?'ხუთამდე დავთვალეთ!':'ყოჩაღ!')+'</div><div id="options"></div></div>';c.hidden=false;
 action('options','toMap','🏝️',()=>numberMap());
 action('options','more',end?'დასვენება':'შემდეგი '+icon('next'),()=>end?hub():numbersGame(numberLesson?state.numberStep:j,numberLesson),'primary');
 speak(end?'tenDone':halfway?'fiveDone':'win'+state.stars%4)
 },1200)
}
$('back').onclick=()=>{
 if(mode==='room'){if(returnArea==='farm')animalMap();else if(returnArea==='studio')studioMap();else if(returnArea==='math')numberMap();else if(returnArea==='hub')hub();else map()}
 else if(mode==='map'||mode==='math'||mode==='studio')hub();
 else if(mode==='farm')hub();
 else if(farmModes.includes(mode))animalMap();
 else if(studioModes.includes(mode))studioMap();
 else if(numberGames.includes(mode))numberMap();
 else map()
};
hub(false);



