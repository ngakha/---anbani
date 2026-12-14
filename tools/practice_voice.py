from pathlib import Path
import asyncio,sys
sys.path.insert(0,'tools/lib')
import edge_tts
texts={
 'practiceStart':'ვითამაშოთ ერთად! შეაგროვე ხუთი ვარსკვლავი!',
 'practiceEnd':'ყოჩაღ! ხუთივე ვარსკვლავი შეაგროვე. ახლა ცოტა დავისვენოთ!',
 'practiceNumber':'რამდენი ვაშლია? შეეხე ვაშლებს და დათვალე!',
 'practiceHint':'დააკვირდი სურათს და კიდევ სცადე!',
 'practiceMatch':'იპოვე ასეთივე ფორმა!',
 'practicePicture':'შეხედე ასოს და იპოვე მისი წყვილი!'
}
for j,n in enumerate('წრე სამკუთხედი კვადრატი მართკუთხედი ოვალი ვარსკვლავი'.split()):
    texts[f'pickShape{j}']=f'იპოვე {n}!'
root=Path('audio')
exec('sem='+Path('tools/voice.py').read_text(encoding='utf-8-sig').split('sem=',1)[1])
