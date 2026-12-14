from pathlib import Path
s=Path('tools/voice.py').read_text(encoding='utf-8-sig')
exec(s.replace("sem=asyncio.Semaphore(3)", """texts.update(balloon='გახეთქე ბუშტი ამ ასოთი!',fish='დაიჭირე თევზი ამ ასოთი!',forest='გაანათე ტყე და იპოვე ეს ასო!',memory='გადმოაბრუნე ბარათები და იპოვე წყვილები!',train='ჩასვი ასოები ვაგონებში!',puzzle='ააწყვე ასო! შეეხე ნაწილს, მერე კი მის ადგილს.',room='აირჩიე მეგობარი! ვარსკვლავებით ახალ საჩუქრებს გახსნი!',map='სად ვითამაშოთ? აირჩიე თამაში!',yum='მმმ, რა გემრიელია!',gift='საჩუქარი გახსენი!',rest='ყოჩაღ! ახლა ცოტა დავისვენოთ!',retry='კიდევ სცადე! შენ გამოგივა!',startLesson='მოდი, ერთად ვისწავლოთ!')
for j,row in enumerate(lines):
 l,n,w,e=row.split()
 texts['find'+str(j)]=f'იპოვე ასო {n}!'
 texts['ask'+str(j)]=f'{w}. რომელი ასოთი იწყება სიტყვა {w}?'
for j,w in enumerate('ია მზე ბუ ხე ჩაი გემი ნავი სოკო კატა დათვი თევზი ვაშლი'.split()):texts['word'+str(j)]=w+'!'
sem=asyncio.Semaphore(3)"""))
