import * as T from 'three';
import {makeLook} from './look.js';
import {RoundedBoxGeometry as RB} from './node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js';
await document.fonts.load('80px Anton');
const ST=await(await fetch('story.json')).json(),DUR=await(await fetch('durations.json')).json();
const K=ST.tempo,NAME=ST.name,W=1080,H=1920,o=document.getElementById('o'),g=o.getContext('2d');
const R=new T.WebGLRenderer({antialias:true});R.setSize(W,H,false);R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
R.toneMapping=T.NoToneMapping;
const S=new T.Scene();S.background=new T.Color('#7cc8f5');S.fog=new T.Fog('#a9dcf7',45,120);
const C=new T.PerspectiveCamera(50,W/H,.1,300);
S.add(new T.HemisphereLight('#e8f5ff','#8fae6a',1.9));
const sun=new T.DirectionalLight('#fff1d0',2.6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-16,right:16,top:16,bottom:-16,near:1,far:80});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;S.add(sun,sun.target);
const mc={},M=c=>mc[c]??=new T.MeshLambertMaterial({color:c});
const add=(p,geo,mat,x,y,z)=>{const m=new T.Mesh(geo,typeof mat=='string'?M(mat):mat);m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;p.add(m);return m};
const box=(p,w,h,d,c,x,y,z,r=0)=>add(p,r?new RB(w,h,d,3,r):new T.BoxGeometry(w,h,d),c,x,y,z);
const cyl=(p,a,b,h,c,x,y,z,s=20)=>add(p,new T.CylinderGeometry(a,b,h,s),c,x,y,z);
const grp=(p,x=0,y=0,z=0)=>{const q=new T.Group();q.position.set(x,y,z);p.add(q);return q};
const tex=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'));const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return t};
const decal=(p,w,h,t,x,y,z)=>{const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshLambertMaterial({map:t,transparent:true,polygonOffset:true,polygonOffsetFactor:-2}));m.position.set(x,y,z);p.add(m);return m};
// faces
const face=(k,bl)=>tex(512,512,c=>{c.scale(2,2);c.lineCap='round';c.fillStyle='#1b1512';c.strokeStyle='#1b1512';
 const eye=(x,r)=>{if(bl){c.lineWidth=9;c.beginPath();c.moveTo(x-17,112);c.quadraticCurveTo(x,122,x+17,112);c.stroke();return}if(k=='panic'){c.fillStyle='#fff';c.beginPath();c.arc(x,105,34,0,7);c.fill();c.fillStyle='#1b1512';c.beginPath();c.arc(x,105,11,0,7);c.fill()}
  else{c.beginPath();c.ellipse(x,108,15,k=='flat'?13:22,0,0,7);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x+5,100,5,0,7);c.fill();c.fillStyle='#1b1512'}};
 eye(80);eye(176);c.lineWidth=11;const L=(...a)=>{c.beginPath();c.moveTo(a[0],a[1]);c.quadraticCurveTo(a[2],a[3],a[4],a[5]);c.stroke()};
 if(k=='sad'||k=='panic'){L(50,66,75,46,102,48);L(154,48,181,46,206,66)}
 if(k=='grit'||k=='angry'){L(52,60,75,64,106,80);L(150,80,181,64,204,60)}
 if(k=='flat'){L(54,74,80,70,106,74);L(150,74,176,70,202,74)}
 c.lineWidth=10;
 if(k=='happy'){c.beginPath();c.arc(128,150,44,.15,Math.PI-.15);c.fill()}
 if(k=='sad')L(92,196,128,164,164,196);
 if(k=='flat'||k=='angry')L(96,184,128,180,160,184);
 if(k=='grit'){c.fillRect(82,160,92,36);c.fillStyle='#fff';for(let i=0;i<4;i++)c.fillRect(87+i*21.5,166,18,24)}
 if(k=='panic'){c.beginPath();c.ellipse(128,190,34,42,0,0,7);c.fill();c.fillStyle='#d4584f';c.beginPath();c.ellipse(128,212,20,14,0,0,7);c.fill()}
});
const F={};F.alien=tex(256,256,c=>{for(const[x,y]of[[62,118],[128,84],[194,118]]){c.fillStyle='#fff';c.beginPath();c.arc(x,y,30,0,7);c.fill();c.fillStyle='#1b1512';c.beginPath();c.arc(x,y+6,14,0,7);c.fill();c.fillStyle='#e06a98';c.fillRect(x-32,y-32,64,24)}c.strokeStyle='#1b1512';c.lineWidth=11;c.lineCap='round';c.beginPath();c.moveTo(92,196);c.quadraticCurveTo(128,176,164,196);c.stroke()});for(const k of['happy','sad','flat','grit','panic','angry']){F[k]=face(k);F[k+'_b']=face(k,1)}
const jumper=tex(512,512,c=>{c.textAlign='center';c.fillStyle='#3a2470';c.font='190px Anton';c.fillText(ST.band[0],256,225);c.font='130px Anton';c.fillText(ST.band[1],256,385)});
const plate=(s,bg,fg)=>tex(256,256,c=>{c.fillStyle=bg;c.fillRect(0,0,256,256);c.fillStyle=fg;c.font='230px Anton';c.textAlign='center';c.fillText(s,128,222)});
const signT=(s,bg,fg,w=1024,h=200,f=150)=>tex(w,h,c=>{c.fillStyle=bg;c.fillRect(0,0,w,h);c.fillStyle=fg;c.font=f+'px Anton';c.textAlign='center';c.textBaseline='middle';c.fillText(s,w/2,h/2+8,w-40)});
const SK=new T.MeshLambertMaterial({color:'#f6cdb0',emissive:'#5c3d2e'});
const folk=[];function person(o={}){const q=grp(S),b=grp(q),sk=o.skin||SK;q.b=b;
 const limb=(x,y,c,arm)=>{const l=grp(b,x,y,0);if(arm){box(l,.4,.8,.44,c,0,-.36,0,.06);box(l,.36,.24,.4,sk,0,-.86,0,.06)}
  else{if(o.shorts){box(l,.5,.46,.54,o.legs,0,-.2,0,.04);box(l,.4,.2,.42,sk,0,-.5,0,.04);box(l,.43,.3,.45,'#fff',0,-.7,0,.04);box(l,.445,.05,.465,'#e0403a',0,-.62,0);box(l,.5,.08,.66,'#6b4426',0,-.95,.06);box(l,.52,.09,.14,'#6b4426',0,-.84,.14);box(l,.44,.14,.6,'#fff',0,-.86,.04,.04);return l}box(l,.47,.78,.5,o.legs||'#35507c',0,-.37,0,.04);if(o.boots){box(l,.52,.34,.56,'#c98a3c',0,-.72,0,.06);box(l,.52,.2,.36,'#c98a3c',0,-.8,.32,.06);box(l,.55,.09,.86,'#2b2320',0,-.945,.12);for(let i=0;i<3;i++)box(l,.26,.03,.03,'#f3e3b8',0,-.62-.07*i,.29+.02*i)}else box(l,.48,.22,.6,o.shoes||'#eee',0,-.87,.05,.04)}return l};
 q.lL=limb(.25,1,0,0);q.lR=limb(-.25,1,0,0);q.up=grp(b,0,1,0);
 box(q.up,1,1.02,.54,o.top||'#e0a030',0,.5,0,.05);
 const bb=b;const arm=(x)=>{const l=limb(x,0,o.top||'#e0a030',1);b.remove(l);q.up.add(l);l.position.set(x,.93,0);return l};q.aL=arm(.71);q.aR=arm(-.71);
 if(o.hero){decal(q.up,.88,.88,jumper,0,.46,.276);for(const e of[-1,1]){const t=box(q.up,.17,.17,.08,'#e0303a',.12*e,.93,.31,.03);t.rotation.z=.5*e}box(q.up,.1,.1,.1,'#a01c26',0,.93,.32,.02)}
 q.hd=grp(q.up,0,1.02,0);box(q.hd,.74,.74,.7,sk,0,.38,0,.13);q.f=decal(q.hd,.66,.66,F[o.face||'happy'],0,.36,.355);
 q.cur=o.face||'happy';q.set=k=>{q.cur=k;q.f.material.map=F[k]};folk.push(q);
 const h=o.hair;
 const Hr='#f3dc84';
 if(o.hero){box(q.hd,.92,.34,.86,Hr,0,.76,0,.13);box(q.hd,.9,.6,.4,Hr,0,.5,-.24,.1);for(const e of[-1,1]){box(q.hd,.12,.42,.62,Hr,.4*e,.56,.02,.05);const a=add(q.hd,new T.SphereGeometry(.14,12,10),sk,.45*e,.3,.05);a.scale.x=.55}box(q.hd,.84,.13,.12,Hr,0,.655,.37,.04);const n=add(q.hd,new T.SphereGeometry(.085,12,10),'#f0a58c',0,.3,.4)}
 else if(o.post){box(q.hd,.8,.3,.3,'#1c1c22',0,.45,-.26,.08);box(q.hd,.84,.24,.8,'#22345c',0,.82,0,.09);box(q.hd,.8,.06,.34,'#111b33',0,.7,.46,.02);box(q.hd,.2,.14,.03,'#ffd23a',0,.84,.41);box(q.hd,.4,.12,.08,'#1c1c22',0,.24,.37,.04);box(q.up,.16,1.15,.58,'#8a5a30',0,.5,0,.02).rotation.z=.6;box(q.up,.5,.5,.3,'#8a5a30',-.72,-.02,.18,.05)}
 else if(o.dent){box(q.hd,.8,.24,.76,'#2b1b14',0,.74,-.03,.1);box(q.hd,.8,.4,.3,'#2b1b14',0,.5,-.25,.08);add(q.hd,new T.SphereGeometry(.22,14,10),'#2b1b14',0,.95,-.2);box(q.hd,.62,.3,.12,'#eafcff',0,.17,.34,.05);box(q.hd,.8,.05,.74,'#fff',0,.63,.01);const m=cyl(q.hd,.15,.15,.05,'#dfe9f2',.16,.7,.41,20);m.rotation.x=Math.PI/2;cyl(q.hd,.05,.05,.07,'#556',.16,.7,.41,12).rotation.x=Math.PI/2;box(q.up,.3,.05,.03,'#3b9a86',.22,.62,.28);const t=cyl(q.up,.03,.03,.34,'#fff',.22,.74,.3,8)}
 else if(o.alien){for(const e of[-1,1]){cyl(q.hd,.03,.03,.4,sk,.2*e,1.12,0,8).rotation.z=-.3*e;add(q.hd,new T.SphereGeometry(.1,12,10),'#7af0d0',.27*e,1.33,0)}box(q.hd,.82,.2,.78,'#30285a',0,.84,0,.08);box(q.hd,.78,.05,.3,'#1d1840',0,.75,.46,.02);for(const y of[.25,.6])box(q.up,1.03,.11,.57,'#f4f4f4',0,y,0);window.pad=grp(q.up,0,.42,.72);box(window.pad,.5,.6,.05,'#30285a',0,0,0).rotation.x=-.5;box(window.pad,.42,.5,.02,'#fff',0,0,.035).rotation.x=-.5}
 else{box(q.hd,.8,.26,.76,h||'#3a2a20',0,.72,-.02,.1);box(q.hd,.8,.4,.3,h||'#3a2a20',0,.5,-.25,.08)}
 return q}
