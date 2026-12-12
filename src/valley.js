function ranger(ivo = false) {
  let a = group(),
    body = group(a, 0, 1.03, 0),
    limbs = [];
  const coat = ivo ? 0xd77925 : 0x1c5057,
    shoe = 0x241934,
    skin = 0xa66348,
    hair = 0x2d1c25;
  mesh(body, rod, coat, 0, 0.27, 0, 0.33, 0.76, 0.24);
  mesh(body, round, skin, 0, 0.92, -0.035, 0.248, 0.298, 0.24);
  mesh(body, round, hair, 0, 1, 0.034, 0.285, 0.296, 0.27);
  if (!ivo) mesh(body, round, hair, 0, 1.27, 0.13, 0.169, 0.17, 0.16);
  if (ivo) {
    mesh(body, round, 0x23465e, 0, 1.17, 0, 0.32, 0.23, 0.32);
    mesh(body, rod, 0x386781, 0, 1.07, 0, 0.34, 0.09, 0.34);
    a.scale.setScalar(0.91);
  }
  const eyes = [];
  for (let side of [-1, 1]) {
    eyes.push(
      mesh(
        body,
        round,
        0x251820,
        side * 0.108,
        0.927,
        -0.25,
        0.027,
        0.046,
        0.018,
      ),
    );
    mesh(body, round, skin, side * 0.235, 0.925, 0, 0.053, 0.082, 0.05);
    box(body, hair, side * 0.105, 0.998, -0.243, 0.077, 0.018, 0.017);
  }
  mesh(body, round, 0x6b3324, 0, 0.825, -0.251, 0.045, 0.012, 0.012);
  mesh(body, rod, ivo ? 0x438aa0 : 0xdf4822, 0, 0.68, 0, 0.345, 0.17, 0.31);
  mesh(body, rod, 0xdf9949, 0, 0.026, 0, 0.346, 0.083, 0.245);
  box(body, 0x703923, 0, 0.34, 0.275, 0.49, 0.51, 0.18);
  box(body, 0xc87f41, 0, 0.46, 0.33, 0.52, 0.23, 0.16);
  box(body, 0xffcc63, 0, 0.36, 0.42, 0.09, 0.14, 0.036);
  for (let s of [-1, 1]) {
    let leg = group(body, 0.161 * s, -0.05, 0),
      arm = group(body, 0.389 * s, 0.55, 0);
    mesh(leg, rod, 0x353040, 0, -0.32, 0, 0.139, 0.65, 0.133);
    mesh(leg, rod, shoe, 0, -0.76, 0, 0.132, 0.36, 0.131);
    mesh(leg, round, shoe, 0, -0.9, -0.06, 0.137, 0.115, 0.21);
    mesh(arm, rod, coat, 0, -0.245, 0, 0.112, 0.59, 0.113);
    mesh(arm, round, skin, 0, -0.62, 0, 0.094, 0.15, 0.095);
    limbs.push(leg, arm);
  }
  let scarf = group(body, -0.19, 0.64, 0.3);
  for (let i = 0; i < 8; i++) {
    let n = group(scarf, 0, 0, 0.15);
    box(n, ivo ? 0x55bbd0 : 0xef4519, 0, 0, 0, 0.16, 0.025, 0.185);
    scarf = n;
  }
  a.wave = (t, active) => {
    if (active) {
      limbs[1].rotation.x = 2.36 + 0.25 * sin(t * 4);
      limbs[1].rotation.z = -0.32 + 0.17 * cos(4 * t);
    } else limbs[1].rotation.z = 0;
  };
  a.tick = (t, move) => {
    for (let eye of eyes)
      eye.scale.y = 0.046 * (1 - 0.94 * smooth(0.988, 1, cos(t * 1.9)));
    body.rotation.y = move ? 0.084 * sin(10 * t) : 0.08 * sin(t * 1.1);
    body.rotation.z = 0.021 * sin(t * (move ? 10 : 1.7));
    let w = move ? sin(t * 10) : 0.035 * sin(t * 2);
    body.position.y = 1.03 + abs(w) * 0.06;
    limbs.forEach(
      (v, i) => (v.rotation.x = w * (i === 0 || i === 3 ? 0.65 : -0.65)),
    );
    let b = scarf;
    for (let j = 0; j < 8; j++, b = b.parent) {
      b.rotation.x =
        0.13 * sin(5 * t + j * 0.5) + (j === 7 ? (move ? 0.2 : 0.84) : 0);
      b.rotation.y = 0.15 * cos(t * 3 - j * 0.42);
    }
  };
  return a;
}
const wildlife = [
  "Human",
  "Fox",
  "Stag",
  "Eagle",
  "Hare",
  "Bear",
  "Owl",
  "Wolf",
  "Moth",
  "Ibex",
  "Raven",
  "Lynx",
  ...fauna.map((a) => a[0]),
];
function creature(id) {
  if (id >= 12) return localAnimal(id);
  if (!id) return ranger();
  if (id === 1) {
    let a = animal(0, scene);
    mesh(a, rod, 0xef4519, 0, 1, -0.54, 0.44, 0.13, 0.42);
    return a;
  }
  if ([3, 6, 8, 10].includes(id)) {
    let a = animal(id === 8 ? 2 : 1, scene);
    if (id === 8) {
      a.scale.setScalar(1.4);
      a.remove(...a.children.filter((b) => b.isLight));
    }
    if (id === 6 || id === 10) {
      a.traverse((m) => {
        if (m.isMesh) m.material = paintFeather(id === 6 ? 0xc7b397 : 0x23263c);
      });
      if (id === 6) {
        mesh(a, round, 0xffedcd, 0, 0.34, -0.54, 0.42, 0.4, 0.32);
        for (let s of [-1, 1])
          mesh(a, round, 0xffad27, s * 0.145, 0.37, -0.81, 0.092);
      } else a.scale.setScalar(0.67);
    }
    return a;
  }
  let a = group(),
    s = id === 4 ? 0.47 : id === 5 ? 1.48 : id === 2 ? 1.27 : 1,
    fur = [
      0, 0, 0x9e5333, 0, 0xd7baa4, 0x573629, 0, 0x6d7183, 0, 0x926547, 0,
      0xd68b47,
    ][id],
    dark = 0x2b2232;
  a.scale.setScalar(s);
  let legs = [],
    tall = id === 2 || id === 9,
    big = id === 5,
    h = tall ? 1.25 : 0.88;
  mesh(a, round, fur, 0, h, 0, big ? 0.7 : 0.41, big ? 0.65 : 0.45, 0.96);
  let head = group(a, 0, h + (tall ? 0.67 : 0.33), -0.74);
  mesh(a, round, fur, 0, h + 0.21, -0.58, 0.36, tall ? 0.67 : 0.44, 0.41);
  mesh(head, round, fur, 0, 0, 0, 0.42, 0.43, 0.42);
  mesh(head, round, 0xeac7a0, 0, -0.11, -0.31, 0.26, 0.22, 0.32);
  mesh(head, ball, dark, 0, -0.06, -0.59, 0.114);
  for (let k of [-1, 1]) {
    mesh(head, ball, dark, 0.235 * k, 0.09, -0.32, 0.058);
    mesh(
      head,
      big || id === 4 ? round : cone,
      fur,
      k * 0.26,
      id === 4 ? 0.75 : 0.39,
      0,
      0.135,
      id === 4 ? 0.55 : 0.32,
      0.12,
    ).rotation.z = -k * 0.26;
    if (tall) {
      let ant = group(head, k * 0.24, 0.25, 0);
      ant.rotation.z = -0.42 * k;
      for (let n = 0; n < 4; n++) {
        mesh(ant, rod, 0xead1a3, 0, n * 0.21, 0, 0.06, 0.28, 0.06).rotation.x =
          0.25;
        if (id === 2 && n > 0)
          mesh(
            ant,
            cone,
            0xfed595,
            k * 0.13,
            n * 0.21,
            0,
            0.06,
            0.43,
            0.06,
          ).rotation.z = -k * 0.78;
      }
    }
    for (let j of [-1, 1]) {
      let b = group(a, k * (big ? 0.38 : 0.227), h, j * 0.53);
      mesh(b, rod, fur, 0, -h * 0.47, 0, big ? 0.19 : 0.107, h, 0.117);
      mesh(b, round, dark, 0, -h + 0.074, -0.04, 0.125, 0.11, 0.18);
      legs.push(b);
    }
  }
  mesh(
    a,
    round,
    id === 4 ? 0xffffff : fur,
    0,
    h,
    0.93,
    0.18,
    0.21,
    id === 7 ? 0.67 : 0.23,
  );
  a.tick = (t, m) => {
    legs.forEach(
      (b, i) =>
        (b.rotation.x = m
          ? 0.58 * sin(t * 9 + (i === 1 || i === 2 ? PI : 0))
          : 0),
    );
    head.rotation.y = 0.24 * sin(t * 1.5);
    head.rotation.x = 0.12 * cos(t * 2);
  };
  return a;
}
function paintFeather(c) {
  return (mats[c] ??= new T.MeshStandardMaterial({
    color: c,
    flatShading: true,
  }));
}
function soul(runInfo = null) {
  setup(0x25629c, 0xffdbad, 0.0036);
  const quests = [
    [
      1,
      -3,
      -12,
      "Ribbon grass",
      "Track scent",
      "The ribbon smells of pine. A hoofprint cuts across the trail.",
    ],
    [
      2,
      46,
      -89,
      "Antler pass",
      "Leap",
      "Her footprints end at the cliff. A feather turns in the wind.",
    ],
    [
      3,
      148,
      -211,
      "Wind cathedral",
      "Ride thermals",
      "Above the trees I see her signal. Three fires in a triangle.",
    ],
    [
      4,
      347,
      -129,
      "Burrow hill",
      "Burrow",
      "She hid her notebook underground. The first page is a map of the drowned road.",
    ],
    [
      5,
      521,
      56,
      "Honey falls",
      "Break stone",
      "Behind the broken wall I hear a lullaby. It plays only after dark.",
    ],
    [
      6,
      370,
      287,
      "Moon orchard",
      "Night sight",
      "She was trying to wake the valley. She gave each animal a piece of her voice.",
    ],
    [
      7,
      46,
      495,
      "The long howl",
      "Call pack",
      "The wolves answer in harmony. One note is still missing.",
    ],
    [
      8,
      -247,
      371,
      "Lantern fen",
      "Illuminate",
      "A thousand wings light the way to the spine of the world.",
    ],
    [
      9,
      -540,
      151,
      "Knife ridge",
      "Bound",
      "On the ridge I find a nest lined with pages from home.",
    ],
    [
      10,
      -623,
      -216,
      "Black sails",
      "Dive",
      "The last page reads, “Find the cat who walks without a shadow.”",
    ],
    [
      11,
      -290,
      -464,
      "Silent steps",
      "Stalk",
      "My sister is waiting under the first tree. She asks for my own voice.",
    ],
    [
      0,
      0,
      0,
      "The home tree",
      "Call home",
      "We sing the missing note together. The valley answers in twelve voices.",
    ],
  ];
  const namesOfRegions = [
    "Juniper coast",
    "Copper wood",
    "White teeth",
    "Iris marsh",
    "Redleaf basin",
    "Honey terraces",
    "Starfall cliffs",
    "Lavender reach",
    "Saffron flats",
  ];
  let stage = runInfo ? 0 : book.step || 0,
    seen = new Set(book.animals || []),
    form = 0,
    body,
    transfer = null,
    alt = 0,
    velocity = 0,
    pulse = 0,
    lightTime = 0,
    run = 0,
    roam = [],
    active = [],
    flies = (i) => [3, 6, 8, 10].includes(family(i));
  const region = (x, z) =>
    clamp(Math.floor((x + 900) / 600), 0, 2) +
    3 * clamp(Math.floor((z + 900) / 600), 0, 2);
  function land(x, z) {
    let d = Math.hypot(x, z),
      b =
        sin(x * 0.011 + z * 0.004) * 19 +
        sin(z * 0.016) * 12 +
        sin(x * 0.041 + cos(z * 0.024)) * 4 +
        cos(z * 0.047) * 3;
    let hill =
      72 * exp(-((x + 480) ** 2 + (z - 156) ** 2) / 43000) +
      54 * exp(-((x - 192) ** 2 + (z + 320) ** 2) / 28000);
    return (
      5 +
      sin(0.14 * x) * 0.38 +
      cos(0.15 * z) * 0.37 +
      smooth(19, 180, d) * (b + hill + 6) +
      smooth(820, 1080, d) * 65
    );
  }
  const floor = (x, z) => max(0.18, land(x, z));
  let greens = [
    0x537754, 0xbab74f, 0x76978c, 0x899968, 0x8eab48, 0xcda55a, 0x51836e,
    0x8681a4, 0xd4a94d,
  ];
  terrain(
    land,
    (x, z, h) =>
      h > 60
        ? 0xe4e5d9
        : h > 43
          ? 0x8c8979
          : h < 1.3
            ? 0xe1c994
            : greens[region(x, z)],
    2200,
    370,
  );
  const sway = meadow(land, region);
  let ocean = water(0x187c90, 0);
  ocean.scale.setScalar(7);
  let wood = [],
    tops = [],
    rocks = [],
    spires = [];
  for (let j = 0; j < 13400; j++) {
    let x = r(-1000, 1000),
      z = r(-1000, 1000),
      y = land(x, z),
      s = r(2.3, 7.8),
      area = region(x, z);
    if (
      y < 0.8 ||
      (abs(x) < 6 && abs(z) < 32) ||
      quests.some((q) => Math.hypot(x - q[1], z - q[2]) < 15)
    )
      continue;
    if (j % 4 === 0 || y > 56) {
      rocks.push([
        x,
        y - 1,
        z,
        s,
        s * r(0.5, 2.4),
        s * 1.4,
        0x726973,
        r(),
        r(),
        r(),
      ]);
      continue;
    }
    if (sin(x * 0.038) + cos(z * 0.047) < -0.45) continue;
    wood.push([x, y + s * 0.5 - 1, z, s * 0.117, s * 1.5, s * 0.12, 0x60433a]);
    let c = [
      0x28665c, 0xee8b38, 0x286168, 0x975699, 0xe16a23, 0xd69227, 0x295f48,
      0xb25c89, 0xc55630,
    ][area];
    if (j % 3 === 0 || area === 2)
      for (let k = 0; k < 3; k++)
        spires.push([
          x,
          y + s * (1 + k * 0.5),
          z,
          s * (0.81 - k * 0.17),
          s * 1.51,
          s * (0.81 - k * 0.17),
          0x245552,
        ]);
    else
      for (let k = 0; k < 3; k++)
        tops.push([
          x + cos(k * 2) * s * 0.37,
          y + s * (1.55 - 0.24 * k),
          z + sin(k * 2) * s * 0.37,
          s * 0.76,
          s * 0.65,
          s * 0.82,
          k == 1 ? 0xffba54 : c,
          0,
          x,
          0.23,
        ]);
  }
  // Tile instancing keeps distant trees out of the shadow pass.
  for (let [geometry, list] of [
    [rod, wood],
    [ball, tops],
    [cone, spires],
    [ball, rocks],
  ]) {
    let tiles = new Map();
    for (let v of list) {
      let key =
        Math.floor(v[0] / (isSoftware ? 88 : 220)) * 100 +
        Math.floor(v[2] / (isSoftware ? 88 : 220));
      if (!tiles.has(key)) tiles.set(key, []);
      tiles.get(key).push(v);
    }
    for (let vs of tiles.values()) {
      const tile = batch(scene, geometry, vs);
      if (isSoftware) trackScenery(tile, 315);
    }
  }
  let edge = [];
  for (let i = 0; i < 210; i++) {
    let a = r(0, tau),
      s = r(48, 139);
    edge.push([
      cos(a) * 1100,
      0,
      sin(a) * 1100,
      s,
      r(100, 290),
      s,
      0xb9b8c1,
      0,
      a,
      0.1,
    ]);
  }
  batch(scene, cone, edge, false);
  let large = [];
  for (let i = 0; i < 70; i++) {
    let x = r(-57, 57),
      z = r(-60, 34);
    if (abs(x) > 9) large.push([x, land(x, z), z, r(1, 3)]);
  }
  trees(scene, large, [0xf28f30, 0xaa3b24, 0xe49c37, 0xd7541a]);
  grass(scene, land, (x, z) => abs(x + sin(z * 0.13) * 2) > 1.7, 41000);
  let flock = [],
    birdMaterial = 0x292536;
  for (let i = 0; i < 26; i++) {
    let b = group();
    for (let side of [-1, 1])
      mesh(b, ball, birdMaterial, side * 0.65, 0, 0, 0.78, 0.053, 0.19);
    flock.push(b);
  }
  let motes = mote(1200),
    moon = mesh(
      scene,
      new T.SphereGeometry(60, 40, 24),
      0xffedc4,
      -132,
      114,
      -376,
      1,
      1,
      1,
      true,
    );
  let halo = ring(scene, 0, 0, 0, 75);
  halo.rotation.z = 0.5;
  halo.rotation.x = 1.18;
  let arch = group(),
    beacon = gem(arch, 0, 4, 0),
    beams = [];
  for (let k = 0; k < 8; k++) {
    let a = (k * tau) / 8;
    mesh(arch, rod, 0x584439, cos(a) * 6, 1, sin(a) * 6, 0.53, 3, 0.53);
    let b = mesh(
      arch,
      rod,
      0xffe797,
      cos(a) * 6,
      2.6,
      sin(a) * 6,
      0.57,
      0.1,
      0.57,
      true,
    );
    beams.push(b);
  }
  ring(arch, 0, 0.22, 0, 6).rotation.x = PI * 0.5;
  let sunshaft = mesh(
    arch,
    rod,
    new T.MeshBasicMaterial({
      color: 0xffed9d,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
    }),
    0,
    52,
    0,
    0.46,
    104,
    0.46,
  );
  let wisp = mesh(scene, round, 0xffffbb, 0, 0, 0, 0.33, 0.33, 0.33, true);
  let flash = ring(scene, 0, 0, 0, 1);
  flash.rotation.x = PI / 2;
  const abilities = [
    "Call home",
    "Track scent",
    "Leap",
    "Ride thermals",
    "Burrow",
    "Break stone",
    "Night sight",
    "Call pack",
    "Illuminate",
    "Bound",
    "Dive",
    "Stalk",
  ];
  const strides = [7, 13, 18, 37, 11, 10, 23, 19, 12, 17, 41, 21];
  for (const [, base, , , stride] of fauna) {
    abilities.push(abilities[base]);
    strides.push(stride);
  }
  const track = Array.from({ length: 18 }, () =>
    mesh(scene, ball, 0xffebb9, 0, 0, 0, 0.12, 0.09, 0.32, true),
  );
  function spawn(id, x, z, scale = 1) {
    let b = { id, x, z, offset: r(0, tau), model: null, scale };
    roam.push(b);
    return b;
  }
  for (let q of quests)
    if (q[0])
      spawn(q[0], q[0] === 1 ? 0 : q[1] + 8, q[0] === 1 ? -6 : q[2] + 3);
  for (let i = 0; i < 720; i++) spawn(1 + (i % 11), r(-966, 966), r(-966, 966));
  for (let [i, x, z] of [
    [2, 8, -16],
    [3, -16, -30],
    [4, 11, 5],
    [7, -24, 21],
    [10, 19, -41],
    [8, -8, 23],
  ])
    spawn(i, x, z);
  let pool = new Map();
  function recycle(b) {
    if (!b.model) return;
    b.model.visible = false;
    b.label.enabled = false;
    b.label.el.hidden = true;
    (pool.get(b.id) || pool.set(b.id, []).get(b.id)).push([b.model, b.label]);
    b.model = null;
  }
  function renderAnimal(b) {
    let pair = pool.get(b.id)?.pop();
    if (pair) {
      [b.model, b.label] = pair;
      b.model.visible = true;
    } else {
      b.model = creature(b.id);
      scene.add(b.model);
      b.label = tag(
        b.model,
        wildlife[b.id],
        null,
        flies(b.id) ? 1.12 : 2.54,
        52,
      );
    }
    b.label.fn = () => inhabit(b);
    b.label.el.onclick = b.label.fn;
  }
  function replaceBody(id) {
    if (body) body.visible = false;
    if (!models[id]) {
      models[id] = creature(id);
      scene.add(models[id]);
    }
    body = models[id];
    body.visible = true;
    form = id;
    alt = flies(id) ? (id === 8 ? 2 : 8) : 0;
    velocity = 0;
    run = 0;
  }
  const models = [];
  replaceBody(0);
  let checkpoint = quests[max(0, stage - 1)];
  p.set(stage ? checkpoint[1] : 0, 0, stage ? checkpoint[2] + 5 : 3);
  p.y = floor(p.x, p.z);
  pitch = -0.14;
  // These sites stay in the landscape after the player leaves.
  const columns = [],
    rims = [],
    ruins = [];
  const warm = [0xe8d8ac, 0xb07a58, 0x73515f, 0x578585, 0xd1bb91];
  for (let [i, x, z] of quests) {
    let y = floor(x, z);
    if (i === 0) continue;
    for (let k = 0; k < 10; k++) {
      let a = k * 2.3999,
        rx = x + cos(a) * (17 + 3 * k),
        rz = z + sin(a) * (17 + 3 * k),
        h = 3 + ((k * 17 + i * 5) % 16),
        ry = floor(rx, rz),
        w = 0.64 + 0.25 * (i % 3);
      if ([1, 4, 7].includes(i)) {
        ruins.push([rx, ry, rz, 2, h * 0.26, 2, 0x4d4943, 0, a, 0.3]);
        continue;
      }
      columns.push([rx, ry + h * 0.47, rz, w, h, w, warm[i % 5]]);
      rims.push([rx, ry + h * 0.9, rz, w + 0.15, 0.28, w + 0.15, 0xffdf84]);
    }
    if ([2, 3, 5, 8, 10].includes(i)) {
      for (let k = 0; k < 4; k++) {
        let loop = ring(
          scene,
          x,
          y + 5 + i * 0.7,
          z - k * 4,
          10 + k * 1.75,
          [0xffe791, 0x84ffec, 0xff8c57][i % 3],
        );
        loop.rotation.x = k * 0.11;
        loop.rotation.y = i * 0.46;
      }
    }
  }
  batch(scene, rod, columns);
  batch(scene, rod, rims, false, new T.MeshBasicMaterial());
  batch(scene, ball, ruins);
  const cinders = mote(850, 0xffda68, 0.15);
  const landmarks = [],
    islands = [],
    houses = [];
  for (let i = 0; i < 9; i++) {
    let x = ((i % 3) - 1) * 648 + 124,
      z = (Math.floor(i / 3) - 1) * 648 - 121,
      y = floor(x, z);
    let stone = gem(scene, x, y + 9, z, 0x8fffee);
    stone.scale.setScalar(3.5);
    const windows = [];
    let mark = { stone, id: i };
    landmarks.push(mark);
    for (let j = 0; j < 9; j++) {
      let a = j * 2.4,
        rad = r(15, 50),
        cx = x + rad * cos(a),
        cz = z + rad * sin(a),
        cy = floor(cx, cz),
        height = r(4, 15);
      houses.push([
        cx,
        cy + height * 0.47,
        cz,
        5,
        height,
        5,
        warm[i % 5],
        0,
        a,
      ]);
      for (let face of [-1, 1]) {
        const wx = cx + face * 2.53 * sin(a),
          wz = cz + face * 2.53 * cos(a);
        windows.push([wx, cy + 2, wz, 1.12, 1.57, 0.09, 0xffc259, 0, a]);
        if (height > 8)
          windows.push([wx, cy + 5, wz, 1.6, 1.2, 0.09, 0xffde95, 0, a]);
      }
      islands.push([cx, cy + height + 1.5, cz, 4, 5, 4, 0x944831, 0, a]);
    }
    mark.windows = batch(
      scene,
      cube,
      windows,
      false,
      new T.MeshBasicMaterial(),
    );
    mark.windows.visible = false;
  }
  batch(scene, cube, houses);
  batch(scene, cone, islands);
  let routes = new Set(book.routes || []),
    wandering = false,
    aimAt = null;
  let trailStep = book.trial || 0;
  let trial = group(),
    trialRing = ring(trial, 0, 0, 0, 3.5, 0x99fff1),
    centerGem = gem(trial, 0, 0, 0, 0xabffce);
  let boulders = group(trial),
    stones = [];
  for (let k = 0; k < 11; k++)
    stones.push(
      mesh(
        boulders,
        ball,
        0x80726d,
        sin(k * 2.4) * 2,
        (k % 4) - 1,
        cos(k * 2.4) * 2,
        1.4,
        1.9,
        1.3,
      ),
    );
  let trialDescriptions = [
    "",
    "Leap through the jade arches.",
    "Fly through the hanging rings. Look up to climb.",
    "Burrow through three root walls.",
    "Break each rock pile at close range.",
    "Use night sight to read the glyphs.",
    "Howl beside the three pack stones.",
    "Light the lost lanterns.",
    "Bound up through the mountain gates.",
    "Dive through the low rings.",
    "Stalk through the three watch posts.",
  ];
  function trialGoal() {
    if (!stage || stage > 10 || trailStep >= 3 || quests[stage][0] !== form)
      return null;
    let [, x, z] = quests[stage],
      a = stage * 2.16 + trailStep * 1.67,
      rad = [31, 54, 26][trailStep];
    let cx = x + rad * sin(a),
      cz = z + rad * cos(a);
    let lift = stage === 2 ? [10, 21, 8][trailStep] : stage === 9 ? 3 : 2.3;
    return V(cx, floor(cx, cz) + lift, cz);
  }
  function trialTick() {
    let target = trialGoal();
    trial.visible = !!target;
    if (!target) return;
    trial.position.copy(target);
    trialRing.lookAt(cam.position);
    centerGem.rotation.y = time;
    let horizontal = Math.hypot(p.x - target.x, p.z - target.z),
      vertical = abs(p.y - target.y);
    boulders.visible = stage === 4 || stage === 3;
    if (horizontal > 5.8 || transfer) return;
    let pass = [
      false,
      alt > 1.1,
      vertical < 5,
      run > 1.3,
      pulse > 0.4,
      lightTime > 0,
      pulse > 0.45,
      lightTime > 0,
      alt > 1.6,
      vertical < 4,
      run > 0.3,
    ][stage];
    if (!pass) return;
    book.trial = ++trailStep;
    save();
    note(22 + trailStep * 3);
    veil = 0.25;
    tell(
      trailStep < 3
        ? "Memory " + trailStep + " of 3"
        : "Return to the golden circle",
    );
    align();
  }
  function nearestBeacon() {
    let rest = landmarks.filter((o) => !routes.has(o.id));
    return rest.sort(
      (a, b) => p.distanceTo(a.stone.position) - p.distanceTo(b.stone.position),
    )[0]?.stone.position;
  }
  let convoy = null;
  function align() {
    pendingX = pendingY = 0;
    if (convoy) return convoy.face();
    let q = quests[stage];
    if (q) {
      arch.position.set(q[1], floor(q[1], q[2]), q[2]);
    } else arch.visible = false;
    let animal = active.find((b) => b.id === q?.[0] && b.label.enabled);
    if (!wandering && animal) {
      let v = animal.model.position;
      yaw = Math.atan2(p.x - v.x, p.z - v.z);
      pitch = clamp(
        Math.atan2(v.y - p.y - 1, Math.hypot(p.x - v.x, p.z - v.z)),
        -0.72,
        0.6,
      );
      return;
    }
    let a =
      (wandering && nearestBeacon()) || trialGoal() || (q && arch.position);
    if (a) {
      yaw = Math.atan2(p.x - a.x, p.z - a.z);
      pitch = -0.14;
    }
  }
  align();
  if (!stage) {
    yaw = 0;
    pitch = -0.1;
  }
  let detour = tool("Lost towns", () => {
      wandering = !wandering;
      align();
    }),
    lead = tool("Face trail", () => {
      align();
      pitch = -0.14;
    }),
    returnBtn = tool("Return to human", () => inhabit(null));
  if (lead.dataset) {
    lead.dataset.key = "F";
    returnBtn.dataset.key = "H";
    detour.dataset.key = "T";
  }
  const choir = runInfo
    ? null
    : townChoir(landmarks, routes, namesOfRegions, floor, () => {
        wandering = routes.size < 9;
        align();
      });
  function inhabit(b) {
    if (choir?.active) return;
    if (
      transfer ||
      film ||
      (b && (!b.model || b.id === form || b.model.position.distanceTo(p) > 48))
    )
      return;
    if (!b && !form) return;
    setShift(true);
    transfer = {
      b,
      from: p.clone(),
      to: b ? b.model.position.clone() : p.clone().setY(floor(p.x, p.z)),
      u: 0,
      dir: yaw,
    };
    note(19);
    note(26);
    pulse = 0;
  }
  function use() {
    if (choir?.active) return choir.listen();
    if (transfer) return;
    pulse = 1;
    note(16);
    run = 3;
    const type = family(form);
    if ([2, 4, 9].includes(type)) velocity = type === 9 ? 20 : 13;
    if (type === 3 && !runInfo) alt = min(125, alt + 9);
    if (type === 10) alt = 1;
    if (type === 6 || type === 8) lightTime = 18;
    if (type === 7 && roam.length < 1260)
      spawn(7, p.x + sin(-yaw) * 10, p.z - cos(yaw) * 10);
    if (runInfo) return;
    let q = quests[stage];
    if (!q) return;
    if (form === q[0] && Math.hypot(p.x - q[1], p.z - q[2]) < 16) {
      if (stage > 0 && stage < 11 && trailStep < 3) {
        align();
        return;
      }
      book.trial = trailStep = 0;
      stage++;
      book.step = stage;
      save();
      shot(
        q[3],
        stage === 12 && routes.size === 9
          ? "She sings one note. Nine towns sing it back. By morning every window in the valley burns gold."
          : q[5],
        arch.position.clone().add(V(0, 3, 0)),
        5.4,
        9,
      );
      align();
    } else if (!form) tell("Click a nearby animal to borrow its body.");
    else if (family(form) === 1) tell("Follow the golden scent.");
  }
  action("Call home", use);
  extraKey = (k) => {
    if (transfer) return;
    if (k === "KeyQ") {
      choir?.toggle();
      return;
    }
    if (choir?.active) {
      let n = ["KeyZ", "KeyX", "KeyC"].indexOf(k);
      if (n >= 0) choir.play(n);
      return;
    }
    if (k === "KeyB") hunt?.attack();
    if (k === "KeyT" && !runInfo) detour.onclick();
    if (k === "KeyC" && convoy) convoy.call();
    if (k === "KeyH") inhabit(null);
    if (k === "KeyF") align();
  };
  journal = () =>
    "<p>Click a nearby animal or its name. Walk to the gold circle in the indicated form and use its ability. Hold Shift to sprint. Fly with W and steer by looking up or down. F faces the trail. H returns you to human form.</p>" +
    (hunt?.log() || "") +
    album(
      "Field guide    " + seen.size + " of " + (wildlife.length - 1),
      wildlife.slice(1).map((n, i) => n + ". " + abilities[i + 1]),
      (i) => seen.has(i + 1),
    ) +
    album(
      "Lost towns    " + routes.size + " of 9",
      namesOfRegions.map(
        (n, i) => n + (routes.has(i) ? ". " + hearths[i][2] : ""),
      ),
      (i) => routes.has(i),
    ) +
    album(
      "The lost voice",
      quests.map((q, i) => q[3] + (stage > i ? ". " + q[5] : "")),
      (i) => i < stage,
    );
  let nextScan = 0;
  let sister = ranger();
  sister.scale.setScalar(0.96);
  let treeRoot = group(scene, 0, floor(0, 0), 0);
  let homeTree = group(treeRoot, 7, 0, 9);
  trees(homeTree, [[0, 0, 0, 3.6]], [0xf2bb40, 0xec6d21, 0xcb4131]);
  sister.position.set(2, floor(2, 0), 0);
  let soulLight = new T.PointLight(0xffcd78, 0, 14);
  scene.add(soulLight);
  const bridge = spiritBridge(floor);
  const hunt = runInfo ? null : wardens(floor, spawn, namesOfRegions);
  const den = runInfo ? null : lostCub(floor);
  if (runInfo) {
    lead.hidden = detour.hidden = true;
    convoy = caravan(runInfo, floor, spawn, arch, flies, abilities);
  }
  update = (dt) => {
    if (choir?.active) {
      choir.tick(dt);
      return;
    }
    $("h1").textContent = "Soulshift";
    let t = elapsed,
      q = quests[stage],
      v = inputs(),
      moving = v.length() > 0.05;
    if (t >= nextScan && !transfer) {
      nextScan = t + 0.38;
      let nearby = roam
        .filter((b) => Math.hypot(p.x - b.x, p.z - b.z) < 99)
        .sort(
          (a, b) =>
            Math.hypot(p.x - a.x, p.z - a.z) - Math.hypot(p.x - b.x, p.z - b.z),
        )
        .slice(0, 14);
      active.forEach((b) => {
        if (!nearby.includes(b)) recycle(b);
      });
      active = nearby;
      for (let b of active) if (!b.model) renderAnimal(b);
    }
    for (let b of active) {
      let a = b.model,
        phase = b.offset + t * (flies(b.id) ? 0.44 : 0.25),
        s = b.id === 1 ? 1.15 : 4;
      let x = b.x + cos(phase) * s,
        z = b.z + sin(phase) * s;
      a.position.set(
        x,
        floor(x, z) +
          (flies(b.id) ? (b.id === 8 ? 1.4 : 4) + sin(phase * 3) : 0),
        z,
      );
      a.rotation.y = PI - phase;
      a.tick(t + b.offset, true);
      b.label.priority = b.id === (convoy?.species || q?.[0]);
      b.label.enabled =
        !transfer && b.id !== form && a.position.distanceTo(p) < 43;
    }
    run = max(0, run - dt);
    pulse = max(0, pulse - dt * 0.8);
    lightTime = max(0, lightTime - dt);
    if (!transfer) {
      let sprint =
        keys.ShiftLeft || (run > 0 && [4, 5, 7, 10, 11].includes(family(form)));
      p.addScaledVector(v, strides[form] * dt * (sprint ? 1.65 : 1));
      p.x = clamp(p.x, -994, 994);
      p.z = clamp(p.z, -994, 994);
      if (flies(form)) {
        if (moving)
          alt = clamp(alt + dt * strides[form] * sin(pitch + 0.12), 1.15, 125);
      } else {
        velocity -= 32 * dt;
        alt = max(0, alt + velocity * dt);
        if (!alt) velocity = 0;
      }
      p.y = mix(p.y, floor(p.x, p.z) + alt, 1 - exp(-dt * 15));
    }
    den?.(dt, form, transfer);
    trialTick();
    sway();
    cinders.position.copy(arch.position);
    cinders.rotation.y = 0.09 * t;
    if (choir) choir.check();
    else for (let site of landmarks) site.stone.visible = false;
    let distance = q ? Math.hypot(q[1] - p.x, q[2] - p.z) : 0;
    body.position.copy(p);
    body.rotation.y = yaw;
    body.tick(t, moving);
    if (family(form) === 4 && run > 2) body.position.y -= 0.48;
    if (family(form) === 11) body.scale.y = body.scale.x * (run > 0 ? 0.68 : 1);
    let dir = V(0, 0, -1).applyEuler(new T.Euler(pitch, yaw, 0, "YXZ")),
      focus = p.clone().add(V(0, flies(form) ? 0.5 : 1.46, 0));
    let camera = focus
      .clone()
      .addScaledVector(dir, (flies(form) ? -8 : -5.8) * zoom);
    camera.addScaledVector(V(cos(yaw), 0, -sin(yaw)), 0.98);
    camera.y = max(camera.y + 0.65, floor(camera.x, camera.z) + 1.1);
    cam.position.copy(camera);
    cam.lookAt(focus.clone().addScaledVector(dir, 6));
    sister.visible = stage >= 11;
    if (sister.visible) {
      sister.tick(t, false);
      sister.rotation.y = Math.atan2(
        sister.position.x - p.x,
        sister.position.z - p.z,
      );
    }
    wisp.visible = !!transfer;
    soulLight.intensity = transfer ? 24 : family(form) === 8 ? 14 : 0;
    soulLight.position.copy(focus);
    if (transfer) {
      let a = transfer;
      a.u = clamp(a.u + dt / 1.36);
      if (a.b) a.to.copy(a.b.model.position);
      bridge(a, dir, wisp, soulLight, flies(a.b?.id));
      if (a.u === 1) {
        setShift(false);
        let id = a.b?.id || 0;
        replaceBody(id);
        p.copy(a.to);
        if (id) {
          seen.add(id);
          recycle(a.b);
          active = active.filter((b) => b !== a.b);
          roam.splice(roam.indexOf(a.b), 1);
          spawn(id, a.b.x + 5, a.b.z - 4);
        }
        if (!runInfo) {
          book.animals = [...seen];
          save();
        }
        transfer = null;
        note(31);
        body.position.copy(p);
        tell(wildlife[id]);
      }
    }
    flash.visible = pulse > 0;
    flash.position.copy(p);
    flash.position.y += 0.55;
    flash.scale.setScalar(0.25 + (1 - pulse) * 21);
    let night = lightTime ? 1 : 0.5 - 0.5 * cos(t * 0.019);
    sky.material.uniforms.night.value = night;
    sky.material.uniforms.high.value.set(0x267dc3).lerp(C(0x08144c), night);
    scene.fog.color.set(0xffddbb).lerp(C(0x555782), night);
    sky.material.uniforms.low.value.copy(scene.fog.color);
    ambient.intensity = 1.54 - night * 0.81;
    sun.intensity = 2.33 - night * 1.83;
    sun.target.position.copy(p);
    sun.target.updateMatrixWorld();
    sun.position.copy(p).add(V(35, 44, -22));
    moon.position.copy(p).add(V(-132, 114, -376));
    halo.position.copy(moon.position);
    motes.position.copy(p);
    motes.rotation.y = t * 0.06;
    flock.forEach((a, i) => {
      a.position.set(
        59 * sin(t * 0.13 + i * 0.032),
        35 + i * 0.4,
        60 * cos(t * 0.13 + i * 0.032) - 56 + i,
      );
      a.rotation.y = t * 0.13;
      a.children.forEach(
        (b, j) => (b.rotation.z = (j ? 1 : -1) * sin(t * 5 + i) * 0.49),
      );
    });
    beacon.rotation.y = t;
    beacon.position.y = 4 + sin(t);
    sunshaft.material.opacity = 0.13 + 0.07 * sin(t * 2);
    for (let i = 0; i < track.length; i++) {
      let m = track[i];
      m.visible = !!q && ([1, 6, 8].includes(family(form)) || distance < 35);
      if (m.visible) {
        m.position.lerpVectors(p, arch.position, (i + 0.5) / 19);
        m.position.y =
          floor(m.position.x, m.position.z) + 0.51 + 0.16 * sin(i + t * 3);
        m.rotation.y = yaw;
      }
    }
    btn.textContent = abilities[form];
    btn.hidden = !form && (!!runInfo || stage !== 11);
    returnBtn.hidden = !form;
    if (convoy) {
      track.forEach((m) => (m.visible = false));
      convoy.tick(dt, form, transfer, pulse, alt, returnBtn);
      return;
    }
    lead.hidden = !q && !wandering;
    detour.hidden = routes.size >= 9;
    detour.textContent = wandering ? "Story" : "Lost towns";
    $("#chapter").textContent = namesOfRegions[region(p.x, p.z)];
    meter(wildlife[form]);
    goal(
      !q
        ? "Your sister is home. Explore the valley."
        : form !== q[0]
          ? q[0]
            ? "Find a " +
              wildlife[q[0]].toLowerCase() +
              " near " +
              q[3] +
              ". Click it to change bodies."
            : "Return to human form at the home tree."
          : distance < 16
            ? "Use " + q[4] + " inside the circle."
            : "Reach " + q[3] + " as a " + wildlife[form].toLowerCase() + ".",
    );
    info(
      q
        ? q[3] + "   " + headingTo(arch.position)
        : seen.size + " species discovered",
    );
    let target = trialGoal();
    if (target) {
      goal(trialDescriptions[stage]);
      info(
        "Memory " +
          (trailStep + 1) +
          " of 3    " +
          headingTo(target) +
          (stage === 2
            ? "    " + Math.round(target.y - p.y) + " m vertical"
            : ""),
      );
    }
    if (wandering && nearestBeacon()) {
      goal("Find the blue ember and listen to the town’s song.");
      info(routes.size + " of 9 towns    " + headingTo(nearestBeacon()));
      arch.visible = false;
      track.forEach((a) => (a.visible = false));
    }
    if (choir.nearby && !transfer) {
      goal("Listen to the lanterns to bring the town back to life.");
      info(hearths[choir.nearby.id][0]);
    }
    hunt?.tick(dt, form, !!transfer);
  };
}
