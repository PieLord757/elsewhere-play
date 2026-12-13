// Use world-space weather banks so the player can fly above and below the mist.
let weatherNoise;
function cloudBanks(rand) {
  if (!weatherNoise) {
    const pixels = Uint8Array.from({ length: 65536 }, () => rand(256));
    weatherNoise = new T.DataTexture(pixels, 256, 256, T.RedFormat);
    weatherNoise.wrapS = weatherNoise.wrapT = T.RepeatWrapping;
    weatherNoise.minFilter = weatherNoise.magFilter = T.LinearFilter;
    weatherNoise.needsUpdate = true;
  }
  const coast = mode === 4,
    scale = coast ? 1 : mode === 2 ? 0.61 : 0.32;
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      t: { value: 0 },
      noiseMap: { value: weatherNoise },
      sunTint: { value: C(coast ? 0xffecd9 : 0xffebc8) },
      shadowTint: { value: C(coast ? 0x98a4c5 : 0xccad98) },
    },
    vertexShader: `
  uniform float t;
  varying vec2 field;
  varying float strength;
  varying vec2 st;
  void main(){
    vec3 center=instanceMatrix[3].xyz;
    vec3 eye=(viewMatrix*vec4(center,1.)).xyz;
    eye.x+=position.x*instanceMatrix[0].x;
    eye.y+=position.y*instanceMatrix[1].y;
    field=(uv+center.xy)*5.+vec2(-t*.049,t*.005);
    strength=smoothstep(.2,.65,-eye.z/instanceMatrix[0].x);
    st=uv*2.-1.;
    gl_Position=projectionMatrix*vec4(eye,1.);
  }`,
    fragmentShader: `
   varying vec2 field,st;
   varying float strength;
   uniform sampler2D noiseMap;
   uniform vec3 sunTint,shadowTint;
   void main(){
    float r=dot(st,st);
    if(r>1.)discard;
    vec2 p=field/256.;
    float n=0.;
    for(int i=0;i<5;i++){n+=texture2D(noiseMap,p).r*exp2(-float(i)-1.);p=mat2(1.7,-1.2,1.2,1.7)*p;}
    float density=smoothstep(.16,.74,n+.18-.57*r);
    gl_FragColor=vec4(mix(shadowTint,sunTint,smoothstep(-.7,1.,st.y+n*.68)),density*strength*(1.-r)*.58);
    #include <colorspace_fragment>
   }`,
  });
  const banks = [];
  for (let i = 0; i < 68; i++) {
    const a = i * 2.4,
      d = scale * (125 + rand(185)),
      w = scale * (74 + rand(120));
    banks.push([
      sin(a) * d,
      scale * (22 + rand(59)),
      cos(a) * d,
      w,
      w * (0.13 + rand(0.19)),
      1,
      0xffffff,
    ]);
  }
  const mesh = batch(scene, new T.PlaneGeometry(1, 1), banks, false, material);
  mesh.frustumCulled = false;
  return (t) => {
    mesh.visible = graphics.level < 2;
    material.uniforms.t.value = t;
  };
}

