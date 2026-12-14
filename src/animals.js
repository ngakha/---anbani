const farmModes=['voices','homes','meals','families'];
const farmNames=['ძაღლი','კატა','ძროხა','ცხვარი','ბაყაყი','მამალი'];
const farmLabels=[
 farmNames,
 ['ძაღლის სახლი','კალათა','ბოსელი','საძოვარი','გუბურა','საქათმე'],
 ['ძაღლის საკვები','თევზი','ბალახი','თივა','ბუზი','სიმინდი'],
 [...farmNames.slice(0,5),'დედალი']
];
const youngNames=['ლეკვი','კნუტი','ხბო','ბატკანი','თავკომბალა','წიწილა'];
function animalFace(k,baby=false,hen=false){
 const tan='#a85d39',ink='#382749',cream='#fff5df',dark='#656079';
 const eye=(x,y)=>oval(x,y,5.6,7,ink)+oval(x-1.6,y-2.6,2.1,2.3,white);
 const pair=(x,y,w,h,c)=>oval(x,y,w,h,c)+oval(100-x,y,w,h,c);
 const smile=pathArt('M40 70Q50 80 60 70','none',ink,3);
 const fur=[baby?'#ffca7a':'#ec9648',baby?'#efaa59':'#ff8f35',cream,cream,'#65d562',hen?cream:'#ffb34d'][k];
 let s='';
 if(baby&&k===5)return gardenArt.chick;
 if(baby&&k===4)return pathArt('M53 55Q81 43 94 13Q99 69 53 73','#4cab95')+oval(35,59,31,28,'#427285')+eye(26,53)+eye(49,53)+pathArt('M30 67Q37 72 44 67','none',white,2);
 if(k===0)s=pair(19,46,17,31,tan);
 if(k===1)s=pathArt('M10 49L12 8L42 26H58L88 8L90 49Z',fur,fur,4)+pathArt('M16 36L17 17L34 29M84 36L83 17L66 29','#ffadb3');
 if(k===2||k===3)s=pair(17,38,16,10,k===2?ink:dark);
 if(k===2&&!baby)s+=pathArt('M33 37Q9 32 19 7L43 30M67 37Q91 32 81 7L57 30','#f7b53d');
 if(k===3)for(let n=0;n<12;n++)s+=oval(50+32*Math.cos(n*Math.PI/6),53+33*Math.sin(n*Math.PI/6),14,14,'#fffcf0');
 if(k===4)s+=pair(28,34,18,20,fur);
 if(k===5)s+=oval(50,81,13,16,red)+pair(40,22,10,hen?10:15,red)+oval(50,16,9,hen?9:15,red);
 s+=oval(50,56,k===3?31:k===4?47:39,k===4?31:36,k===3?dark:fur);
 if(k===0)s+=oval(33,48,14,19,tan)+oval(50,69,24,16,cream);
 if(k===1)s+=pathArt('M38 23L43 36M50 22V33M62 23L57 36','none',tan,5)+pair(42,66,12,10,cream)+pathArt('M23 64L4 60M23 69L4 73M77 64L96 60M77 69L96 73','none',ink,2);
 if(k===2)s+=oval(32,41,16,19,dark)+oval(50,73,32,19,'#ffadb7')+pair(38,69,4,4,tan);
 if(k===3)s+=pair(39,27,12,12,white)+oval(50,22,12,10,white)+oval(50,69,18,13,'#d5bcaf');
 if(k===4)s+=pair(28,34,13,14,white);
 const h=k===4?34:51,x=k===4?28:33;
 if(k===2||k===3)s+=pair(x,h,7.7,9,white);
 s+=eye(x,h)+eye(100-x,h)+pair(24,k===4?56:63,6,3.5,'#ff9395');
 if(k<2||k===3)s+=oval(50,63,7,4.5,ink);
 if(k===5)s+=pathArt('M36 65Q50 52 64 65L50 78Z','#ff831a');
 else s+=group(smile,0,k===4?-8:k===2?5:0);
 return s
}
function farmImage(j,k){
 let s='';
 if(j===0||j===3)s=animalFace(k,false,j===3&&k===5);
 if(j===1){
 if([0,2,5].includes(k)){
 const c=k===2?'#ea4c50':k===5?'#ffca57':'#b97849';
 if(k===5)s+=box(22,53,7,43,2,tanFarm)+box(72,53,7,43,2,tanFarm);
 s+=box(12,39,76,k===5?35:51,3,c)+pathArt('M6 43L50 9L94 43Z',c,'#753f44',6);
 if(k===0)s+=pathArt('M32 90V66A18 18 0 0 1 68 66V90Z',navy)+box(38,30,24,6,3,white)+pairBone();
 if(k===2)s+=box(29,49,42,40,2,'#bd3742')+pathArt('M29 49H71V89H29ZM29 49L71 89M71 49L29 89','none',white,4)+box(41,25,18,14,1,white);
 if(k===5)s+=oval(37,56,11,12,navy)+pathArt('M30 71L12 96M46 71L28 96M25 79H39M19 88H34','none',tanFarm,4)+oval(67,57,8,11,white)
 }
 if(k===1)s=oval(50,59,47,26,tanFarm)+oval(50,51,42,19,'#ffadc6')+pathArt('M6 57Q50 78 94 57L83 85Q50 97 17 85Z','#db9447')+pathArt('M19 71Q50 83 81 71','none','#ffce79',5);
 if(k===3)s=oval(65,25,16,16,gold)+oval(50,68,50,24,'#6ed453')+pine(24,67,.62)+pathArt('M41 56V81M60 52V77M79 48V73M35 64L87 53','none',tanFarm,5);
 if(k===4)s=oval(50,63,49,28,'#52c6f8')+oval(70,58,19,10,'#16bb87')+oval(70,51,8,6,'#ff9db4')+pathArt('M21 58V15M31 58V29','none','#5aaa44',4)+box(17,7,8,22,4,tanFarm)+box(27,15,8,22,4,tanFarm)
 }
 if(j===2){
 if(k===0){for(let n=0;n<11;n++)s+=oval(18+n*6.4,47-Math.sin(n*.32)*12,9,9,n%2?tanFarm:'#754432');s+=pathArt('M5 48H95L83 81H17Z','#288def')+box(37,61,26,7,3,white)+group(pairBone(),0,31)}
 if(k===1)s=group(fishArt('#2ea1e0'),0,14,.61);
 if(k===2)for(let n=0;n<9;n++)s+=pathArt('M50 92Q'+(20+n*8)+' 48 '+(3+n*12)+' '+(8+n%3*12)+'L'+(16+n*8)+' 90Z',n%2?'#70cc46':'#0ca971');
 if(k===3)s=box(8,27,84,58,9,'#ffbc30')+pathArt('M15 37H84M9 48H87M17 61H91M13 76H81','none','#ffdf7b',6)+pathArt('M30 27V85M70 27V85','none',tanFarm,5);
 if(k===4)s=oval(50,58,17,28,darkFarm)+oval(26,51,17,22,'#95d7fc')+oval(74,51,17,22,'#95d7fc')+oval(50,31,22,17,navy)+oval(43,29,5,6,white)+oval(57,29,5,6,white);
 if(k===5){s=oval(50,48,23,43,gold);for(let q=0;q<12;q++)s+=oval(37+13*(q%3),20+15*Math.floor(q/3),5,6,'#ff9d20');s+=pathArt('M50 94Q16 80 9 41Q40 59 50 79Q61 52 91 41Q78 87 50 94','#30ba61')}
 }
 return svg(s,'0 0 100 100')
}
const darkFarm='#52466b',tanFarm='#a56938';
function pairBone(){return [38,62].map(x=>oval(x,30,4,4,white)+oval(x,36,4,4,white)).join('')}
function animalBay(){
 return svg(oval(240,234,230,60,'#b3fbff')+oval(240,225,220,58,'#ffcc69')+oval(240,204,209,53,'#8adc5d')+pine(66,216,1.4)+pine(406,217,1.6)+group(animalFace(0),62,111,1.32)+group(animalFace(4),280,113,1.32)+group(animalFace(2),143,32,1.9),'0 0 480 310')
}
function animalMap(){
 guided=false;resetView('farm');document.body.classList.add('studio');returnArea='farm';
 stage.innerHTML='<h2>ცხოველების კუნძული</h2><div id="activities"></div><dialog id="credits"><button id="hideCredits">×</button><h3>ხმოვანი ჩანაწერები</h3><pre></pre></dialog>';
 ['ვისი ხმაა?','სად ცხოვრობს?','რას ჭამს?','იპოვე დედა'].forEach((t,j)=>{
 action('activities','open-'+farmModes[j],farmImage(j,[0,2,5,5][j])+'<span>'+t+'</span>',()=>animalPlay(j,false))
 });
 action('stage','farmLesson','<strong>'+((state.farmLevel||0)+1)+'</strong>'+(state.farmStep?'გავაგრძელოთ':'ვისწავლოთ')+icon('next'),()=>animalPlay(state.farmStep||0,true),'cta');
 const info=action('stage','soundSources','ⓘ',()=>$('credits').showModal());
 info.setAttribute('aria-label','ხმოვანი ჩანაწერების წყაროები');
 $('credits').querySelector('pre').textContent=data.credits;
 $('hideCredits').onclick=()=>$('credits').close();
 speak('fauna')
}
function animalPlay(j,lessonMode){
 guided=false;resetView(farmModes[j]);document.body.classList.add('animalGame');returnArea='farm';
 const n=lessonMode?(state.farmLevel||0):(state.rounds[mode]||0)%6;
 const key=['call','home','meal','mama'][j]+n;
 const intro=j===0?['listenAnimal',key]:[key];
 help(['ვისი ხმაა?','იპოვე ადგილი','რას ჭამს?','იპოვე დედა'][j],intro);
 stage.insertAdjacentHTML('beforeend','<section id="artPanel"><div id="sample"></div><div id="tray"></div></section>');
 const prompt=j===0?icon('sound'):j===3?svg(animalFace(n,true),'0 0 100 100'):farmImage(0,n);
 const card=action('sample','animalPrompt',prompt,()=>soundQueue([key]));
 card.setAttribute('aria-label','გაიმეორე');
 if(j>0)$('sample').insertAdjacentHTML('beforeend','<span>'+(j===3?youngNames[n]:farmNames[n])+'</span>');
 const alternatives=shuffle(allSix.filter(v=>v!==n&&!(j===2&&[2,3].includes(n)&&[2,3].includes(v))&&!(j===1&&[2,3].includes(n)&&[2,3].includes(v))));
 let misses=0;
 for(const v of shuffle([n,...alternatives.slice(0,2)])){
 const label=farmLabels[j][v];
 const option=action('tray','animalChoice'+v,farmImage(j,v)+'<span>'+label+'</span>',()=>{
 if(finished)return;
 if(j===0)remember('animal',n,v===n);
 if(v!==n){
 miss(option);
 if(++misses>=2)$('animalChoice'+n).classList.add('suggest');
 if(j===0)soundQueue(['animal'+v,'helpAnimal',key]);else soundQueue(['retry',key]);
 return
 }
 finished=true;option.classList.add('picked');award();
 if(j===3){
 const a=card.getBoundingClientRect(),b=option.getBoundingClientRect();
 card.animate([{},{translate:(b.left+b.width/2-a.left-a.width/2)+'px '+(b.top-a.top+a.height*.25)+'px',scale:.52}],{duration:750,fill:'forwards'})
 }
 const end=lessonMode&&j===3&&n===5;
 if(lessonMode){
 state.farmStep=(j+1)%4;
 if(j===3)state.farmLevel=(n+1)%6;
 save()
 }
 say(j===3&&n===5?'hen':'animal'+n);
 timer=setTimeout(()=>{
 ding();const c=$('cheer');c.hidden=false;
 c.innerHTML='<div class="prize">'+avatar()+'<div>⭐ '+(end?'შესანიშნავია!':'ყოჩაღ!')+'</div><div id="options"></div></div>';
 action('options','toMap','🏝️',animalMap);
 action('options','more',end?'დავისვენოთ':'შემდეგი '+icon('next'),()=>end?hub():animalPlay(lessonMode?state.farmStep:j,lessonMode),'primary');
 speak(end?'animalEnd':'win'+state.stars%4)
 },1800)
 });
 option.setAttribute('aria-label',label)
 }
}



