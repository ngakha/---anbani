from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True)
 p=b.new_page(viewport={'width':1280,'height':800},has_touch=True)
 errors=[]
 p.on("pageerror",lambda e:errors.append(str(e)))
 p.goto(Path('index.html').resolve().as_uri())
 ev=p.evaluate
 ev('document.fonts.ready')
 tap=p.tap
 p.set_default_timeout(5500)
 tap('#sound')
 tap('#numbers')
 tap('#chicks')
 tap('#result button:not(#answer1)')
 tap('#answer1')
 tap('#toMap')
 tap('#back')
 tap('#sailor')
 assert ev("record.pending==='number-1' && record.topics['number-1'].strength===0")
 tap('#tray button:not(#pickPractice1)')
 tap('#pickPractice1')
 p.wait_for_function('!finished && record.used.length===1')
 p.reload()
 tap('#sound')
 tap('#sailor')
 assert ev("record.used.length===1 && record.pending!=='number-1'")
 for j in range(1,5):
  p.wait_for_function('!finished')
  n=ev("record.pending.split('-')[1]")
  if j==3:assert ev("record.pending==='number-1'")
  tap('#pickPractice'+n)
 tap('#toMap')
 assert ev("mode==='hub' && state.stars===6 && record.used.length===0")
 for w,h in [(1280,800),(1024,768),(1366,768)]:
  p.set_viewport_size({'width':w,'height':h})
  for k,n in [('letter',32),('shape',3),('animal',5),('number',10),('colour',2),('shadow',1)]:
   ev("record.pending='"+k+"-"+str(n)+"';practice()")
   if w==1280:p.screenshot(path='tools/ex_'+k+'.png')
   assert ev("""()=>[...document.querySelectorAll('#artPanel button')].every(b=>{const r=b.getBoundingClientRect();return r.top>0 && r.left>0 && r.right<innerWidth && r.bottom<innerHeight})""")
   tap('#pickPractice'+str(n))
   assert ev('finished')
 assert not errors,errors
 print('review passed')
 b.close()
