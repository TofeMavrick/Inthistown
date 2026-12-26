import json,os
def N(i,s,c=None,gap=.25,**k):return dict(id=i,say=s,caption=c or s,gap=gap,**k)
L=[N('a1','In this town, no chair is safe from me.',gap=.3),N('a2',"I'm Eli. I weigh five hundred kilos.","I'm Eli. I weigh 500 kilos.",gap=.45),
N('b1','Kitchen chair.',gap=1.35),N('b2','Office chair.',gap=1.85),N('b3','Park bench.',gap=1.95),
N('c1','Now chairs run when they see me.',gap=3.3),
N('d1','So the town built me a special one.',gap=.3),N('d2','Solid steel. Tested by an elephant.',gap=.5),
N('d3','I sat down.',gap=1.0),N('d4','And it held.',gap=.7),N('d5',"The ground didn't.",gap=2.3),
N('e1','I landed in a chair shop.',gap=1.0),N('e2','On opening day.',gap=.5),
N('j1',"We're closed.",'"We\'re closed."',gap=.35,voice=9,speed=1.25,pitch=.75,other=True),N('z1','No chair is safe.',gap=3.35)]
dur=json.load(open('durations.json')) if os.path.exists('durations.json') else {}
t=.2;E={}
for l in L:
    l.setdefault('voice',5);l.setdefault('speed',1.0);l.setdefault('pitch',1.3)
    l['at']=round(t,2);e=t+dur.get(l['id'],1.5)*1.3;l['end']=round(e,2);E[l['id']]=e;t=e+l.pop('gap')
D=round(t,2);tr=[round(x,2) for x in(E['c1']+.1,E['c1']+1.1,E['c1']+2.1,E['z1']+.15,E['z1']+1.15,E['z1']+2.2)]
json.dump(dict(name='Eli',band=['TAKE','A SEAT'],duration=D,trips=tr,tempo=1.3,lines=L),open('story.json','w'),indent=1)
print(D,D/1.3,tr,[(l['id'],l['at'],l['end']) for l in L])