// One draw call for the entire flock. A travelling wave flexes the primary
// feathers after the shoulder. Each bird flies a slightly different arc.
function vistaFlock(rand) {
  const paper = mode === 3,
    sea = mode === 4,
    count = paper ? 9 : 29;
  const geo = new T.BufferGeometry(),
    points = new Float32Array(count * 2 * 6 * 6 * 3);
  const attr = new T.BufferAttribute(points, 3).setUsage(T.DynamicDrawUsage);
  geo.setAttribute("position", attr);
  const birds = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({
      color: paper ? 0xffc260 : sea ? 0xffedd7 : 0x443029,
      metalness: paper ? 0.62 : 0,
      side: T.DoubleSide,
      flatShading: true,
    }),
  );
  birds.frustumCulled = false;
  scene.add(birds);
  const flock = seq(count, (i) => [
    i * 0.077 + rand(0.07),
    rand(tau),
    rand(1),
    rand(0.36) + 0.78,
  ]);
  function vertex(i, x, y, z) {
    attr.setXYZ(i, x, y, z);
  }
  return (t) => {
    birds.visible = graphics.level < 3;
    if (!birds.visible) return;
    let idx = 0;
    for (const [lag, phase, alt, size] of flock) {
      const a = t * (paper ? 0.27 : 0.15) + lag - 1.21;
      const radius = paper ? 5 : sea ? 58 : 23;
      const cx = radius * sin(a),
        cy =
          (paper ? 4.7 : sea ? 23 : mode === 0 ? 15 : 9) +
          (paper ? 0.49 : 3.6) * (alt + sin(t * 0.72 + phase)),
        cz =
          (paper ? -3 : sea ? -45 : mode === 0 ? 8 : -19) -
          radius * (0.4 + 0.11 * alt) * cos(a);
      const s = (paper ? 0.27 : sea ? 1.32 : 0.58) * size;
      for (const sign of [-1, 1]) {
        let last;
        for (let j = 0; j <= 6; j++) {
          const u = j / 6,
            flap = 0.31 + 0.79 * sin(t * (paper ? 3 : 5) + phase - u * 1.27),
            span = s * sign * u;
          const x = cx + span * 0.41 * sin(a) * cos(flap) + s * 0.36 * u * u,
            y = cy + s * u * sin(flap),
            z = cz - span * cos(a) * cos(flap);
          const chord = s * (0.17 + 0.08 * sin(u * PI)) * (1 - u * u);
          const row = [
            x - chord,
            y,
            z - chord * 0.4 * sin(a),
            x + chord,
            y,
            z + chord * 0.4 * sin(a),
          ];
          if (last) {
            for (const [v, k] of [
              [last, 0],
              [last, 3],
              [row, 0],
              [row, 0],
              [last, 3],
              [row, 3],
            ])
              vertex(idx++, v[k], v[k + 1], v[k + 2]);
          }
          last = row;
        }
      }
    }
    attr.needsUpdate = true;
  };
}
function orbitalRings(rand) {
  const frame = group(scene, 20, 19, -50);
  frame.rotation.z = 0.42;
  frame.rotation.x = 0.21;
  const shards = [],
    lights = [];
  for (let i = 0; i < 2400; i++) {
    const a = rand(tau),
      d = 19 + rand(10);
    if (d > 23 && d < 24.7) continue;
    const w = 0.05 + 0.38 * rand() ** 3;
    (i % 31 ? shards : lights).push([
      d * sin(a),
      rand(0.6) - 0.3,
      d * cos(a),
      w,
      w * 0.48,
      w * 2.4,
      i % 31 ? [0xb89c72, 0xe8d7bc, 0x717882][i % 3] : 0xbbecff,
      a,
      a,
      rand(3),
    ]);
  }
  batch(frame, cube, shards, false);
  batch(
    frame,
    cube,
    lights,
    false,
    new T.MeshBasicMaterial({ color: C(0xc4faff).multiplyScalar(3) }),
  );
  return (t) => {
    frame.rotation.y = 0.027 * t;
  };
}
function stageVista() {
  if (!featureActive() || isSoftware || typeof window === "undefined") return;
  if (mode === 3 && book.escape?.watchOpen) watchDistrict();
  const rand = seeded(9411 + mode);
  const falls = mode === 4 ? coastWaterway(rand) : null;
  const birds = mode === 1 ? orbitalRings(rand) : vistaFlock(rand);
  const cloud = [0, 2, 4].includes(mode) ? cloudBanks(rand) : null;
  scene.userData.panorama = (t) => {
    birds(t);
    falls?.(t);
    cloud?.(t);
  };
}

// Galleries, buttresses, shuttered bays and warm windows share three batches.
function towerGallery(root, radius, base, levels, bays, taper = 0) {
  const frame = [],
    light = [],
    cap = [];
  for (let i = 0; i < bays; i++) {
    const a = (i * tau) / bays;
    function add(list, r, y, w, h, d, color, tilt = 0) {
      list.push([sin(a) * r, y, cos(a) * r, w, h, d, color, tilt, a]);
    }
    for (let j = 0; j < levels; j++) {
      const r = radius - j * taper,
        y = base + j * 3.6,
        arc = (tau * r) / bays;
      add(frame, r, y, arc * 1.04, 0.24, 0.37, 0x483536);
      add(cap, r + 0.12, y + 0.15, arc * 1.07, 0.09, 0.38, 0xcb9559);
      if (i % 2 === 0) {
        add(frame, r - 0.16, y + 1.57, 0.18, 3.21, 0.48, 0x634335);
        add(frame, r + 0.12, y - 0.43, 0.15, 1.13, 0.17, 0x512e28, 0.47);
      }
      if (i % 3 === 1) {
        add(frame, r - 0.04, y + 1.6, 0.89, 1.73, 0.26, 0x332739);
        for (const sign of [-1, 1])
          for (let n = 0; n < 3; n++) {
            const x = sign * 0.18;
            light.push([
              sin(a) * (r + 0.12) + cos(a) * x,
              y + 1.61 + (n - 1) * 0.48,
              cos(a) * (r + 0.12) - sin(a) * x,
              0.29,
              0.423,
              0.05,
              (j + i) % 5 ? 0xffcb76 : 0x81432d,
              0,
              a,
            ]);
          }
        add(cap, r + 0.13, y + 2.53, 1.15, 0.14, 0.61, 0xb86639, 0.18);
      }
    }
  }
  finishSurface(batch(root, cube, frame, false), "wood", 2, 1);
  finishSurface(batch(root, cube, cap, false), "bronze", 2, 1);
  batch(
    root,
    cube,
    light,
    false,
    new T.MeshBasicMaterial({ color: C(0xffecce).multiplyScalar(2.8) }),
  );
}
function watchDistrict() {
  const faces = [],
    lights = [],
    ribs = [];
  for (let i = 0; i < 84; i++) {
    const a = (i * tau) / 84,
      r = 31 + 4 * sin(7 * a),
      h = 4 + 4 * sin(3 * a) + 5 * cos(11 * a);
    const at = (arr, d, y, w, b, c, col) =>
      arr.push([d * sin(a), y, d * cos(a), w, b, c, col, 0, a]);
    at(faces, r, h - 17, 2.3, 34, 2.9, 0x44334a);
    for (let j = 0; j < 5; j++)
      at(ribs, r, h - j * 0.24, 2.05 + j * 0.15, 0.13, 3 + j * 0.16, 0x976343);
    for (let j = 0; j < 10; j++) {
      const y = h - 2 - j * 2;
      at(ribs, r - 1.52, y - 1, 2.4, 0.16, 0.41, 0x915637);
      if ((j + i) % 4) at(lights, r - 1.49, y, 0.47, 0.84, 0.13, 0xffc670);
    }
  }
  finishSurface(batch(scene, cube, faces, false), "slate", 2, 1);
  finishSurface(batch(scene, cube, ribs, false), "bronze", 1, 1);
  batch(
    scene,
    cube,
    lights,
    false,
    new T.MeshBasicMaterial({ color: C(0xffdb98).multiplyScalar(2.1) }),
  );
}

