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
// A separate skin for each joint. Ring rows specify depth, centre, radii and
// coat. Vertical profiles turn the depth axis down along the leg or ear.
function ribbonFox() {
  const actor = group(),
    torso = group(actor),
    head = group(torso, 0, 1.1, -0.69),
    brush = group(torso, 0, 0.83, 0.66),
    legs = [],
    ears = [],
    knots = [];
  const ember = 0xc84a14,
    gold = 0xe37724,
    soot = 0x241c21,
    ink = 0x130d16,
    milk = 0xffefcf,
    rust = 0x8e2b0c,
    red = 0xb40f1e;
  const parts = new Map(),
    coat = new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.84 });
  function skin(bone, rows, n = 14, upright = false) {
    if (!parts.has(bone)) parts.set(bone, { p: [], c: [], i: [] });
    const { p, c, i } = parts.get(bone);
    rows.forEach(([z, x, y, w, h, color, bib], j) => {
      const base = p.length / 3;
      for (let k = 0; k < n; k++) {
        const angle = (tau * k) / n,
          dy = sin(angle),
          a = x + w * cos(angle),
          b = y + h * dy;
        if (upright) p.push(a, -z, b);
        else p.push(a, b, z);
        const tint = C(bib && dy < -0.35 ? bib : color).multiplyScalar(
          0.93 + 0.07 * cos(7 * angle + 2 * j),
        );
        c.push(tint.r, tint.g, tint.b);
        if (j) {
          const l = base + k,
            r = base + ((k + 1) % n);
          i.push(l - n, r - n, l, l, r - n, r);
        }
      }
    });
  }
  function oval(b, x, y, z, w, h, d, col, n = 8) {
    skin(
      b,
      Array.from({ length: 6 }, (_, i) => {
        let a = (PI * i) / 5;
        return [z - d * cos(a), x, y, w * sin(a), h * sin(a), col];
      }),
      n,
    );
  }
  skin(
    torso,
    [
      [-0.86, 0, 1, 0.02, 0.02, milk],
      [-0.72, 0, 0.94, 0.25, 0.34, gold, milk],
      [-0.54, 0, 0.89, 0.33, 0.46, ember, milk],
      [-0.32, 0, 0.82, 0.326, 0.387, ember, milk],
      [0.02, 0, 0.81, 0.262, 0.306, gold, milk],
      [0.37, 0, 0.84, 0.274, 0.31, ember],
      [0.6, 0, 0.84, 0.29, 0.325, rust],
      [0.79, 0, 0.82, 0.17, 0.19, rust],
      [0.84, 0, 0.82, 0, 0, rust],
    ],
    20,
  );
  skin(
    head,
    [
      [-0.66, 0, -0.071, 0.01, 0.01, ink],
      [-0.57, 0, -0.07, 0.101, 0.093, milk],
      [-0.42, 0, -0.052, 0.15, 0.128, gold, milk],
      [-0.29, 0, 0.01, 0.205, 0.21, ember, milk],
      [-0.14, 0, 0.04, 0.307, 0.3, gold, milk],
      [0.012, 0, 0.034, 0.357, 0.34, ember, milk],
      [0.16, 0, 0.04, 0.316, 0.303, ember],
      [0.32, 0, 0.02, 0.181, 0.165, rust],
      [0.36, 0, 0, 0, 0, rust],
    ],
    20,
  );
  oval(head, 0, -0.033, -0.616, 0.09, 0.059, 0.07, ink, 12);
  skin(
    brush,
    [
      [0, 0, 0, 0.11, 0.113, rust],
      [0.2, 0, -0.03, 0.172, 0.19, ember],
      [0.46, 0, -0.12, 0.237, 0.255, ember],
      [0.7, 0.035, -0.16, 0.253, 0.252, gold],
      [0.89, 0.05, -0.14, 0.219, 0.216, ember],
      [0.93, 0.05, -0.129, 0.215, 0.21, milk],
      [1.1, 0.06, -0.07, 0.161, 0.158, milk],
      [1.24, 0.04, 0.004, 0.079, 0.076, milk],
      [1.38, 0, 0.14, 0, 0, milk],
    ],
    22,
  );
  skin(
    torso,
    [
      [-1.098, 0, -0.521, 0.322, 0.3, red],
      [-1.063, 0, -0.521, 0.342, 0.323, 0xec2031],
      [-0.975, 0, -0.52, 0.346, 0.335, red],
      [-0.959, 0, -0.52, 0.33, 0.314, 0x750d17],
    ],
    24,
    true,
  );
  for (const s of [-1, 1]) {
    const ear = group(head, 0.203 * s, 0.213, 0);
    ears.push(ear);
    skin(
      ear,
      [
        [-0.443, 0.088 * s, 0.027, 0, 0, soot],
        [-0.37, 0.078 * s, 0.021, 0.049, 0.035, soot],
        [-0.227, 0.056 * s, 0.01, 0.105, 0.075, rust, 0xb46656],
        [-0.073, 0.015 * s, 0, 0.152, 0.112, gold, 0xf5cdb2],
        [0, 0, 0, 0.15, 0.09, ember],
      ],
      16,
      true,
    );
    oval(head, s * 0.188, 0.062, -0.266, 0.078, 0.063, 0.061, soot, 12);
    oval(head, s * 0.188, 0.064, -0.301, 0.047, 0.048, 0.036, 0xdb8318);
    oval(head, s * 0.188, 0.063, -0.331, 0.019, 0.038, 0.013, ink);
    oval(head, s * 0.176, 0.079, -0.345, 0.011, 0.011, 0.006, 0xffffff, 6);
    skin(
      head,
      [
        [-0.38, 0.118 * s, -0.103, 0, 0, milk],
        [-0.205, 0.198 * s, -0.109, 0.098, 0.094, milk],
        [-0.05, 0.265 * s, -0.102, 0.116, 0.13, milk],
        [0.145, 0.42 * s, -0.067, 0, 0, milk],
      ],
      10,
    );
    for (const back of [false, true]) {
      const limb = group(actor, 0.183 * s, 0.817, back ? 0.469 : -0.468);
      legs.push(limb);
      const hock = back ? 0.116 : 0.018;
      skin(
        limb,
        [
          [-0.188, 0, 0, 0, 0, ember],
          [0, 0, 0, 0.129, back ? 0.235 : 0.16, ember],
          [0.22, 0, back ? -0.054 : 0.021, 0.102, back ? 0.154 : 0.127, gold],
          [0.369, 0, hock * 0.4, 0.068, 0.079, rust],
          [0.497, 0, hock, 0.059, 0.069, soot],
          [0.714, 0, 0.005, 0.048, 0.054, soot],
          [0.781, 0, -0.02, 0.041, 0.043, ink],
        ],
        10,
        true,
      );
      oval(limb, 0, -0.751, -0.05, 0.085, 0.066, 0.135, soot);
    }
    const tie = group(torso, 0.26, 1.049, -0.5);
    knots.push(tie);
    skin(
      tie,
      [
        [0, 0, 0, 0.012, 0.016, red],
        [0.12, 0.137, 0.085 * s, 0.033, 0.064, 0xe81b2a],
        [0.26, 0.16, 0.09 * s, 0.026, 0.071, red],
        [0.37, 0.19, 0.012 * s, 0.024, 0.057, red],
        [0.56, 0.21, -0.066 + 0.048 * s, 0.009, 0.079, 0xe53321],
      ],
      8,
    );
  }
  oval(torso, 0.339, 1.048, -0.5, 0.073, 0.079, 0.086, red);
  for (const [bone, { p, c, i }] of parts) {
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    geo.setAttribute("color", new T.Float32BufferAttribute(c, 3));
    geo.setIndex(i);
    geo.computeVertexNormals();
    mesh(bone, geo, coat);
  }
  actor.tick = (t, moving) => {
    const beat = t * 12;
    legs.forEach((leg, i) => {
      const phase = beat + (i === 1 || i === 2 ? PI : 0);
      leg.rotation.x = moving ? 0.57 * sin(phase) : 0;
      leg.position.y =
        0.817 +
        (moving ? 0.087 * max(0, cos(phase)) - 0.088 * sin(phase) ** 2 : 0);
    });
    torso.position.y = moving ? 0.037 * cos(2 * beat) : 0.012 * sin(3 * t);
    brush.rotation.y = 0.31 * sin(t * (moving ? 5 : 2));
    brush.rotation.x = 0.16 + 0.087 * cos(beat * 0.5);
    head.rotation.y = 0.14 * sin(2 * t);
    head.rotation.x = moving ? 0.058 * cos(2 * beat) : 0.042 * sin(4 * t);
    ears[0].rotation.z = 0.21 * Math.pow(max(0, sin(3 * t)), 15);
    ears[1].rotation.x = -0.19 * Math.pow(max(0, cos(3 * t)), 17);
    knots.forEach((tie, i) => (tie.rotation.x = 0.19 * sin(t * 9 + i)));
  };
  return actor;
}

