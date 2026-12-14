from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(channel="chrome",headless=True)
 p=b.new_page(viewport={"width":1280,"height":800},has_touch=True)
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(Path('index.html').resolve().as_uri())
 p.evaluate('document.fonts.ready')
 p.tap('#sound')
 for place,cmd in [('logic',"logicPlay(0,false);[1,2,3,4].forEach(n=>$('tile'+n).click())"),('studio',"studioPlay(0,false);$('swatch0').click()"),('farm',"animalPlay(0,false);$('animalChoice0').click()"),('math',"numbersGame(0,false);$('answer1').click()"),('map',"play('balloon');success()")]:
  p.evaluate(cmd)
  p.wait_for_selector('#cheer:not([hidden]) #toMap .backArrow svg',timeout=4000)
  assert p.evaluate("""()=>{let r=$('toMap').getBoundingClientRect(),s=$('more').getBoundingClientRect();return $('toMap').textContent.includes('უკან') && $('toMap').querySelector('.backScene svg').getBoundingClientRect().width>20 && r.left>0 && r.right<s.left && s.right<innerWidth}""")
  if place=='logic':p.locator('#options').screenshot(path='tools/buttons.png')
  p.tap('#toMap')
  assert p.evaluate('mode')==place
  print(place,'ok')
 assert not errors,errors
 b.close()
