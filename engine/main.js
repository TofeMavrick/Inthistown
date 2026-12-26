import * as T from 'three';
import {mergeGeometries} from './node_modules/three/examples/jsm/utils/BufferGeometryUtils.js';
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
// ---- cast
const SKE=new T.MeshLambertMaterial({color:'#8f5a38',emissive:'#2e170a'});
const shirt=tex(512,512,c=>{c.textAlign='center';c.fillStyle='#ffffff';c.font='210px Anton';c.fillText(ST.band[0],256,235);c.font='160px Anton';c.fillText(ST.band[1],256,420)});
function bigman(){const q=grp(S),b=grp(q);q.b=b;const top='#ff7a2a',sh='#2b3a67';
 const leg=x=>{const l=grp(b,x,1.0,0);box(l,.92,.72,1.0,sh,0,-.26,0,.2);const n=grp(l,0,-.5,0);l.kn=n;box(n,.66,.44,.7,SKE,0,-.1,0,.14);box(n,.74,.24,1.0,'#e8323c',0,-.38,.1,.1);box(n,.77,.09,1.04,'#fff',0,-.465,.1,.03);return l};q.lL=leg(.56);q.lR=leg(-.56);
 q.up=grp(b,0,1.0,0);box(q.up,2.5,1.25,2.0,top,0,.5,0,.55);box(q.up,2.15,1.3,1.6,top,0,1.05,-.02,.5);box(q.up,2.2,.3,1.75,sh,0,.0,0,.14);
 decal(q.up,1.35,1.35,shirt,0,.72,1.012);
 const arm=s=>{const l=grp(q.up,1.12*s,1.38,0);box(l,.68,.72,.76,top,.12*s,-.2,0,.24);box(l,.52,.72,.56,SKE,.18*s,-.72,0,.2);box(l,.5,.36,.54,SKE,.18*s,-1.14,.02,.17);l.rotation.z=.22*s;return l};q.aL=arm(1);q.aR=arm(-1);
 q.hd=grp(q.up,0,1.66,.05);box(q.hd,1.12,.42,1.0,SKE,0,.12,0,.2);box(q.hd,1.02,.98,.94,SKE,0,.5,0,.24);q.f=decal(q.hd,.8,.8,F.happy,0,.5,.482);
 add(q.hd,new T.SphereGeometry(.1,14,12),SKE,0,.46,.5);for(const s of[-1,1]){const e=add(q.hd,new T.SphereGeometry(.14,12,10),SKE,.53*s,.46,0);e.scale.x=.55;const k=add(q.hd,new T.SphereGeometry(.12,12,10),'#b06a48',.33*s,.34,.42);k.scale.z=.45}
 // curly black hair: lots of small curls
 const hr=new T.MeshLambertMaterial({color:'#1a1412'});let n=0;for(let i=0;i<190;i++){const y=1-i/190*1.35,r=Math.sqrt(Math.max(0,1-y*y)),a=i*2.39996,X=Math.cos(a)*r*.56,Z=Math.sin(a)*r*.54,Y=.62+y*.5;if(Z>.2&&Y<.92)continue;if(Y<.42&&Z>-.1)continue;const c=add(q.hd,new T.TorusGeometry(.075,.05,7,12),hr,X,Y,Z);c.rotation.set(i*1.7,i*2.3,i*.9);c.castShadow=false;const s=add(q.hd,new T.SphereGeometry(.115,9,7),hr,X*.9,Y-.02,Z*.9);s.castShadow=false}
 q.cur='happy';q.big=1;q.set=k=>{q.cur=k;q.f.material.map=F[k]};folk.push(q);return q}
const eli=bigman();
const wood='#c98a4b',wood2='#a96c34';
// chairs keep every part's home position so they can be smashed and rebuilt from the clock alone
const chairs=[];const reg=q=>{q.parts=[];q.traverse(m=>{if(m.isMesh&&m.parent===q.k)q.parts.push([m,m.position.clone(),m.rotation.clone()])});chairs.push(q);return q};
function kitchen(c=wood,s=1){const q=grp(S),k=grp(q);q.k=k;q.scale.setScalar(s);const d=new T.Color(c).multiplyScalar(.78).getStyle();box(k,1.3,.16,1.2,c,0,1.0,0,.06);q.legs=[];for(const[x,z]of[[.52,.46],[-.52,.46],[.52,-.46],[-.52,-.46]])q.legs.push(box(k,.16,1.0,.16,d,x,.5,z,.04));
 for(const x of[-.56,.56])box(k,.15,1.3,.15,d,x,1.7,-.52,.04);box(k,1.24,.78,.13,c,0,1.95,-.52,.06);q.fc=decal(k,.7,.7,F.panic,0,1.93,-.45);return reg(q)}