const pose=(q,l=0,a=0,lean=0)=>{q.lL.rotation.x=l;q.lR.rotation.x=-l;q.aL.rotation.x=-a;q.aR.rotation.x=a;q.up.rotation.x=lean};
const sit=q=>{q.lL.rotation.x=q.lR.rotation.x=-1.45;q.aL.rotation.x=q.aR.rotation.x=-1.25};
function car(c,o={}){const q=grp(S),b=grp(q);q.b=b;
 box(b,4.3,.62,2,c,0,.72,0,.14);q.bon=grp(b,.78,1.06,0);box(q.bon,1.25,.2,1.86,c,.62,0,0,.09);if(o.bay)box(b,1.12,.02,1.6,'#26262b',1.42,1.04,0);box(b,1,.24,1.86,c,-1.6,1.08,0,.09);
 for(const z of[-.95,.95])box(b,2.2,.24,.12,c,-.2,1.1,z,.04);
 box(b,.12,.2,2.04,'#d8dce0',2.16,.5,0,.05);box(b,.12,.2,2.04,'#d8dce0',-2.16,.5,0,.05);
 for(const z of[-.7,.7]){box(b,.08,.2,.36,'#fff6cf',2.14,.83,z,.03);box(b,.08,.2,.36,'#e02828',-2.14,.83,z,.03)}
 box(b,.05,.17,.9,'#23262b',2.17,.8,0);
 const gl=new T.MeshLambertMaterial({color:'#cfefff',transparent:true,opacity:.28});const ws=box(b,.06,.72,1.75,gl,.86,1.5,0);ws.rotation.z=.38;ws.castShadow=false;
 for(const z of[-.88,.88]){const p=box(b,.07,.78,.07,'#30343a',.86,1.5,z);p.rotation.z=.38}const tp=box(b,.07,.07,1.8,'#30343a',.72,1.86,0);
 for(const z of[-.46,.46])box(b,.2,.85,.72,'#3a2f2a',-.78,1.35,z,.08);
 q.sw=grp(b,.42,1.32,.46);q.sw.rotation.z=.5;const w=add(q.sw,new T.TorusGeometry(.24,.04,8,22),'#222',0,0,0);w.rotation.y=Math.PI/2;
 q.w=[];for(const x of[-1.35,1.35])for(const z of[-.95,.95]){const g2=grp(b,x,.42,z);const r=cyl(g2,.42,.42,.32,'#1d1d20',0,0,0,24);r.rotation.x=Math.PI/2;const h=cyl(g2,.2,.2,.34,'#cfd3d8',0,0,0,6);h.rotation.x=Math.PI/2;q.w.push(g2)}
 if(o.roof){box(b,2,.1,1.75,c,-.35,2.15,0,.05);const bk=box(b,.06,.75,1.7,gl.clone(),-1.4,1.68,0);bk.rotation.z=-.4;for(const z of[-.84,.84]){const p=box(b,.1,.85,.1,c,-1.38,1.7,z);p.rotation.z=-.4;box(b,.1,.9,.1,c,-.35,1.65,z)}}
 if(o.L){for(const[x,r]of[[2.24,1],[-2.24,-1]]){const d=decal(b,.42,.42,LP,x,.62,.0);d.rotation.y=r*Math.PI/2}}
 q.put=(p,z,s,y=.62,x=-.32)=>{b.add(p);p.position.set(x,y,z);p.rotation.y=Math.PI/2;p.scale.setScalar(s);if(p.lL)sit(p);return p};
 q.go=(x,z,dir=1,y=0)=>{q.visible=true;q.position.set(x,y,z);q.rotation.set(0,dir>0?0:Math.PI,0);for(const k of q.w)k.rotation.z=-x*dir/.42;b.position.y=Math.sin(x*3)*.02};return q}
