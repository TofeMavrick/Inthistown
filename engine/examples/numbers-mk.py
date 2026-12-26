import json,os,sys
N=lambda i,s,c=None,gap=.25,**k:dict(id=i,say=s,caption=c or s,gap=gap,**k)
L=[N('a1','In this town, the number above your head is how many cylinders your car has.',gap=.3),
N('b1','The postman got four.',gap=.4),N('b2','My dentist got twelve.',gap=.4),N('b3','This pigeon got sixteen.',gap=.6),
N('c1','I got zero.',gap=.55),N('c2','My engine is just an onion.',gap=.6),N('c3','So I push it to work.',gap=3.3),
N('d1','Then one morning, my number was four thousand.','Then one morning, my number was 4,000.',gap=.5),N('d2','So I turned the key.',gap=1.5),
N('g1','It blew the roofs off my whole street.',gap=.7),N('g2','I got to work last Tuesday.',gap=1.0),N('g3','Then I left the planet.',gap=1.2),
N('e1',"You can't park here.",'"You can\'t park here."',gap=.4,voice=9,speed=1.25,pitch=.75,other=True),
N('i1','Then my number went back to zero.',gap=.5),N('i2','So I had to push it home.',gap=2.3),
N('j1','Then the onion got four thousand.','Then the onion got 4,000.',gap=3.4)]
dur=json.load(open('durations.json')) if os.path.exists('durations.json') else {}
t=.2;at={}
for l in L:
    l.setdefault('voice',5);l.setdefault('speed',1.0);l.setdefault('pitch',1.3)
    l['at']=round(t,2);at[l['id']]=l['at'];e=t+dur.get(l['id'],1.5)*1.3;l['end']=round(e,2);t=e+l.pop('gap')
D=round(t,2);c=next(l for l in L if l['id']=='c3')['end'];i=next(l for l in L if l['id']=='i2')['end']
trips=[round(x,2) for x in(c+.1,c+1.1,c+2.1,i+.1,i+1.1,D-2.05,D-1.05)]
json.dump(dict(name='Nigel',band=['PUSH','TO START'],duration=D,trips=trips,tempo=1.3,lines=L),open('story.json','w'),indent=1)
print(D,D/1.3,trips,[(l['id'],l['at'],l['end']) for l in L])
