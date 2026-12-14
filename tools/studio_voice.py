from pathlib import Path
import sys, asyncio
sys.path.insert(0,'tools/lib')
import edge_tts
texts={'studio':'მოდი, ფერები და ფორმები გავიცნოთ!', 'fit':'ჩასვი ფიგურები თავიანთ ადგილებზე!', 'pattern':'რომელი ფიგურა აკლია? გააგრძელე რიგი!', 'twoPaints':'აირჩიე ორი სხვადასხვა საღებავი!', 'otherPaint':'ახლა სხვა ფერიც აირჩიე!', 'studioEnd':'ყოჩაღ! ყველა ფერი და ფორმა გავიცანით! მოდი, ცოტა დავისვენოთ!'}
for j,c in enumerate('წითელი ყვითელი ლურჯი ნარინჯისფერი მწვანე იისფერი'.split()):
    texts[f'colour{j}']=c+'!'
    texts[f'look{j}']=f'იპოვე {c}!'
    if j>2:texts[f'mix{j}']=f'რომელი ორი საღებავი უნდა ავურიოთ, რომ მივიღოთ {c}?'
for j,c in enumerate('წრე სამკუთხედი კვადრატი მართკუთხედი ოვალი ვარსკვლავი'.split()):
    texts[f'figure{j}']=c+'!'
root=Path('audio')
exec('sem='+Path('tools/voice.py').read_text(encoding='utf-8-sig').split('sem=',1)[1])