function office(c='#3a4252'){const q=grp(S),k=grp(q);q.k=k;for(let i=0;i<5;i++){const a=i*1.2566,m=box(k,.75,.1,.14,'#22252b',Math.cos(a)*.36,.2,Math.sin(a)*.36,.03);m.rotation.y=-a;const w=add(k,new T.SphereGeometry(.1,10,8),'#111',Math.cos(a)*.72,.1,Math.sin(a)*.72)}
 q.rod=cyl(k,.07,.07,.8,'#cfd5dc',0,.6,0,12);q.st=box(k,1.4,.24,1.3,c,0,1.08,0,.1);q.bk=box(k,1.25,1.2,.2,c,0,1.95,-.62,.1);q.bar=box(k,.14,.7,.1,'#22252b',0,1.3,-.72,.02);q.fc=decal(k,.75,.75,F.panic,0,2.0,-.515);return reg(q)}
const kc=kitchen(),oc=office();
const herd=[kitchen('#e05a4a',.8),kitchen('#f2b93a',.95),kitchen('#4a9be0',.75),kitchen('#c98a4b',.9),kitchen('#8a5fd0',.7),kitchen('#4fb06a',.85),kitchen('#f08ab4',.78)];
// park bench that works as a catapult
const bench=grp(S);bench.tip=grp(bench,0,.95,0);for(let i=0;i<4;i++)box(bench.tip,5.2,.12,.26,'#8a5a30',0,0,-.45+i*.3,.03);for(let i=0;i<3;i++)box(bench.tip,5.2,.24,.09,'#8a5a30',0,.45+i*.3,-.62,.03);for(const x of[-2.2,0,2.2])box(bench.tip,.12,1.35,.12,'#2f4a45',x,.55,-.7,.02);
for(const s of[-1,1]){const l=box(bench,.16,1,.9,'#2f4a45',.25*s,.45,-.05,.03);l.rotation.z=.25*s}
const gent=person({top:'#5b6070',legs:'#444857',shoes:'#222',hair:'#c9c4bb'});{const h=gent.hd;const p=cyl(h,.44,.46,.42,'#23242b',0,1.0,0,24);cyl(h,.7,.7,.07,'#23242b',0,.8,0,28);cyl(h,.475,.475,.1,'#c23a4a',0,.88,0,24);box(h,.46,.12,.1,'#c9c4bb',0,.2,.37,.04);add(h,new T.TorusGeometry(.13,.022,8,22),'#ffcf5a',.13,.41,.38);
 const n=grp(gent.up,0,.55,.78);n.rotation.x=-.25;gent.news=n;const pt=tex(512,340,c=>{c.fillStyle='#f3efe2';c.fillRect(0,0,512,340);c.fillStyle='#222';c.font='64px Anton';c.textAlign='center';c.fillText('CHAIRS MISSING',256,78);for(let i=0;i<8;i++)for(const x of[24,270])c.fillRect(x,110+i*27,215-(i%3)*30,9)});box(n,1.3,.86,.03,'#f3efe2',0,0,0);const d=decal(n,1.28,.84,pt,0,0,.02)}
// the special chair
const mega=grp(S);{const st='#aeb8c4',dk='#6f7a88';box(mega,3.3,1.0,2.7,st,0,.55,0,.1);box(mega,3.3,3.1,.6,st,0,2.35,-1.25,.12);for(const s of[-1,1])box(mega,.5,1.0,2.7,dk,1.65*s,1.45,0,.12);box(mega,3.8,.2,3.0,dk,0,.1,0,.05);
 const rv=(x,y,z)=>add(mega,new T.SphereGeometry(.075,10,8),'#e6ebf0',x,y,z);for(let i=0;i<7;i++){rv(-1.44+i*.48,.92,1.36);rv(-1.44+i*.48,.24,1.36);rv(-1.44+i*.48,3.76,-.94)}
 decal(mega,2.6,.6,signT('ELI PROOF','#ffd21f','#111',780,180,140),0,.58,1.37)}mega.userData.shiny=true;
function elephant(){const q=grp(S),b=grp(q);q.b=b;const g='#93a0b0',g2='#7d8a9b';box(b,1.9,1.9,1.6,g,0,1.15,0,.5);for(const s of[-1,1]){const l=grp(b,.55*s,.55,.6);box(l,.62,.62,1.15,g2,0,0,.4,.18);box(l,.5,.4,.08,'#e9dfd0',0,0,.98,.1);const a=grp(b,.95*s,1.7,.2);box(a,.45,1.15,.5,g2,.1*s,-.4,.1,.16);a.rotation.z=.35*s;a.rotation.x=-.4;q[s>0?'aL':'aR']=a}
 q.hd=grp(b,0,2.1,.25);box(q.hd,1.35,1.25,1.15,g,0,.5,0,.36);q.er=[];for(const s of[-1,1]){const e=grp(q.hd,.62*s,.62,-.1);box(e,1.05,1.2,.14,g2,.5*s,-.02,0,.07);box(e,.78,.92,.05,'#e5a9b0',.48*s,-.02,.07,.02);q.er.push(e);const t=add(q.hd,new T.ConeGeometry(.09,.5,12),'#fffbee',.33*s,.0,.62);t.rotation.x=Math.PI*.72;add(q.hd,new T.SphereGeometry(.085,12,10),'#15110f',.36*s,.68,.555);add(q.hd,new T.SphereGeometry(.026,8,6),'#fff',.38*s,.71,.63)}
 q.tr=[];let p=grp(q.hd,0,.36,.55);for(let i=0;i<6;i++){box(p,.36-.03*i,.34,.36-.03*i,i%2?g:g2,0,-.13,0,.1);q.tr.push(p);p=grp(p,0,-.25,.02)}
 const c=grp(q.hd,0,1.1,0);add(c,new T.ConeGeometry(.3,.62,20),'#e8407a',0,.3,0);add(c,new T.SphereGeometry(.1,10,8),'#ffe14a',0,.63,0);return q}
