from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel="chrome",headless=True)
 p=b.new_page(viewport={"width":1280,"height":800},has_touch=True)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_default_timeout(5000)
 p.goto(Path('index.html').resolve().as_uri())
 ev=p.evaluate
 ev('document.fonts.ready')
 tap=p.tap
 tap('#artBay')
 tap('#studioLesson')
 tap('#swatch0')
 tap('#more')
 tap('#ink0')
 tap('#ink2')
 p.wait_for_selector('#ink1.suggest')
 assert ev('state.stars===1')
 tap('#ink0')
 tap('#ink1')
 tap('#more')
 p.drag_and_drop('#form0','#hole0')
 assert ev("$('hole0').disabled")
 for j in [1,2]:
  tap('#form'+str(j));tap('#hole'+str(j))
 tap('#more')
 tap('#option1')
 tap('#toMap')
 p.reload()
 tap('#artBay')
 tap('#studioLesson')
 assert ev('state.artLevel===1 && state.artStep===0 && state.stars===4')
 tap('#sound')
 for w,h in [(1366,768),(1024,768),(1280,800)]:
  p.set_viewport_size({'width':w,'height':h})
  ev("""()=>{
   function verify(msg,value){if(!value)throw Error(msg)}
   for(let l=0;l<6;l++){
    state.artLevel=l;
    for(let j=0;j<4;j++){
     studioPlay(j,true);
     for(const b of document.querySelectorAll('#artPanel button')){
      let r=b.getBoundingClientRect();
      verify('bounds '+j+' '+l,r.top>0&&r.bottom<innerHeight&&r.left>=0&&r.right<=innerWidth)
     }
     if(j===0)$('swatch'+l).click();
     if(j===1)for(const c of recipes[l%3].slice().reverse())$('ink'+c).click();
     if(j===2)for(let i=0;i<3;i++){let n=(l+i)%6;$('form'+n).click();$('hole'+n).click()}
     if(j===3)$('option'+((l+[1,1,1,1,2,2][l])%6)).click();
     verify('step '+l+' '+j,finished&&state.artStep===(j+1)%4);
    }
   }
   verify('level reset',state.artLevel===0)
  }""")
  print(w,'24 activities passed')
 tap('#more')
 tap('#artBay')
 tap('#house')
 tap('#back')
 assert ev('mode==="studio"')
 tap('#back')
 assert ev('mode==="hub"')
 assert not errors,errors
 b.close()
