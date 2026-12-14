from pathlib import Path
import asyncio,sys
sys.path.insert(0,'tools/lib')
import edge_tts
texts={
 'shopCoins':'შეეხე თითოეულ მონეტას და დაითვალე!',
 'shopNext':'მადლობა! კიდევ ერთი შეკვეთა მივიღოთ?',
 'shopFull':'ეს უკვე საკმარისია!',
 'shopSell':'ყველაფერი მზადაა! ახლა კალათას შეეხე!',
 'shopMake':'ეს კერძი სამზარეულოში მოვამზადოთ!',
 'shopDecor':'აირჩიე, რა ვიყიდოთ ფერმისთვის!',
 'shopFew':'კიდევ გვჭირდება მონეტები. მოდი, ახალი შეკვეთა ავიღოთ!',
 'shopBuy':'გინდა, ვიყიდოთ? დააჭირე მწვანე ღილაკს!',
 'shopPlace':'ეს უკვე შენია! დააჭირე პლუსს და ფერმა გაალამაზე!',
 'shopHay':'მატყლი გვჭირდება! აჭამე ცხვარს და გაკრიჭე!',
 'shopReady':'შეკვეთა მზადაა. დაბრუნდი ბაზარში!',
 'shopMore':'კიდევ შევაგროვოთ მოსავალი!',
 'shopFlower':'ყვავილები','shopWheel':'ქარის სათამაშო','shopLight':'ფარანი','shopSwing':'საქანელა','shopFountain':'შადრევანი','shopHive':'სკა'
}
for i,s in enumerate(['გამარჯობა! ერთი კვერცხი მინდა!', 'ორი სტაფილო და ერთი ვაშლი მინდა!', 'ერთი ბოთლი რძე მომეცი, გთხოვ!', 'ერთ ომლეტს ვიყიდი!', 'ერთი საზამთრო და ორი მარწყვი მინდა!', 'ორი ყვავილი მინდა!', 'ერთი ბოსტნეულის სუპი მინდა!', 'ორი პომიდორი და ერთი სტაფილო მინდა!', 'ერთ მარწყვის კოქტეილს ვიყიდი!', 'ერთი მრგვალი გორგალი მატყლი მინდა!', 'ერთი ატამი და ერთი ვაშლი მომეცი, გთხოვ!', 'ერთი ხილის სალათა მინდა!']):
 texts['order'+str(i)]=s
root=Path('audio')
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
