from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True)
 p=b.new_page(viewport={'width':1280,'height':800},has_touch=True)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_default_timeout(5500)
 p.goto(Path('index.html').resolve().as_uri())
 ev=p.evaluate
 ev('document.fonts.ready')
 tap=p.tap
 p.screenshot(path='islands.png')
 tap('#logicBay')
 tap('#sound')
 tap('#logicLesson')
 tap('#tile4')
 assert not ev('finished')
 tap('#mazeHelp')
 assert ev("$('tile1').classList.contains('glow')")
 for k in range(1,5):tap('#tile'+str(k))
 tap('#toMap')
 assert ev('mode==="logic"')
 tap('#back')
 p.reload()
 tap('#logicBay')
 tap('#logicLesson')
 assert ev('mode==="differences" && state.logicStep===1')
 tap('#spot1-0')
 tap('#more')
 tap('#back')
 p.hover('#back')
 p.wait_for_function('voice.paused')
 p.mouse.move(0,0)
 p.hover('#back')
 p.wait_for_function('voice.src.endsWith(data.audio.backWorld.slice(-150)) && voice.currentTime>0')
 tap('#back')
 tap('#sound')
 for w,h in [(1366,768),(1024,768),(1280,800)]:
  p.set_viewport_size({'width':w,'height':h})
  ev("""()=>{
   const verify=(c,msg)=>{if(!c)throw Error(msg)};
   for(let l=0;l<6;l++){
    state.logicLevel=l;
    for(let j=0;j<4;j++){
     logicPlay(j,true);
     const nav=$('back').getBoundingClientRect(),prompt=$('prompt').getBoundingClientRect();
     verify(nav.right<prompt.left,'nav overlap');
     for(const b of document.querySelectorAll('#taskBox button')){
      let r=b.getBoundingClientRect();
      verify(r.top>prompt.bottom&&r.bottom<=innerHeight&&r.left>=0&&r.right<=innerWidth,'bounds '+j+' '+l)
     }
     if(j===0)for(let i=0;i<40&&!finished;i++){$('mazeHelp').click();document.querySelector('.glow').click()}
     if(j===1)for(const n of [[0],[4],[2,6],[3,1],[0,5,7],[2,4,6]][l])$('spot0-'+n).click();
     if(j>1)for(const b of document.querySelectorAll('#taskBox button')){if(!finished)b.click()}
     verify(finished && state.logicStep===(j+1)%4,'progress '+j+' '+l);
    }
   }
   verify(state.logicLevel===0,'restart')
  }""")
  print(w,'24 activities passed')
 tap('#more')
 for island,game in [('alphabet','play-trace'),('numbers','chicks'),('artBay','open-spot'),('animals','open-voices'),('logicBay','open-maze')]:
  tap('#'+island)
  tap('#'+game)
  assert ev("$('back').textContent.includes('უკან') && !!$('back').querySelector('.backScene svg')")
  tap('#back')
  assert ev("areas.includes(mode)")
  tap('#back')
  assert ev("mode==='hub'")
 ev('state.logicLevel=0;logicPlay(0,true)')
 def coords(j):
  r=p.locator('#tile'+str(j)).bounding_box()
  return (r['x']+r['width']/2,r['y']+r['height']/2)
 p.mouse.move(*coords(0));p.mouse.down()
 p.mouse.move(*coords(4),steps=30);p.mouse.up()
 assert ev('finished')
 ev('logicPlay(0,true)')
 p.locator('#back').screenshot(path='tools/return.png')
 p.screenshot(path='tools/logic_board.png')
 c=p.context.new_cdp_session(p)
 for j in range(5):
  x,y=coords(j)
  c.send('Input.dispatchTouchEvent',dict(type='touchStart' if j==0 else 'touchMove',touchPoints=[dict(x=x,y=y)]))
 c.send('Input.dispatchTouchEvent',dict(type='touchEnd',touchPoints=[]))
 assert ev('finished')
 assert not errors,errors
 b.close()