const ele=elephant();
const eng=person({top:'#ffb321',legs:'#4a4f5c',shoes:'#5a3a22',hair:'#7a2f1a',skin:'#e9b48c'});{const h=eng.hd;add(h,new T.SphereGeometry(.6,26,14,0,7,0,1.6),'#fff',0,.68,-.02).scale.y=.85;cyl(h,.7,.7,.06,'#fff',0,.69,.08,26);box(h,.12,.12,.95,'#fff',0,1.17,0,.04);for(const s of[-1,1])add(h,new T.SphereGeometry(.16,10,8),'#7a2f1a',.42*s,.18,-.1);for(const y of[.28,.62])box(eng.up,1.03,.1,.57,'#f6f6f6',0,y,0)}
const own=person({top:'#f7f2e8',legs:'#7a4a8a',shoes:'#333',hair:'#18b0b8',skin:'#f0bf9a',face:'flat'});{const h=own.hd;for(const s of[-1,1])box(h,.16,.75,.62,'#18b0b8',.42*s,.38,-.03,.07);box(h,.82,.16,.14,'#18b0b8',0,.7,.36,.05);box(own.up,.86,1.0,.08,'#e8528a',0,.36,.3,.04);for(const s of[-1,1]){add(h,new T.TorusGeometry(.12,.02,8,20),'#ffb300',.13*s,.42,.385)}}
const chunks=[];for(let i=0;i<26;i++){const m=box(S,.35+.3*(i%3),.22,.3+.25*(i%2),['#4b5058','#7a5230','#5f646d'][i%3],0,0,0,.04);chunks.push(m)}
const hole=new T.Mesh(new T.CircleGeometry(1,40),new T.MeshBasicMaterial({color:'#0d0806'}));hole.rotation.x=-Math.PI/2;S.add(hole);
const crk=[];for(let i=0;i<14;i++){const g=grp(S);let x=0,z=0;for(let k=0;k<4;k++){const m=box(g,.62,.012,.13-.028*k,'#14100e',.28+k*.5,0,(k%2?.09:-.09));m.rotation.y=(k%2?-.35:.35);m.castShadow=false}g.rotation.y=i*.4488+.2;crk.push(g)}
const pufG=mergeGeometries([[0,0,0,.62],[.55,.1,.15,.45],[-.5,.05,.2,.48],[.1,.5,-.05,.46],[-.1,-.1,.5,.42],[.2,.05,-.5,.44]].map(([x,y,z,s])=>new T.SphereGeometry(s,12,9).translate(x,y,z)));const smoke=[];for(let i=0;i<26;i++){const m=new T.Mesh(pufG,new T.MeshLambertMaterial({color:'#f3ede2'}));m.rotation.set(i,i*2.1,i*.7);S.add(m);smoke.push(m)}
const actors=[eli,...chairs,bench,gent,mega,ele,eng,own,hole,...chunks,...crk,...smoke];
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
{const cs=grp(town,40.2,0,5.6);cyl(cs,.07,.07,3,'#777',-.0,1.5,0);const h=grp(town,36,0,-13);cs.visible=false;box(h,15,5,7,'#e9eef2',0,2.5,0);box(h,15.4,.4,7.4,'#33475f',0,5.1,0);const d=decal(h,7,2,signT('TOWN HALL','#1f5fae','#fff',1024,292,190),-3.6,3.85,3.56);box(h,2.6,2.6,.1,'#8fd0ee',0,1.3,3.5);for(const X of[-4.7,4.7])box(h,3,1.5,.1,'#8fd0ee',X,1.7,3.5)}
// crossing at x=70
for(let i=0;i<7;i++)box(town,2.6,.02,.65,'#f6f6f2',70,.015,-3.6+i*1.2).castShadow=false;
// ---- chair shop, z=600
const space=grp(S,0,0,600),fallS=grp(space,60,0,0);const shopC=[];
{const shop=grp(space);box(shop,30,.2,24,'#d9b88c',0,-.1,0);for(let i=0;i<15;i++)box(shop,.05,.02,24,'#b8925f',-14+i*2,.01,0).castShadow=false;box(shop,34,30,.4,'#f6d9c4',0,15,-7);box(shop,30,1.1,.5,'#fff4e6',0,.5,-6.8);for(let i=0;i<16;i++)box(shop,.9,30,.04,'#f2c9b0',-14+i*1.9,15,-6.78);
 decal(shop,7.4,1.7,signT('CHAIR SHOP','#c2334d','#fff',1100,250,200),0,7.9,-6.7);decal(shop,6.0,.95,signT('GRAND OPENING TODAY','#ffd84a','#222',1000,158,120),0,6.35,-6.7);
 for(let i=0;i<17;i++){const f=add(shop,new T.ConeGeometry(.3,.6,3),['#e8528a','#ffd84a','#3fa7e0','#58b06a'][i%4],-5.6+i*.7,9.75-Math.sin(i/16*Math.PI)*.6,-6.3);f.rotation.x=Math.PI}
 box(shop,12,.22,1.3,'#8a5a36',0,3.0,-6);
 for(let i=0;i<8;i++){const top=i<4,c=kitchen(['#e05a4a','#4a9be0','#f2b93a','#4fb06a','#8a5fd0','#f08ab4','#c98a4b','#35b5a5'][i],top?.72:.95);c.home=top?[-3.6+i*2.4,3.12,594.2]:[[-3.6,0,597],[3.7,0,597.2],[-4.3,0,601.2],[3.2,0,601.4]][i-4];c.top=top;shopC.push(c);actors.push(c)}
 const wells=['#7a5230','#8f5f35','#a5562f','#c0432a','#e2622a','#c0432a','#8f5f35','#6b4426'];fallS.w=[];for(let i=0;i<16;i++){const g=grp(fallS,0,0,-3.2);box(g,16,3,.6,wells[i%8],0,0,0);for(let k=0;k<7;k++)add(g,new T.IcosahedronGeometry(.25+.2*(k%3),0),new T.Color(wells[i%8]).multiplyScalar(k%2?1.35:.7).getStyle(),-4.5+k*1.5,Math.sin(k*5+i)*1.1,.32);if(i==3||i==11){const bn=grp(g,-2.1,0,.45);box(bn,1.5,.2,.15,'#fff6e0',0,0,0,.08);for(const s of[-1,1])for(const y of[-.13,.13])add(bn,new T.SphereGeometry(.17,12,10),'#fff6e0',.75*s,y,0)}fallS.w.push(g)}}
