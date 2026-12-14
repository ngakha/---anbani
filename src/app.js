const $=id=>document.getElementById(id), paper=$('paper'), letters=data.letters;
const icons={sound:'M3 9H7L12 5V19L7 15H3Z M16 9Q19 12 16 15 M19 5Q26 12 19 19',mute:'M3 9H7L12 5V19L7 15H3Z M16 9L22 15M22 9L16 15',full:'M4 9V4H9M15 4H20V9M20 15V20H15M9 20H4V15',trace:'M4 20L5 15L17 3L21 7L9 19Z M14 6L18 10',paint:'M3 13Q2 22 12 21Q16 21 14 17Q12 14 18 14Q24 14 20 8C16 0 4 2 3 13Z M8 11h.2M11 7h.2M16 9h.2M8 16h.2',reset:'M4 4V10H10 M5 10A8 8 0 1 1 6 17',demo:'M8 5L19 12L8 19Z',grid:'M4 4H10V10H4Z M14 4H20V10H14Z M4 14H10V20H4Z M14 14H20V20H14Z',prev:'M15 5L8 12L15 19',next:'M9 5L16 12L9 19',check:'M5 12L10 17L20 6'};
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round" stroke-width="2.6"><path d="'+icons[k]+'"/></svg>';
for(let k in icons)if($(k))$(k).insertAdjacentHTML('afterbegin',icon(k));
$('hear').innerHTML=icon('sound');
const inks=['#ff546b','#ff962b','#ffcc26','#23ce85','#27a7ff','#9854f6'];
$('logo').innerHTML=[...'ანბანი'].map((l,i)=>'<span style="color:'+inks[[0,1,5,3,0,4][i]]+'">'+l+'</span>').join('');
let introduced=false,voice=new Audio(),mute=false,ctx,won=new Set(),i=0,free=false,color=inks[0],paths,part,pos,pid,done,hits,last,line,frame,first=true,width;
try{won=new Set(JSON.parse(localStorage.getItem('fox.letters')||'[]'))}catch{}
function say(k){
 voice.onended=null;voice.pause(); if(mute||!data.audio[k])return;
 voice.src='data:audio/mpeg;base64,'+data.audio[k];voice.play().catch(()=>{});
}
function ding(){
 if(mute||!window.AudioContext)return;
 ctx??=new AudioContext();ctx.resume();
 [523,659,784,1046].forEach((hz,n)=>{
 const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+n*.105;
 o.frequency.value=hz;g.gain.setValueAtTime(.075,t);g.gain.exponentialRampToValueAtTime(.0001,t+.42);
 o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+.43);
 });
}
$('sound').onclick=()=>{mute=!mute;syncMusic();$('sound').innerHTML=icon(mute?'mute':'sound');repeatVoice()};
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{});
$('word').onclick=()=>say(i);
function button(parent,name,fn){
 const b=document.createElement('button');b.setAttribute('aria-label',name);b.onclick=fn;$(parent).append(b);return b;
}
function pick(c){
 color=c; line=null;
 [...$('palette').children].forEach((b,j)=>{let on=c===inks[j];b.classList.toggle('on',on);b.innerHTML=on?icon('check'):'';b.setAttribute('aria-pressed',on)});
 const brush='<svg xmlns="http://www.w3.org/2000/svg" width="42" height="42"><path d="M13 25L36 3Q42 0 39 7L20 31Z" fill="#8152e6" stroke="white" stroke-width="2"/><path d="M13 25L18 19L24 25L20 31Z" fill="#ffce43"/><path d="M2 40C10 36 3 24 14 24Q30 36 2 40" fill="'+c+'" stroke="white" stroke-width="2"/></svg>';
 paper.style.cursor='url("data:image/svg+xml,'+encodeURIComponent(brush)+'") 3 39,crosshair';
}
inks.forEach((c,n)=>{let b=button('palette',['ვარდისფერი','ნარინჯისფერი','ყვითელი','მწვანე','ლურჯი','იისფერი'][n],()=>pick(c));b.style.background=c;b.style.setProperty('--ink',c)});
pick(color);
function navigation(){
 $('count').textContent=state.stars;
 for(const id of ['strip','all']){
 $(id).replaceChildren();let a=id==='strip'?Math.min(26,Math.max(0,i-3)):0;
 for(let j=a;j<a+(id==='strip'?7:33);j++){
 const b=button(id,letters[j][1],()=>{$('menu').close();go(j)});b.textContent=letters[j][0];b.className=(j===i?'on ':'')+(won.has(j)?'star':'')
 }}
}
$('grid').onclick=()=>{stopDemo();$('menu').showModal();say('choose')};
$('close').onclick=()=>$('menu').close();
$('prev').onclick=()=>go(i-1);$('next').onclick=()=>advanceDrawing();
$('reset').onclick=()=>{go(i,false);say('again')};
$('trace').onclick=()=>{if(free){free=false;go(i,false)}say('guide')};
$('paint').onclick=()=>{if(!free){free=true;go(i,false)}say('free')};
function draw(id,d,c,w){
 const p=document.createElementNS('http://www.w3.org/2000/svg','path');
 for(const [k,v] of Object.entries({d,stroke:c,'stroke-width':w,'stroke-linejoin':'round','stroke-linecap':'round',fill:'none'}))p.setAttribute(k,v);
 $(id).append(p);return p
}
function go(j,speak=true){
 voice.onended=null;introduced=speak;stopDemo();voice.pause();i=(j+33)%33;done=false;pid=null;line=null;part=pos=0;
 const [letter,name,noun,pic,shape]=letters[i];$('pic').textContent=pic;$('noun').innerHTML='<b>'+letter+'</b>'+noun.slice(1);
 $('trace').classList.toggle('on',!free);$('paint').classList.toggle('on',free);
 $('guide').className='';$('guide').innerHTML=icon(free?'paint':'demo')+(free?'გააფერადე ასო':'გაჰყევი წერტილებს');
 for(let id of ['maskpaths','outline','inside','dots','marks'])$(id).replaceChildren();
 const tmp=draw('inside',shape.replaceAll('|',' '),'none',0),box=tmp.getBBox();tmp.remove();
 let scale=Math.min(310/box.height,418/box.width);width=Math.min(73,scale*([15,18,29].includes(i)?15:21));
 paths=shape.split('|').map(raw=>{
 const d=raw.replace(/(-?[\d.]+) (-?[\d.]+)/g,(_,x,y)=>(300+(x-box.x-box.width/2)*scale).toFixed(2)+' '+(220+(y-box.y-box.height/2)*scale).toFixed(2));
 draw('maskpaths',d,'white',width);draw('outline',d,'#b6a3f3',width+10);const p=draw('inside',d,'#efeaff',width);
 if(!free)draw('dots',d,'#9981e6',9).setAttribute('stroke-dasharray','1 23');
 const len=p.getTotalLength(),n=Math.ceil(len/3);
 return Array.from({length:n+1},(_,a)=>p.getPointAtLength(len*a/n))
 });
 hits=paths.flat().map(p=>({p,hit:false}));tip();navigation();if(speak)say(i)
}
function tip(){
 $('tip').style.display=(free||done)?'none':'';
 if(free||done)return;
 let a=paths[part],p=a[pos],q=a[Math.min(a.length-1,pos+13)];
 $('tip').setAttribute('transform','translate('+p.x+' '+p.y+') rotate('+Math.atan2(q.y-p.y,q.x-p.x)*180/Math.PI+')')
}
function stopDemo(){cancelAnimationFrame(frame);$('ghost').setAttribute('visibility','hidden')}
function demo(){
 if(done){advanceDrawing();return}
 stopDemo();say(free?'free':first&&i===0?'start':'guide');first=false;
 const a=paths[part],start=performance.now();
 function show(t){
 let p=a[pos+Math.floor(Math.max(0,t-start)/14)];
 if(!p){stopDemo();return}
 $('ghost').setAttribute('visibility','visible');$('ghost').setAttribute('transform','translate('+p.x+' '+p.y+')');frame=requestAnimationFrame(show)
 }
 frame=requestAnimationFrame(show)
}
$('guide').onclick=$('fox').onclick=$('demo').onclick=demo;
function finish(){
 done=true;if(!free)pid=null;tip();$('dots').replaceChildren();
 const all=won.size===32&&!won.has(i);won.add(i);navigation();
 try{localStorage.setItem('fox.letters',JSON.stringify([...won]))}catch{}
 $('guide').className='won';$('guide').innerHTML='⭐ ყოჩაღ! შემდეგი '+icon('next');
 rewardDrawing();ding();say(all?'end':'win'+i%4);
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 for(let n=0;n<50;n++){
 const b=document.createElement('div');b.style.cssText='position:fixed;pointer-events:none;top:-5%;width:13px;height:19px;border-radius:4px;left:'+Math.random()*100+'%;background:'+inks[n%6];document.body.append(b);
 b.animate([{transform:'translateY(0)'},{transform:'translateY(110vh) rotate(700deg)'}],{duration:1200+Math.random()*1300,delay:Math.random()*350}).onfinish=()=>b.remove()
 }
}
const point=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(paper.getScreenCTM().inverse());
const dist=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
const xy=p=>p.x.toFixed(1)+' '+p.y.toFixed(1);
function mark(p,q){
 if(!line)line=draw('marks','M'+xy(p),color,free?state.brush:width+1);
 line.setAttribute('d',line.getAttribute('d')+'L'+xy(q));
 if(line.getAttribute('d').length>2600)line=null;
}
function move(q){
 if(free){
 mark(last,q);
 for(let h of hits)if(!h.hit&&dist(h.p,q)<29)h.hit=true;
 last=q;
 if(!done&&hits.filter(h=>h.hit).length>hits.length*.91)finish();
 return
 }
 const a=paths[part];let k=pos,best=dist(a[k],q);
 for(let j=pos+1;j<Math.min(pos+16,a.length);j++){
 let d=dist(a[j],q);if(d<best){best=d;k=j}
 }
 if(best>46||k===pos)return;
 if(k>=a.length-5)k=a.length-1;
 while(pos<k){mark(a[pos],a[pos+1]);pos++}
 if(pos===a.length-1){
 pid=null;line=null;
 if(part===paths.length-1){finish();return}
 part++;pos=0;say('next')
 }
 tip()
}
paper.onpointerdown=e=>{
 if(pid!=null||e.button!==0||done&&!free)return;
 stopDemo();const p=point(e);
 if(!free&&dist(paths[part][pos],p)>51){demo();return}
 if(!introduced&&!done){if(voice.paused)say(i);introduced=true}first=false;
 pid=e.pointerId;paper.setPointerCapture(pid);last=p;line=null;move(p)
};
paper.onpointermove=e=>{
 if(pid!==e.pointerId)return;
 let p=point(e),start=last,n=Math.ceil(dist(p,start)/7);
 for(let j=1;j<=n&&pid!==null;j++)move({x:start.x+(p.x-start.x)*j/n,y:start.y+(p.y-start.y)*j/n});
 last=p
};
paper.onpointerup=paper.onpointercancel=paper.onlostpointercapture=e=>{if(pid===e.pointerId)pid=null};
window.onblur=()=>pid=null;



