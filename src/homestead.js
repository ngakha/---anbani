const farmstead=(()=>{
 const a=orchard,mini=a.art,pField=pathArt,gField=group;
 const seeds=['სტაფილო','პომიდორი','მარწყვი','საზამთრო','ვაშლი','ატამი','ყვავილი','კვერცხი','რძე','მატყლი'];
 const buildings=['ღობე','ბილიკი','ყვავილები','წისქვილი','სათბური','დიდი სახლი','მეტი მიწა','საქათმე','ბოსელი','ფარეხი','ბაჭიას სახლი'];
 const costs=[0,0,1,6,9,12,4,1,2,3,0];
 const quests=[
 ['fieldPlant','დათესე სტაფილო','plant0',3,0],
 ['fieldRabbit','აჭამე ბაჭიას','feed3',2,0],
 ['fieldYellow','მორწყე ყვავილი','water6',1,6],
 ['fieldEgg','შეაგროვე კვერცხი','get7',2,7],
 ['fieldApple','მოკრიფე ვაშლი','get4',2,4],
 ['fieldLetter','ბაჭია','letter',1,-1],
 ['fieldMilk','მოწველე ძროხა','get8',1,8],
 ['fieldRed','მოკრიფე პომიდორი','get1',2,1],
 ['fieldWool','გაკრიჭე ცხვარი','get9',1,9],
 ['fieldBerry','მოკრიფე მარწყვი','get2',1,2],
 ['fieldMelon','მოკრიფე საზამთრო','get3',1,3],
 ['fieldPeach','მოკრიფე ატამი','get5',1,5]
 ];
 const beds=[[294,452],[460,452],[626,452],[212,589],[378,589],[544,589],[792,452],[710,589]];
 const sites=[[87,348],[380,340],[655,346],[854,271],[100,672],[816,677],[1145,749],[473,713]];
 const livestock=['ქათამი','ძროხა','ცხვარი','ბაჭია'];
 const z=state.garden??={plots:Array(8).fill(null),bag:Array(10).fill(0),stock:[0,0,0,0],trees:{},seed:0,built:{},decor:{},roof:0,q:0,progress:0};
 const cooking=makeKitchen(z,draw);
 const market=makeMarket(z,cooking,draw,id=>{placing=id;moving=null;draw()});
 let placing=null,moving=null,effects,wind=null;
 const at=(x,y,width,height)=>'left:'+x/14.4+'%;top:'+y/8.8+'%;width:'+width/14.4+'%;height:'+height/8.8+'%';
 const buttonAt=(id,x,y,width,height,html,title,click,cls='')=>{
 const b=action('ranch',id,html,click,'fieldObject '+cls);b.style.cssText=at(x,y,width,height);b.setAttribute('aria-label',title);return b
 };
 const crop=k=>mini(a.fruits[k]);
 const bubble=s=>'<span class="fieldMark">'+s+'</span>';
 function tone(f,end,d,vol){
 if(mute||document.hidden||!window.AudioContext)return;
 ctx??=new AudioContext();const t=ctx.currentTime,o=ctx.createOscillator(),v=ctx.createGain();
 o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(end,t+d);
 v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(vol,t+.025);v.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(v).connect(ctx.destination);v.connect(ctx.destination);o.start(t);o.stop(t+d)
 }
 function chirp(){
 if(mode!=='ranch')return;
 tone(1550,2390,.19,voice.paused ? .014 : .003);
 wind=setTimeout(()=>{if(mode==='ranch')tone(2150,1580,.17,.007)},215)
 }
 function start(){
 guided=false;resetView('ranch');returnArea='ranch';placing=null;moving=null;
 stage.innerHTML='<div id="farmFrame"><div id="pasture"><svg viewBox="0 0 1440 880">'+a.scenery()+'</svg></div><div id="ranch"></div><div id="fxLayer"></div></div><div id="farmDock"></div><dialog id="farmPanel"></dialog>';
 $('farmPanel').onclose=()=>{if(mode==='ranch')sounds=[quests[z.q][0]]};
 effects=setInterval(chirp,9200);
 dragCleanup=()=>{clearInterval(effects);clearTimeout(wind);dragCleanup=()=>{}};
 draw();chirp();speak(...(z.seen?[quests[z.q][0]]:['fieldWelcome',quests[z.q][0]]));z.seen=true;save()
 }
 function burst(x,y,html,rain=false){
 const layer=$('fxLayer');
 if(!layer)return;
 for(let i=0;i<(rain?7:1);i++){
 const t=document.createElement('div');layer.append(t);t.innerHTML=html;t.style.cssText=at(x+(rain?i*12-36:0),y,rain?24:104,rain?26:82);
 t.animate(rain?[{transform:'translateY(-360%)'},{transform:'translateY(0)',opacity:0}]:[{transform:'scale(.6)'},{transform:'translateY(-80%) scale(1.1)',offset:.7},{transform:'translateY(-105%)',opacity:0}],{duration:rain?480:1100,delay:rain?i*48:0}).onfinish=()=>t.remove()
 }
 }
 function task(event,x,y,clip,stars=0){
 const q=quests[z.q];
 state.stars+=stars;
 if(event===q[2]){
 z.progress++;
 if(z.progress===q[3]){
 state.stars+=3;z.progress=0;z.q=(z.q+1)%quests.length;
 clip=z.q?'fieldWin':'fieldReward';ding();burst(720,189,'⭐ +3')
 }else{tone(638,830,.16,.065);clip='num'+z.progress}
 }
 if(stars)burst(x+47,y-32,'⭐');
 draw();if($('openCook')?.classList.contains('returnCook'))speak('kitchenReturn');else if(clip==='fieldWin')speak(clip,quests[z.q][0]);else if(clip)speak(clip)
 }
 function draw(){
 save();
 const field=$('ranch');field.replaceChildren();
 const q=quests[z.q];
 $('farmDock').replaceChildren();
 const mission=action('ranch','fieldQuest','<span class="farmFox">'+foxArt.replaceAll('id="','id="rural-').replaceAll('url(#','url(#rural-')+'</span><span>'+q[1]+'</span>'+(q[4]<0?picture('bunny'):crop(q[4]))+'<b>'+z.progress+' / '+q[3]+'</b>',questHelp);
 mission.setAttribute('aria-label','დავალების მოსმენა');
 buttonAt('farmHouse',231,224,272,219,svg(a.house(z.roof,z.built[5]),'-42 0 283 202'),'ჩემი სახლი',paintRoof);
 if(z.built[3])buttonAt('windmill',736,214,189,207,svg(a.mill,'-15 -18 204 206'),'წისქვილი',()=>{chirp();say('gardenItem10')});
 if(z.built[4])buttonAt('glass',502,237,203,153,svg(a.greenhouse,'0 0 224 154'),'სათბური',()=>say('fieldGreenhouse'));
 for(const k of [4,5])if(z.trees[k]!==undefined){
 const x=k===4?63:1322,y=k===4?267:217,ready=z.trees[k];
 buttonAt('fruitTree'+k,x,y,139,148,mini(a.plant(k,ready?2:1))+bubble(ready?mini(a.basket):mini(a.droplet)),seeds[k],()=>{
 z.trees[k]=!ready;
 if(ready)collect(k,x,y);else{burst(x,y,mini(a.droplet),true);tone(632,1310,.31,.035);draw();speak('harvest')}
 })
 }
 for(let i=0;i<sites.length;i++){
 const [x,y]=sites[i],v=z.decor[i];
 if(placing!==null){
 buttonAt('site'+i,x,y,78,78,i===moving?'✓':'+','აქ განთავსება',()=>{if(moving!==null){
 if(i===moving){placing=null;moving=null;draw();return}
 if(z.decor[i]!==undefined)z.decor[moving]=z.decor[i];else delete z.decor[moving]
 }
 z.decor[i]=placing;placing=null;moving=null;draw();speak('fieldPlace')},'site')
 }else if(v!==undefined)buttonAt('placed'+i,x,y,110,103,mini([a.fence,a.stones,a.flowers,...market.decorations][v]),v<3?buildings[v]:market.products[v-3],()=>{placing=v;moving=i;draw();speak('putHere')})
 }
 beds.forEach(([x,y],i)=>{if(i<6||z.built[6])drawPlot(i,x,y)});
 for(let i=0;i<4;i++)drawAnimal(i);
 const dock=(id,image,title,fn)=>action('farmDock',id,image+'<span>'+title+'</span>',fn);
 if(placing!==null){
 if(moving!==null)dock('removePlace',mini(a.basket),'აღება',()=>{delete z.decor[moving];placing=null;moving=null;draw()});
 dock('cancelPlace',icon('reset'),'გაუქმება',()=>{placing=null;moving=null;draw()});return}
 dock('seedBag',crop(z.seed),'თესლი',seedMenu);
 dock('barnMenu',mini(a.hammer),'აშენება',buildMenu);
 dock('pantry',mini(a.basket),'კალათა',pantry);
 dock('openCook',cooking.chef,'სამზარეულო',cooking.open);
 cooking.guide();
 dock('market',market.kiosk,'ბაზარი',market.open);
 market.guide();
 dock('askFox',icon('sound'),'დავალება',questHelp).setAttribute('aria-label','დავალება');
 sounds=[q[0]]
 }
 function questHelp(){
 market.stop();
 cooking.stop();
 const q=quests[z.q];placing=null;moving=null;draw();speak(q[0]);
 if(q[2]==='letter'){
 panel('ბაჭია');$('choices').insertAdjacentHTML('beforeend','<div class="babyQuiz">'+picture('bunny')+'</div>');
 for(const l of shuffle(['ა','ბ','გ'])){
 const b=action('choices','bunny'+l,l,()=>{
 remember('letter',1,l==='ბ');
 if(l!=='ბ'){miss(b);say('fieldLetter');return}
 close();task('letter',720,440,'win1')
 },'letterQuiz')
 }
 return
 }
 let guide;
 if(q[4]<7&&q[2]!=='feed3'){
 z.seed=q[4];draw();
 guide=(q[2]==='plant0'?document.querySelector('.plot[data-kind="-1"]'):null)||document.querySelector('#ranch .plot[data-kind="'+q[4]+'"]')||$('fruitTree'+q[4])||document.querySelector('.plot[data-kind="-1"]')||$('seedBag')
 }else guide=$('stock'+({feed3:3,get7:0,get8:1,get9:2})[q[2]]);
 if(guide)guide.classList.add('fieldHint')
 }
 function drawPlot(i,x,y){
 const bed=z.plots[i],k=bed?.kind??-1,phase=bed?.phase??-2;
 const tile=pField('M5 61L46 15H161L121 94H9Z','#8d482b')+pField('M6 84L44 9H159L120 84Z',bed?'#925533':'#ba7141')+
 [0,1,2].map(n=>gField(pField('M0 69L30 12H48L17 69Z',bed?'#bb7948':'#d8935b'),25+n*33,0)).join('');
 const glyph=phase===-2?mini(a.shovel):phase===-1?crop(z.seed):phase===2?mini(a.basket):mini(a.droplet);
 const label=phase===-2?'გააფხვიერე მიწა':phase===-1?'დათესე '+seeds[z.seed]:seeds[k]+(phase===2?' • მოაგროვე':' • მორწყე');
 const plant=phase<0?'':('<span class="gardenPlant stage'+phase+'">'+mini(a.plant(k,phase))+'</span>');
 const b=buttonAt('bed'+i,x,y,163,120,svg(tile,'0 0 170 102')+plant+bubble(glyph),label,()=>work(i,x,y),'plot');
 b.dataset.kind=k
 }
 function work(i,x,y){
 const b=z.plots[i];
 if(!b){z.plots[i]={phase:-1};tone(255,115,.15,.06);draw();speak('till');return}
 if(b.phase===-1){b.kind=z.seed;b.phase=0;burst(x,y,crop(b.kind));task('plant'+b.kind,x,y,'waterPlot');$('bed'+i).classList.add('growHere');return}
 if(b.phase<2){
 b.phase+=z.built[4]?2:1;b.phase=Math.min(2,b.phase);burst(x,y,mini(a.droplet),true);
 tone(515,1040,.38,.04);task('water'+b.kind,x,y,b.phase===2?'harvest':'sprout');$('bed'+i).classList.add('growHere');return
 }
 z.plots[i]=null;
 if(b.kind===4||b.kind===5)z.trees[b.kind]=true;
 collect(b.kind,x,y)
 }
 function collect(k,x,y){
 z.bag[k]++;burst(x-10,y,crop(k));tone(548,932,.24,.045);
 task('get'+k,x,y,z.bag[k]<=10?'num'+z.bag[k]:'yum',1)
 }
 function drawAnimal(i){
 const x=1053+202*(i%2),y=408+184*Math.floor(i/2);
 const ready=z.stock[i],home=z.built[7+i];
 const reward=[a.fruits[7],a.fruits[8],a.shears,a.heart][i];
 const food=[farmImage(2,5),farmImage(2,2),farmImage(2,3),crop(0)][i];
 const body='<span class="farmBody">'+svg(a.critter(i),'0 0 157 116')+'</span>';
 const shelter=home?'<span class="shelter">'+svg(a.house(i,false,true),'0 0 240 200')+'</span>':'';
 buttonAt('stock'+i,x,y,178,164,shelter+body+bubble(ready?mini(reward):food),livestock[i],()=>{
 if(ready){
 z.stock[i]=0;collect(7+i,x,y);
 if(i===1)burst(x,y+46,mini(a.droplet.replace('#24bfff','#d7f4ff')),true);
 if(i===2)burst(x,y+36,mini(oval(50,50,35,32,white)),true);
 return
 }
 if(i===3){
 const grown=z.bag[0]>0;
 if(grown)z.bag[0]--;else burst(x-62,y-28,crop(0));
 burst(x,y,mini(a.heart));task('feed3',x,y,grown?'yum':'fieldCarrot',grown?1:0);return
 }
 z.stock[i]=1;burst(x,y,mini(a.heart));task('feed'+i,x,y,['fieldEggReady','fieldMilkReady','fieldWoolReady'][i]);
 $('stock'+i).classList.add('fed')
 },'stock stock'+i)
 }
 function panel(title){
 const d=$('farmPanel');
 d.innerHTML='<div class="panelTitle">'+title+'</div><div id="choices"></div>';
 action('farmPanel','fieldClose',icon('prev')+' უკან',close);
 d.showModal()
 }
 function close(){$('farmPanel').close()}
 function seedMenu(){
 panel('რა დავთესოთ?');speak('seedBag');
 seeds.slice(0,7).forEach((name,i)=>{
 action('choices','seed'+i,crop(i)+'<span>'+name+'</span>',()=>{
 market.stop();cooking.stop();z.seed=i;close();draw();speak('gardenItem'+i,'fieldPick')
 },z.seed===i?'seedSelected':'')
 })
 }
 function pantry(){
 panel('ჩემი მოსავალი');speak('pantry');
 z.bag.forEach((n,i)=>{
 const b=action('choices','bag'+i,crop(i)+'<span>'+seeds[i]+' × '+n+'</span>',()=>speak('produce'+i,...(n>0&&n<=10?['num'+n]:[])));
 if(!n){b.classList.add('noItems');b.disabled=true}
 })
 }
 function paintRoof(){
 panel('ჩემი სახლი');speak('fieldHome');
 for(let i=0;i<4;i++)action('choices','roof'+i,svg(a.house(i),'-5 0 245 206'),()=>{z.roof=i;close();draw();ding()}).setAttribute('aria-label',['წითელი','იისფერი','ლურჯი','ნარინჯისფერი'][i])
 }
 function buildMenu(){
 panel('მოვაწყოთ ფერმა');speak('yard');
 const pictures=[mini(a.fence),mini(a.stones),mini(a.flowers),svg(a.mill,'-22 -22 212 220'),svg(a.greenhouse,'0 0 225 151'),svg(a.house(z.roof,true),'-35 0 280 211'),mini(a.shovel),...[0,1,2,3].map(i=>svg(a.critter(i),'0 0 157 116'))];
 buildings.forEach((name,i)=>{
 const locked=state.stars<costs[i]&&!z.built[i];
 const b=action('choices','build'+i,pictures[i]+'<span>'+name+'</span>'+(locked?'<small>⭐ '+costs[i]+'</small>':z.built[i]?'<small>✓</small>':''),()=>{
 if(locked){miss(b);speak('needsStars');return}
 if(i<3){placing=i;close();draw();speak('gardenItem'+(i+7),'putHere');return}
 z.built[i]=true;close();draw();ding();speak('gardenItem'+(i+7),i===6?'newLand':i===4?'fieldGreenhouse':'fieldPlace')
 },locked?'lockedBuilding':'')
 })
 }
 return {start}
})();