// helpers
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,k)=>a+(b-a)*k;
const cam=(x,y,z,X,Y,Z,f=50)=>{C.position.set(x,y,z);C.fov=f;C.updateProjectionMatrix();C.lookAt(X,Y,Z);sun.target.position.set(X,0,Z);sun.position.set(X+12,26,Z+16)};
const shake=(k,t)=>{C.position.x+=Math.sin(t*91)*k;C.position.y+=Math.sin(t*117+1)*k};
const puff=(i,x,y,z,s,op)=>{const m=smoke[i];m.visible=op>.01&&s>0;m.position.set(x,y,z);m.scale.setScalar(Math.max(s*Math.min(1,op*1.7),.001));m.material.opacity=1};
const show=(q,x,z,ry=0,y=.12)=>{q.visible=true;q.position.set(x,y,z);q.rotation.set(0,ry,0)};
const boomS=(t,t0,x,y,z,n=16)=>{const u=t-t0;if(u<0||u>1.0)return;const e=1-Math.exp(-u*5);for(let i=0;i<n;i++){const a=i*2.4;puff(i,x+Math.cos(a)*(.9+e*(1.3+i%3*.45)),y+.15+e*(.25+i%4*.3),z+Math.sin(a)*(.7+e*1.2),(.3+i%3*.11)*(1-Math.pow(u,2.2)),1)}};
let tags=[];const tag=(p,s,dy=0,size=52,col='#fff')=>tags.push([p.clone(),s,dy,size,col]);
const pop=(t,t0,d,x,y,z,s,size=180,col='#ffe14a')=>{const v=t-t0;if(v>0&&v<d)tag(new T.Vector3(x,y,z),s,0,size*(1+.5*Math.exp(-v*14)),col)};
const name=()=>{eli.hd.updateWorldMatrix(true,false);const p=new T.Vector3().applyMatrix4(eli.hd.matrixWorld);p.y+=1.62;tag(p,NAME,0,54)};
const roofs0=()=>{};
const smash=(q,v,y0=0,w=1)=>{q.parts.forEach(([m,p,r],i)=>{if(v<=0)return;const a=i*2.4+.5,s=(1.5+(i%4)*.7)*w;const y=p.y+(2.2+(i%3)*1.2)*v-7*v*v,f=.1+(i%3)*.04;const done=y<f;const tt=done?((2.2+(i%3)*1.2)+Math.sqrt((2.2+(i%3)*1.2)**2+28*(p.y-f)))/14:v;const t=Math.min(v,tt);m.position.set(p.x+Math.cos(a)*s*t,Math.max(f,y),p.z+Math.sin(a)*s*t*.8+.5*t);m.rotation.set(r.x+t*(3+i%3),r.y+t*2,r.z+t*(4-i%4))});if(v>0&&q.fc)q.fc.position.z+=.09};
const sitE=(k)=>{eli.lL.rotation.x=eli.lR.rotation.x=-1.42*k;eli.lL.kn.rotation.x=eli.lR.kn.rotation.x=1.3*k;eli.aL.rotation.x=eli.aR.rotation.x=-.45*k};
const walkE=(u,sp=9,a=.5)=>{const p=u*sp;eli.lL.rotation.x=Math.sin(p)*a;eli.lR.rotation.x=-Math.sin(p)*a;eli.aL.rotation.x=-Math.sin(p)*a*.9;eli.aR.rotation.x=Math.sin(p)*a*.9;eli.b.position.y=Math.abs(Math.cos(p))*.14;eli.b.rotation.z=Math.sin(p)*.05;eli.b.scale.set(1+.03*Math.cos(2*p),1-.03*Math.cos(2*p),1+.03*Math.cos(2*p))};
const jig=(v,k=.12)=>{const w=k*Math.exp(-v*4)*Math.cos(v*22);eli.b.scale.set(1+w,1-w,1+w)};
const chairRun=(q,x,z,u,i,ry=Math.PI/2)=>{q.visible=true;const p=u*24+i*1.7;q.position.set(x,.12+Math.abs(Math.sin(p))*.35,z);q.rotation.set(0,ry,Math.sin(p)*.12);q.legs.forEach((l,j)=>{l.rotation.x=Math.sin(p+(j%3?0:3))*.6});q.fc.material.map=F.panic};
const at=Object.fromEntries(ST.lines.map(l=>[l.id,l.at])),D0=ST.duration;
const DOWN=.95; // seconds from sitting to impact
const order=[
['a1',u=>{const p=ss(.0,1.5,u);show(eli,0,mix(-1.2,3.2,p),0,mix(0,0,p));if(u<1.5)walkE(u,8,.4);eli.set(u<1.6?'happy':'sad');
  [[-2.6,3.4,0],[2.6,3.2,1],[-2.2,.2,3],[2.7,-.2,5]].forEach(([x,z,k],i)=>{const q=herd[k],r=ss(1.0+i*.12,2.4+i*.12,u);if(r>0)chairRun(q,x+Math.sign(x)*r*5,z,u,i,Math.sign(x)*Math.PI/2*ss(0,.15,r));else{show(q,x,z,x>0?-.35:.35,0);q.position.x+=Math.sin(u*60)*.025}q.fc.material.map=F.panic});cam(mix(-.6,.2,u/3),2.9,mix(16.5,14.4,ss(0,2.6,u)),0,2.35,1,44);name()}],
['a2',u=>{show(eli,0,3.2,.0,0);eli.set(u<1.1?'flat':'happy');eli.aR.rotation.set(-1.9,0,-.5);eli.aR.rotation.x=-1.9+Math.sin(u*9)*.12*(u<1.4?1:0);jig(Math.max(0,u-.95),u>.95?.1:0);eli.hd.rotation.y=Math.sin(u*2)*.12;cam(mix(1.6,.6,ss(0,2.4,u)),2.9,mix(14.2,13.2,ss(0,2.4,u)),.05,2.75,3,42);pop(u,.95,3,0,5.15,3.2,'500 KG',230);if(u>.95&&u<1.4)shake(.1*Math.exp(-(u-.95)*7),u);if(u<.95)name()}],
['b1',u=>{sitOn(u,kc,0,2.4,'CRUNCH!','#ff7a4a')}],
['b2',u=>{const h=DOWN,v=u-h;show(oc,0,2.4,.0,.02);
  if(v<0){const w=ss(0,.6,u),k=ss(.6,h,u);show(eli,mix(-4.6,0,w),mix(3.6,2.55,k),mix(1.3,0,ss(.35,.65,u)),k+.5*Math.sin(k*Math.PI));if(u<.6)walkE(u,15,.6);sitE(k);oc.position.x=Math.sin(u*70)*.03;eli.set('happy');cam(2.4,3.0,14,0,2.4,2,46)}
  else{const sq=Math.min(1,v/.35),up=v>.35?v-.35:0,y=up?5.2*Math.sin(Math.min(1,up/1.15)*Math.PI*.62)*1.3:0;const hh=v<.35?-.5*ss(0,.3,v):y;
   oc.st.position.y=1.08+hh;oc.bk.position.y=1.95+hh;oc.fc.position.y=2.0+hh;oc.bar.position.y=1.3+hh;oc.rod.scale.y=Math.max(.3,(.8+hh)/.8);oc.rod.position.y=.2+(.8+hh)/2;
   show(eli,0,2.55,up*5,1.0+hh);oc.rotation.y=up*5;sitE(1);eli.set(v<.3?'flat':'panic');if(up){eli.aL.rotation.set(-2.6,0,.6);eli.aR.rotation.set(-2.6,0,-.6)}jig(v,.14);cam(mix(2.4,1.4,ss(.35,.8,v)),mix(3.0,3.6,ss(.35,1.0,v)),mix(14,18,ss(.35,.8,v)),0,mix(2.4,5.2,ss(.35,1.0,v)),2,48);boomS(v,.35,0,.1,2.4,12);pop(v,.35,.75,0,2.2,4,'BOING!',210);if(v<.3)shake(.1*Math.exp(-v*8),u)}}],
['b3',u=>{const h=DOWN,v=u-h;show(bench,0,2.2,0,.02);const k=v<0?0:ss(0,.12,v);bench.tip.rotation.z=.27*k;const ex=-1.75;
  const w=ss(0,.6,u),kk=ss(.6,h,u);show(eli,mix(-6.4,ex,w),mix(3.6,2.45,kk),mix(1.3,0,ss(.35,.65,u)),kk+.5*Math.sin(kk*Math.PI)-.62*k);if(u<.6)walkE(u,15,.6);sitE(kk);eli.set(v<.2?'happy':'flat');if(v>0)jig(v,.13);if(v>.5)eli.hd.rotation.set(-.45*ss(.5,.8,v),.7*ss(.5,.8,v),0);
  const gy=v<0?.35:.35+v*15-v*v*4.5;show(gent,1.9+Math.max(0,v)*.5,2.35+Math.max(0,v)*.2,0,gy-.1);sit(gent);gent.b.rotation.z=v>0?-v*5:0;gent.set(v>0?'panic':'flat');gent.news.position.set(0,.55+(v>0?v*1.5:0),.78+(v>0?v*2:0));if(v>0){gent.aL.rotation.x=gent.aR.rotation.x=-2.8}
  const t=ss(.05,.5,v);cam(mix(.1,.0,t),mix(3.0,3.8,t),mix(18.0,19.6,t),-.2,mix(2.4,4.2,t),2,46);boomS(v,0,ex,.1,2.6,12);pop(v,.02,.8,-.2,mix(5.0,6.2,t),3,'YEET!',210);if(v>0)shake(.18*Math.exp(-v*7),u)}],
['c1',u=>{const x=-32+u*6.2;chase(u,x);cam(x+.6,3.0,mix(18.4,17.4,ss(0,3,u)),x+.45,2.1,3,46)}],
['d1',u=>{show(mega,0,1,0,0);const k=ss(0,.35,u);mega.position.y=(1-k)*9;if(u>.35)boomS(u,.35,0,.1,1.4,18);show(eng,-3.1,2.6,.45,0);eng.set('happy');eng.aL.rotation.set(-1.4,0,.5+Math.sin(u*8)*.1);show(eli,3.5,1.2,-.45,0);eli.set(u<.4?'flat':'happy');eli.hd.rotation.y=-.3;if(u>1){eli.aL.rotation.set(-2.6,0,.5);eli.aR.rotation.set(-2.6,0,-.5);eli.b.position.y=Math.abs(Math.sin(u*9))*.18}cam(mix(1,.4,u/2),3.6,mix(23.5,21.8,ss(.3,2,u)),.45,1.5,2,46);if(u>.33)shake(.2*Math.exp(-(u-.33)*7),u)}],
['d2',u=>{show(mega,0,1,0,0);show(ele,0,1.45,0,1.03);const b=.95+Math.abs(Math.sin(u*7))*.0;ele.b.position.y=Math.abs(Math.sin(u*6))*.5;const land=Math.exp(-((u*6)%Math.PI)*4);ele.b.scale.set(1+.08*land,1-.08*land,1+.08*land);ele.er.forEach((e,i)=>e.rotation.y=(i?-1:1)*(.3+Math.sin(u*12)*.35));ele.tr.forEach((t,i)=>t.rotation.x=-.12-ss(0,.5,u)*.38+Math.sin(u*5+i)*.06);ele.aL.rotation.x=ele.aR.rotation.x=-1.2+Math.sin(u*12)*.5;show(eng,-2.9,3.4,.6,0);eng.set('happy');eng.aL.rotation.set(-2.7,0,.35);cam(mix(3.2,1.8,ss(0,2.6,u)),3.8,mix(17.6,16.0,ss(0,2.6,u)),-.35,1.9,1.5,46);shake(.05*land,u)}],
['d3',u=>{const k=ss(.05,.75,u);show(mega,0,1,0,0);show(eli,0,mix(4.0,1.75,k),0,mix(0,.62,k));sitE(ss(.2,.75,u));eli.set(u<.75?'grit':'panic');const v=u-.75;if(v>0){jig(v,.1);shake(.12*Math.exp(-v*6),u);boomS(v,0,0,.1,2.2,14)}eli.hd.rotation.y=v>.4?Math.sin((v-.4)*7)*.35:0;cam(mix(2.6,.9,ss(.7,1.8,u)),3.2,mix(15,11.8,ss(.7,1.9,u)),0,mix(2.0,2.1,ss(.7,1.9,u)),1.5,46)}],
['d4',u=>{show(mega,0,1,0,0);show(eli,0,1.75,0,.62);sitE(1);eli.set('happy');eli.aL.rotation.set(-2.7,0,.5+Math.sin(u*14)*.1);eli.aR.rotation.set(-2.7,0,-.5-Math.sin(u*14)*.1);show(eng,-3.0,3.0,.7,0);eng.set('happy');eng.aL.rotation.set(-2.9,0,.2);eng.aR.rotation.set(-2.9,0,-.2);eng.b.position.y=Math.abs(Math.sin(u*9))*.3;cam(-.2,3.6,mix(17.4,16.6,u),-.4,1.9,1.5,46);cracks(ss(.5,1.3,u)*.55)}],
['d5',u=>{if(u<1.75){show(mega,0,1,0,0);const g=Math.max(0,u-.75),dn=g*g*11+ss(0,.7,u)*.25;mega.position.y=-dn;mega.rotation.z=Math.sin(u*40)*.012;show(eli,0,1.75,0,.62-dn);sitE(1);eli.set(u<.45?'flat':'panic');if(g>0){eli.aL.rotation.set(-2.9,0,.35);eli.aR.rotation.set(-2.9,0,-.35)}hole.visible=u>.6;hole.position.set(0,.07,1.2);hole.rotation.x=-Math.PI/2;hole.scale.setScalar(.2+2.9*ss(.6,.85,u));cracks(.55+.6*ss(0,.7,u));show(eng,-3.3,3.0,.9,0);eng.set('panic');eng.hd.rotation.x=.35*ss(.8,1.3,u);if(g>0)chunks.forEach((c,i)=>{const a=i*2.4;c.visible=g<1;c.position.set(Math.cos(a)*(2+g*4),.1+g*(3+i%4)-7*g*g,1.2+Math.sin(a)*(1.6+g*3));c.rotation.set(g*7+i,g*5,i)});boomS(u,.78,0,.2,1.4,24);cam(mix(-.2,1.2,u/1.75),mix(3.6,6.6,ss(.5,1.6,u)),16.6,-.4,mix(1.9,1.0,ss(.6,1.5,u)),1.5,46);shake(.07+(g>0?.16*Math.exp(-g*4):0),u)}else{fall(u-1.75)}}],
['e1',u=>{shopSet(u);const h=.3,v=u-h,y=v<0?mix(12,.62,(u/h)**1.5):.62;show(mega,0,598.8,0,y-.62+(v>0?.0:0));mega.rotation.z=v>0?.07*(1-Math.exp(-v*6)):0;show(eli,0,599.55,0,y);sitE(1);eli.set(v<.7?'panic':'happy');if(v>0)jig(v,.17);if(v>0){boomS(v,0,0,.1,600.3,22);chunks.forEach((c,i)=>{if(i>14)return;const a=i*2.4;c.visible=true;c.position.set(Math.cos(a)*(1.8+Math.min(v,.7)*3.4),Math.max(.1,.2+v*(4+i%4)-7*v*v),600+Math.sin(a)*(1.2+Math.min(v,.7)*2));c.rotation.set(Math.min(v,.8)*7+i,Math.min(v,.8)*5,i)})}pop(v,0,.55,0,3.6,602,'BOOM!',230,'#ff7a4a');cam(mix(.5,0,u/2),3.9,mix(618.5,617.2,ss(.3,2,u)),0,4.3,598,50);if(v>0)shake(.3*Math.exp(-v*6),u)}],
['e2',u=>{shopSet(u+3);show(mega,0,598.8,0,0);mega.rotation.z=.07;show(eli,0,599.55,0,.62);sitE(1);eli.set('happy');eli.hd.rotation.y=Math.sin(u*4)*.6;cam(0,3.6,mix(616.5,615,ss(0,1.4,u)),0,2.75,598,48)}],
['j1',u=>{shopSet(u+4);show(own,1.35,603.4,-.35,0);own.set('flat');own.aL.rotation.set(-.2,0,.1);own.hd.rotation.x=u>.3&&u<1?Math.max(0,Math.sin(u*14))*.08:0;show(mega,-1.9,598.8,.1,0);show(eli,-1.75,599.55,.2,.62);sitE(1);eli.set('sad');eli.hd.rotation.y=.35;cam(-.2,3.0,mix(616.6,615.4,ss(0,1.4,u)),-.3,2.35,601,44)}],
['z1',u=>{const x=-30+u*6.4;chase(u,x,1);cam(x+.6,3.0,17.8,x+.55,2.1,3,46)}]];
function sitOn(u,q,x,z,word,col){const h=DOWN,v=u-h;show(q,x,z,0,.02);const w=ss(0,.6,u),k=ss(.6,h,u);const y=v<0?mix(0,.95,k)+.5*Math.sin(k*Math.PI):Math.max(-.52,.95-v*v*22);show(eli,x+mix(4.6,0,w),mix(z+1.2,z+.15,k),mix(-1.3,0,ss(.35,.65,u)),y);if(u<.6)walkE(u,15,.6);q.fc.material.map=F.panic;if(v<0)q.position.x+=Math.sin(u*70)*.03;sitE(k);eli.set(v<0?'happy':v<.5?'panic':'flat');if(v>.36)jig(v-.36,.16);smash(q,v-.03);boomS(v,.03,x,.1,z+.4,16);pop(v,.03,.85,x,4.7,z,word,210,col);cam(mix(3.4,1.6,ss(0,1.6,u)),2.9,mix(14.6,13.6,ss(0,1.6,u)),0,2.2,2,44);if(v>0)shake(.16*Math.exp(-v*6),u)}
function chase(u,x,own2){show(eli,x-1.5,3.6,1.25,.05);eli.set('happy');walkE(u,13,.75);eli.aL.rotation.x-=.9;eli.aR.rotation.x-=.9;eli.up.rotation.x=.12;herd.forEach((q,i)=>{const n=own2?7:6;if(i>=n)return;chairRun(q,x+1.25+(i%4)*.78+Math.sin(u*3+i)*.25+(own2?u*.15:0),[5.0,2.4,4.0,1.2,5.4,3.1,1.8][i],u,i,.8)});for(let i=0;i<10;i++){const a=(u*2+i/10)%1;puff(i,x-2.5-a*2.4,.2+a*.7,3.6+Math.sin(i*3)*.7,.15+a*.45,.6*(1-a))}const st=(u*13/Math.PI)%1;shake(.05*Math.exp(-st*5),u);name()}
function cracks(k){if(k<=0)return;crk.forEach((c,i)=>{c.visible=true;c.position.set(Math.cos(c.rotation.y0??(c.rotation.y0=0))*0,.035,1.2);c.rotation.set(0,i*.4488+.2,0);c.scale.set(.01+k*2.1*(1+(i%3)*.25),1,.6+k*1.6)})}
function fall(v){window.fallOn=true;fallS.visible=true;show(mega,60,600,0,-1.2);mega.rotation.z=Math.sin(v*7)*.12;show(eli,60,600.75,0,-.58);sitE(1);eli.b.rotation.z=Math.sin(v*7)*.1;eli.set('panic');eli.aL.rotation.set(-2.9,0,.4+Math.sin(v*30)*.2);eli.aR.rotation.set(-2.9,0,-.4+Math.sin(v*30)*.2);fallS.w.forEach((g,i)=>{g.position.y=((i*3+v*46)%48)-20});for(let i=0;i<14;i++){const a=(v*2.2+i/14)%1;puff(i,60+Math.sin(i*4)*2.8,-6+a*17,599+Math.cos(i*7),.12+.1*(i%3),.5)}cam(60.6,1.9,614.5,60,1.6,600,50);shake(.09,v)}
function shopSet(u){const hit=.3,v=u-hit;shopC.forEach((c,i)=>{const[x,y,z]=c.home;show(c,x,z,x>0?-.25:.25,y);if(v>0){c.position.y+=Math.abs(Math.sin(v*11+i))*.5*Math.exp(-v*2.5);c.position.x+=Math.sin(u*55+i)*.03;if(!c.top&&v<2)c.position.x+=Math.sign(x)*ss(0,.4,v)*.5}c.fc.material.map=v>-.1?F.panic:F.happy})}
const shots=order.map(([id,f],i)=>[i?at[id]-.08:0,i+1<order.length?at[order[i+1][0]]-.08:D0+1,f]);
const look=makeLook({S,C,R,sun,town,W,H});
const caps=ST.lines.map(l=>[l.at,DUR[l.id]*K,l.caption,l.other]);
const HO=[[0,.203,.388],[0,.214,.398]],huss=ST.trips.flatMap((s,k)=>HO[k%2].map(o=>s+o*K));
const txt=(s,x,y,size,col,sw=.2)=>{g.font=size+'px Anton';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=size*sw;g.strokeStyle='#111';g.strokeText(s,x,y);g.fillStyle=col;g.fillText(s,x,y)};
window.frame=(n)=>{const t=n/30*K+1e-4;let sh=shots.find(s=>t>=s[0]&&t<s[1])||shots.at(-1);
 for(const a of actors){a.visible=false;a.rotation.set(0,0,0)}window.fallOn=false;fallS.visible=false;
 for(const q of folk){q.b.position.set(0,0,0);q.b.rotation.set(0,0,0);q.b.scale.set(1,1,1);q.hd.rotation.set(0,0,0);pose(q);if(q.big)q.lL.kn.rotation.x=q.lR.kn.rotation.x=0;q.aL.rotation.set(0,0,q.big?.22:0);q.aR.rotation.set(0,0,q.big?-.22:0)}
 for(const q of chairs)for(const[m,p,r]of q.parts){m.position.copy(p);m.rotation.copy(r);m.scale.set(1,1,1)}for(const q of chairs)q.fc.position.z=q.fcz??=q.fc.position.z;
 ele.b.position.set(0,0,0);bench.tip.rotation.z=0;S.background.set('#7cc8f5');S.fog.color.set('#a9dcf7');S.fog.near=45;S.fog.far=120;tags=[];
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