const LP=plate('L','#ffd21f','#111');
// cast
// ---- flames, pipes, engines
const FL=['#ff8a1e','#ffd23a'].map(c=>new T.MeshBasicMaterial({color:c,fog:false}));
const flame=(p,x,y,z,s=1)=>{const f=grp(p,x,y,z);const a=new T.Mesh(new T.ConeGeometry(.12,.6,9),FL[0]),b=new T.Mesh(new T.ConeGeometry(.07,.38,9),FL[1]);a.position.y=.3;b.position.set(0,.2,.05);f.add(a,b);f.s=s;return f};
const pipes=(q,nx,nz,h,r)=>{box(q.b,1.45,.24,1.6,'#b03a2e',1.42,1.2,0,.05);q.fl=[];for(let i=0;i<nx;i++)for(let j=0;j<nz;j++){const x=1.42+(i-(nx-1)/2)*(1.25/nx),z=(j-(nz-1)/2)*(1.45/nz);cyl(q.b,r,r,h,'#d5dbe2',x,1.3+h/2,z,12);cyl(q.b,r*.75,r*.75,.02,'#222',x,1.305+h,z,12);q.fl.push(flame(q.b,x,1.3+h,z))}return q};
const burn=(q,u,k=1)=>q.fl.forEach((f,i)=>f.scale.set(1,Math.max(.01,k*f.s*(.75+.45*Math.sin(u*34+i*2.3))),1));
const beige='#d8b98a';
// onion with a little face
function onion(){const q=grp(S);const m=add(q,new T.SphereGeometry(.34,22,16),'#a8508e',0,.32,0);m.scale.set(1,.92,1);for(let i=0;i<6;i++){const t=add(q,new T.TorusGeometry(.338,.008,5,30),'#d79ac6',0,.32,0);t.rotation.y=i*Math.PI/6;t.scale.y=.92}
 add(q,new T.ConeGeometry(.13,.26,12),'#c98a3a',0,.7,0);for(const s of[-1,0,1]){const l=add(q,new T.ConeGeometry(.045,.42,7),'#5fae48',s*.07,.9,0);l.rotation.z=-s*.4}
 q.f=decal(q,.46,.46,F.happy,0,.31,.352);return q}
function pigeon(){const q=grp(S);q.bd=grp(q);const b=q.bd;const a=add(b,new T.SphereGeometry(.42,18,14),'#8d97a8',0,.62,0);a.scale.set(.9,1,1.15);add(b,new T.SphereGeometry(.27,16,12),'#4f9a86',0,1.0,.16);
 q.hd=grp(b,0,1.28,.2);add(q.hd,new T.SphereGeometry(.27,18,14),'#77839a',0,.05,0);const k=add(q.hd,new T.ConeGeometry(.09,.26,8),'#f0a030',0,0,.34);k.rotation.x=Math.PI/2;add(q.hd,new T.SphereGeometry(.07,8,8),'#f2f2f2',0,.08,.26);
 for(const s of[-1,1]){add(q.hd,new T.SphereGeometry(.1,12,10),'#ff7a1a',.17*s,.12,.17);add(q.hd,new T.SphereGeometry(.052,10,8),'#111',.2*s,.12,.245);const w=box(b,.12,.5,.72,'#6d778a',.4*s,.66,-.08,.05);w.rotation.x=.35;q['w'+(s>0?1:0)]=w;box(b,.07,.3,.07,'#f07a50',.14*s,.14,0);box(b,.16,.05,.26,'#f07a50',.14*s,.025,.07)}
 const t=box(b,.36,.08,.5,'#59637a',0,.55,-.6,.03);t.rotation.x=.35;return q}
