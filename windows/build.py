from pathlib import Path
import os, subprocess, hashlib, base64, sys
root=Path(__file__).resolve().parent
dist=root/'dist'
dist.mkdir(exist_ok=True)
raw=(root.parent/'index.html').read_bytes().replace(b'\r\n',b'\n')
sha=hashlib.sha1(b'blob %d\0'%len(raw)+raw).hexdigest()
html=(root/'start.html').read_text(encoding='utf-8-sig')
(dist/'Funji.html').write_bytes(html.replace('@@id@@',sha).replace('@@game@@',base64.b64encode(raw).decode()).encode())
print('Embedded index.html',sha,flush=True)
compiler=Path(sys.argv[1]).resolve() if len(sys.argv)>1 else 'makensis.exe'
if compiler.parent.joinpath('Stubs').is_dir():
    os.environ['NSISDIR']=str(compiler.parent)
test='--test' in sys.argv
flags=['/DTEST_INSTALL','/DOUTPUT=dist\\Test-Setup.exe'] if test else ['/DOUTPUT=Funji-Setup.exe']
subprocess.run([str(compiler),'/V2',*flags,'setup.nsi'],cwd=root,check=True)
