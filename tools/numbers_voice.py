from pathlib import Path
import sys, asyncio
sys.path.insert(0,'tools/lib')
import edge_tts
texts={'worlds':'რომელ კუნძულზე წავიდეთ?', 'numbers':'მოდი, ერთად დავთვალოთ!', 'chicks':'შეეხე თითოეულ წიწილას. რამდენი წიწილაა?', 'larger':'სად უფრო მეტი ვაშლია?', 'smaller':'სად უფრო ნაკლები ვაშლია?', 'chooseNum':'ახლა იპოვე ეს რიცხვი!', 'hintCount':'შეეხე წიწილებს სათითაოდ!', 'checkAgain':'კიდევ ერთხელ დავთვალოთ!', 'fiveDone':'ყოჩაღ! უკვე ხუთამდე დავთვალეთ!', 'tenDone':'ყოჩაღ! ათამდე დავთვალეთ! მოდი, ცოტა დავისვენოთ!'}
for j,name in enumerate('ერთი ორი სამი ოთხი ხუთი ექვსი შვიდი რვა ცხრა ათი'.split(),1):
    texts[f'num{j}']=name+'!'
    texts[f'feed{j}']=f'აჭამე ბაჭიას {name} სტაფილო!'
root=Path('audio')
exec('sem='+Path('tools/voice.py').read_text(encoding='utf-8-sig').split('sem=',1)[1])