function snail(){const q=grp(S);box(q,1.5,.22,.8,'#7a4fd0',0,.3,0,.08);for(const x of[-.5,.5])for(const z of[-.42,.42]){const w=cyl(q,.2,.2,.14,'#1d1d20',x,.2,z,16);w.rotation.x=Math.PI/2}
 box(q,1.15,.2,.4,'#e6cf8e',.05,.5,0,.08);const n=box(q,.24,.5,.28,'#e6cf8e',.55,.75,0,.08);const sh=add(q,new T.SphereGeometry(.42,20,14),'#d86a3a',-.12,.92,0);sh.scale.z=.6;for(const r of[.28,.16]){const t=add(q,new T.TorusGeometry(r,.035,8,24),'#8a3a1a',-.12,.92,.235)}
 for(const z of[-.1,.1]){cyl(q,.025,.025,.35,'#e6cf8e',.6,1.1,z,8);add(q,new T.SphereGeometry(.085,10,8),'#fff',.6,1.3,z);add(q,new T.SphereGeometry(.045,8,8),'#111',.63,1.3,z+.055)}
 cyl(q,.08,.08,.34,'#d5dbe2',-.68,.55,0,10);return q}
// people
const HB={hero:1,top:'#b79be8',legs:'#7a5a3a',shorts:1,face:'sad'};
const hero=person(HB),hero2=person(HB);
const P={post:1,top:'#2f6fd0',legs:'#22345c'},DN={dent:1,top:'#7fdcc4',legs:'#7fdcc4',face:'flat',skin:'#a86f4a'};
const post=person(P),postD=person(P),dent=person(DN),dentD=person(DN),pig=pigeon(),pigD=pigeon();
const alien=person({alien:1,top:'#c8f02a',legs:'#5a3f8a',skin:'#ff8fb8',face:'alien'});
const onionE=onion(),onionD=onion(),sn=snail();
const cPost=pipes(car('#ef8b2c',{roof:0}),2,2,.45,.13),cDent=pipes(car('#f4f7fa'),6,2,.5,.085),cPig=pipes(car('#33343c'),4,4,.62,.085);
box(cPost.b,1.1,.9,1.5,'#c9985a',-1.55,1.65,0,.05);box(cPost.b,1.12,.14,1.52,'#f1e3c0',-1.55,1.65,0,.02);
for(const z of[-1.02,1.02])for(let i=0;i<4;i++){const f=box(cPig.b,.9-i*.15,.09,.02,'#ff7a1a',1.4-i*.12,.55+i*.11,z)}
cPost.put(postD,.46,.78);cDent.put(dentD,.46,.78);cPig.put(pigD,.3,1.15,.98,-.3);
const TQ='#2fb5a8';
const mk=()=>{const q=car(TQ,{bay:1});for(const z of[-1.005,1.005])box(q.b,1.1,.5,.02,'#a5673c',-.25,.75,z);box(q.b,.5,.02,.6,'#a5673c',-1.6,1.21,.3);return q};
const cHero=mk(),cPush=mk();cHero.put(hero2,.46,.78);cPush.b.add(onionE);onionE.position.set(1.42,1.03,0);onionE.rotation.y=Math.PI/2;cPush.b.add(onionD);onionD.position.set(-.3,1.15,.3);onionD.rotation.y=Math.PI/2;onionD.scale.setScalar(1.6);
// the 4,000 cylinder engine: 10 x 10 x 40, only the outside is drawn
const tower=grp(cHero.b,2.55,1.1,0);{const g1=new T.CylinderGeometry(.13,.13,.31,10);g1.rotateX(Math.PI/2);const pts=[];for(let i=0;i<10;i++)for(let j=0;j<10;j++)for(let k=0;k<40;k++)if(i==0||i==9||j==0||j==9||k==39)pts.push([(i-4.5)*.3,k*.3+.15,(j-4.5)*.3]);
 const im=new T.InstancedMesh(g1,new T.MeshLambertMaterial({color:'#dfe5ec'}),pts.length),m4=new T.Matrix4(),c=new T.Color();pts.forEach((p,i)=>{im.setMatrixAt(i,m4.makeTranslation(...p));im.setColorAt(i,c.set((Math.round(p[0]/.3+p[1]/.3)%7==0)?'#e0503a':(i%3?'#d9e0e8':'#aab4c0')))});im.castShadow=im.receiveShadow=true;im.frustumCulled=false;tower.add(im);
 // dark centres on the camera side
 const g2=new T.CircleGeometry(.075,10),d=pts.filter(p=>p[2]>1.3),i2=new T.InstancedMesh(g2,new T.MeshBasicMaterial({color:'#2a2d33'}),d.length);d.forEach((p,i)=>i2.setMatrixAt(i,m4.makeTranslation(p[0],p[1],1.35+.16)));i2.frustumCulled=false;tower.add(i2);
 box(tower,2.7,11.7,2.7,'#59616b',0,5.95,0);box(tower,3.2,.25,2.2,'#8a2f25',0,-.15,0);
 tower.fl=[];for(let i=0;i<9;i++)tower.fl.push(flame(tower,(i%3-1)*1,12,(Math.floor(i/3)-1)*1));
 tower.wh=[];for(const z of[-1.2,1.2]){const g3=grp(tower,.7,-.68,z);const r=cyl(g3,.42,.42,.32,'#1d1d20',0,0,0,24);r.rotation.x=Math.PI/2}}
const jets=[];for(const c of[cHero,cPush]){const j=grp(c.b,-2.2,.7,0);j.rotation.z=Math.PI/2;for(const z of[-.55,0,.55])flame(j,0,0,z);j.scale.setScalar(4);jets.push(j)}
const [jetH,jetP]=jets;
const smoke=[];for(let i=0;i<26;i++){const m=new T.Mesh(new T.SphereGeometry(1,12,9),new T.MeshLambertMaterial({color:'#f2f2f2',transparent:true,opacity:.7}));S.add(m);smoke.push(m)}
const actors=[hero,post,dent,pig,alien,sn,cPost,cDent,cPig,cHero,cPush,...smoke];
// town
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(77);
const town=grp(S),roofs=[];
const street=(p,x0,x1)=>{const L=x1-x0,m=(x0+x1)/2;box(p,L,.2,9,'#4b5058',m,-.1,0);for(const z of[-6.2,6.2]){box(p,L,.32,3.4,'#cfcabd',m,-.04,z);box(p,L,.34,.25,'#e8e4da',m,-.03,z>0?4.55:-4.55)}
 for(let x=x0+1;x<x1;x+=4)box(p,1.9,.02,.16,'#f4f4f0',x,.012,0).castShadow=false};
