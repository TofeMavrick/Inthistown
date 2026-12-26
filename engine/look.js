// HIGH-QUALITY LOOK. Drop-in upgrade for main.js: real materials, sky, fuller town, blinking, post effects.
// main.js calls: const look=makeLook({S,C,R,sun,town,W,H}) once after everything is built,
// then look.render(t,{space:bool}) instead of R.render(S,C).
import * as T from 'three';
const J='./node_modules/three/examples/jsm/';
const {EffectComposer}=await import(J+'postprocessing/EffectComposer.js'),{RenderPass}=await import(J+'postprocessing/RenderPass.js'),{UnrealBloomPass}=await import(J+'postprocessing/UnrealBloomPass.js'),{GTAOPass}=await import(J+'postprocessing/GTAOPass.js'),{ShaderPass}=await import(J+'postprocessing/ShaderPass.js'),{OutputPass}=await import(J+'postprocessing/OutputPass.js'),{RoundedBoxGeometry:RB}=await import(J+'geometries/RoundedBoxGeometry.js'),{mergeGeometries}=await import(J+'utils/BufferGeometryUtils.js');
export const Q=Object.assign({ao:true,bloom:true},Object.fromEntries([...new URLSearchParams(location.search)].map(([k,v])=>[k,v!=='0'])));
let seed=4242;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const std=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.8,metalness:0,...o});
const skyMat=()=>new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{top:{value:new T.Color('#2f8fe6')},mid:{value:new T.Color('#8fd2f8')},low:{value:new T.Color('#fff0d6')},sd:{value:new T.Vector3(.45,.42,-.79).normalize()},glow:{value:1},night:{value:0}},
 vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:'uniform vec3 top,mid,low,sd;uniform float glow,night;varying vec3 d;void main(){vec3 n=normalize(d);float h=clamp(n.y,0.,1.);vec3 c=mix(low,mid,smoothstep(0.,.16,h));c=mix(c,top,smoothstep(.1,.62,h));float s=max(dot(n,sd),0.);c+=glow*(vec3(1.,.85,.55)*pow(s,24.)*.35+vec3(1.,.95,.8)*pow(s,900.)*3.);c=mix(c,vec3(.012,.006,.05),night);gl_FragColor=vec4(c,1.);}'});