function creature(id) {
  if (id >= 12) return localAnimal(id);
  if (!id) return journeyRanger();
  if (id === 1) {
    if (!isSoftware && typeof window !== "undefined") return ribbonFox();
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
  const raid = !runInfo && featureActive();
  const alternate = runInfo || raid;
  setup(0x25629c, 0xffdbad, 0.0047);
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
  let stage = alternate ? 0 : book.step || 0,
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
  const migration = frontierRequested && raid && sagaActive();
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
    const height = (
      5 +
      sin(0.14 * x) * 0.38 +
      cos(0.15 * z) * 0.37 +
      smooth(19, 180, d) * (b + hill + 6) +
      smooth(820, 1080, d) * 65
    );
    if (!migration) return height;
    const edge = max(abs(x+360)-60,abs(z-320)-106);
    return mix(15 + 0.045*(z-320) + 0.45*sin(.14*x) + 0.52*cos(.13*z), height, smooth(0,68,edge));
  }
  const floor = (x, z) => max(0.18, land(x, z));
  let greens = [
    0x537754, 0xbab74f, 0x76978c, 0x899968, 0x707a39, 0xcda55a, 0x51836e,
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
  // Reserve open ground for the ribbon trail and both fawn refuges.
  const clearings = [[12, -24], [27, -29], [22, -47], [39, -33], [48, -38]];
  const organic = !isSoftware && typeof window !== "undefined";
  for (let j = 0; j < 13400; j++) {
    let x = r(-1000, 1000),
      z = r(-1000, 1000),
      y = land(x, z),
      s = r(2.3, 7.8),
      area = region(x, z);
    if (
      (migration && abs(x+360)<49 && abs(z-320)<100) ||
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
    if (organic && Math.hypot(x, z + 12) < 40) continue;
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
    const treeType = organic && (list === tops || list === spires);
    const foliage = treeType
      ? woodlandMat(list === tops ? "broadleaf" : "pine")
      : undefined;
    if (treeType)
      geometry =
        list === tops ? woodlandCross(2.8, 2.5) : woodlandCross(2.5, 1.35);
    let tiles = new Map();
    for (let v of list) {
      if (organic && list === rocks && Math.hypot(v[0], v[2] + 12) < 40)
        continue;
      if (clearings.some(([x, z]) => Math.hypot(v[0] - x, v[2] - z) <
        (list === rocks ? 5 + max(v[3], v[4], v[5]) : 6))) continue;
      if (list === rocks) solidRock(v);
      if (list === wood) solidTrunk(v);
      let key =
        Math.floor(v[0] / (isSoftware ? 88 : 220)) * 100 +
        Math.floor(v[2] / (isSoftware ? 88 : 220));
      if (!tiles.has(key)) tiles.set(key, []);
      tiles.get(key).push(v);
    }
    for (let vs of tiles.values()) {
      const tile = batch(scene, geometry, vs, true, foliage);
      if (organic && list === wood) finishSurface(tile, "bark");
      if (isSoftware) trackScenery(tile, 205);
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
  for (const row of ruins) solidRock(row);
  for (const row of columns) solidTrunk(row);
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
  for (const row of houses) solidRock(row, cube);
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
  // Each pile blocks only its own trial. Burrowing is an intentional passage.
  const piles = new Map();
  function trialTick() {
    let target = trialGoal();
    trial.visible = !!target;
    const blocked = !!target && (stage === 4 || (stage === 3 && run <= 1.3));
    const key = stage * 3 + trailStep;
    if (blocked && !piles.has(key)) {
      const pile = new T.Group();
      piles.set(key, pile);
      for (const stone of stones) {
        const v = stone.position.clone().add(target);
        solidRock([v.x, v.y, v.z, ...stone.scale.toArray()], ball, pile);
      }
    }
    for (const [id, pile] of piles) pile.visible = blocked && id === key;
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
  const choir = alternate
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
    if (raid && !convoy.skill(form)) return;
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
    if (alternate) return;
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
    if (k === "KeyT" && !alternate) detour.onclick();
    if (k === "KeyC" && convoy) convoy.call();
    if (k === "KeyH") inhabit(null);
    if (k === "KeyF") align();
  };
  journal = () =>
    "<p>Click a nearby animal or its name. Walk to the gold circle in the indicated form and use its ability. Hold Shift to sprint. Fly with W and steer by looking up or down. F faces the trail. H returns you to human form.</p>" +
    (pilgrimage?.log() || "") +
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
  const hunt = alternate ? null : wardens(floor, spawn, namesOfRegions);
  const den = alternate ? null : lostCub(floor);
  const pilgrimage = runInfo ? null : redleafPilgrimage(land);
  if (raid) {
    detour.hidden = true;
    lead.textContent = "Face target";
    convoy = (sagaActive()?packSaga:glassConvoy)(floor, spawn, arch, flies, seen, () => transfer);
  } else if (runInfo) {
    lead.hidden = detour.hidden = true;
    convoy = caravan(runInfo, floor, spawn, arch, flies, abilities);
  }
  let combatView = 0;
  update = (dt) => {
    if (choir?.active) {
      choir.tick(dt);
      return;
    }
    $("h1").textContent = "Soulshift";
    let t = elapsed,
      q = raid ? null : quests[stage],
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
      const before = p.clone();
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
      slideScenery(before, p, form ? 0.54 : 0.38, flies(form) ? 0.85 : 1.8);
      p.x = clamp(p.x, -994, 994);
      p.z = clamp(p.z, -994, 994);
    }
    scene.userData.airborne = alt > 0.25 || !!transfer;
    pilgrimage?.tick(t, form, raid || !!transfer);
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
    // Raise the camera above companions to keep feet and attack rings in view.
    if (sagaActive()) {
      const framing = !transfer && !flies(form)
        ? 1 - smooth(7, 17, convoy.rivalRange) : 0;
      combatView = mix(combatView, framing, 1 - exp(-dt * 7));
      camera.y += combatView * 3.65;
      camera.addScaledVector(dir, -combatView * 1.35);
      const sightline = new T.Line3(camera,focus), centre = V(), closest = V();
      for (const b of active) {
        centre.copy(b.model.position);
        centre.y += 1.05;
        sightline.closestPointToPoint(centre,true,closest);
        const behind = (centre.x-p.x)*dir.x+(centre.z-p.z)*dir.z < -.4;
        b.model.visible = !(combatView > 0.1 && behind && centre.distanceToSquared(closest)<4.84);
        if (!b.model.visible) b.label.enabled = false;
      }
    }
    if (!transfer) shortenView(focus, camera);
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
        slideScenery(p.clone(), p, 0.54, flies(form) ? 0.85 : 1.8);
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
    sky.material.uniforms.high.value.set(0x3f859d).lerp(C(0x08144c), night);
    scene.fog.color.set(0xffce9f).lerp(C(0x555782), night);
    sky.material.uniforms.low.value.copy(scene.fog.color);
    ambient.intensity = 1.54 - night * 0.81;
    sun.intensity = 2.33 - night * 1.83;
    sun.target.position.copy(p);
    sun.target.updateMatrixWorld();
    sun.position.copy(p).add(V(26, 24, -50));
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

// Three bells preserve the rhythm the siblings used to find one another.
// Use a private stream so this grove never moves a wildlife spawn.
function redleafPilgrimage(land) {
  const grove = group(),
    rand = seeded(17023);
  const timber = [],
    stone = [],
    metal = [],
    wood = [],
    cloth = [],
    light = [],
    roof = [],
    crown = [],
    leaf = [],
    branches = [];
  const colors = [0x981e13, 0xca2712, 0xed4912, 0xff7419, 0xffae2b];
  // Sample the same triangular surface as the valley mesh. Small steps and
  // fallen leaves otherwise float above the terrain between grid vertices.
  function ground(x, z) {
    const size = 2200 / 370,
      ax = Math.floor(x / size) * size,
      az = Math.floor(z / size) * size;
    const u = (x - ax) / size,
      v = (z - az) / size;
    const b = land(ax + size, az),
      c = land(ax, az + size);
    return u + v < 1
      ? (1 - u - v) * land(ax, az) + u * b + v * c
      : (u + v - 1) * land(ax + size, az + size) + (1 - v) * b + (1 - u) * c;
  }
  const path = (z) => -0.8 * sin(z * 0.2 + 1.6) + smooth(15, 35, -z) * 8;
  woodlandFloor(grove, ground, path);
  // Software uses one tapered cylinder per branch.
  const axis = V(0, 1, 0),
    rotation = new T.Quaternion(),
    angles = new T.Euler();
  const limbs =
    !isSoftware && typeof window !== "undefined" ? woodlandLimbs() : null;
  function bough(a, b, r, c) {
    if (limbs) return limbs.grow(a, b, r, c);
    const d = b.clone().sub(a),
      m = a.clone().lerp(b, 0.5);
    rotation.setFromUnitVectors(axis, d.clone().normalize());
    angles.setFromQuaternion(rotation);
    branches.push([
      m.x,
      m.y,
      m.z,
      r,
      d.length() + 0.4 * r,
      r,
      c,
      angles.x,
      angles.y,
      angles.z,
    ]);
  }
  // Alternating trunks open up the view toward the ribbon and the fox.
  for (const [x, z, h] of [
    [-4.9, 3.1, 9.2],
    [6.6, 2.4, 10.3],
    [-8.4, -6, 11],
    [7.6, -9, 7.2],
    [-9, -16, 8],
    [10, -21, 12],
    [-4.4, -26, 8.7],
    [14, -33, 10],
    [3, -41, 9],
  ]) {
    const side = Math.sign(x),
      root = V(x, ground(x, z) - 0.24, z),
      knee = root.clone().add(V(-side * 0.42, 0.27 * h, 0.34)),
      fork = knee.clone().add(V(side * 0.65, h * 0.22, -0.16));
    solidTrunk([x, root.y + h * 0.24, z, h * 0.093, h * 0.5, h * 0.093], grove);
    bough(root, knee, h * 0.093, 0x53322a);
    bough(knee, fork, h * 0.067, 0x452d29);
    for (let k = 0; k < (isSoftware ? 3 : 8); k++) {
      const a = (tau * k) / 8;
      const rx = x + sin(a) * (1.2 + rand(1.3)),
        rz = z + cos(a) * (1.2 + rand(1.3));
      bough(
        root.clone().add(V(0, 0.9, 0)),
        V(rx, ground(rx, rz) - 0.12, rz),
        0.35,
        0x42261f,
      );
    }
    for (let j = 0; j < (isSoftware ? 4 : 9); j++) {
      const a = 2.4 * j + rand(0.35),
        spread = h * (0.13 + rand(0.28));
      const bend = fork
        .clone()
        .add(
          V(
            sin(a) * spread * 0.69,
            h * (0.1 + rand(0.18)),
            cos(a) * spread * 0.67,
          ),
        );
      const tip = bend
        .clone()
        .add(
          V(
            sin(a + 0.42) * spread * 0.64,
            h * (0.08 + rand(0.15)),
            cos(a + 0.42) * spread * 0.64,
          ),
        );
      bough(fork, bend, h * 0.043, 0x4a2b23);
      bough(bend, tip, h * 0.023, 0x5c3824);
      const radius = h * (0.17 + rand(0.084)),
        c = colors[Math.floor(rand(4))];
      crown.push([
        tip.x,
        tip.y,
        tip.z,
        radius,
        radius * 0.42,
        radius * 0.9,
        c,
        0.2,
        a,
        0.1,
      ]);
      if (isSoftware) continue;
      for (let m = 0; m < 5; m++) {
        const q = m * 2.4 + rand(0.5),
          t = tip
            .clone()
            .add(
              V(
                sin(q) * radius * 0.86,
                (rand(1) - 0.52) * radius * 0.62,
                cos(q) * radius * 0.84,
              ),
            );
        bough(bend, t, h * 0.009, 0x5e3527);
        crown.push([
          t.x,
          t.y,
          t.z,
          0.46 * radius,
          0.21 * radius,
          0.51 * radius,
          c,
          0.35,
          q,
          0.18,
        ]);
        for (let n = 0; n < 33; n++) {
          const b = rand(tau),
            s = 0.19 + rand(0.31),
            l = radius * (0.3 + rand(0.37));
          leaf.push([
            t.x + l * sin(b),
            t.y + radius * (rand(0.68) - 0.42),
            t.z + l * cos(b),
            s,
            s,
            s,
            colors[Math.floor(rand(5))],
            rand(1.4) - 0.7,
            b,
            rand(1.5) - 0.75,
          ]);
        }
      }
    }
  }
  // Uneven thresholds, slate caps, brass bindings and tasseled ropes.
  // A single set of shaped timbers is shared by the three thresholds.
  // Profiles use metres relative to the top of the column.
  const gateCentres = [],
    lanterns = [],
    tiles = [],
    gilding = [],
    pendants = [],
    strands = [];
  const brass = 0xefab4b,
    ink = 0x24242d;
  function carveThreshold(x, y, z) {
    gateCentres.push([x, y, z, 1, 1, 1, 0xffffff]);
    // Rounded tile ends, rafters and brass nail heads follow the roof sweep.
    for (let j = -23; j <= 23; j++) {
      const u = j / 23,
        h = y + 0.485 + 0.66 * u ** 4,
        slope = Math.atan(0.528 * u ** 3);
      tiles.push([
        x + 5 * u,
        h,
        z,
        0.099,
        1.49,
        0.104,
        j % 3 === 0 ? 0x434653 : 0x30303b,
        PI / 2,
        slope,
      ]);
      for (const s of [-1, 1]) {
        gilding.push([
          x + 5 * u,
          h,
          z + s * 0.75,
          0.062,
          0.062,
          0.022,
          j % 3 === 0 ? brass : 0x947048,
        ]);
        wood.push([
          x + 5 * u,
          h - 0.205,
          z + s * 0.53,
          0.093,
          0.107,
          0.36,
          0x82321c,
          0,
          0,
          slope,
        ]);
      }
    }
    // Both faces carry an inset five-petal plum crest.
    for (const s of [-1, 1]) {
      for (const w of [-1, 1]) {
        wood.push([
          x + w * 0.375,
          y - 0.405,
          z + s * 0.22,
          0.038,
          1.02,
          0.064,
          brass,
        ]);
        wood.push([
          x,
          y - 0.405 + w * 0.49,
          z + s * 0.22,
          0.77,
          0.044,
          0.066,
          brass,
        ]);
      }
      for (let j = 0; j < 5; j++) {
        const a = (tau * j) / 5;
        gilding.push([
          x + 0.156 * sin(a),
          y - 0.41 + 0.156 * cos(a),
          z + s * 0.25,
          0.094,
          0.148,
          0.029,
          0xf7bf62,
          0,
          0,
          -a,
        ]);
      }
      gilding.push([x, y - 0.41, z + s * 0.28, 0.069, 0.069, 0.042, 0xd88929]);
    }
    // A braided straw shimenawa carries folded paper and brushes.
    for (let j = -5; j <= 5; j++) {
      const u = j / 5,
        h = y - 1.63 + 0.52 * u * u;
      if (j % 2 !== 0) {
        pendants.push([x + u * 3.1, h - 0.02, z + 0.25, 1, 1, 1, 0xc68737]);
        metal.push([
          x + u * 3.1,
          h - 0.11,
          z + 0.25,
          0.083,
          0.067,
          0.083,
          brass,
        ]);
      } else {
        for (let k = 0; k < 4; k++)
          cloth.push([
            x + u * 3.1 + (k % 2) * 0.048,
            h - 0.13 - k * 0.116,
            z + 0.26 + 0.024 * k,
            0.127,
            0.162,
            0.012,
            0xfff5dc,
            0.14,
            0,
            k % 2 ? -0.52 : 0.52,
          ]);
      }
    }
  }
  function carveLantern(x, y, z) {
    lanterns.push([x, y, z, 1, 1, 1, 0xd5ccbb]);
    for (let s of [-1, 1]) {
      for (let k = -1; k <= 1; k++) {
        wood.push([
          x + k * 0.137,
          y + 1.69,
          z + s * 0.28,
          0.022,
          0.59,
          0.026,
          0x683623,
        ]);
        wood.push([
          x + s * 0.28,
          y + 1.69,
          z + k * 0.137,
          0.026,
          0.59,
          0.022,
          0x683623,
        ]);
        wood.push([
          x,
          y + 1.69 + k * 0.155,
          z + s * 0.283,
          0.58,
          0.024,
          0.022,
          0x854a27,
        ]);
        wood.push([
          x + s * 0.283,
          y + 1.69 + k * 0.155,
          z,
          0.022,
          0.024,
          0.58,
          0x854a27,
        ]);
      }
    }
    for (let k = 0; k < 8; k++) {
      const a = (k * PI) / 4;
      gilding.push([
        x + 0.235 * sin(a),
        y + 0.79,
        z + 0.235 * cos(a),
        0.075,
        0.199,
        0.046,
        0xb38151,
        0,
        a,
      ]);
    }
    gilding.push([x, y + 2.63, z, 0.105, 0.148, 0.105, brass]);
  }
  function finishGates() {
    const material = () => new T.MeshStandardMaterial({ side: T.DoubleSide });
    // Turn the stone plinth, lotus cap and flared roof in one profile.
    function turn(rows, n = 16) {
      return new T.LatheGeometry(
        rows.map(([r, h]) => new T.Vector2(r, h)),
        n,
      );
    }
    const post = turn(
      [
        [0.62, -0.41],
        [0.62, 0.16],
        [0.58, 0.22],
        [0.48, 0.22],
        [0.47, 0.31],
        [0.37, 0.39],
        [0.32, 0.5],
        [0.26, 0.54],
        [0.237, 0.58],
        [0.229, 1.06],
        [0.3, 1.08],
        [0.32, 1.15],
        [0.44, 1.23],
        [0.545, 1.26],
        [0.54, 1.37],
        [0.37, 1.41],
        [0, 1.41],
      ],
      12,
    );
    finishSurface(
      batch(grove, post, lanterns, true, material()),
      "limestone",
      2,
      1.4,
    );
    const hood = turn(
      [
        [0, 1.99],
        [0.42, 1.99],
        [0.49, 2.053],
        [0.706, 2.06],
        [0.77, 2.135],
        [0.77, 2.19],
        [0.67, 2.15],
        [0.51, 2.169],
        [0.33, 2.28],
        [0.19, 2.47],
        [0.215, 2.512],
        [0.14, 2.55],
        [0, 2.55],
      ],
      8,
    );
    const hoodMat = material();
    hoodMat.color.set(0x465456);
    finishSurface(batch(grove, hood, lanterns, true, hoodMat), "slate", 3, 1);
    const tuft = turn(
      [
        [0, 0],
        [0.068, -0.022],
        [0.085, -0.074],
        [0.063, -0.151],
        [0.116, -0.39],
        [0.164, -0.54],
        [0.04, -0.51],
      ],
      16,
    );
    finishSurface(
      batch(grove, tuft, pendants, false, material()),
      "cloth",
      2,
      1,
    );
    batch(
      grove,
      new T.SphereGeometry(1, 6, 4),
      gilding,
      false,
      new T.MeshStandardMaterial({ metalness: 0.38, roughness: 0.31 }),
    );
    finishSurface(
      batch(
        grove,
        new T.CylinderGeometry(1, 1, 1, 10),
        tiles,
        true,
        material(),
      ),
      "slate",
    );
    // Profiled eave with a dark ridge, gold reveal and curved red fascia.
    const section = [
      [-0.5, -0.27, 0x852813],
      [0.5, -0.27, 0xc43916],
      [0.53, -0.16, 0xb43717],
      [0.56, -0.15, brass],
      [0.58, -0.122, brass],
      [0.73, -0.118, ink],
      [0.73, 0.012, 0x454551],
      [0, 0.255, ink],
      [-0.73, 0.012, ink],
      [-0.73, -0.118, ink],
      [-0.58, -0.122, brass],
      [-0.56, -0.15, brass],
      [-0.53, -0.16, 0xb43717],
      [-0.5, -0.27, 0x852813],
    ];
    const vertices = [],
      tints = [],
      uv = [],
      idx = [];
    for (let j = 0; j <= 48; j++) {
      const u = j / 24 - 1;
      for (let k = 0; k < section.length; k++) {
        const [depth, height, color] = section[k],
          p = vertices.length / 3;
        vertices.push(5.115 * u, 0.485 + 0.66 * u ** 4 + height, depth);
        tints.push(...C(color).toArray());
        uv.push(j / 12, k * 0.17);
        if (k && j) {
          const q = p - section.length;
          idx.push(q - 1, q, p, q - 1, p, p - 1);
        }
      }
    }
    const eave = new T.BufferGeometry();
    eave.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    eave.setAttribute("color", new T.Float32BufferAttribute(tints, 3));
    eave.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    eave.setIndex(idx);
    eave.computeVertexNormals();
    finishSurface(
      batch(
        grove,
        eave,
        gateCentres,
        true,
        new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide }),
      ),
      "wood",
    );
    for (let j = 0; j < 3; j++) {
      const curve = new T.CatmullRomCurve3(
        seq(107, (k) => {
          const u = k / 53 - 1,
            a = u * 33 + (tau * j) / 3;
          return V(
            3.35 * u,
            -1.63 + 0.52 * u * u + 0.041 * sin(a),
            0.25 + 0.041 * cos(a),
          );
        }),
      );
      strands.push(
        ...gateCentres.map(([x, y, z]) => [
          x,
          y,
          z,
          1,
          1,
          1,
          [0xba7b36, 0xe8b760, 0xdca048][j],
        ]),
      );
      finishSurface(
        batch(
          grove,
          new T.TubeGeometry(curve, 110, 0.043, 5, false),
          strands,
          false,
          material(),
        ),
        "cloth",
        10,
        1,
      );
      strands.length = 0;
    }
  }
  const gates = [
    [0, -1.9, 1],
    [path(-18), -18, -1],
    [path(-30), -30, 1],
  ];
  const bells = [];
  for (let i = 0; i < gates.length; i++) {
    const [x, z, side] = gates[i],
      y = ground(x, z),
      lintel = y + 4.85;
    for (const s of [-1, 1]) {
      const u = x + s * 3.54;
      solidTrunk([u, y + 2.3, z, 0.47, 6.25, 0.47], grove);
      timber.push([u, y + 2.3, z, 0.29, 6.25, 0.29, 0xac2c17, 0, 0, s * 0.041]);
      for (const [l, r, h, c] of [
        [0.18, 0.51, 0.96, 0x333338],
        [0.76, 0.38, 0.26, 0x483738],
        [4.05, 0.36, 0.38, 0x3f2523],
        [4.63, 0.46, 0.18, 0x271e21],
      ]) {
        timber.push([u - s * (l - 2.3) * 0.041, y + l, z, r, h, r, c]);
        metal.push([
          u - s * (l - 2.3) * 0.041,
          y + l + h * 0.5,
          z,
          r + 0.015,
          0.073,
          r + 0.015,
          0xffbf69,
        ]);
      }
      wood.push(
        [u, lintel - 0.08, z, 1.09, 0.21, 1.52, 0x702011],
        [u, lintel - 0.27, z, 0.78, 0.19, 1.15, 0xb14119],
      );
      for (let j = 0; j < 3; j++)
        wood.push([
          u,
          lintel - 0.43 - j * 0.125,
          z,
          0.69 - j * 0.11,
          0.135,
          0.89 - j * 0.15,
          0x5f2c1f,
        ]);
      const lx = x + s * 4.85,
        ly = ground(lx, z + 0.6);
      if (limbs) carveLantern(lx, ly, z + 0.6);
      else
        stone.push(
          [lx, ly + 0.22, z + 0.6, 0.88, 0.59, 0.88, 0x756958],
          [lx, ly + 0.88, z + 0.6, 0.43, 0.98, 0.43, 0x8e7a66],
          [lx, ly + 1.32, z + 0.6, 0.96, 0.19, 0.96, 0x56505a],
        );
      light.push([lx, ly + 1.69, z + 0.6, 0.53, 0.6, 0.53, 0xffb35d]);
      for (const dx of [-0.31, 0.31])
        for (const dz of [-0.31, 0.31])
          wood.push([
            lx + dx,
            ly + 1.69,
            z + 0.6 + dz,
            0.074,
            0.65,
            0.074,
            0x502918,
          ]);
      if (!limbs)
        for (let j = 0; j < 4; j++)
          roof.push([
            lx,
            ly + 2.06 + j * 0.1,
            z + 0.6,
            1.16 - 0.22 * j,
            0.11,
            1.16 - 0.22 * j,
            0x3b4147,
          ]);
      metal.push([lx, ly + 2.51, z + 0.6, 0.135, 0.17, 0.135, 0xca914b]);
    }
    wood.push(
      [x, lintel - 0.86, z, 8.73, 0.26, 0.27, 0xb9330d],
      [x, lintel + 0.09, z, 9.45, 0.44, 0.64, 0x9b2b14],
      [x, lintel - 0.42, z, 0.76, 1.02, 0.39, 0x35222a],
    );
    if (limbs) carveThreshold(x, lintel, z);
    else {
      for (let n = -10; n <= 10; n++) {
        const q = n * 0.485,
          h = 0.35 + 0.53 * (n / 10) ** 4,
          roll = 0.43 * (n / 10) ** 3;
        roof.push([
          x + q,
          lintel + h + 0.14,
          z,
          0.56,
          0.28,
          1.11,
          0x242934,
          0,
          0,
          roll,
        ]);
        wood.push([
          x + q,
          lintel + h - 0.046,
          z,
          0.56,
          0.13,
          0.96,
          0x78251e,
          0,
          0,
          roll,
        ]);
        if (!isSoftware)
          metal.push([
            x + q,
            lintel + h + 0.15,
            z + 0.56,
            0.05,
            0.095,
            0.045,
            0xe5a656,
          ]);
      }
      for (let n = -10; n <= 10; n++) {
        const u = n * 0.31,
          h = lintel - 1.63 + 0.52 * (n / 10) ** 2;
        wood.push([
          x + u,
          h,
          z + 0.25,
          0.34,
          0.064,
          0.064,
          0xffc778,
          0,
          0,
          (0.32 * n) / 10,
        ]);
        if (n % 2 === 0) {
          cloth.push([
            x + u,
            h - 0.24,
            z + 0.25,
            0.11,
            0.46,
            0.02,
            n % 4 === 0 ? 0xffebbf : 0xbd3220,
            0.19,
            0,
            0.1 * sin(n),
          ]);
        }
      }
    }
    const bx = x + side * 2.39;
    wood.push([bx, y + 3.12, z + 0.4, 0.06, 1.66, 0.06, 0xe1a46e]);
    // showTargets aims at two metres above a bell station's origin.
    const station = group(grove, bx, y + 0.18, z + 0.4);
    const bell = group(station, 0, 2.47, 0);
    const bellMetal = new T.MeshStandardMaterial({
      color: 0xd49447,
      metalness: 0.52,
      roughness: 0.34,
    });
    if (limbs) {
      const rim = [
        [0.005, 0.136],
        [0.071, 0.131],
        [0.082, 0.048],
        [0.149, 0.021],
        [0.261, -0.041],
        [0.287, -0.092],
        [0.309, -0.108],
        [0.309, -0.14],
        [0.283, -0.159],
        [0.302, -0.343],
        [0.341, -0.37],
        [0.34, -0.409],
        [0.322, -0.413],
        [0.39, -0.513],
        [0.445, -0.538],
        [0.448, -0.589],
        [0.405, -0.612],
        [0.355, -0.563],
        [0.241, -0.323],
        [0.201, -0.105],
        [0.005, -0.063],
      ];
      const casting = new T.LatheGeometry(
        rim.map(([r, h]) => new T.Vector2(r, h)),
        32,
      );
      finishSurface(mesh(bell, casting, bellMetal), "bronze", 2, 1);
      const pegs = seq(32, (k) => {
        const theta = (k * PI) / 8;
        return [
          0.298 * sin(theta),
          k < 16 ? -0.217 : -0.287,
          0.298 * cos(theta),
          0.026,
          0.026,
          0.026,
          0xfed476,
        ];
      });
      batch(bell, new T.IcosahedronGeometry(1, 0), pegs, false);
    } else {
      mesh(
        bell,
        new T.CylinderGeometry(0.17, 0.41, 0.63, isSoftware ? 6 : 18),
        bellMetal,
        0,
        -0.23,
        0,
      );
      mesh(bell, rod, bellMetal, 0, -0.55, 0, 0.45, 0.095, 0.45);
    }
    const soul = mesh(
      bell,
      ball,
      new T.MeshBasicMaterial({ color: 0xffcf80 }),
      0,
      -0.72,
      0,
      0.155,
    );
    const sash = box(bell, 0xd72c1c, 0, -1.07, 0, 0.15, 0.61, 0.048);
    bells.push({ station, bell, soul, sash });
  }

  for (let i = 0; i < (isSoftware ? 26 : 68); i++) {
    const z = 6 - i * (isSoftware ? 1.52 : 0.7),
      center = path(z);
    const x = center + rand(0.33) - 0.165;
    const yaw = 0.22 * cos(z * 0.2) + rand(0.19);
    const n = isSoftware ? 1 : 2 + (i % 2);
    for (let j = 0; j < n; j++) {
      const sx = x + ((j + 0.5) / n - 0.5) * 2.37;
      stone.push([
        sx,
        ground(sx, z) - 0.105,
        z + rand(0.07),
        2.26 / n,
        0.25,
        isSoftware ? 1.42 : 0.64,
        [0x99917b, 0x807975, 0x75766a, 0x666251][(j + i) % 4],
        0,
        yaw * 0.47,
        rand(0.06) - 0.03,
      ]);
    }
  }
  finishSurface(batch(grove, rod, timber), "wood", 2, 3);
  finishSurface(batch(grove, cube, wood), "wood", 2, 1);
  if (limbs) finishGates();
  else finishSurface(batch(grove, cube, roof), "slate", 1, 1);
  finishSurface(batch(grove, rod, metal), "bronze", 2, 1);
  finishSurface(batch(grove, cube, stone, false), "slate", 1, 1);
  finishSurface(batch(grove, cube, cloth, false), "cloth", 1, 1);
  if (limbs) limbs.plant(grove);
  else
    finishSurface(
      batch(
        grove,
        new T.CylinderGeometry(0.58, 1, 1, isSoftware ? 4 : 7),
        branches,
      ),
      "wood",
      2,
      2,
    );
  const fire = batch(grove, cube, light, false, new T.MeshBasicMaterial());
  fire.material.color.multiplyScalar(3.5);
  if (limbs) {
    // Reuse the two closest lamps. Keeping a fixed light count avoids
    // recompiling all the materials when the traveller passes a gate.
    const wicks = light.slice(0, 2).map(() => {
      const point = new T.PointLight(0xff9139, 19, 7.6);
      scene.add(point);
      return point;
    });
    grove.userData.lightPath = () => {
      for (let k = 0; k < wicks.length; k++) {
        let nearest = Infinity;
        for (let i = k; i < light.length; i += 2) {
          const [x, y, z] = light[i],
            d = (x - p.x) ** 2 + (z - p.z) ** 2;
          if (d < nearest) {
            nearest = d;
            wicks[k].position.set(x, y, z);
          }
        }
        wicks[k].intensity =
          (29 + 2 * sin(time * 4 + k) + sin(time * 7)) *
          (1 - smooth(180, 490, nearest));
      }
    };
    grove.name = "Lantern walk";
    grove.userData.lightPath();
  }
  if (limbs) {
    for (const tuft of leaf) {
      tuft[3] *= 3.1;
      tuft[4] *= 2.7;
    }
    woodlandCrowns(grove, crown, leaf);
  } else
    batch(
      grove,
      ball,
      crown,
      true,
      new T.MeshLambertMaterial({ flatShading: true }),
    );
  let shower;
  if (!isSoftware) {
    // Fold five lobes around each stem for the falling and fallen leaves.
    const maple = new T.BufferGeometry(),
      coords = [];
    for (let i = -2; i <= 2; i++) {
      const a = i * 0.75,
        l = 0.63 - abs(i) * 0.11;
      const point = (q, r, h) => [sin(q) * r, h, cos(q) * r];
      coords.push(
        0,
        0,
        -0.23,
        ...point(a - 0.49, l * 0.55, 0.07),
        ...point(a, l, 0.01),
        0,
        0,
        -0.23,
        ...point(a, l, 0.01),
        ...point(a + 0.49, l * 0.55, 0.07),
      );
    }
    maple.setAttribute("position", new T.Float32BufferAttribute(coords, 3));
    maple.computeVertexNormals();
    if (!limbs)
      groundCover(
        grove,
        maple,
        leaf,
        new T.MeshLambertMaterial({ side: T.DoubleSide }),
        45,
      );
    const litter = [];
    for (let j = 0; j < 1730; j++) {
      const z = 6 - rand(40),
        x = path(z) + (rand(2) - 1) * 5;
      const l = 0.086 + rand(0.19);
      litter.push([
        x,
        ground(x, z) + (abs(x - path(z)) < 1.27 ? 0.06 : 0.025),
        z,
        l,
        l,
        l,
        colors[j % 5],
        rand(0.23),
        rand(tau),
        rand(0.24),
      ]);
    }
    groundCover(
      grove,
      maple,
      litter,
      new T.MeshLambertMaterial({ side: T.DoubleSide }),
      24,
    );
    const fall = new T.MeshLambertMaterial({
      side: T.DoubleSide,
      emissive: 0x692212,
    });
    fall.onBeforeCompile = (s) => {
      s.uniforms.season = wind;
      s.vertexShader =
        "uniform float season;\n" +
        s.vertexShader.replace(
          "#include <begin_vertex>",
          `
      #include <begin_vertex>
      vec3 root=instanceMatrix[3].xyz;
      float drift=season*(.7+.4*fract(root.x)) + root.y;
      float h=mod(drift,6.);
      float a=2.*drift+root.x;
      transformed*=smoothstep(0.,.4,h)*(1.-smoothstep(5.55,6.,h));
      transformed.xy=mat2(cos(a),sin(a),-sin(a),cos(a))*transformed.xy;
      transformed+=vec3(.69*sin(a*.72)+.34*h,6.-h,.35*cos(a)) / instanceMatrix[0][0];`,
        );
    };
    const drift = [];
    for (let j = 0; j < 186; j++) {
      const x = rand(20) - 10,
        z = 5 - rand(31),
        s = 0.076 + rand(0.125);
      drift.push([x, ground(x, z) + rand(0.6), z, s, s, s, colors[j % 5]]);
    }
    shower = batch(grove, maple, drift, false, fall);
    shower.computeBoundingSphere();
    shower.boundingSphere.radius += 8;
  }
  const lines = [
    "When we were small, I rang this bell to tell her I was lost.",
    "She answered from the old gate. Two notes meant stay where you are.",
    "The stag knew both notes. It always led us home.",
  ];
  const names = [
    "Ring the first bell",
    "Ring the second bell",
    "Ring the third bell",
  ];
  const needs = [
    "Return to human form to pull this cord.",
    "Only a fox can hear this bell.",
    "Touch the last bell with a stag’s antlers.",
  ];
  const pitches = [19, 26, 31];
  let current = 0,
    blocked = false;
  const played = (i) => !!(book.gateSong & (1 << i));
  const last = [-20, -20, -20];
  let lightState = -1;
  for (const [i, { station }] of bells.entries()) {
    const label = tag(
      station,
      names[i],
      () => {
        if (film || blocked) return;
        if (p.distanceTo(station.position) > 8)
          return tell("Move closer to the bell.");
        if (!played(i) && current !== i) return tell(needs[i]);
        last[i] = elapsed;
        note(pitches[i], 4);
        note(pitches[i] + 12, 1.4);
        if (played(i)) return;
        book.gateSong = (book.gateSong || 0) | (1 << i);
        const done = book.gateSong === 7;
        if (done) book.hunt.amber += 2;
        save();
        if (done) {
          shot(
            "The way home",
            "Two notes drift back from the mountains. She heard me. Two amber beads fall from the cord.",
            station.position.clone().add(V(0, 2, 0)),
            5,
            3,
          );
        } else tell(lines[i]);
      },
      2.95,
      18,
    );
    label.el.className = "tag bell";
    label.enabled = false;
    bells[i].label = label;
  }
  return {
    log: () =>
      "<h3>The way home</h3><p>Follow the stone path through three red gates. Ring the bells as a human, a fox and a stag. The last note releases two amber beads.</p>" +
      lines.map((line, i) => (played(i) ? "<p>" + line + "</p>" : "")).join(""),
    tick(t, id, busy) {
      current = id;
      blocked = busy;
      grove.visible = Math.hypot(p.x, p.z + 13) < (isSoftware ? 90 : 260);
      if (shower) shower.visible = graphics.level < 2;
      if (lightState !== (book.gateSong || 0)) {
        lightState = book.gateSong || 0;
        for (let i = 0; i < 6; i++)
          fire.setColorAt(i, C(played(i >> 1) ? 0x61ffce : 0xffb35d));
        fire.instanceColor.needsUpdate = true;
        bells.forEach(({ label }, i) => {
          label.el.textContent = played(i) ? "Play the note" : names[i];
        });
      }
      for (const [i, { station, bell, sash, soul, label }] of bells.entries()) {
        label.enabled = !busy && p.distanceTo(station.position) < 9;

        const age = t - last[i];
        bell.rotation.z =
          0.045 * sin(t * 1.8 + i) + 0.72 * sin(age * 8) * exp(-age * 1.65);
        sash.rotation.x = 0.23 * sin(t * 3 + i);
        soul.material.color
          .set(played(i) ? 0x6effdd : 0xffbc53)
          .multiplyScalar(2 + exp(-age) * 6);
      }
    },
  };
}
