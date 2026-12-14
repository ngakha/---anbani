function makeMarket(z,cooking,redraw,place){
 const m=z.market??={coins:0,index:0,packed:{},sold:[0,0,0,0],owned:[],due:0,counted:[],orders:0,find:null};
 const art=orchard.art, p=pathArt, o=oval, r=box;
 const orders=[
  [2,[7,1]],[4,[0,2],[4,1]],[2,[8,1]],[5,[10,1]],
  [4,[3,1],[2,2]],[3,[6,2]],[5,[11,1]],[4,[1,2],[0,1]],
  [5,[12,1]],[2,[9,1]],[3,[5,1],[4,1]],[5,[13,1]]
 ];
 const names=['სტაფილო','პომიდორი','მარწყვი','საზამთრო','ვაშლი','ატამი','ყვავილი','კვერცხი','რძე','მატყლი','ომლეტი','სუპი','კოქტეილი','ხილის სალათა'];
 const products=['ქარის სათამაშო','ფარანი','საქანელა','შადრევანი','სკა'];
 const costs=[2,3,5,7,8],clips=['shopWheel','shopLight','shopSwing','shopFountain','shopHive'];
 const coin=art(o(50,53,44,44,'#e88d18')+o(50,47,44,44,'#ffda55')+o(50,47,35,35,'#fff59c')+o(50,49,32,32,'#ffbd22')+p('M50 22L58 39L77 41L63 54L66 73L50 64L34 73L37 54L23 41L42 39Z','#fff28e'));
 const kiosk=art(r(12,22,76,67,6,'#934d33')+r(21,38,58,32,2,'#613b52')+r(8,64,84,27,5,'#ffbe5d')+r(4,61,92,9,4,'#ed7545')+Array.from({length:5},(_,i)=>r(5+18*i,9,18,33,7,i%2?'#fff5dc':'#ef4054')).join('')+group(orchard.fruits[4],34,36,.33));
 const decorations=[
 r(46,38,8,59,4,'#ae6643')+'<g class="spinner">'+[red,blue,gold,purple].map((c,i)=>group(p('M0 0L-27 -26L10 -36L15 -8Z',c),50,43,1,i*90)).join('')+'</g>'+o(50,43,9,9,white),
 r(45,51,10,45,3,'#70445e')+r(33,89,34,9,4,navy)+o(50,36,35,35,'#fff59677')+r(30,21,40,44,8,navy)+r(35,25,30,34,5,'#ffdb4b')+o(50,42,10,12,white)+p('M21 25L50 2L79 25Z',red),
 p('M8 92L29 9H74L94 92M27 12L46 91','none','#8d5033',7)+p('M39 15V67M68 15V67','none','#f6da8a',4)+r(30,65,49,10,5,red)+r(20,6,61,10,4,'#f59947'),
 o(50,78,48,20,'#6786c1')+o(50,72,46,17,'#a6f4ff')+o(50,73,40,13,blue)+r(42,42,16,36,6,'#bac7fa')+o(50,43,28,11,'#7464d7')+o(50,40,28,8,'#82ecff')+p('M27 67Q26 30 50 39Q33 3 18 27M74 67Q75 30 50 39Q68 3 85 27M50 39V9','none','#31b5fa',5),
 r(22,67,9,27,4,'#934d33')+r(66,67,9,27,4,'#934d33')+r(15,27,70,54,8,'#a56632')+[30,46,62].map(y=>r(11,y,78,14,6,gold)).join('')+p('M6 32L50 3L94 32Z','#ea5554')+o(50,61,10,10,navy)
 ];
 const image=k=>k<10?art(orchard.fruits[k]):cooking.dish(k-10);
 const stock=k=>k<10?z.bag[k]:z.kitchen.made[k-10]-m.sold[k-10];
 const req=()=>orders[m.index].slice(1);
 const value=n=>'<span class="goldCoin">'+coin+n+'</span>';
 function frame(title){
  const d=$('farmPanel');
  d.innerHTML='<section id="bazaar"><div id="stallTop">'+kiosk+'<b>'+title+'</b><div id="wallet">'+value(m.coins)+'</div></div><div id="counter"></div><div id="stallNav"></div></section>';
  if(!d.open)d.showModal();
  action('stallNav','leaveMarket',icon('prev')+' ფერმაში',()=>{d.close();redraw()});
 }
 function guide(){
  if(m.find===null||!$('market'))return;
  const k=m.find,n=req().find(row=>row[0]===k)?.[1];
  if(!n)return;
  if(stock(k)>=n){$('market').classList.add('cashReady');return}
  const plots=[...document.querySelectorAll('.plot')];
  const dest=k>=10?$('openCook'):k>=7?$('stock'+(k-7)):$('fruitTree'+k)||plots.find(b=>+b.dataset.kind===k)||plots.find(b=>b.dataset.kind==='-1')||plots.find(b=>z.plots[+b.id.slice(3)]?.phase===2)||plots[0];
  dest?.classList.add('fieldHint','cookGuide')
 }
 function gather(k){
  m.find=k;
  if(k<7)z.seed=k;
  $('farmPanel').close();redraw();
  if(k>=10){cooking.request(k-10);return}
  speak('produce'+k,k===7?'findEgg':k===8?'findMilk':k===9?'shopHay':'findCrop')
 }
 function visitor(){
  const animals=[1,-1,0,3,4,2,-1,0,1,2,3,4],n=animals[m.index];
  return n===-1?picture('bunny'):farmImage(0,n)
 }
 function open(){
  if(m.due)return coins();
  m.find=null;cooking.stop();frame('ბაზარი');
  const price=orders[m.index][0],rows=req(),voiceKey='order'+m.index;
  $('counter').innerHTML='<div id="client"></div><div id="shelf"></div>';
  action('client','hearOrder',visitor()+'<span>'+icon('sound')+' '+value(price)+'</span>',()=>say(voiceKey));
  action('stallNav','skipOrder','სხვა სტუმარი '+icon('next'),()=>{
   m.packed={};m.index=(m.index+1)%orders.length;open()
  });
  action('stallNav','shopLink','მაღაზია '+coin,storefront);
  let closed=false;
  function render(){
   const full=rows.every(([k,n])=>m.packed[k]===n&&stock(k)>=n);
   for(const [k,n] of rows){
    const b=$('goods'+k);
    b.querySelector('strong').textContent=m.packed[k]+' / '+n;
    b.classList.toggle('enough',m.packed[k]===n);
    b.classList.toggle('gather',stock(k)<n);
    b.querySelector('small').innerHTML=stock(k)<n?(k>=10?cooking.chef:art(orchard.basket))+icon('next'):m.packed[k]===n?'✓':'+'
   }
   $('deliver').disabled=!full;save()
  }
  for(const [k,n] of rows){
   m.packed[k]=Math.min(m.packed[k]||0,n,stock(k));
   const b=action('shelf','goods'+k,'<span>'+image(k).repeat(n)+'</span><strong></strong><small></small>',()=>{
    if(closed)return;
    if(stock(k)<n){gather(k);return}
    if(m.packed[k]>=n){say('shopFull');return}
    m.packed[k]++;render();
    b.animate([{scale:.92},{scale:1}],{duration:230});
    soundQueue(['num'+m.packed[k],...($('deliver').disabled?[]:['shopSell'])])
   },'goods');
   b.setAttribute('aria-label',names[k]+' × '+n)
  }
  action('shelf','deliver',art(orchard.basket)+' გადაეცი',()=>{
   if(closed||m.due||rows.some(([k,n])=>m.packed[k]!==n||stock(k)<n))return;
   closed=true;
   for(const [k,n] of rows){
    if(k<10)z.bag[k]-=n;else m.sold[k-10]+=n
   }
   m.packed={};m.due=price;m.counted=[];m.orders++;save();redraw();coins()
  });
  render();speak(voiceKey)
 }
 function coins(){
  frame('დაითვალე მონეტები');
  $('counter').innerHTML='<div id="payments"></div>';
  for(let i=0;i<m.due;i++){
   const b=action('payments','pay'+i,coin,()=>{
    if(!m.due||b.disabled)return;
    b.disabled=true;b.innerHTML='<b>'+m.counted.push(i)+'</b>';m.coins++;$('wallet').innerHTML=value(m.coins);
    const count=m.counted.length;
    if(count===m.due){
     m.counted=[];m.due=0;m.index=(m.index+1)%orders.length;
     action('stallNav','nextOrder','შემდეგი '+icon('next'),open);
     action('stallNav','shopLink','მაღაზია '+coin,storefront);ding();soundQueue(['num'+count,'shopNext'])
    }else say('num'+count);
    save()
   });
   b.setAttribute('aria-label','მონეტა '+(i+1));
   if(m.counted.includes(i)){b.disabled=true;b.innerHTML='<b>'+(m.counted.indexOf(i)+1)+'</b>'}
  }
  speak('shopCoins')
 }
 function storefront(){
  frame('მაღაზია');speak('shopDecor');
  action('stallNav','backToOrders',kiosk+' ბაზარი',open);
  function put(i){
   $('farmPanel').close();place(i+3);speak(clips[i],'shopPlace')
  }
  for(let i=0;i<products.length;i++){
   const owned=m.owned.includes(i);
   const b=action('counter','buy'+i,art(decorations[i])+'<span>'+products[i]+'</span>'+(owned?'<b>✓</b>':value(costs[i])),()=>{
    if(owned){put(i);return}
    if(m.coins<costs[i]){miss(b);speak('shopFew');return}
    frame(products[i]);$('counter').innerHTML='<div class="buyPreview">'+art(decorations[i])+value(costs[i])+'</div>';
    action('stallNav','cancelBuy','გაუქმება',storefront);
    action('stallNav','confirmBuy','✓ ვიყიდოთ',()=>{
     if(m.owned.includes(i)||m.coins<costs[i])return;
     m.coins-=costs[i];m.owned.push(i);save();ding();put(i)
    });
    speak(clips[i],'num'+costs[i],'shopBuy')
   },'decorItem');
   if(!owned&&m.coins<costs[i])b.classList.add('expensive')
  }
 }
 return {open,guide,kiosk,products,decorations,stop:()=>{m.find=null}}
}
