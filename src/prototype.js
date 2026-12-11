// Five play experiments. Which change to the world makes you want to keep exploring?
import * as T from "three"

const $=q=>document.querySelector(q), canvas=$('canvas'),slider=$('input'),btn=$('#action'),keys={},names=['Eons','Falling Up','Soulshift','Worlds Within','Afterlife'],V=(...a)=>new T.Vector3(...a),C=x=>new T.Color(x),{sin,cos,PI,abs,sqrt,min,max,exp}=Math, tau=2*PI,clamp=(x,a=0,b=1)=>max(a,min(x,b)),mix=(a,b,t)=>a+(b-a)*t,smooth=(a,b,t)=>{t=clamp((t-a)/(b-a));return t*t*(3-2*t)}
let seed=13
function r(a=0,b=1){seed=seed*16807%2147483647;return mix(a,b,seed/2147483647)}
const renderer=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'}),cam=new T.PerspectiveCamera(64,1,.055,850),ray=new T.Raycaster()
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap
function fov(){return clamp(2*Math.atan(.86/(innerWidth/innerHeight))*180/PI,64,126)}
function resize(){cam.fov=fov();renderer.setPixelRatio(min(devicePixelRatio,1.55,1800/innerWidth));renderer.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
resize();onresize=resize
let scene,sky,sun,ambient,mode,time=0,elapsed,update,act,tags=[],clickables=[],p=V(),yaw,pitch,veil,joy=[0,0],drag,audio,sounding=false,toastTime=0,beat=0,master
function note(i,len=3){if(!sounding)return;let osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime;osc.frequency.value=110*2**(i/12);gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.068,t+.09);gain.gain.exponentialRampToValueAtTime(.0001,t+len);osc.connect(gain).connect(master);osc.start();osc.stop(t+len)}
$('#sound').onclick=()=>{if(!audio){audio=new AudioContext();master=audio.createGain();master.connect(audio.destination)}sounding=!sounding;master.gain.value=+sounding;$('#sound').textContent=sounding?'Sound on':'Sound off';note(19)}
function tell(text){$('#toast').textContent=text;toastTime=3;note(24);note(31)}
function goal(text){$('#mission').textContent=text}
function meter(text){$('#meter').textContent=text}
function action(text,fn){btn.hidden=!text;btn.textContent=text;act=fn}
btn.onclick=()=>act?.()
function group(parent=scene,x=0,y=0,z=0){let a=new T.Group();parent.add(a);a.position.set(x,y,z);return a}
const cube=new T.BoxGeometry(),ball=new T.IcosahedronGeometry(1,0),round=new T.IcosahedronGeometry(1,1),cone=new T.ConeGeometry(1,1,9),rod=new T.CylinderGeometry(1,1,1,12)
let mats={}
function mesh(parent,g,col,x=0,y=0,z=0,w=1,h=w,d=w,light=false){
let mat=col.isMaterial?col:mats[col+light]??=(light?new T.MeshBasicMaterial({color:col}):new T.MeshStandardMaterial({color:col,flatShading:true,roughness:.86}))
let m=new T.Mesh(g,mat);parent.add(m);m.position.set(x,y,z);m.scale.set(w,h,d);m.castShadow=m.receiveShadow=!light;return m}
function box(a,...b){return mesh(a,cube,...b)}
function ring(a,x,y,z,s,c=0xffdd88){return mesh(a,new T.TorusGeometry(s,s*.017,6,80),c,x,y,z,1,1,1,true)}
function tag(obj,name,fn,dy=1,range=150){
let el=document.createElement('button');el.className='tag';el.textContent=name;$('#tags').append(el);el.onclick=fn;let a={el,obj,dy,range,fn,enabled:true};tags.push(a);clickables.push(a);return a}
function pick(e){let vec=new T.Vector2(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);ray.setFromCamera(vec,cam);let opts=clickables.filter(t=>t.enabled&&t.obj.visible&&cam.position.distanceTo(t.obj.getWorldPosition(V()))<t.range);let hit=ray.intersectObjects(opts.map(t=>t.obj),true)[0];if(hit){let n=hit.object;while(n){let a=opts.find(q=>q.obj===n);if(a){a.fn();return}n=n.parent}}}
function inputs(){let x=(+!!(keys.KeyD||keys.ArrowRight)-!!(keys.KeyA||keys.ArrowLeft))+joy[0],z=(+!!(keys.KeyS||keys.ArrowDown)-!!(keys.KeyW||keys.ArrowUp))+joy[1];return V(x,0,z).clampLength(0,1).applyAxisAngle(V(0,1,0),yaw)}
function look(pos,tilt=pitch){cam.position.copy(pos);cam.rotation.set(tilt,yaw,0,'YXZ')}
function walk(dt,ground,speed=7,limit=46){p.addScaledVector(inputs(),dt*speed*(keys.ShiftLeft?1.85:1));p.x=clamp(p.x,-limit,limit);p.z=clamp(p.z,-limit,limit);p.y=ground(p.x,p.z)+2.25;look(p)}
function setup(top,horizon,fog=0.012){
scene.fog=new T.FogExp2(horizon,fog)
ambient=new T.HemisphereLight(0xfff6e8,0xb8a7c2,1.63);scene.add(ambient)
sun=new T.DirectionalLight(0xffe0ae,2.22);sun.position.set(42,53,-38);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-52,right:52,bottom:-52,top:52,near:.5,far:180});sun.shadow.normalBias=.04;sun.shadow.bias=-.00024;scene.add(sun)
sky=mesh(scene,new T.SphereGeometry(610,48,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{high:{value:C(top)},low:{value:C(horizon)},time:{value:0.},night:{value:0}},vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
varying vec3 dir;uniform vec3 high,low;uniform float time,night;
float h(vec2 p){vec3 q=fract(p.xyx*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){vec3 v=normalize(dir);float a=max(0.,v.y);vec3 c=mix(low,high,pow(smoothstep(0.,.72,a),.58));
vec2 q=v.xz/(a+.08)*2.+time*.009;
float f=n(q)*.52+n(q*2.2)*.27+n(q*4.6)*.14+n(q*9.3)*.07;
c=mix(c,mix(low,vec3(1.,.96,.83),.64)*(1.-night*.85),smoothstep(.52,.73,f)*smoothstep(0.,.14,a)*.88);
float d=length(v-normalize(vec3(.48,.34,-1.)));
c+=vec3(1.,.62,.24)*(.055/(d+.036)+1.-smoothstep(.052,.055,d))*(1.-night);
vec2 uv=vec2(atan(v.z,v.x),asin(v.y))*290.;c+=step(.997,h(floor(uv)))*smoothstep(.46,.04,length(fract(uv)-.5))*night;
gl_FragColor=vec4(c,1.);
#include <colorspace_fragment>
}`}))
sky.castShadow=false;sky.receiveShadow=false
}
function mote(count=1200,color=0xffedab,size=.082){
let g=new T.BufferGeometry(),arr=[];for(let i=0;i<count;i++)arr.push(r(-44,44),r(.4,22),r(-44,44));g.setAttribute('position',new T.Float32BufferAttribute(arr,3));let a=new T.Points(g,new T.PointsMaterial({size,color,transparent:true,opacity:.83}));scene.add(a);return a}
function batch(parent,g,list,shadow=true,material=new T.MeshStandardMaterial({flatShading:true})){
let m=new T.InstancedMesh(g,material,list.length),dummy=new T.Object3D();list.forEach(([x,y,z,w,h,d,col,rx=0,ry=0,rz=0],i)=>{dummy.position.set(x,y,z);dummy.scale.set(w,h,d);dummy.rotation.set(rx,ry,rz);dummy.updateMatrix();m.setMatrixAt(i,dummy.matrix);m.setColorAt(i,C(col))});m.castShadow=shadow;m.receiveShadow=true;parent.add(m);return m}
function mountains(color=0x697d98){
let list=[];for(let i=0;i<130;i++){let a=r(0,tau),dist=r(78,165),s=r(13,50);list.push([sin(a)*dist,-15,cos(a)*dist,s,r(23,70),s,color,r(-.2,.2),a,r(-.3,.3)])}batch(scene,ball,list,false)}
function terrain(height,palette,size=170,res=156){
let geo=new T.PlaneGeometry(size,size,res,res);geo.rotateX(-PI/2);let pos=geo.attributes.position,cols=[];for(let i=0;i<pos.count;i++){let x=pos.getX(i),z=pos.getZ(i),y=height(x,z);pos.setY(i,y);cols.push(...C(palette(x,z,y)).multiplyScalar(r(.79,1.02)).toArray())}geo.setAttribute('color',new T.Float32BufferAttribute(cols,3));geo.computeVertexNormals();let m=mesh(scene,geo,new T.MeshStandardMaterial({flatShading:true,vertexColors:true}));m.castShadow=false;return m}
function trees(parent,points,colors){
let trunks=[],leaves=[]
for(let [x,y,z,s] of points){
trunks.push([x,y+1.8*s,z,.32*s,4*s,.31*s,0x543839,0,0,.05])
for(let j=0;j<9;j++){
let a=j*2.4,l=(j/9)*2.5*s
leaves.push([x+l*cos(a),y+(5-j*.17)*s,z+l*sin(a),s*r(1,2),s*r(.85,1.5),s*r(1,1.9),colors[j%colors.length],0,a,.15])
}}
batch(parent,rod,trunks);batch(parent,round,leaves)}
function grass(parent,f,filter,count=27000){
let blades=[],dots=[]
for(let i=0;i<count;i++){let x=r(-40,40),z=r(-36,39);if(!filter(x,z))continue;let y=f(x,z),s=r(.12,.61);blades.push([x,y+s*.35,z,.041,s,.043,[0x9eae44,0x81993c,0xe6cb67,0x648535][i%4],.14,0,r(-.45,.45)]);if(i%9==0)dots.push([x,y+s*.73,z,.091,.067,.091,[0xffecbb,0xf79647,0xffc9a9,0xffffff][i%4]])}
let mat=new T.MeshLambertMaterial();mat.onBeforeCompile=s=>{s.uniforms.clock=wind;s.vertexShader='uniform float clock;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.x+=sin(clock*1.7+instanceMatrix[3].x*.77+instanceMatrix[3].z*.3)*.85*(position.y+.5);')};batch(parent,cone,blades,false,mat);batch(parent,ball,dots,false)}
const wind={value:0}
function water(col,y){
let l=mesh(scene,new T.PlaneGeometry(380,380,140,140),new T.MeshPhongMaterial({color:col,transparent:true,opacity:.8,shininess:60,specular:0xffebcc,flatShading:true}),0,y,0);l.rotation.x=-PI/2;l.castShadow=false;l.material.onBeforeCompile=s=>{s.uniforms.clock=wind;s.vertexShader='uniform float clock;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed.z+=.11*sin(clock+position.x*1.63)+.13*cos(position.y*1.3-clock);')};return l}
function gem(parent,x,y,z,c=0xffea95){
let a=group(parent,x,y,z);mesh(a,new T.OctahedronGeometry(1),c,0,0,0,.36,.85,.36,true);ring(a,0,0,0,1.07,c);ring(a,0,0,0,.93,c).rotation.y=1.2;return a}
function eons(){
setup(0x347fbe,0xffdab3,.013);mountains()
const ground=(x,z)=>.45*sin(.18*x+.1*z)+.34*cos(.34*z)+.21*sin(.55*x)+.023*max(0,abs(x)-10)**1.89+max(0,z-12)*.38-2.4*exp(-((x-7*sin(z*.13))**2)/17)
let land=terrain(ground,()=>0xffffff),lake=water(0x1e9caa,-1.3),grove=group(),city=group(),dust=mote(),pts=[]
for(let i=0;i<230;i++){let x=r(-44,44),z=r(-39,35);if(abs(x)<9||ground(x,z)<.3||z>9&&abs(x)<14)continue;pts.push([x,ground(x,z),z,r(.45,1.32)])}
trees(scene,pts.filter(q=>q[2]>12),[0x69804a,0x99a244,0x748344]);trees(grove,pts,[0x648236,0xbcab43,0xaab83e,0x527e47]);grass(grove,ground,(x,z)=>ground(x,z)>-.3)
let walls=[],caps=[],windows=[]
for(let i=0;i<125;i++){
let x=r(-33,33),z=r(-37,9),s=r(1.4,3.6),h=r(2,12)
if(abs(x)<9||abs(x)>23&&z>0)continue
for(let k=1;k<h-1;k+=1.6)for(let side of [-1,1]){windows.push([x+side*s*.21,k,z+s*.5,.31,.78,.055,0x633f36]);windows.push([x+side*s*.5,k,z,.055,.78,.44,0x593939])}
 walls.push([x,h*.5-1,z,s,h+2,s,0xffdba4]);caps.push([x,h,z,s+.27,.42,s+.27,0xb05b38]);if(i%3==0)mesh(city,cone,0x168388,x,h+1.3,z,s*.68,2.8,s*.68)}
batch(city,cube,windows);batch(city,cube,walls);batch(city,cube,caps)
for(let x of [-1,1]){
for(let j=0;j<7;j++){
let z=-12-j*2
mesh(city,rod,0xffe0ae,x*5,4,z,.68,12,.68);box(city,0xffb350,x*5,10,z,1.8,.55,2)}
box(city,0xffe3ad,x*5,10.65,-18,2,1,15)
for(let j=0;j<5;j++)box(city,0xe5ac75,x*10,1-j*.4,-13,5+j,3,7+j)}
box(city,0xffcd81,0,10.7,-12,13,1.45,2.1)
mesh(city,new T.SphereGeometry(5.3,28,12,0,tau,0,PI/2),0x147e83,0,11,-18)
mesh(city,cone,0xffc056,0,17,-18,.48,5,.48)
for(let j=0;j<6;j++){box(city,0xffd699,0,.32-j*.24,-15+j*.53,13+j*.35,2,8)}
let disk=ring(city,0,5.5,-12,3,0xfff1aa)
let ages=['Dune sea','Sun dynasty','Wildwood','Inland sea'],colors=[0xd69855,0xbca35a,0x779a3f,0x608d78],tops=[0x9c614c,0x268cc2,0x166b88,0x29306a],lows=[0xffcea0,0xffe3b4,0xbdebd8,0xffad94]
let age=.33,found=0,finished=false
let relics=[[-7,7,'Amber'],[0,-11,'Sun'],[7,6,'Seed']].map(([x,z,name],i)=>{
let a=gem(scene,x,3,z);let item={a,got:false}
item.label=tag(a,name,()=>{if(item.got)return;item.got=true;found++;tell(name+' recovered');if(found==3)goal('All three relics found. Move time forward to raise the sea.')},1.7)
return item})
p.set(0,0,34);pitch=-.156
slider.hidden=false;slider.value=330
goal('Slide through time. Find and click three gold relics.')
update=dt=>{
age=mix(age,+slider.value/1000,1-exp(-4*dt));let v=age*3,j=min(2,Math.floor(v)),k=smooth(0,1,v-j),era=Math.round(v),forest=smooth(.82,1.9,v),flood=smooth(2.04,3,v)
let col=arr=>C(arr[j]).lerp(C(arr[j+1]),k)
land.material.color.copy(col(colors));sky.material.uniforms.high.value.copy(col(tops));sky.material.uniforms.low.value.copy(col(lows));scene.fog.color.copy(col(lows))
sun.position.set(42*cos(age*3.6),20+35*sin(age*PI),-35)
lake.position.y=-3.5+2.64*smooth(0,.89,v)+6*flood
city.scale.y=.001+smooth(.05,.92,v)*(1-.81*smooth(1.06,2.12,v));city.visible=v>.09
grove.scale.y=.001+forest;grove.visible=forest>.03;disk.rotation.y=time*.28;dust.rotation.y=time*.012
walk(dt,(x,z)=>max(ground(x,z),lake.position.y-.54),8,35)
relics.forEach(({a,label,got},i)=>{a.visible=label.enabled=!got&&era===i;a.position.y=max(ground(a.position.x,a.position.z),lake.position.y,0)+2.8+.26*sin(time*2);a.rotation.y=time})
meter(ages[era]+'   ·   '+Math.round(-5000+v*3000).toLocaleString('en-US').replace('-','−')+' yr   ·   '+found+'/3')
if(found===3&&flood>.96&&!finished){tell('A sea above the sun');goal('All three relics recovered. Keep exploring.');finished=true}
}}
function gravity(){
setup(0x27265c,0xffb788,.004);sky.material.uniforms.night.value=.54;mote(2300)
let debris=[],planets=[],here=0,flying=null,visited=new Set([0]),up=V(0,1,0),forward=V(0,0,-1),lastYaw=0
let loc=[[0,-12,20,12,0x88af5c,'Home'],[-21,6,-29,11,0xfb9d65,'Ember'],[20,19,-50,16,0x5aab98,'Jade'],[48,-10,6,10,0xacc6f5,'Frost'],[-42,32,19,9,0xda90cd,'Rose']]
function go(i){
if(i===here||flying)return
let to=planets[i],normal=p.clone().sub(to.position).normalize(),end=to.position.clone().addScaledVector(normal,loc[i][3]+1.7)
let side=normal.clone().cross(up);if(side.length()<.1)side=V(1,0,0)
flying={t:0,start:p.clone(),end,i,normal,side:side.normalize(),rot:cam.quaternion.clone()};note(7,4)
}
loc.forEach(([x,y,z,s,c,name],i)=>{
let a=group(scene,x,y,z);planets.push(a);mesh(a,new T.IcosahedronGeometry(1,4),c,0,0,0,s)
let treesList=[],peaks=[]
for(let j=0;j<74;j++){
let q=new T.Quaternion().setFromUnitVectors(V(0,1,0),V(r(-1,1),r(-1,1),r(-1,1)).normalize()),normal=V(0,1,0).applyQuaternion(q)
if(normal.y>.66)continue
let v=normal.multiplyScalar(s),e=new T.Euler().setFromQuaternion(q)
peaks.push([...v.toArray(),r(.5,2),r(1,5),r(.65,2),j%3?c:0x465068,e.x,e.y,e.z])
}
batch(a,cone,peaks)
ring(a,0,0,0,s*1.35).rotation.x=1.3
if(i>0){let b=ring(a,0,s+2,0,2.7);b.rotation.y=-.4}
tag(a,name,()=>go(i),s*.45,200)
})
for(let j=0;j<480;j++){let a=r(0,tau),d=r(65,150);debris.push([cos(a)*d,r(-65,55),sin(a)*d,r(.1,2.1),r(.25,4),r(.23,2),0x71668a,a,a])}
batch(scene,ball,debris,false)
p.set(0,1.7,20);pitch=.18
goal('Click a planet to fall toward it. Visit all five.')
action('Find next planet',()=>{let i=loc.findIndex((_,i)=>!visited.has(i));go(i<0?(here+1)%5:i)})
update=dt=>{
if(flying){
let a=flying;a.t=min(1,a.t+dt*.49);let t=smooth(0,1,a.t)
p.lerpVectors(a.start,a.end,t).addScaledVector(a.side,sin(PI*t)*7).addScaledVector(up,sin(PI*t)*8)
cam.position.copy(p);cam.up.copy(up.clone().lerp(a.normal,t).normalize());cam.lookAt(planets[a.i].position);cam.quaternion.slerp(a.rot,1-smooth(0,.45,t));
let endForward=V(0,1,0).projectOnPlane(a.normal);if(endForward.length()<.1)endForward=V(0,0,-1).projectOnPlane(a.normal)
let endQ=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().lookAt(V(),endForward.normalize().addScaledVector(a.normal,-.13),a.normal))
cam.quaternion.slerp(endQ,smooth(.56,1,t));cam.fov=fov()+sin(PI*t)*min(28,137-fov());cam.updateProjectionMatrix()
if(a.t>=1){here=a.i;up.copy(a.normal);forward.copy(V(0,1,0).projectOnPlane(up));if(forward.length()<.1)forward.copy(V(0,0,-1).projectOnPlane(up));forward.normalize();pitch=-.13;yaw=lastYaw=0;visited.add(here);flying=null;tell(visited.size===5?'Five skies, one orbit':loc[here][5]);if(visited.size===5)goal('All five worlds visited. Walk around any horizon.')}
}else{
forward.applyAxisAngle(up,yaw-lastYaw);lastYaw=yaw
let side=forward.clone().cross(up).normalize(),v=inputs().applyAxisAngle(V(0,1,0),-yaw)
p.addScaledVector(side,v.x*dt*7).addScaledVector(forward,-v.z*dt*7)
let n=p.clone().sub(planets[here].position).normalize()
forward.applyQuaternion(new T.Quaternion().setFromUnitVectors(up,n));up.copy(n);p.copy(planets[here].position).addScaledVector(up,loc[here][3]+1.7)
cam.position.copy(p);cam.up.copy(up);cam.lookAt(p.clone().addScaledVector(forward,cos(pitch)).addScaledVector(up,sin(pitch)))}
tags.forEach((a,i)=>a.enabled=i!==here&&!flying)
meter((flying?'In free fall':loc[here][5])+'   ·   '+visited.size+' / 5')
}}
function animal(type,parent){
let a=group(parent),fur=0xd75221,cream=0xffe7be,black=0x291c30,parts=[]
if(type===0){
mesh(a,round,fur,0,.69,0,.39,.43,.84)
mesh(a,round,fur,0,1.09,-.67,.51,.47,.45)
mesh(a,ball,cream,0,.97,-1,.35,.23,.32);mesh(a,ball,black,0,.99,-1.24,.12)
for(let s of [-1,1]){
mesh(a,cone,fur,s*.32,1.55,-.63,.19,.54,.18).rotation.z=-s*.24
mesh(a,ball,black,s*.235,1.16,-1,.06)
for(let z of [-.43,.43])parts.push(mesh(a,rod,black,.22*s,.32,z,.094,.66,.12))}
let tail=group(a,0,.72,.57);mesh(tail,round,fur,0,0,.46,.25,.27,.72);mesh(tail,round,cream,0,0,.99,.18,.18,.31);tail.rotation.x=-.31;parts.push(tail)
}else if(type===1){
mesh(a,round,0x452f35,0,.1,0,.28,.31,.74);mesh(a,round,cream,0,.27,-.53,.29,.32,.29);mesh(a,cone,0xfba532,0,.21,-.89,.16,.37,.14).rotation.x=-PI/2
for(let s of [-1,1]){let wing=group(a,s*.16,.13,0);parts.push(wing);mesh(wing,round,0x76483c,s*.94,0,0,1.2,.13,.45);for(let j=0;j<8;j++)mesh(wing,ball,j>4?cream:0x342839,s*(.4+j*.24),0,.31,.235,.087,.65).rotation.y=s*.38}
}else{
mesh(a,round,black,0,0,0,.18,.21,.38);mesh(a,round,0xffef77,0,0,.29,.19,.2,.23,true)
for(let s of [-1,1])parts.push(mesh(a,round,0xafffff,s*.28,.08,0,.31,.045,.18,true))
let l=new T.PointLight(0xffd641,5,4);a.add(l)
}
a.tick=(t,moving)=>{if(!type){parts.forEach((b,i)=>{if(i<4)b.rotation.x=moving?.65*sin(12*t+(i==1||i==2?PI:0)):0;else b.rotation.y=.31*sin(5*t)})}else parts.forEach((o,i)=>o.rotation.z=(i?1:-1)*.56*sin(t*(type==1?5:34)))}
return a}
function soul(){
setup(0x19386b,0xffb580,.021);mountains(0x614268)
let h=(x,z)=>.35*sin(x*.31)*cos(.28*z)+.01*x*x
terrain(h,()=>0x628241);let pts=[]
for(let i=0;i<270;i++){let x=r(-44,44),z=r(-40,40);if(abs(x)<10||abs(x)<19&&z>-10&&z<16)continue;pts.push([x,h(x,z),z,r(.8,2.6)])}
trees(scene,pts,[0x9e4333,0xc46e30,0xe8a845,0xe68d33]);grass(scene,h,(x,z)=>abs(x)>1.8)
let sparks=mote(2100),player=group(),forms=[0,1,2].map(i=>animal(i,player)),form=0,labels=['Fox','Eagle','Firefly'],sights=[[0,1,8],[0,12,-8],[0,1,-23]],at=0
for(let j=0;j<3;j++){let [x,y,z]=sights[j];ring(scene,x,y,z,[1.63,3,.93][j]);if(j===1)for(let s of [-1,1]){mesh(scene,rod,0x65433c,4*s,6,z,1,16,1);ring(scene,4*s,14,z,1.36)}}
for(let s of [-1,1])for(let j=0;j<6;j++)mesh(scene,round,0x4c424f,3*s,2,-21-j,2,4,2)
mesh(scene,round,0x4c424f,0,4,-24,3,2.2,5)
p.set(0,0,21);pitch=-.16
function shift(){form=(form+1)%3;note(12+form*7);veil=.4;btn.textContent='Become '+labels[(form+1)%3]}
action('Become Eagle',shift)
let target=gem(scene,0,0,0),tasks=['Run through the first ring as a fox.','Become an eagle. Fly through the high ring.','Become a firefly. Enter the stone hollow.']
update=dt=>{
let v=inputs();p.addScaledVector(v,dt*[7.4,11,5.3][form]);p.x=clamp(p.x,-36,36);p.z=clamp(p.z,-34,34)
let base=h(p.x,p.z);p.y=mix(p.y,base+[0,12,1][form]+(form?.14*sin(time*3):0),1-exp(-5*dt))
player.position.copy(p);player.rotation.y=yaw;forms.forEach((m,i)=>{m.visible=i==form;m.tick(time,v.length()>.01)})
let camDist=form==2?3:5.2;look(p.clone().add(V(0,form===0?2.34:1.35,camDist).applyAxisAngle(V(0,1,0),yaw)),pitch)
sparks.rotation.y=time*.024
if(at<3){
let q=V(...sights[at]);target.position.copy(q);target.scale.setScalar(.47);target.rotation.y=time*1.6
let d=q.distanceTo(p.clone().add(V(0,form===0?1:0,0)))
let angle=Math.atan2(q.x-p.x,p.z-q.z)+yaw
goal(tasks[at]);meter(labels[form]+'   ·   '+Math.ceil(d)+' m  '+(cos(angle)>.93?'↑':sin(angle)>0?'→':'←')+'   ·   '+at+' / 3')
if(form==at&&d<[1.7,3,1.28][at]){at++;tell(['The forest opens','Above the canopy','Three souls, one journey'][at-1]);if(at===3){target.visible=false;goal('All three spirits found. Explore in any form.');meter('3 / 3')}}}
}}
function miniature(parent,type){
let a=group(parent)
let c=[0x608673,0xbad9ff,0xe5834e,0xa26bce][type]
mesh(a,round,c,0,-.43,0,2,.53,1.82)
for(let i=0;i<22;i++){
let angle=r(0,tau),l=r(.15,1.57),x=l*cos(angle),z=l*sin(angle),s=r(.17,.46)
if(type==0){mesh(a,rod,0x694136,x,.14,z,.048,.46,.048);mesh(a,cone,0x225442,x,s+.16,z,s,2*s,s)}
if(type==1)mesh(a,cone,i%3?0xc8eeff:0x5796cf,x,.46,z,s,4*s,s).rotation.z=x*.18
if(type==2){box(a,0xffc999,x,s,z,s,s*2,s);mesh(a,cone,0xb53b37,x,2*s+.17,z,s,.48,s)}
if(type==3){let b=mesh(a,round,i%2?0xed92c4:0xb384fa,x,s,z,s);ring(b,0,0,0,1.43).rotation.x=1.22}
}
let globe=mesh(a,new T.SphereGeometry(2.12,32,18),new T.MeshPhongMaterial({color:0xa8dfff,transparent:true,opacity:.092,depthWrite:false,shininess:35}),0,0,0);globe.castShadow=false
ring(a,0,0,0,2.11,0xffeaad);ring(a,0,-.41,0,2.11).rotation.x=PI*.5
return a}
function worlds(){
setup(0x171435,0x594168,.014);sky.material.uniforms.night.value=1
let sparks=mote(2400),rooms=[],portals=[],path=[],anim=null,stage=0,unlocks=0
let titles=['Observatory','Rain garden','Glass winter','Ember city','Star nursery']
let hues=[0x201633,0x3b7466,0x89b7e0,0xbb5e37,0x453663]
let lows=[0xab678b,0xffe0a0,0xf8e7f2,0xffc884,0xe38cbd]
for(let i=0;i<5;i++){
let room=group();rooms.push(room);room.visible=!i
mesh(room,rod,hues[i],0,-1,0,20,1.9,20)
for(let j=0;j<7;j++)ring(room,0,.02,0,4+j*2.2).rotation.x=PI/2
for(let j=0;j<33;j++){
let a=j*tau/33,x=sin(a)*17,z=cos(a)*17,h=r(5,18)
if(i===1){mesh(room,rod,0x423439,x,h*.33,z,.6,h,.6);mesh(room,round,0x619557,x,h*.84,z,3,3,3)}
else if(i===2)mesh(room,cone,0xbbebff,x,2,z,2.7,h,2.7)
else if(i===3){box(room,0xe5955a,x,h*.33,z,2,h,2);mesh(room,cone,0x942c37,x,h*.83,z,1.5,3,1.5)}
else{mesh(room,rod,0x292440,x,h*.25,z,.45,h,.45);mesh(room,round,0xffdb97,x,h*.75,z,.53,.53,.53,true)}
}
if(i==4){let star=gem(room,0,3,-4);portals.push({a:star,from:4,to:5})}
else for(let side of [-1,1]){
let dest=i===0?(side<0?1:2):i===1?(side<0?2:3):i===2?(side<0?3:1):(side<0?1:4)
let a=miniature(room,dest-1);a.position.set(side*3,3,-4)
mesh(room,rod,0x382e4c,side*3,.55,-4,1.25,1.1,1.25);ring(room,side*3,1.14,-4,1.2).rotation.x=PI/2
portals.push({a,from:i,to:dest})}}
function enter(q){
if(anim)return
if(q.to===5){unlocks=1;tell('You caught a newborn star');return}
if(path.length>=7){tell('Return one level to make room');return}
anim={q,t:0,from:cam.position.clone()};note(16)}
for(let q of portals)q.tag=tag(q.a,q.to==5?'Take star':titles[q.to],()=>enter(q),-1.24)
function back(){if(anim||!path.length)return;stage=path.pop();veil=1;yaw=0;pitch=0;note(7);if(stage===0&&unlocks)tell('A new sun for the observatory')}
let sunGem=gem(rooms[0],0,4,-6)
action('Return',back)
update=dt=>{
sky.material.uniforms.high.value.set(hues[stage]);sky.material.uniforms.low.value.set(lows[stage]);scene.fog.color.set(lows[stage]);sky.material.uniforms.night.value=stage===0||stage===4?.95:.1
rooms.forEach((o,i)=>o.visible=i===stage);sparks.rotation.y=time*.03
sunGem.visible=!!unlocks;sunGem.rotation.y=time
for(let q of portals){q.tag.enabled=q.from===stage&&!anim&&!(q.to===5&&unlocks);q.a.visible=q.tag.enabled||q===anim?.q;q.a.position.y=3+.14*sin(time);q.a.rotation.y=.48*sin(time*.45);q.a.rotation.z=.06*cos(time*.52)}
btn.hidden=path.length===0||!!anim;btn.textContent='↑ Return to '+titles[path.at(-1)]
goal(unlocks?(stage?'Carry the star back through the worlds.':'The observatory has a sun again.'):'Find a star inside a city inside a forest.')
meter(titles[stage]+'  ·  Depth '+path.length)
look(V(0,3.1,6.2))
if(anim){let f=anim;f.t+=dt*.86;cam.position.lerpVectors(f.from,f.q.a.position,smooth(0,1,f.t));cam.lookAt(f.q.a.position);if(f.t>.76)veil=clamp((f.t-.76)*5);if(f.t>=1){path.push(stage);stage=f.q.to;anim=null;yaw=pitch=0;veil=1;note(24)}}
}}
function echo(){
setup(0x081443,0xed8967,.018);sky.material.uniforms.night.value=.89;mountains(0x584365);let stars=mote(1900);water(0x3c3c67,-.32)
let floor=0x544659,slabs=[]
for(let i=-7;i<=7;i++)for(let j=-9;j<=8;j++)slabs.push([i*2,-.46,j*2,1.97,.9,1.97,j%2?0x554858:0x594d60])
batch(scene,cube,slabs)
for(let side of [-1,1]){box(scene,0x342739,side*8,3,-7,12,6,1.2)
for(let j=-5;j<=5;j++){
let h=r(3,11);mesh(scene,rod,floor,side*14,h*.5,3*j,.68,h,.68);mesh(scene,rod,0xffc474,side*14,h-.33,3*j,.73,.13,.73,true)
if(j<0){let rot=ring(scene,side*8,3,-6.34,2.4+.24*j);rot.rotation.z=j*.2}
}}
for(let x of [-12,-4,-2.25,2.25,4,12]){
 box(scene,0x58465a,x,3,-6.21,.32,6.5,.32)
 box(scene,0xffdd8e,x,3,-6,.044,5.8,.035,true)
}
for(let i=0;i<4;i++)ring(scene,0,4,-8-i*.18,5+i*.73)
for(let j=0;j<2;j++)for(let i=0;i<20;i++){
 let x=(j?1:-1)*(i%2?.78:1.1)
 box(scene,0xfcecc6,x,.019,12-i*.94,.09,.015,.09,true).rotation.y=.76
}
let door=box(scene,0x90633d,0,3,-7,4,6,.7);ring(door,0,0,.52,.35).scale.set(1,2/3,1)
let sites=[V(-7,0,2),V(7,0,2)],plates=sites.map((s,i)=>{
let a=group(scene,s.x,0,s.z);mesh(a,rod,0xb49055,0,.09,0,2,.17,2);let b=ring(a,0,.2,0,1.91);b.rotation.x=PI/2;let c=gem(a,0,1.3,0);c.scale.setScalar(.55);return {a,b,c,label:tag(a,i?'East':'West',()=>{destination=s.clone()},2.5)}})
let treasure=gem(scene,0,2,-13),portal=ring(scene,0,2.2,-14,3),exit=tag(treasure,'Sanctum',()=>destination=V(0,0,-13),1.7)
let records=[],trail=[],timer=0,destination=null,won=false,open=false
function ghost(){
let a=group(),m=new T.MeshBasicMaterial({color:0x7cfaff,transparent:true,opacity:.7})
mesh(a,round,m,0,1.85,0,.32,.37,.32);mesh(a,cone,m,0,.92,0,.58,1.92,.58);ring(a,0,2.33,0,.43,0x96faff).rotation.x=PI/2;return a}
function reset(){timer=0;trail=[];p.set(0,1.85,13);yaw=0;pitch=-.13;destination=null}
function rewind(){
if(won){start(4);return}
if(timer<.1)return
if(trail.every(q=>q.p.distanceToSquared(p)<.02)){reset();return}
records.push({a:ghost(),trail});if(records.length>3)scene.remove(records.shift().a)
records.forEach(q=>q.index=0);reset();veil=.8;tell('Echo '+records.length+' awakens')}
reset();action('Rewind  ·  Space',rewind)
update=dt=>{
stars.rotation.y=time*.018;treasure.rotation.y=time;portal.rotation.z=time
if(won)return
timer+=dt;let v=inputs()
if(v.length())destination=null
if(destination){v.copy(destination).sub(p);v.y=0;if(v.length()<.15){destination=null;v.set(0,0,0)}else v.normalize()}
let prev=p.clone();p.addScaledVector(v,dt*6.7);p.x=clamp(p.x,-13,13);p.z=clamp(p.z,-17,15)
if(abs(p.z+7)<1.02&&(!open||abs(p.x)>1.75)){p.z=prev.z;if(abs(p.z+7)<1.02)p.x=prev.x}
trail.push({t:timer,p:p.clone()})
records.forEach(q=>{let i=q.index||0;while(i+1<q.trail.length&&q.trail[i+1].t<timer)i++;q.index=i;q.a.position.copy(q.trail[i].p);q.a.position.y=.12*sin(4*time)})
let active=0
plates.forEach(({a,b,c,label},i)=>{let on=[p,...records.map(g=>g.a.position)].some(pt=>Math.hypot(pt.x-a.position.x,pt.z-a.position.z)<2)
if(on)active++;c.rotation.y=time;c.visible=!on;b.material=on?green:gold;label.el.textContent=on?'Held':i?'East':'West'})
if(active===2&&!open)note(24)
open=active===2;exit.enabled=open;door.position.y=mix(door.position.y,open?9.5:3,1-exp(-6*dt))
look(p);meter((20-timer).toFixed(1)+' s   ·   '+active+' / 2 seals   ·   '+records.length+' echoes')
goal(open?(sites.some(s=>Math.hypot(p.x-s.x,p.z-s.z)<2)?'Rewind once more. Leave both seals to your echoes.':'Walk through the gate to the sanctum.'):active?'Stand on the seal and rewind to leave an echo.':'Reach a seal, then rewind. Repeat for the second seal.')
if(p.z< -11&&abs(p.x)<3){won=true;tell('All of you made it');goal('The sanctum is open.');meter(records.length+' echoes');btn.textContent='Play again'}
if(timer>=20&&!won)rewind()}
const green=new T.MeshBasicMaterial({color:0x71fff3}),gold=new T.MeshBasicMaterial({color:0xffdd88})
}