street(town,-80,120);box(town,260,.2,60,'#7fbf5a',20,-.12,-38);box(town,260,.2,60,'#7fbf5a',20,-.12,38);
const house=(p,x,z,c,r)=>{const h=grp(p,x,0,z);box(h,7,4,6,c,0,2,0);const rf=add(h,new T.ConeGeometry(5.9,2.4,4),r,0,5.2,0);rf.rotation.y=Math.PI/4;rf.scale.z=.9;roofs.push(rf);box(h,1.2,2.3,.1,'#6d4630',0,1.15,3.03);for(const X of[-2.2,2.2]){box(h,1.5,1.3,.08,'#fff',X,2.2,3.02);box(h,1.25,1.05,.1,'#8fd0ee',X,2.2,3.04)}};
const tree=(p,x,z,s=1)=>{const h=grp(p,x,0,z);h.scale.setScalar(s);box(h,.5,2.2,.5,'#7a5230',0,1.1,0);box(h,2.4,1.6,2.4,'#4f9e45',0,2.8,0,.2);box(h,1.6,1.1,1.6,'#5fb352',0,3.9,0,.2)};
const pc=['#f3d9a4','#e79f8a','#a9cfe6','#f5f0e4','#c3dba0','#e6b8d3'],rc=['#a8432f','#4d5a72','#7a4a35'];
for(let i=0;i<18;i++){const x=-74+i*11;if(Math.abs(x-36)>9){house(town,x,-13,pc[i%6],rc[i%3])}if(Math.abs(x-25)>1)tree(town,x+5.5,-9.6,.8+rnd()*.35);if(Math.abs(x-36)>9)house(town,x+3,31+rnd(),pc[(i+3)%6],rc[(i+1)%3]);town.children.at(-1).rotation.y=Math.PI}
{const cs=grp(town,40.2,0,5.6);cyl(cs,.07,.07,3,'#777',-.0,1.5,0);const h=grp(town,36,0,-13);{const b=grp(town,31,0,-13);box(b,9.4,2.6,.3,'#fff',0,8.1,3);const e=decal(b,9,2.3,signT('LAST TUESDAY','#ffffff','#d02a2a',1024,262,190),0,8.1,3.17);for(const X of[-3.5,3.5])cyl(b,.1,.1,2,'#777',X,6,3)}cs.visible=false;box(h,15,5,7,'#e9eef2',0,2.5,0);box(h,15.4,.4,7.4,'#33475f',0,5.1,0);const d=decal(h,7,2,signT('WORK','#1f5fae','#fff',1024,292,190),-3.6,3.85,3.56);box(h,2.6,2.6,.1,'#8fd0ee',0,1.3,3.5);for(const X of[-4.7,4.7])box(h,3,1.5,.1,'#8fd0ee',X,1.7,3.5)}
// crossing at x=70
for(let i=0;i<7;i++)box(town,2.6,.02,.65,'#f6f6f2',70,.015,-3.6+i*1.2).castShadow=false;
// alien planet
const space=grp(S,0,0,600),PR=70;
{const m=add(space,new T.SphereGeometry(PR,96,64),'#e08a5a',0,-PR,0);for(let i=0;i<46;i++){const a=(rnd()-.5)*.9,b=(rnd()-.62)*.9,r=.5+rnd()*1.6;if(Math.abs(b*PR)<7)continue;const h=grp(space);const n=new T.Vector3(Math.sin(a),Math.cos(a)*Math.cos(b),Math.sin(b)).normalize();h.position.copy(n).multiplyScalar(PR).y-=PR;h.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),n);const t=add(h,new T.TorusGeometry(r,.22,8,26),'#f0a878',0,0,0);t.rotation.x=Math.PI/2;cyl(h,r,r,.06,'#b8623c',0,.02,0,26)}
 const bm=c=>new T.MeshLambertMaterial({color:c,fog:false,emissive:c,emissiveIntensity:.35});
 const e=grp(space,-9,21,-60);add(e,new T.SphereGeometry(5,32,24),bm('#3f8fe0'),0,0,0);for(const[x,y,z,s]of[[-2,2,3,2.3],[1.8,-.5,3.6,1.9],[-1.6,-2.4,3.2,1.6],[2.2,3,2.6,1.4]]){const q=add(e,new T.SphereGeometry(s,14,10),bm('#58b454'),x,y,z);q.scale.z=.75}
 const r=grp(space,16,30,-90);add(r,new T.SphereGeometry(6,28,20),bm('#c78af0'),0,0,0);const t=add(r,new T.TorusGeometry(9.5,.9,4,60),bm('#ffe08a'),0,0,0);t.rotation.x=1.25;t.rotation.y=.3;t.scale.z=.2;
 const p=[];for(let i=0;i<700;i++)p.push((rnd()-.5)*260,rnd()*150-30,-110-rnd()*20);const g0=new T.BufferGeometry();g0.setAttribute('position',new T.Float32BufferAttribute(p,3));space.add(new T.Points(g0,new T.PointsMaterial({color:'#fff',size:2.6,sizeAttenuation:false,fog:false})));
 const s=grp(space,3.9,-.1,-2.4);cyl(s,.06,.06,2.4,'#999',0,1.2,0);decal(s,1.5,1.5,signT('NO PARKING','#d8304a','#fff',300,300,66),0,2.6,.05)}
