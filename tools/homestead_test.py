from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True)
 p=b.new_page(viewport={'width':1366,'height':768},has_touch=True)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(Path('index.html').resolve().as_uri())
 ev=p.evaluate
 tap=p.tap
 p.set_default_timeout(3800)
 ev('document.fonts.ready')
 p.screenshot(path='islands.png')
 tap('#ranchBay')
 p.wait_for_function('voice.currentTime>0')
 tap('#sound')
 tap('#barnMenu')
 tap('#build6')
 assert ev("!state.garden.built[6]")
 tap('#fieldClose')
 for i in range(3):
  tap('#bed'+str(i));tap('#bed'+str(i))
 assert ev('state.garden.q===1&&state.stars===3')
 tap('#bed0')
 p.reload()
 tap('#ranchBay')
 assert ev('state.garden.plots[0].phase===1&&state.garden.q===1')
 tap('#sound')
 tap('#bed0')
 tap('#bed0')
 assert ev('state.garden.bag[0]===1')
 tap('#stock3')
 tap('#stock3')
 assert ev('state.garden.q===2&&state.garden.bag[0]===0')
 tap('#askFox')
 for i in range(3):tap('#bed3')
 assert ev('state.garden.q===3')
 for i in range(4):tap('#stock0')
 assert ev('state.garden.q===4&&state.garden.bag[7]===2')
 tap('#seedBag')
 tap('#seed4')
 for i in range(5):tap('#bed4')
 tap('#fruitTree4')
 assert ev('state.garden.q===5')
 tap('#fieldQuest')
 tap('#bunnyა')
 tap('#bunnyბ')
 assert ev('state.garden.q===6')
 tap('#stock1');tap('#stock1')
 assert ev('state.garden.bag[8]===1&&state.garden.q===7')
 ev("""()=>{
 const click=id=>$(id).click();
 const plant=k=>{click('seedBag');click('seed'+k);for(let j=0;j<5;j++)click('bed0')};
 plant(1);plant(1);click('stock2');click('stock2');plant(2);plant(3);plant(5)
 }""")
 assert ev('state.garden.q===0 && state.garden.bag.every((x,i)=>i===0||i===6||x>0)')
 before=ev('state.stars')
 for j in range(11):
  tap('#barnMenu')
  tap('#build'+str(j))
  if j<3:tap('#site'+str(j))
 assert ev('state.stars')==before
 tap('#placed0')
 tap('#cancelPlace')
 assert ev('state.garden.decor[0]===0')
 tap('#placed0')
 tap('#site4')
 assert ev('state.garden.decor[4]===0 && state.garden.decor[0]===undefined')
 tap('#placed4')
 tap('#site0')
 tap('#farmHouse')
 tap('#roof1')
 tap('#pantry')
 tap('#fieldClose')
 tap('#bed6');tap('#bed6');tap('#bed6')
 assert ev('state.garden.plots[6].phase===2')
 tap('#back')
 assert ev('mode==="hub"')
 p.reload()
 tap('#ranchBay')
 tap('#sound')
 assert ev('state.garden.roof===1&&state.garden.decor[2]===2&&state.garden.built[10]')
 for width,height in [(1366,768),(1024,768),(1280,800)]:
  p.set_viewport_size(dict(width=width,height=height))
  print(width,ev("""()=>[...document.querySelectorAll('#ranch button,#farmDock button,#back')].filter(b=>{let r=b.getBoundingClientRect();return !b.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))}).map(b=>b.id)"""))
 ev("""async()=>{
 const ac=new AudioContext();
 for(const [key,s] of Object.entries(data.audio)){
  if(!/^(gardenItem|field|produce|waterPlot|sprout|harvest|pantry|till|yard|putHere|newLand|seedBag|needsStars)/.test(key))continue;
  const buf=Uint8Array.from(atob(s),v=>v.charCodeAt(0));
  await ac.decodeAudioData(buf.buffer)
 }
 await ac.close()
 }""")
 ev("""()=>{
 for(let i=0;i<6;i++){
  let z=state.garden;
  z.seed=[0,1,2,3,6,0][i];
  if(z.plots[i])for(let j=0;j<4 && z.plots[i];j++)$('bed'+i).click();
  for(let j=0;j<3;j++)$('bed'+i).click()
 }
 }""")
 tap('#sound')
 p.wait_for_timeout(900)
 p.screenshot(path='homestead.png')
 print('errors',errors)
 assert not errors
 b.close()

