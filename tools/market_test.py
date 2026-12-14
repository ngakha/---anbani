from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as pw:
    browser = pw.chromium.launch(channel='chrome',headless=True)
    p = browser.new_page(viewport={'width':1280,'height':800},has_touch=True)
    errors = []
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.set_default_timeout(3200)
    ev, tap = p.evaluate, p.tap
    p.goto(Path('index.html').resolve().as_uri())
    try:
        tap('#ranchBay'); tap('#sound'); tap('#market')
        tap('#shopLink'); tap('#buy4')
        assert not p.locator('#confirmBuy').count()
        tap('#backToOrders'); tap('#goods7')
        assert ev("$('stock0').classList.contains('cookGuide')")
        tap('#stock0'); tap('#stock0'); tap('#market')
        tap('#goods7'); tap('#deliver')
        assert ev('state.garden.bag[7]===0&&state.garden.market.due===2')
        tap('#pay1'); p.reload(); tap('#sound'); tap('#ranchBay'); tap('#market')
        assert p.is_disabled('#pay1') and ev('state.garden.market.coins===1')
        tap('#pay0'); tap('#shopLink')
        p.screenshot(path='tools/store.png')
        tap('#buy0'); tap('#cancelBuy'); tap('#buy0'); tap('#confirmBuy'); tap('#site0')
        assert ev('state.garden.decor[0]===3&&state.garden.market.coins===0')
        tap('#market'); tap('#shopLink'); tap('#buy0'); tap('#site1')
        assert ev('state.garden.decor[1]===3&&state.garden.market.owned.length===1')
        ev('state.garden.bag.fill(20)')
        p.click('#market')
        p.wait_for_timeout(400)
        p.screenshot(path='market.png')
        tap('#goods0'); tap('#goods4')
        assert p.is_disabled('#deliver')
        tap('#skipOrder'); tap('#skipOrder'); tap('#goods10')
        assert p.is_visible('#ingredient7')
        p.reload(); tap('#sound'); tap('#ranchBay')
        ev('state.garden.bag.fill(20);state.garden.kitchen.made.fill(10)')
        tap('#market')
        ev("""()=>{
          for(let i=0;i<12;i++){
            for(const b of document.querySelectorAll('.goods')){b.click();b.click()}
            $('deliver').click();
            for(const b of document.querySelectorAll('#payments button'))b.click()
            $('nextOrder').click()
          }
        }""")
        assert ev('state.garden.market.orders===13&&state.garden.market.coins===44&&state.garden.market.sold.every(n=>n===1)')
        for w,h in [(1024,768),(1366,768),(1280,720)]:
            p.set_viewport_size({'width':w,'height':h})
            for target in ['#shopLink','#backToOrders','#leaveMarket','#market']:
                p.wait_for_timeout(170)
                assert ev('''()=>[...document.querySelectorAll($('farmPanel').open?'#bazaar button':'#farmDock button')].every(b=>{
                  const r=b.getBoundingClientRect()
                  return r.left>=0 && r.right<=innerWidth && r.top>=0 && r.bottom<=innerHeight
                })'''),(w,target)
                tap(target)
        assert not errors
        print('Market OK')
    finally:
        print(errors,ev('state.garden?.market'))
        p.screenshot(path='tools/mark.png')
        browser.close()