// helpers
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
const cam=(x,y,z,X,Y,Z,f=50)=>{C.position.set(x,y,z);C.fov=f;C.updateProjectionMatrix();C.lookAt(X,Y,Z);sun.target.position.set(X,0,Z);sun.position.set(X+12,26,Z+16)};
const shake=(k,t)=>{C.position.x+=Math.sin(t*91)*k;C.position.y+=Math.sin(t*117+1)*k};
const puff=(i,x,y,z,s,op)=>{const m=smoke[i];m.visible=op>.01&&s>0;m.position.set(x,y,z);m.scale.setScalar(Math.max(s,.001));m.material.opacity=op};
const stand=(x,z,ry,f,y=.12)=>{hero.visible=true;hero.position.set(x,y,z);hero.rotation.set(0,ry,0);hero.set(f)};
const show=(q,x,z,ry=0,y=.12)=>{q.visible=true;q.position.set(x,y,z);q.rotation.set(0,ry,0)};
const pushPose=(u,x,z,y)=>{stand(x,z,Math.PI/2,'grit',y);const p=u*17;pose(hero,Math.sin(p)*.95,0,.42);hero.aL.rotation.x=hero.aR.rotation.x=-1.75;hero.b.position.y=Math.abs(Math.cos(p))*.12};
const boomS=(t,t0,x,y,z,n=16)=>{const u=t-t0;if(u<0||u>1.4)return;for(let i=0;i<n;i++){const a=i*2.4;puff(i,x+Math.cos(a)*u*2.2,y+.3+u*(1+i%3*.5),z+Math.sin(a)*u*1.6,.25+u*.55,.8*(1-u/1.4))}};
let tags=[];const tag=(p,s,dy=0,size=52,col='#fff')=>tags.push([p.clone(),s,dy,size,col]);
const Y='#ffe14a',num=(q,s,size=130,col=Y,h=1.15,t=0)=>{const o=q.hd||q;o.updateWorldMatrix(true,false);const p=new T.Vector3(0,0,0).applyMatrix4(o.matrixWorld);p.y+=h;tag(p,s,Math.sin(t*5+size)*6,size,col)};
const name=()=>num(hero,NAME,46,'#fff',1.0);
const NN='4,000';
const pu=(q,u,n=5)=>{for(let i=0;i<n;i++){const a=(u*1.8+i/n)%1;puff(i,q.position.x-2.4-a*1.6,.5+a*.7,q.position.z,.1+a*.3,.6*(1-a))}};
const at=Object.fromEntries(ST.lines.map(l=>[l.id,l.at])),D0=ST.duration;
const roofs0=()=>roofs.forEach(r=>{r.position.y=5.2;r.position.z=0;r.rotation.set(0,Math.PI/4,0)});
const order=[
['a1',u=>{show(post,-1.9,6,.15);show(dent,0,6,0);show(pig,1.8,6,-.15);pig.scale.setScalar(1.15);post.aL.rotation.set(-2.7,0,.25+Math.sin(u*9)*.2);dent.hd.rotation.y=Math.sin(u*2)*.3;pig.hd.rotation.y=Math.sin(u*7)*.5;pig.hd.position.z=.2+Math.max(0,Math.sin(u*14))*.1;
  cPost.go(-16+u*8,-2);cDent.go(16-u*7,2,-1);cPig.go(-31+u*9,-2);burn(cPost,u);burn(cDent,u);burn(cPig,u);const k=ss(0,3.8,u);cam(mix(-.5,.4,k),3.0,mix(21.5,19.6,k),0,1.7,4,44);
  const p=(t)=>ss(t,t+.12,u)*(1+.35*Math.max(0,1-Math.abs(u-t-.2)*5));for(const[q,s,t]of[[post,'4',.55],[dent,'12',.75],[pig,'16',.95]])if(u>t)num(q,s,130*p(t),Y,q==pig?.75:1.2,u)}],
['b1',u=>{cPost.go(-8+u*7,-2);const x=cPost.position.x;burn(cPost,u,.7);postD.aR.rotation.set(-2.8,0,-.3+Math.sin(u*12)*.3);cam(x+5.6,3.1,3,x-.1,1.95,-1.7,48);num(postD,'4',210,Y,.95,u)}],
['b2',u=>{cDent.go(-30+u*8,-2);const x=cDent.position.x;burn(cDent,u,1);dentD.hd.rotation.y=mix(0,.55,ss(.5,.8,u));cam(x+5.6,3.1,3,x-.1,1.95,-1.7,48);num(dentD,'12',210,Y,.95,u);shake(.012,u)}],
['b3',u=>{cPig.go(-10+u*13,-2);const x=cPig.position.x;burn(cPig,u,1.7);const w=ss(.35,.7,u)*(.42+.05*Math.sin(u*13));cPig.rotation.z=w;cPig.position.y=Math.sin(w)*1.35;pigD.hd.position.z=.2+Math.max(0,Math.sin(u*18))*.12;pu(cPig,u,10);cam(x+3.6,3.2,8.6,x+.1,2.3,-1.7,50);num(pigD,'16',230,Y,.9,u);shake(.03,u)}],
['c1',u=>{cPush.go(-1.7,2.4);stand(1.35,4.6,-.1,'sad');hero.hd.rotation.x=.1;const k=ss(0,1.3,u);cam(.9,2.6,mix(13.2,11.6,k),.75,2.05,4,42);num(hero,'0',240,'#ff6a5a',1.45,u);name()}],
['c2',u=>{cPush.go(-1.7,2.4);const k=ss(.15,.5,u);cPush.bon.rotation.z=1.25*k;onionE.visible=k>.35;onionE.scale.setScalar(Math.max(.01,ss(.35,1,k)));onionE.f.material.map=F.happy;onionE.rotation.y=Math.PI/2-.35;onionE.position.y=1.03+Math.abs(Math.sin(u*7))*.12*k;stand(-.9,4.15,2.3,'flat');hero.up.rotation.x=.12;hero.hd.rotation.x=.22;const z=ss(.3,1.1,u);cam(mix(6.2,4.9,z),mix(3.6,3.1,z),mix(5.6,4.4,z),-.4,1.65,mix(3.1,3.15,z),50);num(hero,'0',150,'#ff6a5a',1.0,u)}],
['c3',u=>{const x=-34+u*1.7;cPush.go(x,2.4);pushPose(u,x-3.05,2.4,0);show(sn,x-6.6+u*2.55,5.2,0,.12);sn.position.y=.12+Math.abs(Math.sin(u*20))*.03;const X=mix(x-1.2,x-.9,ss(0,4,u));cam(X+1.2,2.9,15.8,X,1.75,2.5,44);num(hero,'0',150,'#ff6a5a',1.0,u);num(sn,'1',130,Y,2.0,u);for(let i=0;i<4;i++){const a=(u*2+i/4)%1;puff(i,x-3.6-a*1.2,.2+a*.5,2.4,.08+a*.2,.6*(1-a))}}],
['d1',u=>{stand(.75,6,0,u<1.35?'flat':'panic');cPush.go(-2.6,2.4);const h=1.35,v=u-h;hero.hd.rotation.x=u<h?-.25*ss(.3,.6,u):-.05;if(v>0)pose(hero,0,0,0),hero.aL.rotation.set(-2.6,0,.5),hero.aR.rotation.set(-2.6,0,-.5);cam(.55,2.75,mix(13.5,12.2,ss(0,2.2,u)),.55,2.45,5,42);
  if(v<0){const s=u<.45?'0':String(Math.floor(((Math.sin(Math.floor(u*22)*12.9898)*43758.5)%1+1)%1*9000)+7);num(hero,s,u<.45?200:190,u<.45?'#ff6a5a':'#fff',1.5,0)}else{const k=1+1.0*Math.exp(-v*9);num(hero,NN,Math.min(330,270*k),Y,1.6,0);if(v<.5)shake(.14*Math.exp(-v*6),u)}}],
['d2',u=>{cHero.go(0,2.4);tower.visible=true;const on=u>1.05;burn(tower,u,on?3:.01);hero2.set(u<.9?'grit':'panic');cHero.b.rotation.z=-.03;const r=ss(1.0,1.2,u);cHero.b.position.x=r*Math.sin(u*80)*.05;tower.rotation.z=r*Math.sin(u*31)*.02;const k=ss(.15,1.0,u);cam(mix(4,1.6,k),mix(2.6,5.5,k),mix(9,27.5,k),mix(.4,1.1,k),mix(2.1,5.7,k),2.2,mix(46,50,k));num(hero2,NN,mix(200,110,k),Y,1.0,0);if(on){shake(.12,u);for(let i=0;i<14;i++){const a=(u*1.6+i/14)%1;puff(i,-2-a*4,.4+a*1.6,2.4+Math.sin(i*5)*1.6,.3+a*1.1,.8*(1-a))}}}],
['g1',u=>{const x=-34+u*17;cHero.go(x,-2);tower.visible=true;burn(tower,u,5);jetH.visible=true;jetH.scale.x=4+Math.sin(u*60);hero2.set('panic');cHero.b.rotation.z=.02;roofs.forEach((r,i)=>{const X=r.parent.position.x;if(r.parent.position.z>0)return;const v=(x-X+3)/17;if(v>0){r.position.y=5.2+v*9-v*v*2.2;r.position.z=v*2;r.rotation.set(v*3,Math.PI/4+v*4,v*2.4)}});for(let i=0;i<20;i++){const a=(u*1.5+i/20)%1;puff(i,x-3-a*9,.5+a*2,-2+Math.sin(i*5)*1.5,.4+a*1.5,.8*(1-a))}const X=mix(x-3,x-5,ss(0,2,u));cam(X+1,5.5,29,X-.5,4.4,-6,54);shake(.09,u);num(hero2,NN,90,Y,1.0,0)}],
['g2',u=>{const v=u-.0,x=37.3-9*Math.exp(-v*4.5);cHero.go(x-1,-2);tower.visible=true;burn(tower,u,.6);hero2.set(u<1?'panic':'flat');cHero.b.rotation.z=-.08*Math.exp(-v*3)*Math.cos(v*16);hero2.hd.rotation.y=mix(0,.9,ss(.9,1.15,u));
  cPush.go(31.2+u*.35,2.3);pushPose(u*(u<1.1?1:0),31.2+u*.35-3.05,2.3,0);if(u>1.1){hero.set('panic');hero.up.rotation.x=.25;hero.hd.rotation.y=.9}for(let i=0;i<8;i++){const a=cl(u*.9+i*.02);puff(i,x-3.5-i*.5,.3+a,-2,.3+a*.7,.6*(1-a))}cam(32.9,4.4,21.5,32.9,3.9,-3,52);num(hero2,NN,110,Y,1.0,0);num(hero,'0',130,'#ff6a5a',1.05,0)}],
['g3',u=>{const y=.8+u*u*9+u*5;cHero.go(18,0);cHero.position.y=y;cHero.rotation.z=1.35;tower.visible=true;burn(tower,u,3);jetH.visible=true;jetH.scale.set(5,8+Math.sin(u*70)*1.5,5);hero2.set('panic');hero2.aL.rotation.set(-2.7,0,.4);hero2.aR.rotation.set(-2.7,0,-.4);const k=ss(.35,1.5,u);window.night=k;S.background.lerpColors(new T.Color('#7cc8f5'),new T.Color('#150f33'),k);S.fog.color.lerpColors(new T.Color('#a9dcf7'),new T.Color('#150f33'),k);S.fog.near=45;S.fog.far=130;
  cam(17.5,y+7+u*2,19,14.6,y+1.8,0,60);for(let i=0;i<22;i++){const a=(u*1.3+i/22)%1;puff(i,18+Math.sin(i*4)*(.6+a*2),y-4-a*12,Math.cos(i*4)*(.6+a*2),.4+a*1.6,.8*(1-a))}shake(.08,u);num(hero2,NN,120,Y,1.1,0)}],
['e1',u=>{planet();cHero.go(-2.3,600,1,-.02);tower.visible=true;burn(tower,u,.01);cHero.rotation.z=.02;hero2.set('flat');hero2.hd.rotation.y=mix(.9,.75,ss(0,1,u));show(alien,1.2,603.2,-.9,-.08);alien.hd.rotation.x=.1*Math.max(0,Math.sin(u*10));alien.aL.rotation.set(-1.3,0,-.3);alien.aR.rotation.set(-1.15+Math.sin(u*14)*.15,0,.5);pad.visible=true;for(let i=0;i<8;i++){const a=(u*.5+i/8)%1;puff(i,.3+Math.sin(i*3)*1.2,8+a*3,600,.2+a*.7,.5*(1-a))}cam(-.1,2.9,mix(613.8,612.4,ss(0,1.8,u)),-.4,2.35,600.5,46);num(hero2,NN,130,Y,1.0,u);num(alien,'0',150,'#ff6a5a',1.75,u)}],
['i1',u=>{planet();cPush.go(-2.6,600,1,-.02);stand(.5,603,0,u<.95?'happy':'sad',-.06);const h=.95,v=u-h;hero.hd.rotation.x=v>0?.18*ss(0,.3,v):-.15;cam(.2,2.6,mix(611.8,610.6,ss(0,1.6,u)),.2,2.25,602,42);if(v<0)num(hero,NN.slice(0,5),240,Y,1.5,0);else{num(hero,'0',240*(1+.5*Math.exp(-v*9)),'#ff6a5a',1.5,0);if(v<.3)shake(.08*Math.exp(-v*9),u)}if(v>0&&v<.4)boomS(u,h,.9,3.4,602.6,8)}],
['i2',u=>{planet();const x=-3.2+u*1.15;pp(x);pushPose(u,x-3.05,600,yP(x-3.05));hero.position.z=600;show(alien,1.1,596.6,-.3,-.1);alien.aR.rotation.set(-2.6,0,-.3+Math.sin(u*9)*.3);cam(mix(-3,-1.6,ss(0,3.6,u)),3.2,615.5,mix(-3,-1.9,ss(0,3.6,u)),2.7,600,46);num(hero,'0',150,'#ff6a5a',1.0,u);num(alien,'0',90,'#ff6a5a',1.7,u);dust(u,x)}],
['j1',u=>{planet();const go=2.0,v=u-go;let x=1.0+Math.min(u,1.0)*.3;onionD.visible=true;onionD.rotation.y=Math.PI/2-1.0*ss(.3,.6,u)*(1-ss(1.5,1.8,u));onionD.f.material.map=v>-.6?F.grit:F.happy;onionD.position.y=1.15+Math.abs(Math.sin(u*8))*.08;
  const near=ss(.0,.35,u);if(v>0){x+=v*v*20+v*4}pp(x);if(v>0){cPush.position.y+=v*v*7;cPush.rotation.z+=cl(v*.5,0,.35);jetP.visible=true;jetP.scale.set(4,6+Math.sin(u*70),4)}
  const hx0=1.3-3.05,hz=600.2+1.8*ss(1,1.6,u);if(v<.35){stand(hx0+.3*ss(1,1.3,u),hz,u<1?Math.PI/2:.9,v<0?(u<.7?'flat':'panic'):'panic',yP(hx0));if(u<.7){hero.up.rotation.x=.3}if(v>0)hero.up.rotation.x=-.4}else{const hx=hx0+.3+(v-.35)*1.6;pushPose(u,hx,hz,yP(hx));hero.up.rotation.x=.2;hero.aL.rotation.x=-Math.sin(u*17)*1.1-.3;hero.aR.rotation.x=Math.sin(u*17)*1.1-.3;hero.set('panic')}
  if(v>0){for(let i=0;i<18;i++){const a=cl(v*1.0-i*.01);puff(i,.0+Math.cos(i*2.4)*a*3,.2+a*1.6*(i%3+1)*.5,600+Math.sin(i*2.4)*a*2.5,.3+a*1.1,.8*(1-a))}}
  const F1=ss(2.2,3.2,u);cam(mix(.2,1.2,F1),3.1,mix(612.5,614.6,F1),mix(-.4,.9,F1),2.5,600,46);const f=u>.85;const k=1+.9*Math.exp(-(u-.85)*8);if(v<.45)num(onionD,f?NN:'0',f?Math.min(300,210*k):150,f?Y:'#ff6a5a',1.75,0);num(hero,'0',150,'#ff6a5a',1.0,u);if(f&&u<1.4)shake(.07*Math.exp(-(u-.85)*6),u);if(v>0)shake(.13*Math.exp(-v*2.5),u)}]];
