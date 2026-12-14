from pathlib import Path
from playwright.sync_api import sync_playwright
import hashlib, json, sys
root=Path(__file__).resolve().parent
url=(Path(sys.argv[1]) if len(sys.argv)>1 else root/'dist/Funji.html').resolve().as_uri()
source=(root.parent/'index.html').read_bytes().replace(b'\r\n',b'\n')
new=source.replace(b'<body ',b'<body data-build="second" ',1)
def blobid(raw):return hashlib.sha1(b'blob %d\0'%len(raw)+raw).hexdigest()
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',headless=True)
 ctx=b.new_context(has_touch=True)
 ctx.add_init_script("""const originalTimer=window.setInterval.bind(window);window.setInterval=(f,ms,...args)=>originalTimer(f,ms===600000?1500:ms,...args)""")
 p=ctx.new_page()
 errors=[]
 p.on('pageerror',lambda e:errors.append(str(e)))
 p.set_default_timeout(12000)
 def start():
  p.goto(url,wait_until='commit')
  p.wait_for_selector('#ranchBay')
  assert p.url==url
  print('build',p.evaluate("document.body.dataset.build || 'bundle'"))
 def version():return p.evaluate("document.body.dataset.build || 'bundle'")
 def stars():return p.evaluate("state.stars")
 ctx.set_offline(True)
 start()
 p.tap('#sound')
 p.tap('#ranchBay')
 p.tap('#bed0')
 p.evaluate("state.stars=37;save()")
 ctx.set_offline(False)
 with p.expect_response(lambda r:'api.github.com/repos/' in r.url) as live:
  start()
 print('GitHub',live.value.status)
 assert stars()==37 and p.evaluate('state.garden.plots[0].phase===-1')
 def intercept(route):
  if 'contents/' in route.request.url:
   route.fulfill(status=200,content_type='application/json',body=json.dumps({'sha':blobid(new),'size':len(new)}),headers={'Access-Control-Allow-Origin':'*'})
  else:
   route.fulfill(status=200,body=(new if valid else new[:-1]+b'?'),headers={'Access-Control-Allow-Origin':'*'})
 ctx.route('https://api.github.com/**',intercept)
 valid=False
 start()
 assert version()=='bundle'
 p.get_by_text('განახლება ხელმისაწვდომია').wait_for(timeout=5000)
 assert stars()==37
 valid=True
 start()
 assert version()=='second' and stars()==37
 ctx.unroute('https://api.github.com/**')
 ctx.set_offline(True)
 start()
 assert version()=='second' and stars()==37 and p.evaluate('state.garden.plots[0].phase===-1')
 assert not errors,errors
 print('Update, offline and saved game checks passed')
 b.close()
