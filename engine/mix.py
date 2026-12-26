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
DN=.95
def thud(t,g=.8):
    x=T(.45);put(fx,np.sin(2*np.pi*(38*x+30*(1-np.exp(-x*22))/22*3))*np.exp(-x*8),t,g);put(fx,f(no(.12),80,700)*np.exp(-T(.12)*30),t,g*.5)
def crack(t,g=.7,n=7):
    q=np.random.default_rng(int(t*100))
    for k in range(n):
        d=.05+q.random()*.06;x=T(d);put(fx,f(q.standard_normal(len(x)),500+q.random()*900,3800+q.random()*2500)*np.exp(-x*55),t+k*.045*(1+q.random()),g*(1-k/n*.6))
        x=T(.09);put(fx,np.sin(2*np.pi*(260+q.random()*420)*x)*np.exp(-x*40),t+k*.05,g*.35)
def boing(t,g=.35,f0=130,d=.9):
    x=T(d);p=np.cumsum(f0*(1+1.6*x/d)*(1+.35*np.sin(2*np.pi*9*x)*np.exp(-x*3)))/r;put(fx,(np.sin(2*np.pi*p)+.4*np.sin(4*np.pi*p))*np.exp(-x*2.2)*np.minimum(1,(d-x)/.1),t,g)
def slide(t,d,a,z,g=.25):
    d/=K;x=T(d);put(fx,np.sin(2*np.pi*np.cumsum(np.linspace(a,z,len(x)))/r)*np.minimum(1,np.minimum(x/.03,(d-x)/.08)),t,g)
def squeak(t,g=.12):
    x=T(.12);put(fx,np.sin(2*np.pi*np.cumsum(900+700*np.sin(np.pi*x/.12))/r)*np.sin(np.pi*x/.12),t,g)
def walk(t,n,dt,g=.45):
    for k in range(n):thud(t+k*dt,g)
def patter(t,e,g=.12):
    q=np.random.default_rng(5)
    while t<e:x=T(.03);put(fx,np.sin(2*np.pi*(500+q.random()*700)*x)*np.exp(-x*130),t,g*(.6+q.random()));t+=.045+q.random()*.03
def ding(t,f0=1200,g=.25):
    x=T(.5);put(fx,(np.sin(2*np.pi*f0*x)+.5*np.sin(2*np.pi*f0*2.01*x))*np.exp(-x*9),t,g)
def tada(t,g=.13):
    for m,q,d in((60,0,.14),(64,0,.14),(67,0,.14),(60,.2,.6),(64,.2,.6),(67,.2,.6),(72,.2,.6)):
        x=T(d);h=440*2**((m-69)/12);put(fx,np.tanh(2*np.sin(2*np.pi*h*x)+np.sin(4*np.pi*h*x))*np.minimum(1,np.minimum(x/.01,(d-x)/.08)),t+q,g)
walk(0,4,np.pi/8,.4);patter(A['a1']+1.1,A['a1']+2.1);thud(A['a2']+.95,1.0);ding(A['a2']+.97,520,.18)
for q in('b1','b2','b3'):walk(A[q],3,np.pi/15,.4);squeak(A[q]+.12);squeak(A[q]+.32)
h=A['b1']+DN;crack(h);thud(h+.05,1.0);thud(h+.27,.9);crack(h+.25,.4,5)
h=A['b2']+DN;slide(h,.32,420,150,.2);boing(h+.35,.42);slide(h+.35,1.0,300,1500,.14)
h=A['b3']+DN;thud(h,1.1);boing(h+.02,.3,170,.5);slide(h+.05,.9,500,2300,.2)
def chase(t,e):
    k=t
    while k<e:thud(k,.42);k+=np.pi/13
    patter(t,e)
chase(A['c1'],A['d1']);t=A['d1'];slide(t,.33,1300,300,.12);boom(t+.35,.8);x=T(1.2);put(fx,sum(np.sin(2*np.pi*q*x)*np.exp(-x*(3+q/700)) for q in(310,743,1190,1820)),t+.35,.09);tada(t+1.0)
for k in range(5):thud(A['d2']+.02+k*np.pi/6,.45)
for q,g in((.5,.2),(1.5,.16)):
    x=T(.6);p=np.cumsum(330+260*np.sin(np.pi*x/.6)+22*np.sin(2*np.pi*27*x))/r;put(fx,np.tanh(3*np.sin(2*np.pi*p)+1.5*np.sin(6*np.pi*p))*np.sin(np.pi*x/.6)**.5,A['d2']+q,g)
thud(A['d3']+.75,1.1);x=T(1.0);put(fx,f(np.sign(np.sin(2*np.pi*np.cumsum(70+25*np.sin(x*9))/r)),200,1600)*np.sin(np.pi*x),A['d3']+1.0,.14)
tada(A['d4']+.05);crack(A['d4']+.55,.35,8);crack(A['d5']+.05,.6,12);x=T(.7);put(fx,f(no(.7),40,300)*np.linspace(.2,1,len(x)),A['d5'],.8)
boom(A['d5']+.76,1);crack(A['d5']+.76,.6,10);slide(A['d5']+.85,A['e1']-A['d5']-.65,1500,260,.2);d=(A['e1']-A['d5']-1.4)/K;put(fx,f(no(d),200,1800)*np.linspace(.3,1,int(d*r)),A['d5']+1.7,.3)
boom(A['e1']+.3,1.1);crack(A['e1']+.32,.7,12);patter(A['e1']+.4,A['e1']+1.6,.16)
for q in(.45,.75):ding(A['e2']+q-.4,2100,.1)
x=T(.5);put(fx,np.sin(2*np.pi*np.cumsum(230-120*x)/r)*np.exp(-x*5),A['j1']+1.35,.2)
chase(A['z1'],D-.05)
b=K*60/140
# music: original bouncy loop, 140 bpm
b=K*60/140;notes=[45,45,48,45,50,48,43,43];hz=lambda m:440*2**((m-69)/12)
def on(t):return not(A['d3']-.05<t<A['d4'] or A['d5']-.1<t<A['e1']+.9 or A['j1']-.05<t<A['z1'] or any(A[q]+DN-.05<t<A[q]+DN+.45 for q in('b1','b2','b3')))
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
out=np.ones(N);out[int((A['d5']+1.7)/K*r):int(A['z1']/K*r)]=0
y=master(v,fx,mu,r,out);sf.write('mix.wav',y,r)
