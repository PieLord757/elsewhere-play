// The controlled traveller has articulated knees and elbows. Crowd actors
// retain their smaller rig. Batch each rigid bone into one indexed mesh.
function journeyRanger() {
  const actor = group(),
    hips = group(actor, 0, 1, 0),
    chest = group(hips),
    head = group(chest, 0, 0.74, 0);
  const parts = new Map(),
    alloy = 0xf5b55c,
    leather = 0x6f3620,
    hide = 0xab5731,
    ink = 0x302536,
    teal = 0x176268,
    deep = 0x173f4a,
    skin = 0xba7455,
    hair = 0x281d2a,
    red = mode === 4 ? 0xe14928 : 0xd84019;
  function part(parent, geo, col, x, y, z, w, h, d, roll = 0, tilt = 0) {
    let data = parts.get(parent);
    if (!data) parts.set(parent, (data = { p: [], c: [], idx: [] }));
    const offset = data.p.length / 3,
      tone = C(col),
      rot = new T.Euler(tilt, 0, roll),
      v = V();
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i)
        .multiply(V(w, h, d))
        .applyEuler(rot);
      data.p.push(v.x + x, v.y + y, v.z + z);
      data.c.push(tone.r, tone.g, tone.b);
    }
    if (geo.index) for (const i of geo.index.array) data.idx.push(offset + i);
    else for (let i = 0; i < pos.count; i++) data.idx.push(offset + i);
  }
  const oval = (p, ...args) => part(p, round, ...args),
    band = (p, ...args) => part(p, rod, ...args);
  const form = (p, col, rows, depth = 1) => {
    const geo = new T.LatheGeometry(
      rows.map(([y, r]) => new T.Vector2(r, y)),
      isSoftware ? 8 : 16,
    );
    part(p, geo, col, 0, 0, 0, 1, 1, depth);
    geo.dispose();
  };
  form(
    chest,
    teal,
    [
      [-0.25, 0.35],
      [-0.19, 0.35],
      [-0.02, 0.25],
      [0.15, 0.235],
      [0.21, 0.27],
      [0.45, 0.32],
      [0.54, 0.31],
      [0.63, 0.135],
    ],
    0.74,
  );
  band(chest, leather, 0, 0.085, 0, 0.273, 0.092, 0.204);
  band(chest, alloy, 0, -0.221, 0, 0.357, 0.027, 0.269);
  oval(hips, ink, 0, -0.07, 0, 0.293, 0.176, 0.206);
  oval(head, skin, 0, 0.157, -0.036, 0.208, 0.26, 0.21);
  oval(head, hair, 0, 0.229, 0.04, 0.23, 0.245, 0.227);
  oval(head, hair, 0, 0.432, 0.157, 0.151, 0.156, 0.147);
  band(head, alloy, 0, 0.358, 0.155, 0.146, 0.044, 0.138);
  oval(head, skin, 0, 0.14, -0.24, 0.029, 0.048, 0.032);
  oval(head, 0x772e27, 0, 0.068, -0.224, 0.043, 0.011, 0.012);
  oval(chest, red, 0, 0.625, 0, 0.355, 0.137, 0.28, -0.07);
  oval(chest, 0xfa6b32, 0, 0.682, 0, 0.323, 0.083, 0.262, 0.098);
  const pack = group(chest, 0, 0.315, 0.238);
  oval(pack, leather, 0, 0, 0.036, 0.282, 0.29, 0.159);
  oval(pack, hide, 0, 0.082, 0.109, 0.275, 0.144, 0.111);
  oval(pack, 0x71351b, 0, -0.098, 0.12, 0.171, 0.105, 0.082);
  oval(pack, alloy, 0, 0.002, 0.222, 0.054, 0.054, 0.018);
  oval(pack, teal, 0, 0.002, 0.236, 0.028, 0.028, 0.012);
  band(pack, 0xc4965a, 0, 0.241, 0.044, 0.081, 0.61, 0.087, PI / 2);
  const limbs = [];
  for (const side of [-1, 1]) {
    oval(
      head,
      hair,
      side * 0.165,
      0.301,
      -0.123,
      0.088,
      0.155,
      0.089,
      side * 0.39,
    );
    oval(head, skin, side * 0.199, 0.15, 0, 0.046, 0.066, 0.04);
    oval(head, ink, side * 0.081, 0.173, -0.231, 0.021, 0.029, 0.013);
    band(
      chest,
      leather,
      side * 0.205,
      0.362,
      -0.144,
      0.042,
      0.552,
      0.043,
      -side * 0.19,
    );
    band(
      pack,
      leather,
      side * 0.176,
      0.241,
      0.044,
      0.087,
      0.044,
      0.093,
      PI / 2,
    );
    band(pack, 0x482732, side * 0.136, -0.016, 0.193, 0.018, 0.305, 0.019);
    band(pack, alloy, side * 0.136, -0.028, 0.195, 0.026, 0.036, 0.028);
    const hip = group(hips, side * 0.144, -0.012, 0),
      knee = group(hip, 0, -0.437, 0);
    oval(hip, ink, 0, -0.223, 0, 0.143, 0.306, 0.145);
    oval(knee, deep, 0, -0.126, 0, 0.113, 0.219, 0.117);
    band(knee, leather, 0, -0.266, 0, 0.116, 0.288, 0.123);
    band(knee, hide, 0, -0.154, 0, 0.126, 0.064, 0.13);
    oval(knee, leather, 0, -0.431, -0.06, 0.128, 0.112, 0.19);
    oval(knee, ink, 0, -0.495, -0.063, 0.131, 0.051, 0.193);
    const arm = group(chest, side * 0.314, 0.5, 0),
      elbow = group(arm, 0, -0.351, 0);
    oval(arm, teal, 0, -0.14, 0, 0.129, 0.264, 0.134);
    band(arm, deep, 0, -0.295, 0, 0.113, 0.09, 0.119);
    band(arm, alloy, 0, -0.272, 0, 0.116, 0.022, 0.122);
    oval(elbow, deep, 0, -0.129, 0, 0.096, 0.205, 0.102);
    band(elbow, hide, 0, -0.243, 0, 0.09, 0.105, 0.093);
    oval(elbow, skin, 0, -0.366, 0, 0.076, 0.122, 0.084);
    limbs.push({ side, hip, knee, arm, elbow });
  }
  const material = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.83,
  });
  for (const [bone, { p, c, idx }] of parts) {
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    geo.setAttribute("color", new T.Float32BufferAttribute(c, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    mesh(bone, geo, material);
  }
  // A continuous strip bends along its length without gaps between joints.
  const silk = new T.PlaneGeometry(1, 1, 3, 16),
    strands = silk.attributes.position;
  const scarf = mesh(
    chest,
    silk,
    new T.MeshStandardMaterial({ color: red, side: T.DoubleSide }),
    -0.19,
    0.642,
    0.239,
  );
  scarf.frustumCulled = false;
  let previous = 0,
    stride = 0,
    air = 0;
  actor.tick = (t, moving) => {
    const dt = clamp(t - previous, 0, 0.075);
    previous = t;
    const ease = 1 - exp(-12 * dt);
    air = mix(air, scene.userData.airborne ? 1 : 0, ease);
    stride = mix(stride, moving ? 1 - air : 0, ease);
    const phase = 10 * t,
      sw = sin(phase) * stride,
      breath = sin(2.3 * t);
    let support = 0;
    hips.rotation.y = 0.067 * sw;
    chest.rotation.set(
      -0.105 * stride - 0.025 * breath,
      -0.18 * sw + 0.034 * breath,
      0.028 * sw,
    );
    head.rotation.set(
      0.063 * stride + 0.029 * cos(1.5 * t),
      0.06 * sw + 0.115 * sin(t * 0.93),
      -0.023 * sw,
    );
    pack.rotation.x = 0.053 * stride * cos(phase * 2);
    for (const { side, hip, knee, arm, elbow } of limbs) {
      hip.rotation.x = side * 0.51 * sw + 0.05 - 0.16 * air;
      knee.rotation.x =
        -0.1 - 0.69 * max(0, side * cos(phase)) * stride - 0.31 * air;
      // Use the lower boot as the support point. The knee and boot each
      // swing about the local X axis, so no world raycast is needed.
      const bootAngle = hip.rotation.x + knee.rotation.x;
      const sine = sin(bootAngle),
        cosine = cos(bootAngle);
      support = max(
        support,
        0.012 +
          0.437 * cos(hip.rotation.x) +
          0.495 * cosine -
          0.063 * sine +
          Math.hypot(0.051 * cosine, 0.193 * sine),
      );
      arm.rotation.x = -0.18 - side * 0.58 * sw + 0.035 * breath;
      arm.rotation.z = side * (0.105 + 0.027 * breath + 0.89 * air);
      elbow.rotation.x = 0.27 + 0.34 * stride;
    }
    hips.position.y = mix(support, 1.14, air);
    const lift = clamp(stride + air);
    for (let i = 0; i < strands.count; i++) {
      const u = Math.floor(i / 4) / 16,
        w = (i % 4) / 3 - 0.5;
      strands.setXYZ(
        i,
        w * (0.18 - 0.049 * u) - 0.31 * u + 0.15 * u * sin(4 * t - 5 * u),
        -0.86 * u * (1 - lift) +
          u * 0.09 * sin(t * 5 - 7 * u) +
          w * 0.049 * sin(6 * u + t * 3),
        0.25 * (1 - exp(-u * 10)) +
          0.81 * u * lift +
          0.15 * u +
          0.014 * cos(w * 7),
      );
    }
    strands.needsUpdate = true;
    silk.computeVertexNormals();
  };
  actor.tick(0, false);
  return actor;
}
