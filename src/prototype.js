// Five play experiments. Which change to the world makes you want to keep exploring?
import * as T from "three";

const $ = (q) => document.querySelector(q),
  canvas = $("canvas"),
  slider = $("input"),
  btn = $("#action"),
  keys = {},
  names = ["Eons", "Falling Up", "Soulshift", "Worlds Within", "Afterlife"],
  V = (...a) => new T.Vector3(...a),
  C = (x) => new T.Color(x),
  { sin, cos, PI, abs, sqrt, min, max, exp } = Math,
  tau = 2 * PI,
  clamp = (x, a = 0, b = 1) => max(a, min(x, b)),
  mix = (a, b, t) => a + (b - a) * t,
  smooth = (a, b, t) => {
    t = clamp((t - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
let seed = 13;
function r(a = 0, b = 1) {
  seed = (seed * 16807) % 2147483647;
  return mix(a, b, seed / 2147483647);
}
const renderer = new T.WebGLRenderer({
    canvas,
    antialias: false,
    powerPreference: "high-performance",
  }),
  cam = new T.PerspectiveCamera(64, 1, 0.055, 850),
  ray = new T.Raycaster();
const isSoftware = softwareRenderer(renderer);
const graphics = adaptiveBudget(isSoftware);
renderer.shadowMap.enabled = !isSoftware;
renderer.shadowMap.type = T.PCFSoftShadowMap;
function fov() {
  return clamp(
    (2 * Math.atan(0.86 / (innerWidth / innerHeight)) * 180) / PI,
    64,
    126,
  );
}
function resize() {
  cam.fov = fov();
  renderer.setPixelRatio(
    drawingScale(graphics.level, innerWidth, innerHeight, devicePixelRatio),
  );
  renderer.setSize(innerWidth, innerHeight);
  cam.aspect = innerWidth / innerHeight;
  cam.updateProjectionMatrix();
}
resize();
onresize = resize;
let scene,
  sky,
  sun,
  ambient,
  mode,
  time = 0,
  elapsed,
  update,
  act,
  tags = [],
  clickables = [],
  p = V(),
  yaw,
  pitch,
  veil,
  joy = [0, 0],
  drag,
  audio,
  sounding = false,
  toastTime = 0,
  beat = 0,
  master;
function note(i, len = 3) {
  if (!sounding) return;
  let osc = audio.createOscillator(),
    gain = audio.createGain(),
    t = audio.currentTime;
  osc.frequency.value = 110 * 2 ** (i / 12);
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(0.068, t + 0.09);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + len);
  osc.connect(gain).connect(master);
  osc.start();
  osc.stop(t + len);
}
$("#sound").onclick = () => {
  if (!audio) {
    audio = new AudioContext();
    master = audio.createGain();
    master.connect(audio.destination);
  }
  sounding = !sounding;
  master.gain.value = +sounding;
  $("#sound").textContent = sounding ? "Sound on" : "Sound off";
  note(19);
};
function tell(text) {
  $("#toast").textContent = text;
  toastTime = 3;
  note(24);
  note(31);
}
function goal(text) {
  if ($("#mission").textContent !== text) $("#mission").textContent = text;
}
function meter(text) {
  if ($("#meter").textContent !== text) $("#meter").textContent = text;
}
function action(text, fn) {
  btn.hidden = !text;
  if (btn.textContent !== text) btn.textContent = text;
  act = fn;
}
btn.onclick = () => act?.();
function group(parent = scene, x = 0, y = 0, z = 0) {
  let a = new T.Group();
  parent.add(a);
  a.position.set(x, y, z);
  return a;
}
const cube = new T.BoxGeometry(),
  ball = new T.IcosahedronGeometry(1, 0),
  round = new T.IcosahedronGeometry(1, isSoftware ? 0 : 1),
  cone = new T.ConeGeometry(1, 1, isSoftware ? 5 : 9),
  rod = new T.CylinderGeometry(1, 1, 1, isSoftware ? 5 : 12);
let mats = {};
function mesh(
  parent,
  g,
  col,
  x = 0,
  y = 0,
  z = 0,
  w = 1,
  h = w,
  d = w,
  light = false,
) {
  let mat = col.isMaterial
    ? col
    : (mats[col + light] ??= light
        ? new T.MeshBasicMaterial({ color: col })
        : new T.MeshStandardMaterial({
            color: col,
            flatShading: true,
            roughness: 0.86,
          }));
  let m = new T.Mesh(g, mat);
  parent.add(m);
  m.position.set(x, y, z);
  m.scale.set(w, h, d);
  m.castShadow = m.receiveShadow = !light;
  return m;
}
function box(a, ...b) {
  return mesh(a, cube, ...b);
}
function ring(a, x, y, z, s, c = 0xffdd88) {
  return mesh(
    a,
    new T.TorusGeometry(s, s * 0.017, isSoftware ? 3 : 6, isSoftware ? 32 : 80),
    c,
    x,
    y,
    z,
    1,
    1,
    1,
    true,
  );
}
function tag(obj, name, fn, dy = 1, range = 150) {
  let el = document.createElement("button");
  el.className = "tag";
  el.textContent = name;
  $("#tags").append(el);
  el.onclick = fn;
  let a = { el, obj, dy, range, fn, enabled: true };
  tags.push(a);
  clickables.push(a);
  return a;
}
function pick(e) {
  if (film) return;
  let vec = new T.Vector2(
    (e.clientX / innerWidth) * 2 - 1,
    1 - (e.clientY / innerHeight) * 2,
  );
  ray.setFromCamera(vec, cam);
  let opts = clickables.filter(
    (t) =>
      t.enabled &&
      t.obj.visible &&
      cam.position.distanceTo(t.obj.getWorldPosition(V())) < t.range,
  );
  let hit = ray.intersectObjects(
    opts.map((t) => t.obj),
    true,
  )[0];
  if (hit) {
    let n = hit.object;
    while (n) {
      let a = opts.find((q) => q.obj === n);
      if (a) {
        a.fn();
        return;
      }
      n = n.parent;
    }
  }
}
function inputs() {
  if (film) return V();
  let x =
      +!!(keys.KeyD || keys.ArrowRight) -
      !!(keys.KeyA || keys.ArrowLeft) +
      joy[0],
    z =
      +!!(keys.KeyS || keys.ArrowDown) - !!(keys.KeyW || keys.ArrowUp) + joy[1];
  return V(x, 0, z)
    .clampLength(0, 1)
    .applyAxisAngle(V(0, 1, 0), yaw);
}
function look(pos, tilt = pitch) {
  cam.position.copy(pos);
  cam.rotation.set(tilt, yaw, 0, "YXZ");
}
function setup(top, horizon, fog = 0.012) {
  scene.fog = new T.FogExp2(horizon, fog);
  ambient = new T.HemisphereLight(0xfff6e8, 0xb8a7c2, 1.63);
  scene.add(ambient);
  sun = new T.DirectionalLight(0xffe0ae, 2.22);
  sun.position.set(42, 53, -38);
  sun.castShadow = true;
  shadowBudget();
  Object.assign(sun.shadow.camera, {
    left: -52,
    right: 52,
    bottom: -52,
    top: 52,
    near: 0.5,
    far: 180,
  });
  sun.shadow.normalBias = 0.04;
  sun.shadow.bias = -0.00024;
  scene.add(sun);
  sky = mesh(
    scene,
    new T.SphereGeometry(610, 48, 32),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: {
        high: { value: C(top) },
        low: { value: C(horizon) },
        time: { value: 0 },
        night: { value: 0 },
      },
      vertexShader: `varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `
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
}`,
    }),
  );
  sky.castShadow = false;
  sky.receiveShadow = false;
}
function glimmers(mat) {
  mat.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      "#include <color_fragment>",
      "#include <color_fragment>\n diffuseColor.a *= 1.-smoothstep(.06,.5,length(gl_PointCoord-.5));",
    );
  };
  mat.depthWrite = false;
  return mat;
}
function mote(count = 1200, color = 0xffedab, size = 0.082) {
  let g = new T.BufferGeometry(),
    arr = [];
  for (let i = 0; i < count; i++) arr.push(r(-44, 44), r(0.4, 22), r(-44, 44));
  g.setAttribute("position", new T.Float32BufferAttribute(arr, 3));
  let a = new T.Points(
    g,
    glimmers(
      new T.PointsMaterial({
        size: size * 1.32,
        color,
        transparent: true,
        opacity: 0.83,
      }),
    ),
  );
  scene.add(a);
  return a;
}
function batch(
  parent,
  g,
  list,
  shadow = true,
  material = new T.MeshStandardMaterial({ flatShading: true }),
) {
  let m = new T.InstancedMesh(g, material, list.length),
    dummy = new T.Object3D();
  list.forEach(([x, y, z, w, h, d, col, rx = 0, ry = 0, rz = 0], i) => {
    dummy.position.set(x, y, z);
    dummy.scale.set(w, h, d);
    dummy.rotation.set(rx, ry, rz);
    dummy.updateMatrix();
    m.setMatrixAt(i, dummy.matrix);
    m.setColorAt(i, C(col));
  });
  m.castShadow = shadow;
  m.receiveShadow = true;
  parent.add(m);
  return m;
}
function mountains(color = 0x697d98) {
  let list = [];
  for (let i = 0; i < 130; i++) {
    let a = r(0, tau),
      dist = r(78, 165),
      s = r(13, 50);
    list.push([
      sin(a) * dist,
      -15,
      cos(a) * dist,
      s,
      r(23, 70),
      s,
      color,
      r(-0.2, 0.2),
      a,
      r(-0.3, 0.3),
    ]);
  }
  batch(scene, ball, list, false);
}
function terrain(height, palette, size = 170, res = 156) {
  let geo = new T.PlaneGeometry(size, size, res, res);
  geo.rotateX(-PI / 2);
  let pos = geo.attributes.position,
    cols = [];
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i),
      z = pos.getZ(i),
      y = height(x, z);
    pos.setY(i, y);
    cols.push(
      ...C(palette(x, z, y))
        .multiplyScalar(r(0.79, 1.02))
        .toArray(),
    );
  }
  // Use every other terrain vertex in software without changing the world seed.
  if (isSoftware && res % 2 === 0 && size !== 2200) {
    const indices = [];
    for (let i = 0; i < res; i += 2)
      for (let j = 0; j < res; j += 2) {
        const a = i * (res + 1) + j,
          b = a + 2 * (res + 1);
        indices.push(a, b, a + 2, b, b + 2, a + 2);
      }
    geo.setIndex(indices);
  }
  geo.setAttribute("color", new T.Float32BufferAttribute(cols, 3));
  geo.computeVertexNormals();
  let m = mesh(scene, geo, new T.MeshStandardMaterial({ vertexColors: true }));
  m.castShadow = false;
  if (isSoftware && size > 170) splitLandscape(m, res, size === 2200 ? 1 : 2);
  if (!isSoftware && typeof window !== "undefined") {
    finishSurface(m, "soil", size / 3.75, size / 3.75);
    m.material.userData.terrain = true;
    m.material.bumpScale = 0.07;
  } else dress(m, 0, size / 6, size / 6, 0.12);
  return m;
}
function trees(parent, points, colors, growingForest = false) {
  let trunks = [],
    leaves = [];
  for (let [x, y, z, s] of points) {
    trunks.push([
      x,
      y + 1.8 * s,
      z,
      0.32 * s,
      4.5 * s,
      0.31 * s,
      0x543839,
      0,
      0,
      0.05,
    ]);
    for (let j = 0; j < 9; j++) {
      let a = j * 2.4,
        l = (j / 9) * 2.5 * s;
      leaves.push([
        x + l * cos(a),
        y + (5 - j * 0.17) * s,
        z + l * sin(a),
        s * r(1, 2),
        s * r(0.85, 1.5),
        s * r(1, 1.9),
        colors[j % colors.length],
        0,
        a,
        0.15,
      ]);
    }
  }
  if (!isSoftware && typeof window !== "undefined" && points.length)
    return woodlandTrees(parent, points, leaves, growingForest);
  if (parent === scene || growingForest)
    for (const trunk of trunks) solidTrunk(trunk, parent);
  batch(parent, rod, trunks);
  // A full forest draws these crowns in the sun, camera and water passes.
  // The detailed outer leaves hide the simpler core.
  batch(parent, mode === 0 && points.length > 65 ? ball : round, leaves);
  featherTrees(parent, leaves);
}
function grass(parent, f, filter, count = 27000) {
  let blades = [],
    dots = [];
  for (let i = 0; i < count; i++) {
    let x = r(-40, 40),
      z = r(-36, 39);
    if (!filter(x, z)) continue;
    let y = f(x, z),
      s = r(0.12, 0.61);
    blades.push([
      x,
      y + s * 0.35,
      z,
      0.041,
      s,
      0.043,
      [0x9eae44, 0x81993c, 0xe6cb67, 0x648535][i % 4],
      0.14,
      i * 2.39996,
      r(-0.31, 0.31),
    ]);
    if (i % 9 == 0)
      dots.push([
        x,
        y + s * 0.73,
        z,
        0.091,
        0.067,
        0.091,
        [0xffecbb, 0xf79647, 0xffc9a9, 0xffffff][i % 4],
      ]);
  }
  let mat = new T.MeshLambertMaterial();
  mat.onBeforeCompile = (s) => {
    s.uniforms.clock = wind;
    s.vertexShader =
      "uniform float clock;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n transformed.x+=sin(clock*1.7+instanceMatrix[3].x*.77+instanceMatrix[3].z*.3)*.85*(position.y+.5);",
      );
  };
  const meadowStart = leafTiles.length;
  groundCover(parent, new T.ConeGeometry(1, 1, 3, 1, true), blades, mat, 48);
  groundCover(parent, ball, dots, new T.MeshLambertMaterial(), 45);
  if (!isSoftware && typeof window !== "undefined") woodlandMeadow(meadowStart);
}
const wind = { value: 0 };
function water(col, y) {
  let lake = mesh(
    scene,
    new T.PlaneGeometry(380, 380),
    lakeMaterial(col),
    0,
    y,
    0,
  );
  lake.rotation.x = -PI / 2;
  lake.castShadow = lake.receiveShadow = false;
  return lake;
}
function gem(parent, x, y, z, c = 0xffea95) {
  let a = group(parent, x, y, z);
  mesh(a, new T.OctahedronGeometry(1), c, 0, 0, 0, 0.36, 0.85, 0.36, true);
  ring(a, 0, 0, 0, 1.07, c);
  ring(a, 0, 0, 0, 0.93, c).rotation.y = 1.2;
  return a;
}
function eons() {
  setup(0x347fbe, 0xffdab3, 0.0074);
  const ground = (x, z) =>
    floodRequested ? -3 + (9 + 0.8*sin(z*.3)+.7*cos(x*.81)) *
      smooth(29,35,max(abs(x),abs(z)-6)) :
    0.45 * sin(0.18 * x + 0.1 * z) +
    0.34 * cos(0.34 * z) +
    0.21 * sin(0.55 * x) +
    0.023 * max(0, abs(x) - 10) ** 1.89 +
    max(0, z - 12) * 0.38 -
    2.4 * exp(-((x - 7 * sin(z * 0.13)) ** 2) / 17);
  // Keep the trail, NPC anchors and waterworks intact. Beyond the walkable
  // bank, break the old parabolic wall into a series of forested spurs.
  const bankHeight = (x, z) => {
    const t = smooth(36, 58, abs(x)),
      d = abs(x) - 45;
    const spine =
      sin(0.113 * z + 0.07 * x) +
      0.55 * cos(0.24 * x - 0.14 * z) +
      0.26 * sin(0.83 * x + 0.23 * z);
    return mix(
      ground(x, z),
      8 + 0.095 * d + spine * 4.8 + 1.1 * sin(z * 0.53 + x * 0.27),
      t,
    );
  };
  let land = terrain(bankHeight, (x, z, y) =>
      C(0xffffff).lerp(C(0x749da4), smooth(25, 58, abs(x))),
    ),
    lake = water(0x1e9caa, -1.3),
    grove = group(),
    city = group(),
    dust = mote(),
    pts = [];
  riverHorizon(ground, city);
  const vista = riverVista(ground, lake, city, grove);
  clockQuay(city, ground);
  if (!isSoftware && typeof window !== "undefined") {
    const random = seeded(397),
      pines = [];
    for (let i = 0; i < 1900; i++) {
      const x = (i % 2 ? 1 : -1) * (36 + random(40)),
        z = random(124) - 80,
        h = 2 + random(6);
      pines.push([
        x,
        bankHeight(x, z) + h * 0.36,
        z,
        h * 0.73,
        h,
        h * 0.73,
        [0x34564c, 0x526552, 0x65714f, 0x305555][i % 4],
        0,
        random(tau),
      ]);
    }
    batch(scene, woodlandCross(1, 1), pines, false, woodlandMat("pine"));
  }
  for (let i = 0; i < 230; i++) {
    let x = r(-44, 44),
      z = r(-39, 35);
    if (abs(x) < 9 || ground(x, z) < 0.3 || (z > 9 && abs(x) < 14)) continue;
    pts.push([x, ground(x, z), z, r(0.45, 1.32)]);
  }
  trees(
    scene,
    pts.filter((q) => q[2] > 12 && !floodRequested),
    [0x69804a, 0x99a244, 0x748344],
  );
  trees(grove, pts, [0x648236, 0xbcab43, 0xaab83e, 0x527e47], true);
  grass(grove, ground, (x, z) => ground(x, z) > -0.3);
  const district = clockDistrict(city, ground);
  // Preserve the legacy 125 house lots' random stream for later quests.
  for (let i = 0; i < 125 * 4; i++) r();
  let ages = ["Dune sea", "Sun dynasty", "Wildwood", "Inland sea"],
    colors = [0xd69855, 0xa38955, 0x779a3f, 0x608d78],
    tops = [0x9c614c, 0x1d6895, 0x166b88, 0x29306a],
    lows = [0xffcea0, 0xffddb0, 0xbdebd8, 0xffad94];
  let age = 0.33;
  p.set(0, 0, 34);
  pitch = -0.063;
  slider.hidden = false;
  slider.value = 330;
  const market = quayDetails(city, ground);
  const festival = !floodRequested && riverFestival(city, lake);
  const special = featureActive();
  let chron = (sagaActive()?kingdom:special ? lineage : chronicle)(ground, lake, city, grove, ages);
  if (floodRequested) {
    city.visible = grove.visible = false;
    update = (dt) => {
      vista(dt, 3);
      chron(3, 1, dt);
    };
    return;
  }
  const canal = !special && waterworks(ground, lake);
  const roots = !special && riverRoots(ground, lake, city);
  const swifts = !special && swiftHouse(ground, lake);
  const updateBounce = prepareBounce(scene, ground);
  const move = riverMotor(ground, lake, chron.support);
  const dial = eraDial(ages, move, chron);
  chron.bindMotor?.(move);
  update = (dt) => {
    age = mix(age, +slider.value / 1000, 1 - exp(-4 * dt));
    let v = age * 3,
      j = min(2, Math.floor(v)),
      k = smooth(0, 1, v - j),
      era = Math.round(v),
      forest = smooth(0.82, 1.9, v),
      flood = smooth(2.04, 3, v);
    let col = (arr) => C(arr[j]).lerp(C(arr[j + 1]), k);
    land.material.color.copy(col(colors));
    sky.material.uniforms.high.value.copy(col(tops));
    sky.material.uniforms.low.value.copy(col(lows));
    scene.fog.color.copy(col(lows)).lerp(C(0x90b4c4), 0.48);
    sun.position.set(42 * cos(age * 3.6), 13 + 16 * sin(age * PI), -45);
    lake.position.y = -3.5 + 2.64 * smooth(0, 0.89, v) + 6 * flood;
    city.scale.y =
      0.001 + smooth(0.05, 0.92, v) * (1 - 0.81 * smooth(1.06, 2.12, v));
    city.visible = v > 0.09;
    grove.scale.y = 0.001 + forest;
    // The dormant forest lies almost flat in the first city.
    grove.visible = forest > 0.14;
    dust.rotation.y = time * 0.012;
    if (!special) roots.before(v);
    move(dt);
    district(v);
    festival(time);
    market(elapsed);
    chron(v, age, dt);
    dial();
    vista(dt, v);
    if (!special) {
      canal(dt, v);
      roots.after();
      swifts(v);
    }
    updateBounce(v);
  };
}
function gravity() {
  setup(0x27265c, 0xffb788, 0.004);
  sky.material.uniforms.night.value = 0.54;
  mote(2300);
  let debris = [],
    planets = [],
    here = 0,
    flying = null,
    visited = new Set([0]),
    up = V(0, 1, 0),
    forward = V(0, 0, -1),
    lastYaw = 0;
  let loc = [
    [0, -12, 20, 12, 0x88af5c, "Home"],
    [-21, 6, -29, 11, 0xfb9d65, "Ember"],
    [20, 19, -50, 16, 0x5aab98, "Jade"],
    [48, -10, 6, 10, 0xacc6f5, "Frost"],
    [-42, 32, 19, 9, 0xda90cd, "Rose"],
  ];
  function go(i) {
    if (i === here || flying) return;
    let to = planets[i],
      normal = p.clone().sub(to.position).normalize(),
      end = to.position.clone().addScaledVector(normal, loc[i][3] + 1.7);
    let side = normal.clone().cross(up);
    if (side.length() < 0.1) side = V(1, 0, 0);
    flying = {
      t: 0,
      start: p.clone(),
      end,
      i,
      normal,
      side: side.normalize(),
      rot: cam.quaternion.clone(),
    };
    note(7, 4);
  }
  loc.forEach(([x, y, z, s, c, name], i) => {
    let a = group(scene, x, y, z);
    planets.push(a);
    planetSurface(a, s, c);
    let treesList = [],
      peaks = [];
    for (let j = 0; j < 74; j++) {
      let q = new T.Quaternion().setFromUnitVectors(
          V(0, 1, 0),
          V(r(-1, 1), r(-1, 1), r(-1, 1)).normalize(),
        ),
        normal = V(0, 1, 0).applyQuaternion(q);
      if (normal.y > 0.66) continue;
      let v = normal.multiplyScalar(s),
        e = new T.Euler().setFromQuaternion(q);
      peaks.push([
        ...v.toArray(),
        r(0.5, 2),
        r(1, 5),
        r(0.65, 2),
        j % 3 ? c : 0x465068,
        e.x,
        e.y,
        e.z,
      ]);
    }
    terminatorCities(a, s, i, peaks);
    if (i > 0) {
      let b = ring(a, 0, s + 2, 0, 2.7);
      b.rotation.y = -0.4;
    }
    tag(a, name, () => go(i), s * 0.45, 200);
  });
  for (let j = 0; j < 480; j++) {
    let a = r(0, tau),
      d = r(65, 150);
    debris.push([
      cos(a) * d,
      r(-65, 55),
      sin(a) * d,
      r(0.1, 2.1),
      r(0.25, 4),
      r(0.23, 2),
      0x71668a,
      a,
      a,
    ]);
  }
  if (isSoftware || typeof window === "undefined")
    batch(scene, ball, debris, false);
  else {
    // Carve the rubble in sphere coordinates to keep texture seams closed.
    const rock = new T.IcosahedronGeometry(1, 2),
      vertices = rock.attributes.position;
    for (let i = 0; i < vertices.count; i++) {
      const x = vertices.getX(i),
        y = vertices.getY(i),
        z = vertices.getZ(i);
      const k =
        0.93 +
        0.16 * sin(5 * x + 3 * y) * cos(7 * z - 2 * y) +
        0.055 * sin(13 * x - 8 * z + 5 * y);
      vertices.setXYZ(i, x * k, y * k, z * k);
    }
    rock.computeVertexNormals();
    const belt = finishSurface(batch(scene, rock, debris, false), "rock", 2, 1);
    exhibit(
      scene,
      "meteor.glb",
      debris.map(([x, y, z, w, h, d, c, a],i) => [
        x,
        y - h,
        z,
        h * (.55+.14*cos(9*i)),
        a+1.97*i,
        w*5.7,
        d*3.6,
      ]),
      belt,
    );
    exhibit(scene, "gauge.glb", [
      [-2.82, -0.18, 15.3, 1.18, 0.61],
      [2.82, -0.18, 15.3, 1.18, -0.61],
    ]);
  }
  p.set(0, 1.7, 20);
  pitch = 0.18;
  if(sagaActive()){update=fleetSaga(planets,loc,go);return;}
  const special = featureActive();
  let radio = (special ? dilation : broadcast)(planets, loc, go);
  const orbital = !special && spacePort(planets, loc, go);
  if (!special)
    fieldNote(
      "Lifeboat",
      () =>
        "Choose Pilot skiff on each planet. Steer with WASD. Brake with Space to collect a crew below 5 m per second. Dock below 4. Each crew can tune one transmitter for you. Spend two cells at the green dock with Q to improve thrust. " +
        (book.fleet?.jobs.length || 0) +
        " of 15 crews. Cells " +
        (book.fleet?.cells || 0) +
        ".",
    );
  const mine = !special && hollowStory(planets);
  const beam = !special && lensRail(planets, loc);
  const launch =
    !special &&
    tool("Pilot skiff", () => {
      if (!flying && !outing) pilotSkiff(here, loc);
    });
  update = (dt) => {
    if (outing) return outing.update(dt);
    if (!special) {
      mine(here, flying);
      launch.hidden = !!flying;
    }
    if (flying) {
      let a = flying;
      a.t = min(1, a.t + dt * 0.49);
      let t = smooth(0, 1, a.t);
      p.lerpVectors(a.start, a.end, t)
        .addScaledVector(a.side, sin(PI * t) * 7)
        .addScaledVector(up, sin(PI * t) * 8);
      cam.position.copy(p);
      cam.up.copy(up.clone().lerp(a.normal, t).normalize());
      cam.lookAt(planets[a.i].position);
      cam.quaternion.slerp(a.rot, 1 - smooth(0, 0.45, t));
      let endForward = V(0, 1, 0).projectOnPlane(a.normal);
      if (endForward.length() < 0.1)
        endForward = V(0, 0, -1).projectOnPlane(a.normal);
      let endQ = new T.Quaternion().setFromRotationMatrix(
        new T.Matrix4().lookAt(
          V(),
          endForward.normalize().addScaledVector(a.normal, -0.13),
          a.normal,
        ),
      );
      cam.quaternion.slerp(endQ, smooth(0.56, 1, t));
      cam.fov = fov() + sin(PI * t) * min(28, 137 - fov());
      cam.updateProjectionMatrix();
      if (a.t >= 1) {
        here = a.i;
        up.copy(a.normal);
        forward.copy(V(0, 1, 0).projectOnPlane(up));
        if (forward.length() < 0.1)
          forward.copy(V(0, 0, -1).projectOnPlane(up));
        forward.normalize();
        pitch = -0.13;
        yaw = lastYaw = 0;
        visited.add(here);
        flying = null;
        tell(visited.size === 5 ? "Five skies, one orbit" : loc[here][5]);
        if (visited.size === 5)
          goal("All five worlds visited. Walk around any horizon.");
      }
    } else {
      forward.applyAxisAngle(up, yaw - lastYaw);
      lastYaw = yaw;
      let side = forward.clone().cross(up).normalize(),
        v = inputs().applyAxisAngle(V(0, 1, 0), -yaw);
      p.addScaledVector(side, v.x * dt * 7).addScaledVector(
        forward,
        -v.z * dt * 7,
      );
      let n = p.clone().sub(planets[here].position).normalize();
      forward.applyQuaternion(new T.Quaternion().setFromUnitVectors(up, n));
      up.copy(n);
      p.copy(planets[here].position).addScaledVector(up, loc[here][3] + 1.7);
      cam.position.copy(p);
      cam.up.copy(up);
      cam.lookAt(
        p
          .clone()
          .addScaledVector(forward, cos(pitch))
          .addScaledVector(up, sin(pitch)),
      );
    }
    tags.slice(0, 5).forEach((a, i) => (a.enabled = i !== here && !flying));
    scene.userData.airborne = !!flying;
    if (!special) beam(dt, here, flying);
    radio(dt, here, up, forward, flying);
    if (!special) orbital(dt, here, flying);
  };
}
function animal(type, parent) {
  let a = group(parent),
    fur = 0xd75221,
    cream = 0xffe7be,
    black = 0x291c30,
    parts = [];
  if (type === 0) {
    mesh(a, round, fur, 0, 0.69, 0, 0.39, 0.43, 0.84);
    mesh(a, round, fur, 0, 1.09, -0.67, 0.51, 0.47, 0.45);
    mesh(a, ball, cream, 0, 0.97, -1, 0.35, 0.23, 0.32);
    mesh(a, ball, black, 0, 0.99, -1.24, 0.12);
    for (let s of [-1, 1]) {
      mesh(a, cone, fur, s * 0.32, 1.55, -0.63, 0.19, 0.54, 0.18).rotation.z =
        -s * 0.24;
      mesh(a, ball, black, s * 0.235, 1.16, -1, 0.06);
      for (let z of [-0.43, 0.43])
        parts.push(mesh(a, rod, black, 0.22 * s, 0.32, z, 0.094, 0.66, 0.12));
    }
    let tail = group(a, 0, 0.72, 0.57);
    mesh(tail, round, fur, 0, 0, 0.46, 0.25, 0.27, 0.72);
    mesh(tail, round, cream, 0, 0, 0.99, 0.18, 0.18, 0.31);
    tail.rotation.x = -0.31;
    parts.push(tail);
  } else if (type === 1) {
    mesh(a, round, 0x452f35, 0, 0.1, 0, 0.28, 0.31, 0.74);
    mesh(a, round, cream, 0, 0.27, -0.53, 0.29, 0.32, 0.29);
    mesh(a, cone, 0xfba532, 0, 0.21, -0.89, 0.16, 0.37, 0.14).rotation.x =
      -PI / 2;
    for (let s of [-1, 1]) {
      let wing = group(a, s * 0.16, 0.13, 0);
      parts.push(wing);
      mesh(wing, round, 0x76483c, s * 0.94, 0, 0, 1.2, 0.13, 0.45);
      for (let j = 0; j < 8; j++)
        mesh(
          wing,
          ball,
          j > 4 ? cream : 0x342839,
          s * (0.4 + j * 0.24),
          0,
          0.31,
          0.235,
          0.087,
          0.65,
        ).rotation.y = s * 0.38;
    }
  } else {
    mesh(a, round, black, 0, 0, 0, 0.18, 0.21, 0.38);
    mesh(a, round, 0xffef77, 0, 0, 0.29, 0.19, 0.2, 0.23, true);
    for (let s of [-1, 1])
      parts.push(
        mesh(a, round, 0xafffff, s * 0.28, 0.08, 0, 0.31, 0.045, 0.18, true),
      );
    let l = new T.PointLight(0xffd641, 5, 4);
    a.add(l);
  }
  a.tick = (t, moving) => {
    if (!type) {
      parts.forEach((b, i) => {
        if (i < 4)
          b.rotation.x = moving
            ? 0.65 * sin(12 * t + (i == 1 || i == 2 ? PI : 0))
            : 0;
        else b.rotation.y = 0.31 * sin(5 * t);
      });
    } else
      parts.forEach(
        (o, i) =>
          (o.rotation.z = (i ? 1 : -1) * 0.56 * sin(t * (type == 1 ? 5 : 34))),
      );
  };
  return a;
}
function miniature(parent, type) {
  if (type < 2 && !isSoftware) {
    for (let j = 0; j < 66; j++) r();
    return diorama(parent, type);
  }
  let a = group(parent);
  let c = [0x608673, 0xbad9ff, 0xe5834e, 0xa26bce][type];
  mesh(a, round, c, 0, -0.43, 0, 2, 0.53, 1.82);
  for (let i = 0; i < 22; i++) {
    let angle = r(0, tau),
      l = r(0.15, 1.57),
      x = l * cos(angle),
      z = l * sin(angle),
      s = r(0.17, 0.46);
    if (type == 0) {
      mesh(a, rod, 0x694136, x, 0.14, z, 0.048, 0.46, 0.048);
      mesh(a, cone, 0x225442, x, s + 0.16, z, s, 2 * s, s);
    }
    if (type == 1)
      mesh(
        a,
        cone,
        i % 3 ? 0xc8eeff : 0x5796cf,
        x,
        0.46,
        z,
        s,
        4 * s,
        s,
      ).rotation.z = x * 0.18;
    if (type == 2) {
      box(a, 0xffc999, x, s, z, s, s * 2, s);
      mesh(a, cone, 0xb53b37, x, 2 * s + 0.17, z, s, 0.48, s);
    }
    if (type == 3) {
      let b = mesh(a, round, i % 2 ? 0xed92c4 : 0xb384fa, x, s, z, s);
      ring(b, 0, 0, 0, 1.43).rotation.x = 1.22;
    }
  }
  let globe = mesh(
    a,
    new T.SphereGeometry(2.12, 32, 18),
    new T.MeshPhongMaterial({
      color: 0xa8dfff,
      transparent: true,
      opacity: 0.092,
      depthWrite: false,
      shininess: 35,
    }),
    0,
    0,
    0,
  );
  globe.castShadow = false;
  ring(a, 0, 0, 0, 2.11, 0xffeaad);
  ring(a, 0, -0.41, 0, 2.11).rotation.x = PI * 0.5;
  return a;
}
function glassStage() {
  setup(0x171435, 0x594168, 0.014);
  sky.material.uniforms.night.value = 1;
  let sparks = mote(2400),
    rooms = [],
    portals = [];
  let titles = [
    "Observatory",
    "Rain garden",
    "Glass winter",
    "Ember city",
    "Star nursery",
  ];
  let hues = [0x201633, 0x3b7466, 0x89b7e0, 0xbb5e37, 0x453663];
  let lows = [0xab678b, 0xffe0a0, 0xf8e7f2, 0xffc884, 0xe38cbd];
  for (let i = 0; i < 5; i++) {
    let room = group();
    rooms.push(room);
    room.visible = !i;
    dress(
      mesh(
        room,
        rod,
        new T.MeshStandardMaterial({
          color: hues[i],
          roughness: 0.56,
          metalness: 0.24,
        }),
        0,
        -1,
        0,
        20,
        1.9,
        20,
      ),
      1,
      4,
      4,
      0.046,
    );
    for (let j = 0; j < 5; j++)
      annulus(room, 3.92 + j * 2.84, 0.02, 0.032, 0x975d39);
    for (let j = 0; j < 33; j++) {
      let a = (j * tau) / 33,
        x = sin(a) * 17,
        z = cos(a) * 17,
        h = r(5, 18);
      if (i === 1) {
        mesh(room, rod, 0x423439, x, h * 0.33, z, 0.6, h, 0.6);
        mesh(room, round, 0x416842, x, h * 0.84, z, 2.4, 1.5, 2.4);
      } else if (i === 2) mesh(room, cone, 0xbbebff, x, 2, z, 2.7, h, 2.7);
      else if (i !== 3) {
        mesh(room, rod, 0x292440, x, h * 0.25, z, 0.45, h, 0.45);
        mesh(room, round, 0xffdb97, x, h * 0.75, z, 0.53, 0.53, 0.53, true);
      }
    }
    if (i == 4) {
      for (let k = 0; k < 6; k++)
        ring(room, 0, 3, -8, 2 + k * 0.63).rotation.x = 0.4 * k;
    } else
      for (let side of [-1, 1]) {
        let dest =
          i === 0
            ? side < 0
              ? 1
              : 2
            : i === 1
              ? side < 0
                ? 2
                : 3
              : i === 2
                ? side < 0
                  ? 3
                  : 1
                : side < 0
                  ? 1
                  : 4;
        let a = miniature(room, dest - 1);
        a.position.set(side * 3, 3, -4);
        mesh(room, rod, 0x382e4c, side * 3, 0.55, -4, 1.25, 1.1, 1.25);
        ring(room, side * 3, 1.14, -4, 1.2).rotation.x = PI / 2;
        portals.push({ a, from: i, to: dest });
      }
  }
  const districts = glassDistricts(rooms);
  return { rooms, titles, hues, lows, sparks, portals, districts };
}
function worlds() {
  const { rooms, titles, hues, lows, sparks, portals, districts } =
    glassStage();
  let path = [],
    anim = null,
    stage = 0,
    unlocks = 0;
  let workshop = glassworks(rooms, titles);
  function enter(q) {
    if (anim || !workshop.allowed(q)) return;
    if (path.length >= 7) {
      tell("Return one level to make room");
      return;
    }
    workshop.enter(q.to);
    anim = { q, t: 0, from: cam.position.clone() };
    note(16);
  }
  for (let q of portals)
    q.tag = tag(
      q.a,
      q.to == 5 ? "Take star" : titles[q.to],
      () => enter(q),
      -1.24,
    );
  function back() {
    if (anim || !path.length) return;
    stage = path.pop();
    p.set(0, 2.65, 6.2);
    veil = 1;
    yaw = 0;
    pitch = 0;
    note(7);
    if (stage === 0 && unlocks) tell("A new sun for the observatory");
  }
  let sunGem = gem(rooms[0], 0, 4, -6);
  action("Return", back);
  const railway = clockRail(rooms);
  const meridian = meridianWorkshop(rooms);
  const play = tool("Play", () => {
    let q = portals.find((a) => a.from === stage && a.to === workshop.next());
    if (q) enter(q);
  });
  p.set(0, 2.65, 6.2);
  update = (dt) => {
    if (outing) {
      outing.update(dt);
      return;
    }
    sky.material.uniforms.high.value.set(hues[stage]);
    sky.material.uniforms.low.value.set(lows[stage]);
    scene.fog.color.set(lows[stage]);
    sky.material.uniforms.night.value = stage === 0 || stage === 4 ? 0.95 : 0.1;
    rooms.forEach((o, i) => (o.visible = i === stage));
    sparks.rotation.y = time * 0.03;
    sunGem.visible = !!unlocks;
    sunGem.rotation.y = time;
    for (let q of portals) {
      q.tag.enabled = q.from === stage && !anim && !(q.to === 5 && unlocks);
      q.a.visible = q.tag.enabled || q === anim?.q;
      q.a.position.y = 3 + 0.14 * sin(time);
      q.a.rotation.y = 0.48 * sin(time * 0.45);
      q.a.rotation.z = 0.06 * cos(time * 0.52);
    }
    btn.hidden = path.length === 0 || !!anim;
    btn.textContent = "↑ Return to " + titles[path.at(-1)];
    unlocks = workshop.tick(dt, stage, path, anim);
    const route = portals.find(
      (a) => a.from === stage && a.to === workshop.next(),
    );
    play.hidden = !!anim || !route;
    if (route) play.textContent = "Enter " + titles[route.to];
    districts(elapsed);
    meridian(dt, stage, anim);
    if (railway(dt, stage, anim)) {
      for (const tag of tags) tag.enabled = false;
    }
    if (!anim) {
      p.addScaledVector(inputs(), dt * (keys.ShiftLeft ? 8 : 5));
      let d = Math.hypot(p.x, p.z);
      if (d > 14) {
        p.x *= 14 / d;
        p.z *= 14 / d;
      }
      look(p);
    }
    if (anim) {
      let f = anim;
      f.t += dt * 0.86;
      cam.position.lerpVectors(f.from, f.q.a.position, smooth(0, 1, f.t));
      cam.lookAt(f.q.a.position);
      if (f.t > 0.76) veil = clamp((f.t - 0.76) * 5);
      if (f.t >= 1) {
        path.push(stage);
        stage = f.q.to;
        p.set(0, 2.65, 6.2);
        anim = null;
        yaw = pitch = 0;
        veil = 1;
        note(24);
        workshop.arrived(stage);
      }
    }
  };
}
function echo() {
  let level = min(chambers.length - 1, book.step || 0),
    chapter = chambers[level],
    count = chapter.length - 2,
    ordered = [2, 4, 5].includes(level),
    limit = [20, 19, 18, 16, 15, 14][level];
  journal = () =>
    (!book.promises?.[level] && book.step !== 6
      ? "<p>Talk to Ivo before recording an echo. He can hold the first seal or lend you five seconds on every loop in that room.</p>"
      : "") +
    "<p>Click a seal to walk there. Rewind while standing on it. A replay holds the last position you recorded. In a numbered room, record the seals in order. Your body must be free to exit.</p>" +
    "<p>Open a gate to start a spirit rescue. Collect three pink lights before time runs out. You have saved " +
    (book.rescued?.length || 0) +
    " of 6 spirits.</p>" +
    album(
      "Six chambers",
      chambers.map(
        (q, i) =>
          q[0] +
          (i < (book.step || 0) ? ". " + q[1] : "") +
          (book.promises?.[i] === "lead"
            ? " Ivo holds the first seal."
            : book.promises?.[i] === "lend"
              ? " Ivo lends you five seconds each loop."
              : ""),
      ),
      (i) => i < (book.step || 0),
    );

  setup(0x081443, 0xed8967, 0.018);
  sky.material.uniforms.night.value = 0.89;
  mountains(0x584365);
  let stars = mote(1900);
  water(0x3c3c67, -0.32);
  let floor = 0x544659,
    slabs = [];
  for (let i = -7; i <= 7; i++)
    for (let j = -9; j <= 8; j++)
      slabs.push([
        i * 2,
        -0.46,
        j * 2,
        1.97,
        0.9,
        1.97,
        j % 2 ? 0x554858 : 0x594d60,
      ]);
  batch(scene, cube, slabs);
  for (let side of [-1, 1]) {
    box(scene, 0x342739, side * 8, 3, -7, 12, 6, 1.2);
    for (let j = -5; j <= 5; j++) {
      let h = r(3, 11);
      mesh(scene, rod, floor, side * 14, h * 0.5, 3 * j, 0.68, h, 0.68);
      mesh(
        scene,
        rod,
        0xffc474,
        side * 14,
        h - 0.33,
        3 * j,
        0.73,
        0.13,
        0.73,
        true,
      );
      if (j < 0) {
        let rot = ring(scene, side * 8, 3, -6.34, 2.4 + 0.24 * j);
        rot.rotation.z = j * 0.2;
      }
    }
  }
  for (let x of [-12, -4, -2.25, 2.25, 4, 12]) {
    box(scene, 0x58465a, x, 3, -6.21, 0.32, 6.5, 0.32);
    box(scene, 0xffdd8e, x, 3, -6, 0.044, 5.8, 0.035, true);
  }
  for (let i = 0; i < 4; i++) ring(scene, 0, 4, -8 - i * 0.18, 5 + i * 0.73);
  for (let j = 0; j < 2; j++)
    for (let i = 0; i < 20; i++) {
      let x = (j ? 1 : -1) * (i % 2 ? 0.78 : 1.1);
      box(
        scene,
        0xfcecc6,
        x,
        0.019,
        12 - i * 0.94,
        0.09,
        0.015,
        0.09,
        true,
      ).rotation.y = 0.76;
    }
  let door = box(scene, 0x90633d, 0, 3, -7, 4, 6, 0.7);
  ring(door, 0, 0, 0.52, 0.35).scale.set(1, 2 / 3, 1);
  let sites = chapter.slice(2).map(([x, z]) => V(x, 0, z)),
    plates = sites.map((s, i) => {
      let a = group(scene, s.x, 0, s.z);
      mesh(a, rod, 0xb49055, 0, 0.09, 0, 2, 0.17, 2);
      let b = ring(a, 0, 0.2, 0, 1.91);
      b.rotation.x = PI / 2;
      let c = gem(a, 0, 1.3, 0);
      c.scale.setScalar(0.55);
      return {
        a,
        b,
        c,
        label: tag(
          a,
          "Seal " + (i + 1),
          () => {
            destination = s.clone();
          },
          2.5,
        ),
      };
    });
  let treasure = gem(scene, 0, 2, -13),
    portal = ring(scene, 0, 2.2, -14, 3),
    exit = tag(
      treasure,
      "Sanctum",
      () => {
        walkingOut = true;
        destination = V(0, 0, -13);
      },
      1.7,
    );
  let records = [],
    trail = [],
    timer = 0,
    destination = null,
    won = book.step === 6,
    open = false,
    walkingOut = false;
  let trails = Array.from({ length: count }, (_, i) => {
    let a = group();
    for (let k = 0; k < 10; k++)
      mesh(a, ball, 0x79cdfa, 0, 0, 0, 0.098, 0.098, 0.098, true);
    return a;
  });
  let dial = ring(scene, 0, 4, -6, 2.9);
  dial.material = new T.MeshBasicMaterial({ color: 0xffdaa1 });
  let route = tool("Next seal", () => {
    let i = sites.findIndex((s, j) => !records.some((r) => r.site === j));
    if (i >= 0) destination = sites[i].clone();
    else if (open) {
      walkingOut = true;
      destination = V(0, 0, -13);
    }
  });
  let undo = tool("Undo echo", () => {
    if (records.length <= pact.first) return;
    let r = records.pop();
    if (r) {
      scene.remove(r.a);
      records.forEach((a) => (a.index = 0));
      reset();
    }
  });
  let gates =
    level > 0
      ? Array.from({ length: (level % 3) + 1 }, (_, i) => {
          let a = group(scene, 0, 0.4, 7 - i * 3.25);
          let b = box(a, 0xff7442, 0, 0, 0, 5, 0.13, 0.16, true);
          mesh(a, ball, 0xffe28a, 0, 0, 0, 0.29, 0.29, 0.29, true);
          return a;
        })
      : [];
  sky.material.uniforms.high.value.set(
    [0x081443, 0x264250, 0x61243d, 0x18483c, 0x451941, 0xa04642][level],
  );

  function ghost(ivo = false) {
    let a = group(),
      m = new T.MeshBasicMaterial({
        color: 0x7cfaff,
        transparent: true,
        opacity: 0.7,
      });
    if (ivo) m.color.set(0xffb55a);
    let figure = ranger(ivo);
    a.add(figure);
    figure.traverse((o) => {
      if (o.isMesh) o.material = m;
    });
    a.pose = (t, moving) => {
      figure.tick(t, moving);
      if (ivo) figure.wave(t, !moving);
    };
    ring(a, 0, 2.62, 0, 0.37, ivo ? 0xffc487 : 0x96faff).rotation.x = PI / 2;
    return a;
  }
  const souls = bellSouls(level, (point) => {
    walkingOut = false;
    destination = point;
  });
  function reset() {
    souls.reset();
    walkingOut = false;
    timer = 0;
    trail = [];
    records.forEach((q) => (q.index = 0));
    p.set(0, 1.85, 13);
    yaw = 0;
    pitch = -0.13;
    destination = null;
  }
  function rewind() {
    if (pact.talking) return;
    if (won) {
      if (book.step >= 6) {
        book.step = 0;
        delete book.promises;
        save();
      }
      start(4);
      return;
    }
    if (timer < 0.1) return;
    if (trail.every((q) => q.p.distanceToSquared(p) < 0.02)) {
      records.forEach((r) => (r.index = 0));
      reset();
      return;
    }
    let site = sites.findIndex((a) => Math.hypot(p.x - a.x, p.z - a.z) < 2);
    if (site < 0) {
      tell("Stand on a seal to leave an echo");
      records.forEach((g) => (g.index = 0));
      reset();
      return;
    }
    if (records.length === count) {
      tell("Walk to the gate.");
      return;
    }
    if (ordered && site !== records.length) {
      tell("Record seal " + (records.length + 1) + " first");
      records.forEach((g) => (g.index = 0));
      reset();
      return;
    }
    if (records.some((a) => a.site === site)) {
      tell("That seal already has an echo.");
      return;
    }
    records.push({ a: ghost(), trail, site });
    records.forEach((q) => (q.index = 0));
    reset();
    veil = 0.8;
    tell("Echo " + records.length + " awakens");
  }
  reset();
  const landscape = shoreSet(level);
  const pact = brotherPact(level, sites, records, ghost, reset);
  action("Rewind", rewind);
  if (won) {
    souls.tick(false, true);
    look(p);
    goal("Your brother is free.");
    meter("6 of 6");
    btn.textContent = "Play again";
    route.hidden = undo.hidden = true;
    door.position.y = 10;
  }
  update = (dt) => {
    stars.rotation.y = time * 0.018;
    treasure.rotation.y = time;
    portal.rotation.z = time;
    if (won) {
      pact.tick(elapsed, true);
      return;
    }
    landscape(elapsed);
    pact.tick(elapsed, won);
    if (pact.talking) {
      btn.hidden = true;
      route.hidden = undo.hidden = true;
      return;
    }
    btn.hidden = route.hidden = false;
    timer += dt;
    let v = inputs();
    if (v.length()) {
      destination = null;
      walkingOut = false;
    }
    if (walkingOut) destination = V(0, 0, p.z > 0.4 ? 0 : -13);
    dial.rotation.z = time * 0.2;
    gates.forEach((a, i) => {
      a.position.x = sin(timer * (1.4 + level * 0.11) + i * 2) * 10;
      a.rotation.y = 0.36 * cos(timer * 3);
    });
    if (open) gates.forEach((a) => (a.visible = false));
    else gates.forEach((a) => (a.visible = true));
    trails.forEach((g, j) => {
      g.visible = j < records.length;
      if (g.visible)
        g.children.forEach((m, i) => {
          m.position.copy(
            records[j].trail[Math.floor((i * records[j].trail.length) / 10)].p,
          );
          m.position.y = 0.3;
        });
    });

    if (destination) {
      v.copy(destination).sub(p);
      v.y = 0;
      if (v.length() < 0.15) {
        destination = null;
        v.set(0, 0, 0);
      } else v.normalize();
    }
    let prev = p.clone();
    p.addScaledVector(v, dt * 6.7);
    p.x = clamp(p.x, -13, 13);
    p.z = clamp(p.z, -17, 15);
    if (abs(p.z + 7) < 1.02 && (!open || abs(p.x) > 1.75)) {
      p.z = prev.z;
      if (abs(p.z + 7) < 1.02) p.x = prev.x;
    }
    if (
      !open &&
      !sites.some((a) => Math.hypot(a.x - p.x, a.z - p.z) < 1.8) &&
      gates.some(
        (a) => abs(a.position.x - p.x) < 2.45 && abs(p.z - a.position.z) < 0.32,
      )
    ) {
      records.forEach((r) => (r.index = 0));
      reset();
      tell("The beam caught you. Your echoes remain.");
      veil = 0.43;
      return;
    }
    trail.push({ t: timer, p: p.clone() });
    records.forEach((q) => {
      let i = q.index || 0;
      while (i + 1 < q.trail.length && q.trail[i + 1].t < timer) i++;
      q.index = i;
      const current = q.trail[i],
        next = q.trail[i + 1] || current;
      const delta = next.p.clone().sub(current.p);
      if (delta.lengthSq() > 0.00001)
        q.a.rotation.y = Math.atan2(-delta.x, -delta.z);
      q.a.pose(timer, delta.lengthSq() > 0.00001);
      q.a.position.lerpVectors(
        current.p,
        next.p,
        clamp((timer - current.t) / max(0.0001, next.t - current.t)),
      );
      q.a.visible = timer > 0.21 || q.brother;

      q.a.position.y = 0.12 * sin(4 * time);
    });
    let active = 0;
    plates.forEach(({ a, b, c, label }, i) => {
      let on = [p, ...records.map((g) => g.a.position)].some(
        (pt) => Math.hypot(pt.x - a.position.x, pt.z - a.position.z) < 2,
      );
      if (on) active++;
      c.rotation.y = time;
      c.visible = !on;
      b.material = on ? green : gold;
      label.el.textContent = on ? "Held" : "Seal " + (i + 1);
    });
    if (active === count && !open) note(24);
    open = active === count && records.length === count;
    exit.enabled = open;
    door.position.y = mix(door.position.y, open ? 9.5 : 3, 1 - exp(-6 * dt));
    let standing = sites.findIndex((a) => Math.hypot(p.x - a.x, p.z - a.z) < 2);
    look(p);
    meter(
      max(0, limit + pact.bonus - timer).toFixed(1) +
        " s    " +
        active +
        " of " +
        count +
        " seals    " +
        records.length +
        (records.length === 1 ? " echo" : " echoes"),
    );
    info("Chamber " + (level + 1) + " of 6    " + chapter[0]);
    route.textContent = records.length === count ? "Enter gate" : "Next seal";
    undo.hidden = records.length <= pact.first;
    goal(
      open
        ? "Enter the sanctum."
        : records.length === count
          ? "Wait for the echoes to arrive."
          : standing >= 0
            ? "Rewind to leave an echo."
            : (ordered
                ? "Record seal " + (records.length + 1) + " next. "
                : "Stand on a seal and rewind. ") +
              (level ? "Dodge the sweeping beams." : ""),
    );
    souls.tick(open, won);
    if (p.z < -11 && abs(p.x) < 3) {
      souls.tick(false, true);
      won = true;
      book.step = level + 1;
      save();
      shot(
        chapter[0],
        level === 5 && book.rescued?.length === 6
          ? "Seven shadows stretch across the pier. Your brother steps aboard last. No one is left behind."
          : pact.finalLine(chapter[1]),
        treasure.position.clone(),
        5,
      );
      goal(
        level === 5
          ? "Your brother is free."
          : "Beyond the door, another bell.",
      );
      meter(records.length + " echoes");
      route.hidden = undo.hidden = true;
      btn.textContent = level === 5 ? "Play again" : "Next chamber";
    }
    if (timer >= limit + pact.bonus && !won) {
      records.forEach((r) => (r.index = 0));
      reset();
      tell("The bell turns back time.");
    }
  };
  const green = new T.MeshBasicMaterial({ color: 0x71fff3 }),
    gold = new T.MeshBasicMaterial({ color: 0xffdd88 });
}
