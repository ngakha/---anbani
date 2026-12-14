"""Island Hop, original 32-bar loop."""
import numpy as np, soundfile as sf, subprocess
from scipy.signal import butter,sosfilt
from pathlib import Path
R=44100
beat=60/112
rng=np.random.default_rng(632)
N=round(128*beat*R)
out=np.zeros((N,2))
sin=np.sin
exp=np.exp
def sound(start,pitch,kind,amp,pan=0,d=.6):
    t=np.arange(int(R*d))/R
    p=2*np.pi*440*2**((pitch-69)/12)*t
    def noise(hz,typ='highpass'):
        return sosfilt(butter(2,hz,typ,fs=R,output='sos'),rng.normal(size=len(t)))
    if kind=='wood':
        x=(sin(p)+.19*sin(3.99*p)*exp(-23*t)+.11*sin(2*p)*exp(-9*t)+.045*noise(2200)*exp(-95*t))*exp(-5*t)
    elif kind=='celesta':
        x=(sin(p)+.26*sin(2.008*p)*exp(-4*t)+.09*sin(3.05*p))*exp(-3.7*t)
    elif kind=='flute':
        x=(sin(p-1.2*(1-exp(-52*t))+.19*sin(34*t))+.11*sin(2*p)+.08*sin(3*p)+.024*noise(3200,'lowpass'))*(1-exp(-60*t))*exp(-1.7*t)*np.minimum(1,(d-t)/.08)
    elif kind=='uke':
        x=(sin(p)+.46*sin(2.002*p+.12)+.29*sin(3.005*p)+.16*sin(4.01*p)+.072*noise(1600)*exp(-60*t))*exp(-8.4*t)
    elif kind=='bass':
        x=(sin(p)+.42*sin(2*p)+.14*sin(3*p))*exp(-5*t)
    elif kind=='kick':
        x=sin(2*np.pi*(66*t+2.15*(1-exp(-42*t))))*exp(-13*t)
    elif kind=='tap':
        x=(sin(p)+.5*sin(1.56*p)+.48*noise(3100,'lowpass'))*exp(-47*t)
    elif kind=='shake':
        x=noise(6900)*exp(-35*t)*(1-exp(-300*t))
    x*=np.minimum(1,t/.003)*np.minimum(1,(d-t)/.024)*amp
    j=int(start*R)%N
    y=x[:,None]*np.sqrt([[1-pan,1+pan]])
    n=min(N-j,len(x))
    out[j:j+n]+=y[:n]
    if n<len(x):out[:len(x)-n]+=y[n:]
chords={'C':(36,[60,64,67,72]),'G':(43,[59,62,67,71]),'F':(41,[60,65,69,72]),'A':(45,[60,64,69,72]),'D':(38,[62,65,69,74]),'E':(40,[59,64,67,71])}
A=['E G G- A G E-','D G G- B- G-','A c c- A G F-','E- G- C---','E G c- c B A-','G E E- G E C-','D F A- G F D-','G--- - - C D']
B=['E G G- A G E-','D G d- B- G-','A c c- d c A-','G- E- C- - G','A A c- e- c-','B G G- E- G-','F A d- B A G-','c--- - - G A']
C=['c- A- A G F-','G E G- c---','D F A- A G F-','G- B- d- - -','c- A- e d c-','B G E- G---','A F D- F A c-','B- G- - - C D']
D=['E G G- A G E-','D G G- B- G-','A c c- A G F-','E- G- C- - G','A c e- d c A-','G E G- c- E-','F A d- B A G-','c--- - G C D']
for bar,(ch,phrase) in enumerate(zip('CGFCAFDGCGFCAEGC'+'FCDGAEDGCGFCFCGC',A+B+C+D)):
    # Chords follow each phrase's accents.
    if bar in (4,5,14,21,28,29):ch={4:'A',5:'C',14:'G',21:'E',28:'F',29:'C'}[bar]
    root,tones=chords[ch]
    def at(s):return (bar*4+s/2+(.065 if s%2 else 0))*beat
    light=16<=bar<20 or bar==31
    for h in [0,4]:
        sound(at(h),root if h==0 else root+(7 if root<41 else -5),'bass',.38 if h==0 else .28,0,.48)
        if not light:sound(at(h),0,'kick',.27,0,.34)
    for h in ([2,6] if light else [0,2,5,6]):
        for j,p in enumerate(tones):
            sound(at(h)+j*.012,p,'uke',(.087 if h in (2,6) else .05)*rng.uniform(.86,1.12),-.45,.39)
    for h in range(8):
        if not light:sound(at(h),0,'shake',.034 if h%2 else .015,.5,.13)
        if h in [2,6] and not light:sound(at(h),72,'tap',.1,.25,.13)
    notes=phrase.replace(' ','')
    assert len(notes)==8,notes
    for h,n in enumerate(notes):
        if n=='-':continue
        pitch=dict(zip('CDEFGABcde',[60,62,64,65,67,69,71,72,74,76]))[n]
        span=1
        while h+span<8 and notes[h+span]=='-':span+=1
        flute=8<=bar<16 or 20<=bar<24
        sound(at(h),pitch,'flute' if flute else 'wood',(.235 if flute else .35)*(.86 if h%2 else 1),.12,.22*span if flute else .85)
        if (h==0 or span>=2) and not light:sound(at(h)+.009,pitch+12,'celesta',.075,-.18,1)
    if bar%4==3:
        for j,p in enumerate(tones[:3]):sound(at(4+j),p+12,'celesta',.09,.57,.85)
for delay,g in [(.081,.063),(.128,.047),(.268,.054),(.399,.025)]:
    out+=np.roll(out[:,::-1],round(delay*R),axis=0)*g
out=np.tanh(out*1.18)*.87
sf.write('tools/island.wav',out,R)
subprocess.run(['ffmpeg','-loglevel','error','-y','-i','tools/island.wav','-b:a','160k','-metadata','title=Island Hop','src/island.mp3'],check=True)