export function makeLook({S,C,R,sun,town,W,H}){
 R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.NoToneMapping;
 // sky dome + light taken from it
 const sky=new T.Mesh(new T.SphereGeometry(230,40,24),skyMat());sky.frustumCulled=false;sky.renderOrder=-10;S.add(sky);
 {const e=new T.Scene();const m=new T.Mesh(new T.SphereGeometry(50,32,16),skyMat());e.add(m);const g=new T.Mesh(new T.CircleGeometry(60,24),new T.MeshBasicMaterial({color:'#7d9a62'}));g.rotation.x=-Math.PI/2;g.position.y=-6;e.add(g);
  for(const[x,z]of[[-20,18],[20,18]]){const b=new T.Mesh(new T.PlaneGeometry(14,10),new T.MeshBasicMaterial({color:new T.Color(4,3.8,3.5)}));b.position.set(x,24,z);b.lookAt(0,0,0);e.add(b)}
  const p=new T.PMREMGenerator(R);S.environment=p.fromScene(e,.03).texture;S.environmentIntensity=.55}
 let hemi;S.traverse(o=>{if(o.isHemisphereLight){hemi=o;o.intensity=.85;o.color.set('#dcefff');o.groundColor.set('#9a8f6a')}});
 sun.color.set('#ffe2b0');sun.intensity=3.5;sun.shadow.mapSize.setScalar(2560);sun.shadow.radius=3.5;sun.shadow.bias=-.0004;sun.shadow.normalBias=.035;
 const rim=new T.DirectionalLight('#a9d4ff',1.1);S.add(rim,rim.target);
 // materials: every flat material becomes a physical one. Saturated paint on cars goes glossy, greys become metal.
 const paint=new Map(),conv=(m,car)=>{if(!m||!m.isMeshLambertMaterial)return m;const key=m.uuid+(car?'c':'');if(paint.has(key))return paint.get(key);const hsl={};m.color.getHSL(hsl);const grey=hsl.s<.2&&hsl.l>.55&&hsl.l<.96;
  let n;const base={color:m.color,map:m.map,transparent:m.transparent,opacity:m.opacity,emissive:m.emissive,emissiveIntensity:m.emissiveIntensity,fog:m.fog,polygonOffset:m.polygonOffset,polygonOffsetFactor:m.polygonOffsetFactor,side:m.side};
  if(m.transparent&&!m.map&&m.opacity<.4)n=new T.MeshPhysicalMaterial({...base,roughness:.12,envMapIntensity:2});
  else if(car&&!m.map&&grey)n=std(0,{...base,metalness:.55,roughness:.3,envMapIntensity:1.7});
  else if(car&&!m.map&&hsl.l>.2)n=new T.MeshPhysicalMaterial({...base,roughness:.45,clearcoat:.9,clearcoatRoughness:.22,envMapIntensity:1.1});
  else n=std(0,{...base,roughness:car?.55:.78});
  paint.set(key,n);return n};
 const walk=(o,car)=>{car=car||!!(o.w&&o.sw)||o.userData.shiny;if(o.material)o.material=conv(o.material,car&&!o.userData.matte);for(const c of o.children)walk(c,car&&!(c.lL))};
 for(const c of S.children)walk(c,false);
 // ---- fuller town. dress is only seen with the town
 const dress=new T.Group();town.add(dress);
 // instances are split into 26 m blocks so anything off screen costs nothing
 const inst=(geo,mat,all,cast=true)=>{const by={};for(const p of all)(by[Math.floor(p[0]/26)]??=[]).push(p);for(const list of Object.values(by)){const m=new T.InstancedMesh(geo,mat,list.length),o=new T.Object3D(),c=new T.Color();list.forEach((p,i)=>{o.position.set(p[0],p[1],p[2]);o.rotation.set(0,p[3]||0,p[6]||0);const s=p[4]??1;Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s);o.updateMatrix();m.setMatrixAt(i,o.matrix);if(p[5])m.setColorAt(i,c.set(p[5]))});m.castShadow=cast;m.receiveShadow=true;m.computeBoundingSphere();dress.add(m)}};
 const X0=-84,X1=124;
 // grass blades in clumps, flowers, bushes
 {const bl=[];for(let i=0;i<5;i++){const g=new T.ConeGeometry(.035,.3+.08*(i%3),3);g.translate(0,.16,0);g.rotateZ((i-2)*.22);g.rotateY(i*1.3);g.translate(Math.cos(i*2.5)*.09,0,Math.sin(i*2.5)*.09);bl.push(g)}const tuft=mergeGeometries(bl),l=[];
  for(let i=0;i<5200;i++){const back=i%3>0;l.push([X0+rnd()*(X1-X0),-.02,back?-8.1-rnd()*9:8.1+rnd()*9,rnd()*6,.55+rnd()*.75,['#6fb748','#86c957','#5da23f','#97d463'][i%4]])}inst(tuft,std('#fff',{roughness:.9}),l,false);
  const fl=[];for(let i=0;i<420;i++){const back=i%2;fl.push([X0+rnd()*(X1-X0),.2,back?-8.4-rnd()*1.4:8.3+rnd()*4,0,.7+rnd()*.6,['#ffffff','#ffd84a','#ff7fa6','#b98cff'][i%4]])}inst(new T.IcosahedronGeometry(.075,0),std('#fff',{roughness:.6}),fl,false);
  const bu=[];for(let i=0;i<18;i++){const x=-74+i*11;if(Math.abs(x-36)<9)continue;for(const d of[-3.2,-2.5,2.4,3.1])bu.push([x+d,.38+rnd()*.1,-9.55,rnd()*3,.8+rnd()*.35,['#4c9a40','#5cad4b','#3f8a3b'][Math.floor(rnd()*3)]])}inst(new T.IcosahedronGeometry(.55,2),std('#fff',{roughness:.95}),bu)}
 // picket fence behind the back footpath, with gaps at the paths
 {const pk=[],ra=[];const s=new T.Shape();s.moveTo(-.09,0);s.lineTo(.09,0);s.lineTo(.09,.72);s.lineTo(0,.86);s.lineTo(-.09,.72);const g=new T.ExtrudeGeometry(s,{depth:.05,bevelEnabled:false});
  for(let i=0;i<18;i++){const c=-74+i*11;if(Math.abs(c-36)<9)continue;for(let x=c-5.3;x<c+5.4;x+=.3)if(Math.abs(x-c)>.95)pk.push([x,0,-8.25]);for(const d of[-1,1])for(const y of[.25,.56])ra.push([c+d*3.15,y,-8.29,0,[4.4,1,1]])}
  inst(g,std('#fbf7ee',{roughness:.6}),pk);inst(new T.BoxGeometry(1,.07,.05),std('#f1ece0'),ra)}
 // front paths, steps, door knobs, chimneys, window frames, flower boxes, letterboxes
 {const pa=[],st=[],kn=[],ch=[],cc=[],ev=[],wf=[],fb=[],ff=[],lp=[],lb=[],dh=[];const L=(x,z,f)=>{const s=f;pa.push([x,.02,z+s*4.05,0,[1.5,.06,2.1]]);st.push([x,.09,z+s*3.35,0,[1.7,.2,.7]]);kn.push([x+.42*s,1.1,z+s*3.12]);ch.push([x+1.9,5.6,z-s*.8]);cc.push([x+1.9,6.45,z-s*.8]);ev.push([x,4.02,z]);dh.push([x,2.55,z+s*3.3]);
   for(const d of[-2.2,2.2]){wf.push([x+d,2.2,z+s*3.1,0,[.07,1.1,.05]],[x+d,2.2,z+s*3.1,0,[1.3,.07,.05]]);fb.push([x+d,1.42,z+s*3.22]);for(let k=0;k<6;k++)ff.push([x+d-.6+k*.24,1.63+(k%2)*.05,z+s*3.24,0,1,['#ff5d73','#ffd84a','#ffffff','#ff9d3b'][(k+Math.round(x))&3]])}};
  for(let i=0;i<18;i++){const x=-74+i*11;if(Math.abs(x-36)>9){L(x,-13,1);lb.push([x+1.35,0,-8.25])}}
  inst(new T.BoxGeometry(1,1,1),std('#d9cfbd'),pa,false);inst(new T.BoxGeometry(1,1,1),std('#c7bba8'),st);inst(new T.SphereGeometry(.07,12,8),std('#ffcf5a',{metalness:.9,roughness:.25}),kn);inst(new T.BoxGeometry(.75,1.7,.75),std('#a3543f'),ch);inst(new T.BoxGeometry(.95,.18,.95),std('#7c3d2e'),cc);inst(new T.BoxGeometry(7.5,.16,6.5),std('#fffaf0'),ev);inst(new T.BoxGeometry(1.9,.12,.8),std('#fffaf0'),dh);
  inst(new T.BoxGeometry(1,1,1),std('#ffffff'),wf);inst(new T.BoxGeometry(1.6,.24,.3),std('#8b5a3a'),fb);inst(new T.IcosahedronGeometry(.13,1),std('#fff'),ff);
  const post=new T.CylinderGeometry(.05,.05,1,8);post.translate(0,.5,0);const bx=new RB(.34,.3,.5,2,.06);bx.translate(0,1.1,0);inst(mergeGeometries([post.toNonIndexed(),bx.index?bx.toNonIndexed():bx]),std('#e2574c',{roughness:.4}),lb)}
 // street lamps, bins, hydrants, road patches, drains, kerb joints
 {const lp=[],a=[],gl=[],hy=[],dr=[],jt=[],pt=[];for(let x=-79.5;x<X1;x+=22){lp.push([x,1.9,-5.1]);a.push([x,3.8,-4.7]);gl.push([x,3.68,-4.45])}
  for(let x=-68;x<X1;x+=33){hy.push([x,.42,-5.3])}for(let x=-70;x<X1;x+=16){dr.push([x,.012,-4.2]);pt.push([x+5,.006,1.4-(x%3),rnd()*.3,[1.6+rnd()*2,1,.8+rnd()]])}for(let x=X0;x<X1;x+=2.2)for(const z of[-6.2,6.2])jt.push([x,.125,z]);
  inst(new T.CylinderGeometry(.055,.09,3.8,10),std('#2f4a45',{metalness:.5,roughness:.4}),lp);inst(new T.BoxGeometry(.12,.1,.9),std('#2f4a45',{metalness:.5,roughness:.4}),a);inst(new T.SphereGeometry(.17,14,10),std('#fff6da',{emissive:'#ffe9b0',emissiveIntensity:.5}),gl);
  const h=[new T.CylinderGeometry(.16,.18,.6,14),new T.SphereGeometry(.17,14,8).translate(0,.3,0),new T.CylinderGeometry(.07,.07,.52,10).rotateZ(Math.PI/2)];inst(mergeGeometries(h),std('#e8452f',{roughness:.35}),hy);
  inst(new T.BoxGeometry(1,.02,.35),std('#24272c',{roughness:.5}),dr,false);inst(new T.BoxGeometry(1,.004,1),std('#42464e',{roughness:1}),pt,false);inst(new T.BoxGeometry(.035,.012,3.4),std('#b3ad9f'),jt,false)}
 // hills, far trees, clouds, birds
 const hill=(x,z,s,h,c)=>{const m=new T.Mesh(new T.SphereGeometry(1,32,16),std(c,{roughness:1}));m.scale.set(s,h,s*.6);m.position.set(x,-2,z);dress.add(m)};
 for(let i=0;i<11;i++){hill(-105+i*24,-62-(i%3)*7,20+(i%4)*4,9+(i*7%5)*2.2,['#78b85c','#8cc76c','#6aa95a'][i%3])}
 {const l=[];for(let i=0;i<150;i++)l.push([X0+rnd()*(X1-X0),1.5,-23-rnd()*16,0,.8+rnd()*.9,['#4b9147','#5aa352','#3f8244'][i%3]]);inst(new T.IcosahedronGeometry(1.7,1),std('#fff',{roughness:1,flatShading:true}),l)}
 const clouds=new T.Group();dress.add(clouds);const cm=std('#ffffff',{roughness:1,emissive:'#dfeeff',emissiveIntensity:.42,fog:false});
 for(let i=0;i<20;i++){const c=new T.Group();c.position.set(-125+i*14+rnd()*6,19+rnd()*17,-66-rnd()*18);const n=5+Math.floor(rnd()*3);for(let k=0;k<n;k++){const s=new T.Mesh(new T.SphereGeometry(1,20,14),cm);const e=1-Math.abs(k-(n-1)/2)/n*1.3;s.position.set((k-(n-1)/2)*2.1,e*.9,rnd());s.scale.set(2.4*e+.7,(1.9*e+.5),1.7*e+.5);c.add(s)}c.userData.x=c.position.x;c.userData.v=.25+rnd()*.3;clouds.add(c)}
 S.traverse(o=>{if(o.isMesh&&o.material&&o.material.isShaderMaterial)return;});
 // ---- post
 const rt=new T.WebGLRenderTarget(W,H,{type:T.HalfFloatType,samples:Q.ms===undefined?4:0});const comp=new EffectComposer(R,rt);comp.setPixelRatio(1);comp.setSize(W,H);comp.addPass(new RenderPass(S,C));
 let ao;if(Q.ao){ao=new GTAOPass(S,C,W/2,H/2);ao.updateGtaoMaterial({radius:.55,distanceExponent:1.4,thickness:1.2,scale:1.15,samples:8});ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,rings:2,samples:6});comp.addPass(ao);ao.setSize(W/2,H/2);const sz=ao.setSize.bind(ao);ao.setSize=()=>sz(W/2,H/2)}
 if(Q.bloom)comp.addPass(new UnrealBloomPass(new T.Vector2(W/4,H/4),.22,.6,1.0));
 comp.addPass(new OutputPass());R.toneMapping=T.NoToneMapping;
 const grade=new ShaderPass({uniforms:{tDiffuse:{value:null},t:{value:0},amt:{value:1}},vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:'uniform sampler2D tDiffuse;uniform float t,amt;varying vec2 u;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233))+t)*43758.5453);}void main(){vec3 c=texture2D(tDiffuse,u).rgb;vec3 kn=vec3(.88);c=mix(c,kn+.12*(1.-exp(-(max(c,kn)-kn)/.3)),step(kn,c));c=clamp(c,0.,1.);float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.1);c=mix(c,c*c*(3.-2.*c),.22);c*=mix(vec3(.97,.99,1.05),vec3(1.03,1.,.96),smoothstep(.15,.8,l));vec2 q=u-.5;c*=1.-dot(q,q)*.42*amt;c+=(h(u)-.5)*.012;gl_FragColor=vec4(c,1.);}'});comp.addPass(grade);
 return{sky,dress,clouds,rim,comp,render(t,o={}){
  const sp=!!o.space;sky.material.uniforms.night.value=o.night||0;clouds.visible=!(o.night>.6);sky.visible=!sp&&!o.flatSky;const dm=o.dim||0;S.environmentIntensity=(sp?.4:.55)*(1-.72*dm);sun.intensity=3.5*(1-.88*dm);rim.intensity=1.1*(1-.4*dm);hemi.intensity=.85*(1-.68*dm);sky.position.copy(C.position);
  for(const c of clouds.children)c.position.x=c.userData.x+t*c.userData.v;
  // a slow handheld drift keeps every shot alive
  if(!o.still){C.position.x+=Math.sin(t*1.1)*.035;C.position.y+=Math.sin(t*1.7+1)*.025;C.rotation.z+=Math.sin(t*.9)*.0035}
  rim.position.set(C.position.x-9,C.position.y+9,C.position.z-30);rim.target.position.set(C.position.x,1,C.position.z-10);
  grade.uniforms.t.value=t%7;C.updateMatrixWorld();comp.render()}}}
