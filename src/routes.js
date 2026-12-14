const areas=['map','math','studio','farm','logic'];
function destination(){
 if(mode==='practice'||mode==='ranch')return 'hub';
 if(mode==='room')return returnArea;
 if(areas.includes(mode)||mode==='hub')return 'hub';
 if(logicModes.includes(mode))return 'logic';
 if(farmModes.includes(mode))return 'farm';
 if(studioModes.includes(mode))return 'studio';
 if(numberGames.includes(mode))return 'math';
 return 'alphabet'
}
function goBack(){
 const dest=destination();
 ({hub,ranch:farmstead.start,alphabet:map,math:numberMap,studio:studioMap,farm:animalMap,logic:logicMap})[dest]()
}
let hoverSpeech;
function setupBack(b){
 clearTimeout(hoverSpeech);
 const dest=destination(),all=dest==='hub';
 const scene=all?svg(oval(120,88,111,48,'#49cbf1')+pine(60,92,.77)+pine(171,92,.88)+oval(60,98,45,13,gold)+oval(171,98,45,13,gold)+oval(60,93,42,11,'#79d04a')+oval(171,93,42,11,'#79d04a')+group(gardenArt.bunny,73,42,.91),'0 0 240 150'):({ranch:orchard.island,alphabet:()=>bay(false),math:()=>bay(true),studio:studioBay,farm:animalBay,logic:logicBay})[dest]();
 const title=all?'ყველა კუნძული':({ranch:'ფერმა',alphabet:'ანბანი',math:'რიცხვები',studio:'ფერები და ფორმები',farm:'ცხოველები',logic:'ლოგიკა'})[dest];
 b.classList.add('returnButton');
 b.setAttribute('aria-label','უკან — '+title);
 b.innerHTML='<span class="backArrow">'+svg(pathArt('M48 30H12M28 12L10 30L28 48','none',white,8),'0 0 60 60')+'</span><span class="backScene">'+scene+'</span><span>უკან</span>';
 b.onpointerenter=e=>{
 if(e.pointerType!=='mouse')return;
 clearTimeout(hoverSpeech);
 hoverSpeech=setTimeout(()=>{
 if(b.matches(':hover')&&voice.paused&&!b.hidden)say(all?'backWorld':'backIsland')
 },780)
 };
 b.onpointerleave=()=>clearTimeout(hoverSpeech);
}
$('back').onclick=goBack;
hub(false);
