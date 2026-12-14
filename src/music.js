const theme=new Audio('data:audio/mpeg;base64,@@theme@@');
theme.loop=true;
theme.preload='auto';
let musicEnabled=true,fadeFrame=0;
const music=action('stage','music','♫',()=>{
 musicEnabled=!musicEnabled;
 syncMusic();
});
document.body.append(music);
function mixLevel(){return (voice.paused||voice.ended) ? .34 : .075}
function mix(){
 cancelAnimationFrame(fadeFrame);
 const from=theme.volume,to=mixLevel(),start=performance.now(),duration=to<from?95:530;
 function fade(now){
  const t=Math.min(1,Math.max(0,(now-start)/duration));
  theme.volume=from+(to-from)*t;
  if(t<1)fadeFrame=requestAnimationFrame(fade);
 }
 fadeFrame=requestAnimationFrame(fade);
}
for(const signal of ['play','pause','ended','error'])voice.addEventListener(signal,mix);
function syncMusic(){
 const enabled=musicEnabled&&!mute;
 music.classList.toggle('playing',enabled);
 music.setAttribute('aria-pressed',String(musicEnabled));
 music.setAttribute('aria-label',musicEnabled?'მუსიკის გამორთვა':'მუსიკის ჩართვა');
 music.title=music.getAttribute('aria-label');
 if(!enabled||document.hidden){theme.pause();return}
 if(theme.paused){
  theme.volume=mixLevel();
  theme.play().catch(()=>{ /* Retry on a user gesture if autoplay was blocked. */ });
 }
}
for(const event of ['pointerdown','touchend','keydown','click']){
 document.addEventListener(event,e=>{
  if(theme.paused&&!e.target.closest?.('#music,#sound'))syncMusic()
 },true)
}
document.addEventListener('visibilitychange',syncMusic);
window.addEventListener('pageshow',syncMusic);
window.addEventListener('pagehide',()=>theme.pause());
syncMusic();