const yP=x=>Math.sqrt(PR*PR-x*x)-PR-.02;
function pp(x){cPush.go(x,600);cPush.position.y=yP(x);cPush.rotation.z=-x/PR}
function dust(u,x){for(let i=0;i<4;i++){const a=(u*2+i/4)%1;puff(i,x-3.6-a*1.2,a*.5,600,.08+a*.2,.6*(1-a))}}
function planet(){S.background.set('#1a1240');S.fog.near=400;S.fog.far=900}
const shots=order.map(([id,f],i)=>[i?at[id]-.08:0,i+1<order.length?at[order[i+1][0]]-.08:D0+1,f]);
const look=makeLook({S,C,R,sun,town,W,H});
const caps=ST.lines.map(l=>[l.at,DUR[l.id]*K,l.caption,l.other]);
const HO=[[0,.203,.388],[0,.214,.398]],huss=ST.trips.flatMap((s,k)=>HO[k%2].map(o=>s+o*K));
const txt=(s,x,y,size,col,sw=.2)=>{g.font=size+'px Anton';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=size*sw;g.strokeStyle='#111';g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y)};
window.frame=(n)=>{const t=n/30*K+1e-4;let sh=shots.find(s=>t>=s[0]&&t<s[1])||shots.at(-1);
 for(const a of actors){a.visible=false;a.rotation.set(0,0,0)}
 for(const q of[hero,hero2,post,postD,dent,dentD,alien]){q.b.position.set(0,0,0);q.b.rotation.set(0,0,0);q.hd.rotation.set(0,0,0);pose(q);for(const l of[q.aL,q.aR])l.rotation.set(0,0,0)}[hero2,postD,dentD].forEach(sit);
 for(const c of[cHero,cPush,cPost,cDent,cPig]){c.b.position.set(0,0,0);c.b.rotation.set(0,0,0);c.bon.rotation.z=0}pig.hd.rotation.set(0,0,0);
 tower.visible=onionE.visible=onionD.visible=jetH.visible=jetP.visible=false;tower.rotation.z=0;roofs0();S.background.set('#7cc8f5');S.fog.color.set('#a9dcf7');S.fog.near=45;S.fog.far=120;tags=[];
 window.night=0;sh[2](t-sh[0]);folk.forEach((q,i)=>{const b=(t+i*.77)%2.9<.13&&F[q.cur+'_b'];q.f.material.map=b||F[q.cur]});town.visible=C.position.z<200;space.visible=!town.visible;
 look.render(t,{space:space.visible,night:window.night});g.drawImage(R.domElement,0,0,W,H);
 for(const[p,s,dy,size,col]of tags){const v=p.project(C);g.font=size+'px Anton';const hw=g.measureText(s).width/2+30;txt(s,cl((v.x+1)*W/2,hw,W-hw),(1-v.y)*H/2+dy,size,col)}
 for(const h of huss){const u=t-h;if(u>=0&&u<.6){const i=huss.indexOf(h),x=[270,540,810][i%3],k=u<.1?.6+u*5:1.1-Math.min(.1,(u-.1));g.save();g.globalAlpha=cl((.6-u)*6);g.translate(x,[430,300,430][i%3]-u*70);g.rotate([-.14,0,.14][i%3]);g.scale(k,k);txt('HUSS',0,0,160,'#ffe14a');g.restore()}}
 for(const[a,d,s,q]of caps){const u=t-a;if(u<0||u>d+.22||caps.some(c=>c[0]>a&&t>=c[0]))continue;const ws=s.toUpperCase().split(' '),tot=ws.join('').length+ws.length;let c=0,wd=ws.at(-1),w0=0;
  for(const w of ws){const st=c/tot*d,en=(c+w.length+1)/tot*d;c+=w.length+1;if(u>=st&&(u<en||w===ws.at(-1)&&c>=tot)){wd=w;w0=st;break}}
  const v=(u-w0)/K,k=v<.08?.75+v*3.6:1.04-Math.min(.04,v-.08);let size=170;g.font=size+'px Anton';size*=Math.min(1,900/g.measureText(wd).width);
  g.save();g.translate(W/2,1400);g.scale(k,k);txt(wd,0,0,size,q?'#ff9ad0':'#fff');g.restore()}
};
window.grab=(q=.92)=>o.toDataURL('image/jpeg',q);window.ready=1;
