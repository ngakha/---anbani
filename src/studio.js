const paints=['#ed3247','#ffd41c','#246ef5','#ff8924','#12b76b','#9142d9'];
const colourNames='წითელი ყვითელი ლურჯი ნარინჯისფერი მწვანე იისფერი'.split(' ');
const shapeNames='წრე სამკუთხედი კვადრატი მართკუთხედი ოვალი ვარსკვლავი'.split(' ');
const studioModes=['spot','blend','match','sequence'];
const allSix=[0,1,2,3,4,5];
const recipes=[[0,1],[1,2],[0,2]];
function form(k,c,hollow=false){
 const f=hollow?'#eee9ff':paints[c];
 const body=[oval(50,50,41,41,f),pathArt('M50 8L95 89H5Z',f),box(10,10,80,80,4,f),box(4,23,92,54,4,f),oval(50,50,46,27,f),pathArt('M50 5L64 34L96 39L73 62L78 94L50 78L22 94L27 62L4 39L36 34Z',f)][k];
 return svg('<g stroke-linejoin="round" '+(hollow?'stroke="#9374d3" stroke-width="3" stroke-dasharray="6 5"':'')+'>'+body.replace('stroke="none" stroke-width="0"','')+'</g>','0 0 100 100')
}
function dropArt(c){
 return svg(pathArt('M50 4C39 22 14 43 14 61A36 35 0 0 0 86 61C86 43 60 22 50 4Z',paints[c])+pathArt('M25 57 Q26 49 36 39','none','#ffffffa6',7)+pathArt('M27 79Q50 97 74 77','none','#58224025',6),'0 0 100 100')
}
function studioBay(){
 const island=oval(240,238,233,58,'#9dfbff')+oval(240,231,220,54,'#f8aa43')+oval(240,218,220,55,'#ffe687')+oval(240,211,202,46,'#54b75a')+oval(240,197,202,48,'#a1e456');
 const arches=paints.slice(0,5).map((_,j)=>pathArt('M'+(71+j*17)+' 201 A'+(169-j*17)+' '+(169-j*17)+' 0 0 1 '+(409-j*17)+' 201','none',paints[[0,3,1,4,2][j]],18)).join('');
 return svg(island+arches+pine(60,222,.88)+pine(420,220,1.06)+group(oval(0,0,55,55,paints[5])+oval(-19,-22,10,13,'#fff6'),138,167)+group(box(-55,-55,110,110,15,paints[2])+box(-48,-48,96,11,5,'#fff6'),331,167,1,8)+pathArt('M233 96L298 218H168Z',paints[0],paints[0],10)+pathArt('M230 121L191 192','none','#fff6',9),'0 0 480 310')
}
function studioMap(){
 guided=false;resetView('studio');returnArea='studio';
 stage.innerHTML='<h2>ფერები და ფორმები</h2><div id="activities"></div>';
 const drawings=[dropArt(0),illustration('paint'),form(1,2),form(5,5)];
 ['იპოვე ფერი','აურიე ფერები','ჩასვი ფორმა','გააგრძელე რიგი'].forEach((name,j)=>{
 action('activities','open-'+studioModes[j],drawings[j]+'<span>'+name+'</span>',()=>studioPlay(j,false))
 });
 action('stage','studioLesson','<strong>'+((state.artLevel||0)+1)+'</strong>'+(state.artStep?'გავაგრძელოთ':'ვისწავლოთ')+icon('next'),()=>studioPlay(state.artStep||0,true),'cta');
 speak('studio')
}
function studioPlay(j,courseMode){
 guided=false;resetView(studioModes[j]);returnArea='studio';
 const level=courseMode?(state.artLevel||0):(state.rounds[mode]||0)%6;
 stage.insertAdjacentHTML('beforeend','<section id="artPanel"><div id="sample"></div><div id="tray"></div></section>');
 function correct(clip){
  if(finished)return;
  finished=true;award();say(clip);
  const last=courseMode&&j===3&&level===5;
  if(courseMode){
   state.artStep=(j+1)%4;
   if(j===3)state.artLevel=(level+1)%6;
   save()
  }
  timer=setTimeout(()=>{
   ding();const c=$('cheer');c.hidden=false;
   c.innerHTML='<div class="prize">'+avatar()+'<div>⭐ '+(last?'შესანიშნავია!':'ყოჩაღ!')+'</div><div id="options"></div></div>';
   action('options','toMap','🏝️',studioMap);
   action('options','more',last?'დავისვენოთ':'შემდეგი '+icon('next'),()=>last?hub():studioPlay(courseMode?state.artStep:j,courseMode),'primary');
   speak(last?'studioEnd':'win'+state.stars%4)
  },1750)
 }
 if(j===0){
  help('იპოვე ფერი',['look'+level]);
  $('sample').innerHTML=dropArt(level)+'<span>'+colourNames[level]+'</span>';
  const options=shuffle([level,...shuffle(allSix.filter(c=>c!==level)).slice(0,level<3?2:3)]);
  for(const c of options){
   const b=action('tray','swatch'+c,dropArt(c),()=>{
    if(finished)return;
    remember('colour',level,c===level);if(c===level){b.classList.add('picked');correct('colour'+c)}
    else{miss(b);soundQueue(['colour'+c,'look'+level])}
   });
   b.setAttribute('aria-label',colourNames[c])
  }
 }else if(j===1){
  const targetMix=3+level%3;
  help('მიიღე '+colourNames[targetMix],['mix'+targetMix]);
  const slots=$('sample');
  slots.innerHTML='<div id="leftPaint">?</div> + <div id="rightPaint">?</div> = <div id="paintResult">'+dropArt(targetMix)+'</div>';
  let firstPaint=null,locked=false;
  const clear=()=>{
   firstPaint=null;locked=false;
   $('leftPaint').textContent=$('rightPaint').textContent='?';
   $('paintResult').innerHTML=dropArt(targetMix);
   $('tray').querySelectorAll('button').forEach(b=>b.classList.remove('picked','suggest'))
  };
  for(const c of [0,1,2]){
   const b=action('tray','ink'+c,dropArt(c),()=>{
    if(finished||locked)return;
    if(c===firstPaint){clear();say('twoPaints');return}
    b.classList.add('picked');
    if(firstPaint===null){firstPaint=c;$('leftPaint').innerHTML=dropArt(c);soundQueue(['colour'+c,'otherPaint']);return}
    $('rightPaint').innerHTML=dropArt(c);
    const combined=3+recipes.findIndex(pair=>pair.includes(c)&&pair.includes(firstPaint));
    $('paintResult').innerHTML=dropArt(combined);
    $('paintResult').animate([{scale:.4,rotate:'-25deg'},{scale:1.15},{scale:1}],{duration:480});
    if(combined===targetMix){correct('colour'+combined);return}
    locked=true;miss(slots);say('colour'+combined);
    timer=setTimeout(()=>{
     clear();for(const v of recipes[targetMix-3])$('ink'+v).classList.add('suggest');
     say('mix'+targetMix)
    },1750)
   });
   b.setAttribute('aria-label',colourNames[c])
  }
 }else if(j===2){
  help('ჩასვი ფორმები',['fit']);
  const ids=[level,(level+1)%6,(level+2)%6];
  let selected=null,placed=0;
  function place(k){
   if(!selected||finished||$('hole'+k).disabled)return;
   remember('shape',Number(selected.id.slice(4)),selected.id==='form'+k);
   if(selected.id!=='form'+k){miss($('hole'+k));say('figure'+k);return}
   const hole=$('hole'+k);hole.disabled=true;hole.innerHTML=selected.innerHTML;
   selected.disabled=true;selected.style.visibility='hidden';selected=null;
   if(++placed===3)correct('figure'+k);else{ding();say('figure'+k)}
  }
  for(const k of ids)action('sample','hole'+k,form(k,k,true),()=>{if(selected)place(k);else say('figure'+k)}).setAttribute('aria-label',shapeNames[k]);
  const order=shuffle(ids);
  if(order.every((x,i)=>ids[i]===x))order.reverse();
  for(const k of order){
   function choose(){
    if(item.disabled||finished)return;
    selected?.classList.remove('picked');selected=item;item.classList.add('picked');say('figure'+k)
   }
   const item=action('tray','form'+k,form(k,k),()=>{if(selected!==item)choose()});
   item.setAttribute('aria-label',shapeNames[k]);
   item.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||finished)return;
    choose();item.setPointerCapture(e.pointerId);
    item.onpointermove=t=>{item.style.translate=(t.clientX-e.clientX)+'px '+(t.clientY-e.clientY)+'px'};
    item.onpointercancel=()=>{item.style.translate='';item.onpointermove=null};
    item.onpointerup=t=>{
     const hole=document.elementsFromPoint(t.clientX,t.clientY).find(el=>el.id?.startsWith('hole'));
     item.onpointercancel();if(hole)place(Number(hole.id.slice(4)))
    }
   }
  }
 }else{
  help('გააგრძელე რიგი',['pattern']);
  const ids=[level,(level+1)%6,(level+2)%6];
  const rhythm=[[0,1,0,1,0,1],[0,1,0,1,0,1],[0,0,1,0,0,1],[0,1,1,0,1,1],[0,1,2,0,1,2],[0,1,0,2,0,1,0,2]][level];
  const key=ids[rhythm.at(-1)];
  for(const n of rhythm.slice(0,-1)){
   const k=ids[n];action('sample','',form(k,k),()=>say('figure'+k)).setAttribute('aria-label',shapeNames[k])
  }
  const gap=action('sample','gap','?',()=>{gap.innerHTML=form(key,key,true);say('figure'+key)});
  let attempts=0;
  for(const k of shuffle(ids)){
   const b=action('tray','option'+k,form(k,k),()=>{
    if(finished)return;
    if(k===key){gap.innerHTML=form(k,k);correct('figure'+k)}
    else{miss(b);if(++attempts>=2)gap.click();else say('pattern')}
   });
   b.setAttribute('aria-label',shapeNames[k])
  }
 }
}
