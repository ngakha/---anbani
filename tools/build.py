from pathlib import Path
from base64 import b64encode
import json
def read(f):return Path('src',f).read_text(encoding='utf-8-sig').strip()
def enc(f):return b64encode(f.read_bytes()).decode()
rows=read('letters.txt').splitlines()
paths=read('paths.txt').splitlines()
assert len(rows)==len(paths)==33
data=dict(credits=read('animal-credits.txt'),letters=[[*r.split(),p] for r,p in zip(rows,paths)],audio={f.stem:enc(f) for f in Path('audio').glob('*.mp3') if f.stem!='test'})
html=read('index.html')
for k,v in dict(css=read('style.css')+'\n'+read('world.css')+'\n'+read('islands.css')+'\n'+read('studio.css')+'\n'+read('animals.css')+'\n'+read('logic.css')+'\n'+read('practice.css')+'\n'+read('homestead.css')+'\n'+read('kitchen.css')+'\n'+read('market.css'),bg=read('meadow.svg'),fox=read('fox.svg'),font=enc(Path('src/round.woff2')),data=json.dumps(data,ensure_ascii=False),js=read('app.js')+'\n'+read('art.js')+'\n'+read('world.js')+'\n'+read('studio.js')+'\n'+read('animals.js')+'\n'+read('islands.js')+'\n'+read('logic.js')+'\n'+read('practice.js')+'\n'+read('orchard.js')+'\n'+read('kitchen.js')+'\n'+read('market.js')+'\n'+read('homestead.js')+'\n'+read('routes.js')+'\n'+read('music.js'),theme=enc(Path('src/island.mp3'))).items():
    html=html.replace('@@'+k+'@@',v)
import sys
output = Path(sys.argv[1]) if len(sys.argv)>1 else Path('index.html')
output.write_text(html+'\n<!--\n'+read('OFL.txt')+'\n-->',encoding='utf8')


