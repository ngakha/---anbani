from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel="chrome",headless=True)
 p=b.new_page(viewport={"width":1280,"height":800},has_touch=True)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_default_timeout(6500)
 p.goto(Path('index.html').resolve().as_uri())
 ev=p.evaluate
 ev('document.fonts.ready')
 tap=p.tap
 tap('#animals')
 tap('#soundSources')
 assert ev("document.querySelector('#credits pre').textContent.includes('Secretlondon')")
 tap('#hideCredits')
 tap('#farmLesson')
 p.wait_for_function("voice.src.endsWith(data.audio.call0.slice(-180)) && voice.currentTime>0")
 tap('#animalPrompt')
 tap('#tray button:not(#animalChoice0)')
 tap('#tray button:not(#animalChoice0)')
 assert ev("state.stars===0 && $('animalChoice0').classList.contains('suggest')")
 tap('#animalChoice0')
 tap('#more')
 p.reload()
 tap('#animals')
 tap('#farmLesson')
 assert ev("mode==='homes' && state.farmStep===1 && state.stars===1")
 tap('#sound')
 for w,h in [(1366,768),(1024,768),(1280,800)]:
  p.set_viewport_size({'width':w,'height':h})
  ev("""()=>{
   for(let n=0;n<6;n++){
    state.farmLevel=n;
    for(let j=0;j<4;j++){
     animalPlay(j,true);
     for(const b of document.querySelectorAll('#artPanel button')){
      let r=b.getBoundingClientRect();
      if(r.top<0||r.bottom>innerHeight||r.left<0||r.right>innerWidth)throw Error('bounds');
     }
     if((j===1||j===2)&&(n===2||n===3)&&$('animalChoice'+(5-n)))throw Error('ambiguous');
     $('animalChoice'+n).click();
     if(!finished||state.farmStep!==(j+1)%4)throw Error('progress')
    }
   }
   if(state.farmLevel!==0)throw Error('level')
  }""")
  print(w,'24 activities passed')
 tap('#more')
 tap('#animals')
 tap('#house')
 tap('#back')
 assert ev('mode==="farm"')
 tap('#back')
 assert ev('mode==="hub"')
 assert not errors,errors
 b.close()
