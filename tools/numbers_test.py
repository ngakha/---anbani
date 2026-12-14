from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True)
 p=b.new_page(viewport={'width':1280,'height':800},has_touch=True)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_default_timeout(4500)
 p.goto(Path('index.html').resolve().as_uri())
 ev=p.evaluate
 ev('document.fonts.ready')
 p.screenshot(path='islands.png')
 p.tap('#numbers')
 p.tap('#countLesson')
 p.tap('#chick0')
 ev("document.querySelector('#chick0').click()")
 assert ev("document.querySelector('#chick0').disabled && document.querySelectorAll('#chick0 b').length===1")
 p.tap('#result button:not(#answer1)')
 assert ev('state.stars===0')
 p.tap('#answer1')
 p.tap('#more')
 p.tap('#food0')
 p.tap('#more')
 p.tap('#pile2')
 p.tap('#toMap')
 p.reload()
 p.tap('#numbers')
 p.tap('#countLesson')
 assert ev('state.stars===3&&state.numberLevel===2&&state.numberStep===0')
 p.tap('#sound')
 for width,height in [(1366,768),(1024,768),(1280,800)]:
  p.set_viewport_size({'width':width,'height':height})
  ev("""()=>{
   const verify=(x,s)=>{if(!x)throw Error(s)};
   for(let n=1;n<=10;n++){
    state.numberLevel=n;
    for(let j=0;j<3;j++){
     numbersGame(j,true);
     const a=document.querySelectorAll('#mathPanel button');
     for(let b of a){
      let r=b.getBoundingClientRect();
      verify(r.top>0 && r.bottom<innerHeight && r.left>=0 && r.right<=innerWidth,'offscreen '+mode+n);
     }
     if(j===0){
      for(let k=0;k<n;k++)$('chick'+k).click();
      $('answer'+n).click()
     }else if(j===1){
      for(let k=0;k<n;k++)$('food'+k).click()
     }else{
      let piles=Array.from(a).sort((x,y)=>Number(x.textContent)-Number(y.textContent));
      piles[state.rounds.compare%2===0?1:0].click()
     }
     verify(finished,'unfinished '+mode+n);
     verify(state.numberStep===(j+1)%3,'progress')
    }
   }
   verify(state.numberLevel===1,'restart')
  }""")
  print('30 activities passed',width)
 p.tap('#more')
 p.tap('#alphabet')
 p.tap('#back')
 p.tap('#house')
 p.tap('#back')
 assert ev('mode==="hub"')
 assert not errors,errors
 b.close()

