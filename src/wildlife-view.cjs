// Build an offline turntable from the same 56 rigs exercised by the tests.
const fs = require("node:fs");
const client = `
import * as T from 'three'
const {creature,wildlife}=((T)=>{BODY})(T)
const $=s=>document.querySelector(s)
const canvas=$('canvas'), world=new T.Scene(), camera=new T.PerspectiveCamera(36,1,.01,100)
const render=new T.WebGLRenderer({canvas,antialias:true,alpha:true})
render.setPixelRatio(Math.min(devicePixelRatio,2))
render.shadowMap.enabled=true
render.shadowMap.type=T.PCFSoftShadowMap
const key=new T.DirectionalLight(0xffebc8,2.35),edge=new T.DirectionalLight(0xcceeff,2)
key.position.set(3,5,-4)
key.castShadow=true
key.shadow.mapSize.set(1024,1024)
key.shadow.normalBias=.007
edge.position.set(-4,3,2)
world.add(key,edge,new T.HemisphereLight(0xf8fcff,0xc7ac93,1.35))
const floor=new T.Mesh(new T.PlaneGeometry(50,50),new T.ShadowMaterial({opacity:.29}))
floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;world.add(floor)
let body, yaw=2.26, pitch=.14, drag, moving=true, paused=false, spin=false, scale=1,t=0,last=0, zoom=1
const select=$('select')
wildlife.slice(1).forEach((name,i)=>select.add(new Option(name,i+1)))
function mount(i) {
 if(body){
   world.remove(body)
   body.traverse(o=>{o.geometry?.dispose();o.material?.dispose()})
 }
 const id=(i+55)%56+1
 select.value=id
 body=creature(id);world.add(body)
 body.traverse(o=>{o.castShadow=true;o.receiveShadow=true})
 body.tick(0,false)
 const box=new T.Box3().setFromObject(body)
 scale=2.9/box.getSize(new T.Vector3()).length()
 body.scale.multiplyScalar(scale)
 body.position.copy(box.getCenter(new T.Vector3())).multiplyScalar(-scale)
 floor.position.y=box.min.y*scale+body.position.y-([3,6,8,10].includes(id)||/owl|eagle|hawk|bird|raven|falcon|moth|crane|condor|kite|tern|heron|swan/i.test(wildlife[id])?1.1:.025)
 $('#index').textContent=String(id).padStart(2,'0')+' of 56'
 zoom=1
}
select.onchange=()=>mount(+select.value)
$('#prev').onclick=()=>mount(+select.value-1)
$('#next').onclick=()=>mount(+select.value+1)
$('#pose').onclick=e=>{moving=!moving;e.target.textContent=moving?'Rest':'Move'}
$('#spin').onclick=e=>{spin=!spin;e.target.textContent=spin?'Stop orbit':'Orbit'}
$('#play').onclick=e=>{paused=!paused;e.target.textContent=paused?'Play':'Pause'}
canvas.onpointerdown=e=>{drag=e;canvas.setPointerCapture(e.pointerId)}
canvas.onpointermove=e=>{if(drag){yaw-=(e.clientX-drag.clientX)*.009;pitch=Math.max(-.15,Math.min(1.28,pitch+(e.clientY-drag.clientY)*.009));drag=e}}
canvas.onpointerup=canvas.onpointercancel=()=>drag=null
canvas.onwheel=e=>{e.preventDefault();zoom=Math.max(.42,Math.min(2,zoom*Math.exp(e.deltaY*.001)))}
function resize(){render.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
globalThis.onresize=resize;resize();mount(1)
function frame(now){
 const dt=Math.min(.05,(now-last)/1000);last=now
 if(!paused)t+=dt
 if(spin&&!drag)yaw+=dt*.55
 body.tick(t,moving)
 camera.position.set(Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),Math.cos(yaw)*Math.cos(pitch)).multiplyScalar(5.45*zoom/Math.min(1,camera.aspect))
 camera.lookAt(0,0,0);render.render(world,camera);requestAnimationFrame(frame)
}
requestAnimationFrame(frame)
`;
const body = require("./wildlife-source.cjs");
const code = require("esbuild").buildSync({
  stdin: {
    contents: client.replace("BODY", () => body),
    resolveDir: process.cwd(),
  },
  bundle: true,
  write: false,
  minify: true,
}).outputFiles[0].text.replace(/[ \t]+$/gm,"");
fs.writeFileSync(
  process.argv[2],
  `<!doctype html><html lang="en"><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><title>Soulshift Wildlife</title><style>
body{margin:0;overflow:hidden;background:radial-gradient(ellipse at 48% 38%,#506059,#1e292c 68%,#0a131a);color:#ffefd9;font:15px system-ui}
canvas{touch-action:none;cursor:grab}header,footer{position:absolute;left:5vw;right:5vw}header{top:6%}footer{bottom:5%}small{letter-spacing:.25em;font:600 11px system-ui;letter-spacing:.25em;color:#edcb92}
select,button{color:inherit;background:none;border:none;cursor:pointer}option{background:#1e292c}select{font:clamp(22px,4vw,56px) Georgia;min-width:180px;max-width:70vw}button{padding:10px;font:inherit}button:hover,button:focus{color:#ffcd73}nav{display:flex;align-items:center;margin:8px -8px}footer{display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;border-top:1px solid #fff4;padding-top:10px;color:#e0e7e2}#index{float:right}@media(max-width:660px){footer{font-size:13px}header{top:4%}}
</style><canvas></canvas><header><small>SOULSHIFT WILDLIFE</small><span id="index"></span><nav><button id="prev" aria-label="Previous animal">←</button><select aria-label="Animal"></select><button id="next" aria-label="Next animal">→</button></nav></header><footer>Drag to rotate. Scroll to zoom.<div><button id="pose">Rest</button><button id="play">Pause</button><button id="spin">Orbit</button></div></footer><script>${code.replaceAll("</script", "<\\/script")}</script><!--${fs.readFileSync("../THREE-LICENSE.txt", "utf8")}--></html>`,
);
