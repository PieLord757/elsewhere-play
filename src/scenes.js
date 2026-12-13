// Standalone prologue sets. The live world stays in memory so a replay cannot move the player.
const prologues = [
  [
    "The first warning came in a paper boat.",
    "The ink was still wet. I knew my own handwriting.",
    "“Open the river before they build the city.”",
  ],
  [
    "At midnight the last ferry missed its turn.",
    "Five transmitters went quiet, one after another.",
    "Then a child broke the silence. “Can anybody hear us?”",
  ],
  [
    "My sister tied her red ribbon to my wrist before she left.",
    "By sunrise, the knot had come undone.",
    "A fox stepped out of the trees. It was wearing her ribbon.",
  ],
  [
    "Grandfather made a tiny winter for every year he was away.",
    "On the last night, a star fell out of the smallest globe.",
    "His note said, “Build it a home before you bring it back.”",
  ],
  [
    "My brother held the gate. I ran for the boat.",
    "The bell rang once. Then I was back where I started.",
    "This time I saw myself running. I knew how to get him out.",
  ],
];
function prologueSet(i) {
  const set = new T.Scene(),
    warm = 0xffce77,
    ink = 0x191834;
  const detailed = !isSoftware && typeof window !== "undefined";
  function stageWater(col, y) {
    // The stage owns its own time and never replaces the playable river mirror.
    const mat = lakeMaterial(col, false);
    mat.uniforms.clock = { value: 0 };
    mat.uniforms.fogLight.value = set.fog.color;
    mat.uniforms.lightVector.value = key.position;
    const sea = mesh(set, new T.PlaneGeometry(180, 180), mat, 0, y, 0);
    sea.rotation.x = -PI / 2;
    sea.castShadow = false;
    return sea;
  }
  let sea;
  const horizon = [0xcd6c50, 0x100e2f, 0xd48a68, 0x302443, 0x191940][i];
  set.fog = new T.FogExp2(horizon, [0.034, 0.007, 0.039, 0.05, 0.024][i]);
  set.background = C(horizon);
  const key = new T.DirectionalLight(0xffdb97, 2.5);
  key.position.set(-3, 7, 4);
  set.add(key, new T.HemisphereLight(0xcbeaff, 0xb1656a, 1.17));
  function lamp(x, y, z, c, power) {
    const o = new T.PointLight(c, power, 18);
    o.position.set(x, y, z);
    set.add(o);
    return o;
  }
  if (detailed && i !== 1) {
    key.castShadow = true;
    key.position.set(-5, 8, -5);
    key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, {
      left: -14,
      right: 14,
      bottom: -14,
      top: 14,
      near: 0.15,
      far: 40,
    });
    key.shadow.camera.updateProjectionMatrix();
    key.shadow.normalBias = 0.018;
    key.shadow.bias = -0.0003;
  }
  const flicker = lamp(-2, 3, 1, warm, 28);
  const rand = seeded(i + 593);
  const specks = seq(800, () => [
    rand(34) - 17,
    rand(22) - 3,
    rand(36) - 25,
    0.019,
    0.019,
    0.019,
    i === 3 ? 0xb6efff : warm,
  ]);
  const dust = batch(set, ball, specks, false, new T.MeshBasicMaterial());
  const add = (o, x, y, z) => {
    set.add(o);
    o.position.set(x, y, z);
    return o;
  };
  const disc = mesh(
    set,
    round,
    i === 4 ? 0x98eaff : 0xffdf91,
    -6,
    8,
    -24,
    4,
    4,
    4,
    true,
  );
  let animate;
  if (i === 0) {
    const tide = box(set, 0x307780, 0, -0.6, 0, 80, 1, 80);
    const ripples = batch(
      set,
      cube,
      seq(490, () => [
        rand(32) - 16,
        0,
        rand(27) - 18,
        0.13 + rand(2),
        0.012,
        0.045,
        rand() < 0.25 ? 0xffcc83 : 0x70bdb9,
      ]),
      false,
      new T.MeshBasicMaterial(),
    );
    if (detailed) {
      tide.visible = ripples.visible = false;
      sea = stageWater(0x397e8d, 0);
    }
    const town = group(set);
    for (let j = -6; j <= 6; j++) {
      let h = 2 + rand(6),
        x = j * 2.2;
      finishSurface(
        box(town, 0xeab688, x, h / 2, -10, 2, h, 3),
        "limestone",
        1,
        h / 2,
      );
      if (detailed) {
        finishSurface(
          box(town, 0xa76542, x, h, -10, 2.15, 0.22, 3.14),
          "wood",
          3,
          1,
        );
        for (const side of [-1, 1])
          for (let k = 0; k < 3; k++)
            box(
              town,
              0x34646a,
              x + side * 0.31,
              h - 1 - k * 1.5,
              -8.45,
              0.18,
              0.78,
              0.09,
            );
      }
      mesh(town, cone, 0x186a74, x, h + 1, -10, 1.57, 2.42, 1.6);
      for (let n = 0; n < 3; n++)
        box(town, warm, x, h - 1 - n * 1.5, -8.47, 0.38, 0.73, 0.1, true);
    }
    let clock = group(set, 0, 5, -6);
    mesh(clock, rod, 0x563533, 0, 0, 0, 2.1, 0.55, 2.1).rotation.x = PI * 0.5;
    ring(clock, 0, 0, 0.36, 2, warm);
    for (let j = 0; j < 12; j++)
      box(
        clock,
        warm,
        1.78 * sin((j * PI) / 6),
        1.78 * cos((j * PI) / 6),
        0.37,
        0.048,
        0.22,
        0.045,
        true,
      ).rotation.z = (-j * PI) / 6;
    for (let s of [-1, 1])
      mesh(set, rod, 0x883f2b, s * 1.15, 1, -6, 0.25, 5, 0.25);
    if (detailed) {
      for (const sign of [-1, 1]) {
        const x = sign * 1.78;
        finishSurface(
          box(clock, 0xa57052, x, -2.12, -0.69, 0.69, 8.45, 1.3),
          "limestone",
          0.5,
          3,
        );
        for (const y of [-2.34, -2.12, 1.59, 1.96])
          finishSurface(
            box(clock, 0x986133, x, y, -0.69, 0.94, 0.18, 1.52),
            "bronze",
          );
      }
      finishSurface(
        box(clock, 0xd79c65, 0, 1.99, -0.63, 4.7, 0.4, 1.6),
        "limestone",
        2,
        1,
      );
      const cap = mesh(
        clock,
        new T.SphereGeometry(1, 48, 16, 0, tau, 0, PI / 2),
        0x31767c,
        0,
        2.17,
        -0.67,
        2.14,
        1.46,
        0.82,
      );
      finishSurface(cap, "bronze", 5, 1);

      for (let k = 0; k < 60; k++) {
        const a = (k * tau) / 60;
        box(
          clock,
          0xe9b754,
          1.54 * sin(a),
          1.54 * cos(a),
          0.34,
          0.037,
          k % 5 === 0 ? 0.29 : 0.115,
          0.06,
        ).rotation.z = -a;
      }
      for (const radius of [1.37, 1.65, 2.07]) {
        const hoop = annulus(clock, radius, 0, 0.038, 0xffcd73);
        hoop.rotation.x = 0;
        hoop.position.z = 0.32;
      }
      mesh(clock, round, 0xf2ab42, 0, 0, 0.51, 0.174);
    }
    const needle = group(clock);
    box(needle, warm, 0, 0.8, 0.45, 0.12, 1.75, 0.1, true);
    const boat = group(set);
    for (let s of [-1, 1]) {
      const side = box(boat, 0xffedc9, 0, 0.23, 0.25 * s, 2, 0.53, 0.033);
      side.rotation.x = s * 0.5;
      mesh(
        boat,
        cone,
        0xffd69f,
        s * 0.34,
        0.48,
        0,
        0.59,
        0.98,
        0.18,
      ).rotation.z = -s * 0.3;
    }
    const seal = mesh(boat, round, 0xce321f, 0, 0.29, 0.33, 0.16, 0.16, 0.05);
    animate = (t, n, u) => {
      const y = smooth(7, 16, t) * 2.8 + 0.04 * sin(t * 3);
      if (sea) sea.position.y = y;
      tide.position.y = y - 0.52;
      ripples.position.y = y;
      ripples.position.x = sin(t * 0.65);
      boat.position.set(
        mix(-3, 1, smooth(0, 12, t)),
        y + 0.06,
        -3 + 4 * smooth(0, 11, t),
      );
      boat.rotation.set(
        0.1 * sin(t * 2),
        0.3 * sin(t * 0.73),
        0.08 * cos(t * 2.4),
      );
      seal.rotation.z = t;
      needle.rotation.z = -t * 0.75;
      const b = boat.position;
      if (!n)
        return [
          [8 - u * 5, 7 - u * 4, 10],
          [0, 2, -5],
        ];
      if (n === 1)
        return [
          [b.x + 1.9 - u * 2, b.y + 1.1, b.z + 2.3],
          [b.x, b.y + 0.38, b.z],
        ];
      return [
        [-3 + u * 5, 2 + y * 0.7, 5],
        [0, 4, -6],
      ];
    };
  } else if (i === 1) {
    disc.visible = false;
    let globe = group(set, 0, -18, -24);
    planetSurface(globe, 21, 0xcb5439);
    for (let j = 0; j < 6; j++)
      ring(globe, 0, 0, 0, 26 + j * 0.87, 0xe8ac7d).rotation.x = 1.31;
    globe.rotation.z = 0.28;
    const lights = [];
    for (let j = 0; j < 5; j++) {
      const tower = group(set, (j - 2) * 4, 0, -9 + abs(j - 2) * 1.2);
      mesh(tower, rod, 0x5c7296, 0, -1, 0, 0.14, 5, 0.14);
      ring(tower, 0, 1, 0, 0.78, 0xa7dcff);
      lights.push(mesh(tower, round, 0x85faff, 0, 1, 0, 0.5, 0.5, 0.5, true));
    }
    let pod = group(set);
    if (detailed) ferryHull(pod, 0x23486e);
    else {
      mesh(pod, round, 0xe8e4ca, 0, 0, 0, 1.48, 0.74, 0.75);
      for (let s of [-1, 1]) {
        box(pod, 0x294b72, 0, 0.13, s * 1.5, 1.7, 0.1, 2.6);
        for (let j = 0; j < 6; j++)
          box(
            pod,
            0x8fdfff,
            -0.8 + j * 0.31,
            0.21,
            s * 1.5,
            0.03,
            0.02,
            2.45,
            true,
          );
      }
      mesh(pod, round, 0x8cfdff, -1.29, 0, 0, 0.35, 0.46, 0.46, true);
    }
    const pulse = ring(pod, 0, 0, 0, 1, 0x8cffff);
    animate = (t, n, u) => {
      pod.position.set(-5 + 9 * smooth(0, 16, t), 3 + 0.7 * sin(t), 1);
      pod.rotation.z = -0.18 + 0.18 * sin(t);
      lights.forEach(
        (l, j) => (l.visible = t < 5.6 + j * 0.92 || (t > 13 && j === 2)),
      );
      pulse.visible = n === 2;
      pulse.scale.setScalar(0.5 + ((t * 2) % 5));
      if (!n)
        return [
          [3, 9 - u * 4, 14],
          [0, 2, -8],
        ];
      if (n === 1)
        return [
          [-5 + u * 10, 2, 1],
          [0, 0.5, -9],
        ];
      return [
        [pod.position.x + 3, 5.6, 6 - u * 2],
        [pod.position.x, pod.position.y, 1],
      ];
    };
  } else if (i === 2) {
    finishSurface(box(set, 0x766035, 0, -0.15, 0, 56, 0.3, 56), "soil", 22, 22);
    if (detailed) {
      const seeds = seeded(324),
        grasses = [],
        litter = [];
      for (let j = 0; j < 6800; j++) {
        const x = seeds(22) - 11,
          z = seeds(24) - 17,
          h = 0.16 + seeds(0.41);
        if (abs(x) > 0.63 + 0.24 * cos(z)) {
          grasses.push([
            x,
            h * 0.37,
            z,
            h * 1.9,
            h,
            h,
            seeds() < 0.36 ? 0xab963f : 0x8a983d,
            0,
            seeds(tau),
          ]);
        }
        if (j % 3 === 0)
          litter.push([
            x,
            0.022,
            z,
            0.05 + seeds(0.09),
            0.021,
            0.08,
            [0xaf3922, 0xcf7925, 0x91762b][(j % 5) % 3],
            0,
            seeds(tau),
          ]);
      }
      batch(set, new T.PlaneGeometry(), grasses, false, woodlandMat("grass"));
      gardenSprig(set, litter);
    }
    trees(
      set,
      seq(80, () => [
        (rand(13) + 4) * (rand(2) > 1 ? 1 : -1),
        0,
        rand(28) - 19,
        1 + rand(1.7),
      ]),
      [0xed9236, 0xa63829, 0xffbd4b],
    );
    if (!detailed)
      batch(
        set,
        cone,
        seq(2800, () => [
          rand(27) - 13,
          0.1,
          rand(24) - 16,
          0.042,
          0.16 + rand(0.25),
          0.035,
          rand() < 0.07 ? 0xffeda0 : 0x9eb354,
          0.32,
          0,
          0.17,
        ]),
      );
    let girl = add(ranger(), -1, 0, 0),
      fox = add(creature(1), 0, 0, 0);
    const silk = new T.PlaneGeometry(1, 1, 1, 42);
    const ribbon = mesh(
      set,
      silk,
      new T.MeshStandardMaterial({ color: 0xea241b, side: T.DoubleSide }),
    );
    ribbon.frustumCulled = false;
    const shaft = lamp(1, 3, -3, 0xffbc59, 45);
    animate = (t, n, u) => {
      girl.visible = t < 9;
      girl.position.set(-1, 0, -1.55 * t);
      girl.tick(t, true);
      fox.visible = t > 8;
      fox.position.set(0.45 * sin(0.75 * t), 0, -8 + 8 * smooth(8, 14, t));
      fox.rotation.y = PI + 0.18 * sin(t);
      fox.tick(t, t < 14);
      ribbon.visible = t < 10.5;
      const pos = silk.attributes.position;
      for (let j = 0; j <= 42; j++) {
        const v = j / 42,
          a = clamp((t - v * 1.3) / 9.6);
        const x = -1 + 0.38 * sin(t * 2 - v * 4) + a,
          y = 1.5 + 2.25 * sin(a * PI) + 0.35 * sin(v * 7 + t * 2) - a * 0.42;
        for (let k = 0; k < 2; k++) {
          let side = k ? 0.12 : -0.12;
          pos.setXYZ(
            j * 2 + k,
            x + side * cos(t + v * 4),
            y + side * sin(t + v * 4),
            1.2 - a * 8 + v * 2.6,
          );
        }
      }
      pos.needsUpdate = true;
      silk.computeVertexNormals();
      shaft.position.z = fox.position.z;
      if (!n)
        return [
          [2.4 - u * 3, 2.3, 4 - u * 3],
          [-1, 1.5, -t * 0.8],
        ];
      if (n === 1)
        return [
          [2.5, 3.4, -2 - u * 1.5],
          V().fromBufferAttribute(pos, 38).toArray(),
        ];
      return [
        [1.7 - u * 0.7, 1.25, fox.position.z + 4.1 - u],
        fox.position
          .clone()
          .add(V(0, 0.96, 0))
          .toArray(),
      ];
    };
  } else if (i === 3) {
    finishSurface(box(set, 0x532f32, 0, -0.5, 0, 30, 1, 30), "wood", 7, 8);
    for (let j = 0; j < 26; j++) {
      const x = rand(28) - 14,
        y = rand(4);
      box(set, 0x352141, x, y, -7, 0.8, 8, 1.4);
      box(set, warm, x, y + 2, -6.25, 0.7, 0.09, 0.05, true);
    }
    const globes = [-1, 0, 1].map((j) => {
      const b = group(set, j * 4, 1.82, abs(j) * -1.7);
      mesh(b, rod, 0xb58147, 0, -1.58, 0, 1.55, 0.45, 1.55);
      if (detailed) {
        const world = diorama(b, j === 0 ? 1 : 0);
        world.scale.setScalar(0.84);
        world.position.set(0, 0, 0);
        world.rotation.set(0, 0, 0);
        for (let k = 0; k < 4; k++)
          annulus(b, 1.48 - 0.07 * k, -1.34 - 0.12 * k, 0.05, 0xc18c56);
        return b;
      }
      mesh(
        b,
        round,
        new T.MeshPhongMaterial({
          color: 0xafddff,
          opacity: 0.14,
          transparent: true,
          depthWrite: false,
          shininess: 95,
        }),
        0,
        0,
        0,
        1.86,
      );
      ring(b, 0, 0, 0, 1.87, 0xffd086);
      mesh(b, round, 0xeca575, 0, -0.95, 0, 1.5, 0.45, 1.5);
      for (let a = -1; a <= 1; a++)
        mesh(b, cone, 0x245963, a * 0.71, -0.15, 0, 0.52, 1.7, 0.52);
      return b;
    });
    const star = gem(set, 0, 0, 0, 0xffcc56),
      sunny = lamp(0, 3, 1, warm, 25);
    animate = (t, n, u) => {
      globes.forEach((g, j) => (g.rotation.y = 0.38 * sin(0.55 * t + j)));
      star.position.set(
        smooth(7, 13, t) * 2.18,
        2.6 +
          sin(t) * 0.18 +
          sin(PI * smooth(6, 14, t)) * 2.3 -
          smooth(11, 15, t) * 2,
        1.3 * smooth(8, 14, t),
      );
      star.rotation.y = t * 1.8;
      star.scale.setScalar(0.42);
      sunny.position.copy(star.position);
      if (!n)
        return [
          [-8 + u * 6, 5, 8],
          [0, 1.9, 0],
        ];
      if (n === 1) return [[2.5, 3.5, 4.5], star.position.toArray()];
      return [
        [4.2, 2.7 - u * 1.7, 5],
        star.position
          .clone()
          .add(V(-0.45, 0, 0))
          .toArray(),
      ];
    };
  } else {
    if (detailed) sea = stageWater(0x193448, -0.39);
    else box(set, 0x193448, 0, -0.89, 0, 90, 1, 90);
    for (let j = -8; j <= 10; j++)
      finishSurface(
        box(set, 0x67494a, 0, 0, j, 5, 0.22, 0.95),
        "wood",
        2,
        0.36,
      );
    for (let x of [-3, 3]) {
      box(set, 0x33354e, x, 5, -5, 1.3, 10, 2);
      box(set, warm, x, 5, -3.95, 0.17, 10, 0.11, true);
      for (let j = 0; j < 6; j++)
        mesh(set, rod, 0x564440, x, 0, j * 2, 0.22, 3, 0.22);
    }
    box(set, ink, 0, 10, -5, 8, 1, 3);
    const gate = box(set, 0x824431, 0, 8, -5, 5, 8, 0.46);
    finishSurface(gate, "wood", 2, 3);
    if (detailed) {
      for (let side of [-1, 1]) {
        for (let h = 1; h < 11; h += 2)
          finishSurface(
            box(set, 0xc98c4d, side * 3, h, -5, 1.46, 0.21, 2.22),
            "bronze",
          );
        for (let k = 0; k < 6; k++) {
          const post = group(set, side * 3, 1.6, k * 2);
          box(post, 0xffb359, 0, 0, 0, 0.39, 0.47, 0.39, true);
          for (let dy of [-0.29, 0.29])
            box(post, ink, 0, dy, 0, 0.58, 0.12, 0.58);
        }
      }
    }
    const bell = group(set, 0, 9, -3.7);
    if (detailed) {
      const curve = [
        [0.02, 0.03],
        [0.29, 0.02],
        [0.52, -0.12],
        [0.63, -0.26],
        [0.65, -0.78],
        [0.74, -1.47],
        [0.89, -1.72],
        [1.14, -1.91],
        [1.17, -2],
        [1.04, -2],
        [0.61, -1.36],
        [0.45, -0.24],
        [0.01, -0.19],
      ];
      finishSurface(
        mesh(
          bell,
          new T.LatheGeometry(
            curve.map((v) => new T.Vector2(...v)),
            64,
          ),
          0xd99131,
        ),
        "bronze",
        3,
        1,
      );
      mesh(bell, round, 0x603231, 0, -2.03, 0, 0.19, 0.35, 0.19);
      for (const [y, r] of [
        [-0.32, 0.66],
        [-0.45, 0.67],
        [-1.48, 0.75],
        [-1.79, 0.97],
      ])
        annulus(bell, r, y, 0.034, 0xfdc161);
    } else
      mesh(bell, new T.CylinderGeometry(0.52, 1.16, 2, 24), 0xd99131, 0, -1, 0);
    ring(bell, 0, -2, 0, 1.17, warm).rotation.x = PI / 2;
    const boy = add(ranger(true), 1, 0.12, -4),
      runner = add(detailed ? journeyRanger() : ranger(), 0, 0.12, 0),
      copy = add(detailed ? journeyRanger() : ranger(), 0, 0.12, 0);
    const glow = new T.MeshBasicMaterial({
      transparent: true,
      opacity: 0.48,
      color: 0x6afffb,
    });
    copy.traverse((a) => {
      if (a.isMesh) a.material = glow;
    });
    animate = (t, n, u) => {
      boy.tick(t, false);
      boy.wave(t, true);
      boy.rotation.y = PI;
      runner.tick(t, true);
      copy.tick(t, true);
      runner.rotation.y = copy.rotation.y = PI;
      runner.position.z = -4 + (t % 10.6) * 1.4;
      copy.position.set(-1, 0.13, -4 + (t - 10.6) * 1.85);
      copy.visible = n === 2;
      gate.position.y = 8 - smooth(6, 8, t) * 4;
      bell.rotation.z = 0.73 * sin(t * 4) * smooth(4, 7, t);
      if (!n)
        return [
          [4 - u * 2, 3, 10],
          [0, 1.8, runner.position.z - 1],
        ];
      if (n === 1)
        return [
          [-1, 5, 2],
          [0, 6, -4],
        ];
      return [
        [-3 + u * 4, 2, runner.position.z + 5],
        [0, 1.4, runner.position.z],
      ];
    };
  }
  return {
    set,
    frame(t) {
      const n = min(2, Math.floor(t / 5.3)),
        u = clamp((t - 5.3 * n) / 5.3);
      const [from, to] = animate(t, n, u);
      if (sea) sea.material.uniforms.clock.value = t;
      dust.rotation.y = t * 0.056;
      flicker.intensity = 24 + sin(t * 3) * 4;
      cam.up.set(0, 1, 0);
      cam.position.set(...from);
      cam.lookAt(...to);
      return n;
    },
  };
}
