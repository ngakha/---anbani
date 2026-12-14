from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(channel="chrome",headless=True)
 p=b.new_page(viewport={"width":1366,"height":768},has_touch=True)
 p.on('pageerror',lambda e:print('ERROR',e))
 p.goto(Path('index.html').resolve().as_uri())
 p.evaluate('document.fonts.ready')
 p.click('#alphabet')
 p.click('#play-trace')
 p.click('#word')
 p.wait_for_timeout(400)
 print('audio',p.evaluate('[voice.duration,voice.currentTime]'))
 p.click('#sound')
 c=p.context.new_cdp_session(p)
 for touch in [False,True]:
  pts=p.evaluate('''()=>paths[0].map(q=>{let a=new DOMPoint(q.x,q.y).matrixTransform(paper.getScreenCTM());return [a.x,a.y]})''')
  for seq in [pts[:len(pts)//2],pts[len(pts)//2-1:]]:
   for j,(x,y) in enumerate(seq[::5]+seq[-1:]):
    if touch:c.send("Input.dispatchTouchEvent",dict(type='touchMove' if j else 'touchStart',touchPoints=[dict(x=x,y=y)]))
    else:
     p.mouse.move(x,y)
     if not j:p.mouse.down()
   if touch:c.send("Input.dispatchTouchEvent",dict(type='touchEnd',touchPoints=[]))
   else:p.mouse.up()
   print(touch,p.evaluate('[pos,done]'))
  p.screenshot(path='tools/complete.png')
  p.click('#reset')
 p.click('#paint')
 p.click('aside button:nth-child(4)')
 p.mouse.move(600,300)
 p.mouse.down()
 p.mouse.move(820,300,steps=12)
 p.mouse.up()
 print('paint',p.evaluate('[color,hits.filter(h=>h.hit).length]'))
 p.click('#grid')
 p.click('#all button:nth-child(4)')
 print('grid',p.evaluate('i'))
 p.set_viewport_size(dict(width=1024,height=768))
 p.click('#trace')
 p.screenshot(path='tools/small.png')
 print('failures',p.evaluate("""()=>{
 paper.setPointerCapture=()=>{};
 const errors=[];
 for(free of [false,true])for(let j=0;j<33;j++){
 go(j,false);
 for(let a of paths){
 const send=(type,q)=>{const p=new DOMPoint(q.x,q.y).matrixTransform(paper.getScreenCTM());paper.dispatchEvent(new PointerEvent('pointer'+type,{pointerId:1,clientX:p.x,clientY:p.y}))};
 send('down',a[0]);for(let n=3;n<a.length;n+=3)send('move',a[n]);send('move',a.at(-1));send('up',a.at(-1))
 }
 if(!done)errors.push([free,j,pos,part,paths[part].length]);
 }
 return errors;
 }"""))
 p.reload()
 print('stars',p.evaluate('won.size'))
 b.close()
