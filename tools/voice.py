import sys,asyncio,pathlib,random
sys.path.insert(0,'tools/lib')
import edge_tts
root=pathlib.Path('audio')
lines=pathlib.Path('src/letters.txt').read_text(encoding='utf-8-sig').splitlines()
texts={str(i):f'{name}! {letter}, როგორც {word}.' for i,(letter,name,word,emoji) in enumerate(x.split() for x in lines)}
texts.update(start='გამარჯობა! მე ფუნჯი ვარ. დავხატოთ ასო ა! დაადე თითი მწვანე წერტილს და გაჰყევი ხაზს.', guide='დაიწყე მწვანე წერტილიდან. გაჰყევი ხაზს!',again='მოდი, კიდევ ერთხელ ვცადოთ!', win0='ყოჩაღ! მშვენივრად გამოგივიდა!',win1='რა ლამაზია! აი, შენი ვარსკვლავი!',win2='ბრავო! კიდევ ერთი ასო ისწავლე!', win3='შესანიშნავია! რა კარგად ხატავ!',end='ყოჩაღ! შენ მთელი ანბანი გააფერადე!', choose='რომელი ასო დავხატოთ?', next='ახლა აქედან გააგრძელე!',free='ახლა შენ თვითონ გააფერადე!')
sem=asyncio.Semaphore(3)
async def make(k,v):
    async with sem:
        p=root/(k+'.mp3')
        if p.exists() and p.stat().st_size>3000:return
        for attempt in range(5):
            try:
                await edge_tts.Communicate(v,'ka-GE-EkaNeural',rate='-9%',pitch='+12Hz').save(str(p))
                print(k,p.stat().st_size,flush=True)
                return
            except Exception as e:
                print(k,str(e)[:65],flush=True)
                await asyncio.sleep(1+attempt*3)
async def run():
    await asyncio.gather(*(make(k,v) for k,v in texts.items()))
asyncio.run(run())
