import json,numpy as np,soundfile as sf
from scipy.signal import butter,sosfilt,resample_poly
r=48000;ST=json.load(open('story.json'));K=ST['tempo'];D=ST['duration'];N=int(D/K*r);v=np.zeros(N);fx=np.zeros(N);mu=np.zeros(N);rg=np.random.default_rng(3)
def put(b,x,t,g=1):
    i=int(t/K*r)
    if i>=N:return
    x=x[:N-i];b[i:i+len(x)]+=x*g
def vo(n,t,g=1,deep=1):
    y,_=sf.read(f'vo/{n}.wav');y=resample_poly(y,2,1);y/=abs(y).max();put(v,y,t,g*.8)
for l in ST['lines']:vo(l['id'],l['at'])
f=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=r,output='sos'),x)
no=lambda d:rg.standard_normal(int(d*r));T=lambda d:np.arange(int(d*r))/r
# huss: the user's sound effect, one quick 'huss huss huss' per entry in trips
for k,t0 in enumerate(ST['trips']):
    y,_=sf.read(f'sfx/huss{k%2}.wav');put(v,y,t0-.026,.85)
def boom(t,g=1):
    x=T(1.0);put(fx,np.sin(2*np.pi*(45*x+60*(1-np.exp(-x*14))/14*2))*np.exp(-x*5),t,.8*g);put(fx,f(no(1),300,6000)*np.exp(-x*9),t,.55*g)
    for q in(1310,2170,3390):put(fx,np.sin(2*np.pi*q*x)*np.exp(-x*11),t,.09*g)
def engine(t,d,f0=70,f1=95,g=.12):
    d/=K;x=T(d);p=np.cumsum(np.linspace(f0,f1,len(x)))/r;y=np.tanh(2*np.sin(2*np.pi*p)+np.sin(4*np.pi*p+.4)+.6*np.sin(np.pi*p));e=np.minimum(1,np.minimum(x/.12,(d-x)/.12));put(fx,f(y,60,1400)*e,t,g)
def skid(t,d,g=.16):
    d/=K;x=T(d);p=np.cumsum(1050+70*np.sin(x*31)+40*np.sin(x*57))/r;y=np.sign(np.sin(2*np.pi*p))*.5+f(no(d),900,2600);e=np.minimum(1,np.minimum(x/.06,(d-x)/.1));put(fx,f(y,800,4500)*e,t,g)
# ---- SOUND CUES: times in story seconds (same clock as story.json), retime to match your shots ----
A={l['id']:l['at']-.08 for l in ST['lines']}
def ding(t,f0=1200,g=.25):
    x=T(.5);put(fx,(np.sin(2*np.pi*f0*x)+.5*np.sin(2*np.pi*f0*2.01*x))*np.exp(-x*9),t,g)
def roar(t,d,g=.5,up=0):
    d/=K;x=T(d);e=np.minimum(1,np.minimum(x/.1,(d-x)/.25));put(fx,f(no(d)[:len(x)],50,900)*e*(1+up*x/d),t,g);p=np.cumsum(np.linspace(45,45+60*up,len(x)))/r;put(fx,np.tanh(3*np.sin(2*np.pi*p))*e,t,g*.35)
def steps(a,b):
    while a<b:put(fx,f(no(.07),120,900)*np.exp(-T(.07)*50),a,.5);a+=np.pi/17
engine(0,4.1,60,75,.06)
for q,h in((.6,900),(.8,1100),(1.0,1400)):ding(q,h,.16)
engine(A['b1'],1.65,80,100);engine(A['b2'],1.8,95,125,.15);engine(A['b3'],1.95,120,190,.17);skid(A['b3']+.3,.8)
for m,q in((330,0),(262,.3)):
    x=T(.4);put(fx,np.tanh(1.5*np.sin(2*np.pi*m*x))*np.exp(-x*5),A['c1']+.75+q,.16)
x=T(.4);put(fx,np.sign(np.sin(2*np.pi*np.cumsum(90+160*x)/r))*.4*np.minimum(1,(.4-x)/.1),A['c2']+.1,.18)
steps(A['c3'],A['d1']);engine(A['c3']+.6,3.4,150,165,.035)
for q in np.arange(.45,1.35,.075):
    x=T(.03);put(fx,np.sin(2*np.pi*1500*x)*np.exp(-x*120),A['d1']+q,.3)
boom(A['d1']+1.35,.7);ding(A['d1']+1.36,880,.3)
engine(A['d2']+.45,.55,40,60,.2);roar(A['d2']+1.02,1.6,.55)
roar(A['g1'],2.4,.34,.6)
for q in(.45,1.1,1.7):
    x=T(.2);put(fx,np.sin(2*np.pi*(350*x+900*x*x))*np.exp(-x*8),A['g1']+q,.5);boom(A['g1']+q,.35)
skid(A['g2'],.8,.22);x=T(.7);put(fx,np.sin(2*np.pi*np.cumsum(1600-1900*x)/r)*.4*np.exp(-x*3),A['g2']-.1,.3)
roar(A['g3'],2.3,.4,1.5)
x=T(.5);put(fx,f(no(.5),1500,7000)*np.exp(-x*7),A['e1'],.35)
x=T(.8);put(fx,np.sin(2*np.pi*np.cumsum(900-850*x)/r)*np.exp(-x*2.5),A['i1']+.95,.28)
steps(A['i2'],A['j1'])
ding(A['j1']+.85,880,.3);boom(A['j1']+.85,.6);roar(A['j1']+2.0,2.4,.6,1.5);boom(A['j1']+2.0,.8)
b=K*60/140
# music: original bouncy loop, 140 bpm
b=K*60/140;notes=[45,45,48,45,50,48,43,43];hz=lambda m:440*2**((m-69)/12)
def on(t):return not(A['c1']-.05<t<A['c2']+1.6 or A['d1']+.45<t<A['d2']+1.0 or A['e1']<t<A['i2']-.05 or A['j1']+.85<t<A['j1']+1.95)
i=0
while i*b/2<D:
    t=i*b/2;i+=1
    if not on(t):continue
    m=notes[((i-1)//2)%8]+(0 if i%2 else 12);x=T(b*.42/K);put(mu,np.tanh(2.2*np.sin(2*np.pi*hz(m-12)*x))*np.exp(-x*6),t,.34)
    if i%2:
        x=T(.25);put(mu,np.sin(2*np.pi*(48*x+7*(1-np.exp(-x*30))))*np.exp(-x*13),t,.6)
    else:put(mu,sosfilt(butter(2,7000,'high',fs=r,output='sos'),no(.05))*np.exp(-T(.05)*70),t,.25)
    if (i-1)%4==2:put(mu,f(no(.14),900,5000)*np.exp(-T(.14)*28),t,.4)
    if (i-1)%8 in(0,3,6):
        mel=[69,72,74,76,74,72,67,69][((i-1)//3)%8];x=T(.22);put(mu,(np.sin(2*np.pi*hz(mel)*x)+.35*np.sin(6*np.pi*hz(mel)*x))*np.exp(-x*14),t,.2)
from master import master
# birds only play outdoors in the town: set 0 where they shouldn't be heard (space, indoors)
out=np.ones(N);out[int(A['d2']/K*r):]=0;out[int(A['g2']/K*r):int(A['g3']/K*r)]=1
y=master(v,fx,mu,r,out);sf.write('mix.wav',y,r)