// A row of rain collectors. Only the broken spans spill into the bay.
function coastWaterway(rand) {
  const trim = [],
    stone = [],
    lamps = [],
    roof = [];
  for (let i = 0; i < 12; i++) {
    if (i === 5 || i === 8) continue;
    const h = 32 + i * 0.68,
      z = -29 - i * 16;
    for (let j = 1; j < h - 1; j += 2.6)
      stone.push([25, j, z, 5.12, 0.2, 4.12, 0x977468]);
    for (const y of [2, 3, h - 10, h - 9, h - 3, h - 0.8, h + 1.2]) {
      trim.push([25, y, z, 5.52, 0.33, 4.49, 0xb88851]);
      stone.push([25, y - 0.33, z, 5.35, 0.42, 4.25, 0x473342]);
    }
    for (const side of [-1, 1]) {
      for (const v of [-1, 1])
        stone.push([
          25 + side * 2.44,
          h / 2,
          z + v * 1.91,
          0.32,
          h,
          0.33,
          0xc89a70,
        ]);
      trim.push([25 + side * 2.61, h * 0.5, z, 0.17, h * 0.74, 0.35, 0xa47753]);
      lamps.push([25 + side * 2.72, h - 9, z, 0.17, 2.8, 0.31, 0xffc469]);
      if (![4, 7, 11].includes(i)) {
        for (let k = 0; k < 12; k++)
          trim.push([
            25 + side * 2.25,
            h + 2.16,
            z - k * 1.333,
            0.15,
            1.4,
            0.15,
            0x823d2e,
          ]);
        trim.push([
          25 + side * 2.25,
          h + 2.82,
          z - 8,
          0.29,
          0.19,
          16.2,
          0xdb9955,
        ]);
      }
    }
    if (i % 3 === 0 || i === 7) {
      for (const a of [-1, 1])
        for (const b of [-1, 1])
          trim.push([
            25 + 2 * a,
            h + 3.9,
            z + 2 * b,
            0.26,
            5.3,
            0.26,
            0x762d29,
          ]);
      for (let k = 0; k < 12; k++) {
        const r = 7.8 * (1 - k / 12) ** 1.6 + 0.52;
        roof.push([
          25,
          h + 6 + k * 0.28,
          z,
          r,
          0.34,
          r,
          k % 3 === 0 ? 0xb17641 : 0x23384a,
        ]);
      }
      lamps.push([25, h + 4.4, z, 1.15, 2.66, 1.15, 0xffbc54]);
    }
  }
  finishSurface(batch(scene, cube, trim, false), "bronze", 1, 1);
  finishSurface(batch(scene, cube, stone, false), "limestone", 2, 2);
  finishSurface(batch(scene, cube, roof, false), "slate", 1, 1);
  batch(
    scene,
    cube,
    lamps,
    false,
    new T.MeshBasicMaterial({ color: C(0xffecce).multiplyScalar(3) }),
  );
  const drops = [];
  for (const i of [4, 7, 11])
    for (let j = 0; j < 160; j++)
      drops.push([
        21 + rand(2.6),
        rand(),
        -29 - i * 16 + rand(3) - 1.5,
        0.04 + rand(0.08),
        0.45 + rand(1.2),
        0.07,
        0xbcdaf7,
      ]);
  const mist = new T.MeshBasicMaterial({
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
  });
  const rain = batch(scene, cube, drops, false, mist);
  rain.frustumCulled = false;
  return (t) => {
    const arr = rain.instanceMatrix.array;
    drops.forEach(([x, offset, z], j) => {
      const u = (offset + t * 0.42) % 1,
        height = 32 + 0.68 * Math.round((-z - 29) / 16);
      arr[j * 16 + 13] = height * (1 - u * u);
      arr[j * 16 + 12] = 22.44 + (x - 23.8) * u;
    });
    rain.instanceMatrix.needsUpdate = true;
  };
}
