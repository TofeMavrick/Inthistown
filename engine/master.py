"""Bigger sound. master(v, fx, mu, r) takes the mono voice, effects and music and returns a loud, clean stereo mix."""
import numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
def bq(x,r,lo=None,hi=None):
    if lo:x=sosfilt(butter(2,lo,'high',fs=r,output='sos'),x)
    if hi:x=sosfilt(butter(2,hi,'low',fs=r,output='sos'),x)
    return x
def room(r,sec,seed,lo,hi):
    g=np.random.default_rng(seed);n=int(sec*r);x=np.arange(n)/r;h=bq(g.standard_normal(n)*np.exp(-x*6.5/sec),r,lo,hi);h[:int(.012*r)]=0;return h/np.sqrt((h**2).sum())
def delay(x,s):return np.concatenate([np.zeros(s),x[:-s]])
def level(x,r,w=.05):n=int(w*r);return np.sqrt(np.convolve(x**2,np.ones(n)/n,'same')+1e-12)
def birds(N,r):
    g=np.random.default_rng(11);y=np.zeros((N,2));t=.4
    while t<N/r-1:
        f0=g.uniform(2600,4300);p=g.uniform(.15,.85)
        for k in range(g.integers(2,5)):
            d=g.uniform(.05,.11);x=np.arange(int(d*r))/r;s=np.sin(2*np.pi*(f0*x+g.uniform(-9000,9000)*x*x))*np.sin(np.pi*x/d)**2;i=int((t+k*.13)*r)
            if i+len(s)<N:y[i:i+len(s),0]+=s*(1-p);y[i:i+len(s),1]+=s*p
        t+=g.uniform(.9,2.6)
    return y
def master(v,fx,mu,r,outdoors=None):
    N=len(v);S=lambda a,b:np.stack([a,b],1)
    # voice: rumble out, body and presence up, evened out
    v=bq(v,r,90);v=v+.35*bq(v,r,2500,7000);e=level(v,r);v=v*np.minimum(1.6,(.16/np.maximum(e,.05))**.35)
    talk=np.clip(level(v,r,.12)/.08,0,1)
    # music: warm sub, wide top, small room
    low=bq(mu,r,None,180);hi=bq(mu,r,180);wide=S(hi+.45*delay(hi,int(.011*r)),hi+.45*delay(hi,int(.017*r)))
    M=S(low,low)*1.25+wide*.85+.16*S(*[fftconvolve(hi,room(r,.7,s,300,7000))[:N] for s in(1,2)])
    # effects: extra thump, wide tail
    thump=np.tanh(3*bq(fx,r,None,90));F=S(fx,fx)+.35*S(thump,thump)+.3*S(*[fftconvolve(fx,room(r,1.1,s,150,6000))[:N] for s in(3,4)])
    B=birds(N,r)*(.05 if outdoors is None else .05*outdoors[:,None])
    y=S(v,v)*1.05+F*.72*(1-.68*talk)[:,None]+M*.55*(1-.58*talk)[:,None]+B
    # peak limiter with 4 ms look-ahead
    y*=1.35;pk=np.abs(y).max(1);n=int(.004*r);from scipy.ndimage import maximum_filter1d,uniform_filter1d
    gain=np.minimum(1,.84/np.maximum(maximum_filter1d(pk,2*n+1),1e-6));gain=uniform_filter1d(gain,n);y=np.tanh(y*gain[:,None]*1.0/.97)*.97
    y=np.clip(y,-.86,.86);y[-9600:]*=np.linspace(1,0,9600)[:,None];return y
