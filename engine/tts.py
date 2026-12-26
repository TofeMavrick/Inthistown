"""Reads story.json, writes vo/<id>.wav and durations.json."""
import json, os, scipy.signal as sg, numpy as np, soundfile as sf, sherpa_onnx as s
st=json.load(open('story.json'));d='models/kokoro-en-v0_19/';os.makedirs('vo',exist_ok=True)
t=s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(kokoro=s.OfflineTtsKokoroModelConfig(model=d+'model.onnx',voices=d+'voices.bin',tokens=d+'tokens.txt',data_dir=d+'espeak-ng-data'),num_threads=2)))
dur={};K=st['tempo']
L=st['lines']
for l in L:
    a=t.generate(l['say'],sid=l['voice'],speed=l['speed']);y=np.array(a.samples);i=np.where(abs(y)>.01)[0];y=y[max(0,i[0]-300):i[-1]+1200]
    # trend voice: resampling raises speed AND pitch together
    y=sg.resample_poly(y,100,round(100*l.get('pitch',1.3)))
    sf.write(f"vo/{l['id']}.wav",y,a.sample_rate);dur[l['id']]=round(len(y)/a.sample_rate,2)
json.dump(dur,open('durations.json','w'))
for k,l in enumerate(L):
    end=l['at']+dur[l['id']]*K;nx=L[k+1]['at'] if k+1<len(L) else st['duration']
    print(f"{l['id']:4} {l['at']:6.2f} -> {end:6.2f}",'OVERLAPS NEXT LINE' if end>nx else '')
