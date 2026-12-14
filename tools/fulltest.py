from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(channel="chrome",headless=True)
 p=b.new_page(viewport={"width":1366,"height":768},has_touch=True)
 errors=[]
 p.on("pageerror",lambda e:errors.append(str(e)))
 p.set_default_timeout(3500)
 p.goto(Path('index.html').resolve().as_uri())
 ev=p.evaluate
 ev('document.fonts.ready')
 tap=p.tap
 tap('#sound')
 tap('#alphabet')
 tap('#lesson')
 tap('#learnNext')
 def draw():
  pts=ev('''()=>paths[0].map(q=>{let a=new DOMPoint(q.x,q.y).matrixTransform(paper.getScreenCTM());return [a.x,a.y]})''')
  p.mouse.move(*pts[0]);p.mouse.down()
  for xy in pts[::8]+pts[-1:]:p.mouse.move(*xy)
  p.mouse.up()
  assert ev('done')
  tap('#guide')
 def answer():
  number=ev("Array.from(document.querySelectorAll('.choice em')).findIndex(el=>el.textContent===letters[target][0])")
  p.tap('#choice'+str(number),force=True)
  tap('#more')
 draw()
 answer()
 draw()
 answer()
 answer()
 print(ev('[mode,state.step,state.stars]'))
 for j in range(2):
  tap('#piece'+str(j));tap('#slot'+str(j))
 tap('#more')
 tap('#pet2')
 tap('#gift0')
 p.fill('#petName','ლილო')
 tap('#back')
 p.reload()
 assert ev("state.names[2]==='ლილო'&&state.level===1&&state.wear.hat==='🎓'")
 tap('#sound')
 tap('#alphabet')
 for game in ['fish','forest']:
  tap('#play-'+game)
  answer()
  tap('#back')
 tap('#play-puzzle')
 p.drag_and_drop('#piece0','#slot0')
 print('drag',ev("$('slot0').disabled"))
 for j in [1,2]:
  tap('#piece'+str(j));tap('#slot'+str(j))
 tap('#more')
 tap('#back')
 ev("Math.random=()=>.9999")
 tap('#play-memory')
 tap('#card0')
 tap('#card1')
 p.wait_for_timeout(1250)
 assert ev("document.querySelectorAll('.turned').length===0")
 for j in [0,3,1,4,2,5]:tap('#card'+str(j))
 tap('#toMap')
 print('pairs ok')
 print('puzzle parts',ev('''()=>{let empty=[];for(let j=0;j<33;j++){
 state.rounds.puzzle=j;play('puzzle');
 let b=document.querySelector('#slot0 text'),r=b.getBoundingClientRect(),box=b.parentNode.getBoundingClientRect();
 if(r.width<box.width*2)empty.push(j)
 }return empty}'''))
 print('errors',errors)
 print('audio',ev("""async()=>{let a=new AudioContext();for(let s of Object.values(data.audio)){let b=Uint8Array.from(atob(s),v=>v.charCodeAt(0));await a.decodeAudioData(b.buffer)}return Object.keys(data.audio).length}"""))
 b.close()

