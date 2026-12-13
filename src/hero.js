// Only the player uses the articulated traveller. Bake all of the trim for a
// rigid segment into one mesh. The crowd keeps the inexpensive distant rig.
function journeyRanger() {
  const actor = group(),
    hips = group(actor, 0, 1.07, 0),
    chest = group(hips),
    head = group(chest, 0, 0.76, -0.032),
    parts = new Map(),
    detail = !isSoftware,
    brass = 0xd9a352,
    leather = 0x62341d,
    edge = 0xb26d3d,
    lining = 0x361e18,
    cloth = mode === 4 ? 0x2b575e : 0x215251,
    dark = 0x162f36,
    pants = 0x302f36,
    sole = 0x241c1a,
    hair = 0x241817,
    skin = 0xb97b51,
    red = mode === 4 ? 0xbe411c : 0xb63416;
  const sphere = new T.SphereGeometry(1, detail ? 12 : 6, detail ? 8 : 4);
  function part(
    bone,
    geo,
    color,
    x = 0,
    y = 0,
    z = 0,
    w = 1,
    h = w,
    d = w,
    roll = 0,
    tilt = 0,
    twist = 0,
  ) {
    let data = parts.get(bone);
    if (!data) parts.set(bone, (data = { p: [], c: [], idx: [], uv: [] }));
    const offset = data.p.length / 3,
      tone = C(color),
      rot = new T.Quaternion().setFromEuler(new T.Euler(tilt, twist, roll)),
      v = V(),
      { position: pos, uv, color: tint } = geo.attributes;
    for (let i = 0; i < pos.count; i++) {
      v.fromBufferAttribute(pos, i);
      v.x *= w;
      v.y *= h;
      v.z *= d;
      v.applyQuaternion(rot);
      data.p.push(v.x + x, v.y + y, v.z + z);
      const a = tint ? tint.getX(i) : 1;
      data.c.push(tone.r * a, tone.g * a, tone.b * a);
      data.uv.push(uv.getX(i), uv.getY(i));
    }
    if (geo.index) for (const i of geo.index.array) data.idx.push(offset + i);
    else for (let i = 0; i < pos.count; i++) data.idx.push(offset + i);
  }
  const oval = (parent, ...a) => part(parent, sphere, ...a),
    block = (parent, ...a) => part(parent, cube, ...a),
    band = (parent, ...a) => part(parent, rod, ...a);
  // Cross sections are defined from hem to collar. Oblique folds gather
  // at the belt and elbows. A nearly square cross section makes soft luggage.
  function loft(root, col, rows, folds = 0, power = 1) {
    const n = detail ? 28 : 10,
      vertices = [],
      uv = [],
      colors = [],
      faces = [];
    const bend = (a) => Math.sign(a) * Math.pow(abs(a), power);
    for (let j = 0; j < rows.length; j++) {
      const [y, w, d, z = 0, x = 0] = rows[j],
        stride = n + 1;
      for (let i = 0; i <= n; i++) {
        const a = (tau * i) / n,
          u = sin(a),
          v = -cos(a),
          gather =
            sin(7 * a + y * 6) +
            0.4 * sin(13 * a - y * 8) +
            0.37 * sin(5 * a + y * 38);
        const grain = 1 + folds * gather;
        vertices.push(
          x + bend(u) * w * grain,
          y + folds * 0.13 * sin(4 * a + 12 * y),
          z + bend(v) * d * grain,
        );
        uv.push(i / n, (y - rows[0][0]) / (rows.at(-1)[0] - rows[0][0]));
        colors.push(1 + folds * 2.5 * gather);
        const k = j * stride + i;
        if (i < n && j > 0)
          faces.push(k - stride, k, k + 1, k - stride, k + 1, k + 1 - stride);
      }
    }
    // Close the boot soles and luggage. Keep the rim normals distinct.
    if (power < 1) {
      for (const j of [0, rows.length - 1]) {
        const [y, w, d, z = 0, x = 0] = rows[j];
        const center = colors.length;
        vertices.push(x, y, z);
        uv.push(0.5, 0.5);
        colors.push(0.84);
        for (let i = 0; i < n; i++) {
          const k = 3 * (j * (n + 1) + i);
          vertices.push(vertices[k], vertices[k + 1], vertices[k + 2]);
          uv.push(
            0.5 + (vertices[k] - x) / (2 * w),
            0.5 + (vertices[k + 2] - z) / (2 * d),
          );
          colors.push(1);
          const a = center + 1 + i,
            b = center + 1 + ((i + 1) % n);
          if (j === 0) faces.push(center, a, b);
          else faces.push(center, b, a);
        }
      }
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setAttribute("color", new T.Float32BufferAttribute(colors, 1));
    g.setIndex(faces);
    part(root, g, col);
    g.dispose();
  }
  // Shoulder line, tailored coat, pleated skirt and weathered leather belt.
  loft(
    chest,
    cloth,
    [
      [-0.26, 0.314, 0.232],
      [-0.238, 0.318, 0.222],
      [-0.166, 0.289, 0.199],
      [-0.084, 0.266, 0.19],
      [0.01, 0.215, 0.161],
      [0.075, 0.21, 0.14],
      [0.147, 0.197, 0.148],
      [0.18, 0.217, 0.172],
      [0.215, 0.202, 0.163],
      [0.266, 0.221, 0.173, -0.009],
      [0.32, 0.228, 0.167, -0.02],
      [0.465, 0.252, 0.174, -0.026],
      [0.54, 0.262, 0.155],
      [0.613, 0.237, 0.131],
      [0.661, 0.11, 0.105],
      [0.69, 0.092, 0.105],
    ],
    0.051,
  );
  loft(
    chest,
    edge,
    [
      [-0.256, 0.318, 0.237],
      [-0.241, 0.32, 0.231],
    ],
    0.051,
  );
  band(chest, leather, 0, 0.092, 0, 0.23, 0.084, 0.174);
  block(chest, brass, 0, 0.094, -0.178, 0.082, 0.055, 0.01);
  oval(hips, pants, 0, -0.035, 0, 0.239, 0.147, 0.162);
  band(chest, skin, 0, 0.735, -0.024, 0.084, 0.249, 0.087);
  // Layered scarf and windproof hood.
  oval(chest, dark, 0, 0.554, 0.073, 0.289, 0.113, 0.202);
  for (let i = 0; i < 4; i++)
    oval(
      chest,
      [0x701c13, red, 0x98251b, red][i],
      0,
      0.596 + i * 0.036,
      -0.011,
      0.251 - i * 0.018,
      0.068,
      0.222 - i * 0.012,
      sin(i * 4) * 0.12,
    );
  loft(head, skin, [
    [0.01, 0.047, 0.058, -0.079],
    [0.047, 0.093, 0.109, -0.038],
    [0.116, 0.126, 0.142, -0.017],
    [0.177, 0.129, 0.136, -0.019],
    [0.247, 0.129, 0.136],
    [0.304, 0.078, 0.094],
    [0.318, 0.01, 0.02],
  ]);
  oval(head, skin, 0, 0.125, -0.155, 0.019, 0.041, 0.023);
  oval(head, 0x81352a, 0, 0.079, -0.15, 0.035, 0.007, 0.009);
  oval(head, hair, 0, 0.205, 0.042, 0.155, 0.162, 0.166);
  // Swept locks wrap round the nape, then loop through a brass hair pin.
  const bun = group(head, 0, 0.237, 0.206);
  oval(bun, hair, 0, 0.019, 0.014, 0.092, 0.093, 0.094);
  if (detail) {
    for (let i = 0; i < 14; i++) {
      const a = (tau * i) / 14;
      oval(
        bun,
        [0x281817, 0x45261c, 0x341f18][i % 3],
        0.058 * sin(a),
        0.018 + 0.061 * cos(a),
        0.037,
        0.034,
        0.066,
        0.062,
        0.59 - a,
        0.29,
      );
    }
    band(bun, brass, 0, 0.039, 0.012, 0.009, 0.315, 0.009, 1.09);
    oval(bun, 0x4a9995, -0.135, 0.113, 0.011, 0.023, 0.025, 0.023);
  }
  const pack = group(chest, 0, 0.33, 0.227);
  loft(
    pack,
    leather,
    [
      [-0.226, 0.137, 0.075],
      [-0.215, 0.192, 0.098],
      [-0.178, 0.218, 0.121],
      [0.15, 0.212, 0.125],
      [0.206, 0.179, 0.103],
      [0.219, 0.11, 0.07],
    ],
    0.034,
    0.5,
  );
  loft(
    pack,
    edge,
    [
      [0.014, 0.166, 0.124],
      [0.039, 0.208, 0.145],
      [0.168, 0.216, 0.14],
      [0.217, 0.184, 0.12],
      [0.23, 0.126, 0.071],
    ],
    0.019,
    0.5,
  );
  oval(pack, lining, 0, -0.126, 0.107, 0.159, 0.097, 0.069);
  oval(pack, leather, 0, -0.107, 0.111, 0.151, 0.092, 0.07);
  // A bedroll with folded ends and retaining straps.
  band(pack, 0x99724f, 0, 0.24, 0.032, 0.074, 0.552, 0.08, PI / 2);
  const limbs = [];
  for (const side of [-1, 1]) {
    oval(head, skin, side * 0.127, 0.132, 0.007, 0.029, 0.047, 0.027);
    oval(
      head,
      hair,
      side * 0.118,
      0.204,
      -0.039,
      0.038,
      0.115,
      0.086,
      side * 0.17,
      0.22,
    );
    if (detail) {
      oval(head, 0x38201a, side * 0.055, 0.144, -0.144, 0.023, 0.008, 0.008);
      oval(
        head,
        hair,
        side * 0.055,
        0.173,
        -0.145,
        0.033,
        0.006,
        0.006,
        side * 0.09,
      );
      oval(head, brass, side * 0.144, 0.085, 0.005, 0.007, 0.021, 0.009);
      for (let j = 0; j < 8; j++) {
        oval(
          head,
          [0x341e18, 0x251616, 0x45251f][j % 3],
          side * (0.138 - 0.009 * j),
          0.17 + 0.017 * j,
          0.055,
          0.027,
          0.048,
          0.14,
          side * 0.04,
          -0.006 - 0.025 * j,
          side * -0.22,
        );
      }
      for (let j = 0; j < 3; j++)
        oval(
          head,
          hair,
          side * (0.112 + j * 0.008),
          0.1,
          0.029,
          0.008,
          0.1,
          0.016,
          side * 0.09,
          0.43 + j * 0.23,
        );
      band(
        pack,
        lining,
        side * 0.279,
        0.24,
        0.032,
        0.059,
        0.007,
        0.063,
        PI / 2,
      );
      band(
        pack,
        0xc3a573,
        side * 0.284,
        0.24,
        0.032,
        0.047,
        0.008,
        0.051,
        PI / 2,
      );
      band(pack, leather, side * 0.288, 0.24, 0.032, 0.025, 0.01, 0.03, PI / 2);
      for (let i = 0; i < 9; i++)
        block(
          pack,
          0xe6c08d,
          side * (0.012 + 0.018 * i),
          0.044,
          0.15,
          0.009,
          0.003,
          0.005,
        );
      for (let i = 0; i < 4; i++)
        oval(
          pack,
          brass,
          side * 0.117,
          -0.04 + 0.029 * i,
          0.163,
          0.006,
          0.006,
          0.003,
        );
      // Cinched side pouch, flap and stud.
      oval(pack, lining, side * 0.205, -0.08, 0.008, 0.064, 0.114, 0.083);
      oval(pack, edge, side * 0.211, -0.026, 0.008, 0.065, 0.054, 0.092);
      oval(pack, brass, side * 0.22, -0.049, 0.093, 0.01, 0.012, 0.009);
    }
    band(pack, lining, side * 0.12, 0.24, 0.032, 0.079, 0.039, 0.084, PI / 2);
    block(pack, lining, side * 0.117, 0.096, 0.146, 0.036, 0.29, 0.025);
    block(pack, brass, side * 0.117, 0.021, 0.16, 0.047, 0.044, 0.011);
    block(pack, leather, side * 0.117, 0.021, 0.168, 0.033, 0.024, 0.005);
    oval(
      chest,
      leather,
      side * 0.186,
      0.42,
      -0.125,
      0.033,
      0.267,
      0.03,
      -side * 0.12,
    );
    oval(chest, leather, side * 0.19, 0.569, 0.05, 0.041, 0.08, 0.153);
    const hip = group(hips, side * 0.119, 0, 0),
      knee = group(hip, 0, -0.471, 0),
      foot = group(knee, 0, -0.466, 0);
    loft(
      hip,
      pants,
      [
        [-0.51, 0.061, 0.066],
        [-0.48, 0.089, 0.096],
        [-0.439, 0.098, 0.081],
        [-0.412, 0.093, 0.094],
        [-0.39, 0.107, 0.105],
        [-0.35, 0.094, 0.104],
        [-0.246, 0.11, 0.123],
        [-0.124, 0.121, 0.128],
        [0.012, 0.112, 0.128],
        [0.046, 0.09, 0.075],
      ],
      0.069,
    );
    loft(
      knee,
      leather,
      [
        [-0.497, 0.064, 0.087],
        [-0.47, 0.083, 0.084],
        [-0.411, 0.077, 0.088],
        [-0.38, 0.087, 0.092],
        [-0.353, 0.076, 0.077],
        [-0.264, 0.087, 0.092, 0.012],
        [-0.166, 0.099, 0.107, 0.014],
        [-0.121, 0.095, 0.103],
        [-0.086, 0.105, 0.11],
        [-0.069, 0.092, 0.095],
      ],
      0.04,
    );
    band(knee, edge, 0, -0.106, 0, 0.109, 0.052, 0.116);
    band(knee, lining, 0, -0.353, 0, 0.086, 0.039, 0.094);
    oval(knee, pants, 0, -0.023, 0, 0.088, 0.131, 0.09);
    oval(foot, leather, 0, -0.057, -0.063, 0.092, 0.084, 0.172);
    loft(
      foot,
      sole,
      [
        [-0.136, 0.088, 0.16, -0.074],
        [-0.096, 0.095, 0.167, -0.074],
        [-0.082, 0.094, 0.164, -0.074],
      ],
      0,
      0.69,
    );
    if (detail) {
      for (let i = 0; i < 6; i++)
        block(
          knee,
          lining,
          0,
          -0.165 - i * 0.043,
          -0.087,
          0.088,
          0.012,
          0.016,
          0.18 * sin(i * 4),
        );
      for (let h of [-0.117, -0.352])
        block(knee, brass, side * 0.089, h, 0.011, 0.017, 0.031, 0.046);
      block(foot, sole, 0, -0.122, 0.037, 0.149, 0.025, 0.11);
    }
    const arm = group(chest, side * 0.264, 0.549, 0),
      elbow = group(arm, 0, -0.349, 0);
    loft(
      arm,
      cloth,
      [
        [-0.386, 0.065, 0.069],
        [-0.323, 0.074, 0.078],
        [-0.302, 0.084, 0.09],
        [-0.282, 0.08, 0.076],
        [-0.212, 0.089, 0.083],
        [-0.157, 0.082, 0.091],
        [-0.1, 0.102, 0.103],
        [-0.03, 0.108, 0.111],
        [0.024, 0.094, 0.093],
        [0.067, 0.065, 0.061],
        [0.073, 0.006, 0.006],
      ],
      0.057,
    );
    band(arm, dark, 0, -0.263, 0, 0.093, 0.062, 0.096);
    band(arm, edge, 0, -0.231, 0, 0.094, 0.011, 0.097);
    loft(
      elbow,
      dark,
      [
        [-0.327, 0.051, 0.052],
        [-0.178, 0.065, 0.06],
        [-0.137, 0.068, 0.073],
        [-0.11, 0.08, 0.079],
        [-0.08, 0.07, 0.069],
        [-0.064, 0.079, 0.079],
        [0.012, 0.061, 0.072],
        [0.049, 0.048, 0.048],
      ],
      0.084,
    );
    band(elbow, leather, 0, -0.265, 0, 0.068, 0.11, 0.069);
    band(elbow, edge, 0, -0.305, 0, 0.069, 0.015, 0.073);
    oval(elbow, leather, 0, -0.365, 0, 0.048, 0.084, 0.066);
    oval(
      elbow,
      lining,
      -side * 0.035,
      -0.373,
      -0.045,
      0.021,
      0.063,
      0.027,
      0,
      0.46,
    );
    if (detail)
      for (let i = 0; i < 4; i++)
        oval(
          elbow,
          lining,
          0,
          -0.427,
          0.036 - 0.024 * i,
          0.033,
          0.063 - 0.006 * abs(i - 2),
          0.016,
        );
    limbs.push({ side, hip, knee, foot, arm, elbow });
  }
  sphere.dispose();
  const material = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.84,
  });
  for (const [bone, { p, c, idx, uv }] of parts) {
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    geo.setAttribute("color", new T.Float32BufferAttribute(c, 3));
    geo.setIndex(idx);
    geo.computeVertexNormals();
    const m = mesh(bone, geo, material);
    if (bone !== head && bone !== bun) {
      finishSurface(
        m,
        bone === pack || limbs.some((a) => a.knee === bone || a.foot === bone)
          ? "leather"
          : "cloth",
      );
      if (m.material !== material) m.material.bumpScale = 0.004;
    }
  }
  const silk = new T.PlaneGeometry(1, 1, 5, 20),
    strands = silk.attributes.position,
    scarf = mesh(
      chest,
      silk,
      new T.MeshStandardMaterial({ color: red, side: T.DoubleSide }),
      -0.174,
      0.65,
      0.16,
    );
  scarf.frustumCulled = false;
  finishSurface(scarf, "cloth");
  const mantle =
    detail && typeof window !== "undefined" ? travelMantle(chest) : null;
  let previous = 0,
    stride = 0,
    air = 0,
    phase = 0;
  actor.tick = (t, moving) => {
    const dt = clamp(t - previous, 0, 0.075),
      ease = 1 - exp(-12 * dt);
    previous = t;
    air = mix(air, scene.userData.airborne ? 1 : 0, ease);
    stride = mix(stride, moving ? 1 - air : 0, ease);
    phase += dt * 10.8;
    const sw = sin(phase) * stride,
      breath = sin(2.3 * t);
    mantle?.(t, dt, stride, air, sw);
    hips.rotation.y = 0.092 * sw;
    chest.rotation.set(
      -0.118 * stride - 0.018 * breath,
      -0.224 * sw + 0.026 * breath,
      0.033 * sw,
    );
    head.rotation.set(
      0.098 * stride + 0.024 * cos(1.55 * t),
      0.106 * sw + 0.094 * sin(0.93 * t),
      -0.028 * sw,
    );
    if (mantle) pack.position.z = 0.336 + 0.019 * breath;
    pack.rotation.x = 0.061 * stride * cos(2 * phase - 0.5);
    bun.rotation.x = 0.08 * stride * sin(2 * phase - 0.9) + 0.024 * breath;
    let support = 0;
    for (const { side, hip, knee, foot, arm, elbow } of limbs) {
      const swing = max(0, side * cos(phase)) * stride;
      hip.rotation.x =
        0.51 * side * sw + 0.056 + 0.29 * swing + (0.21 * side - 0.09) * air;
      knee.rotation.x = -0.106 - 0.95 * swing - 0.46 * air;
      const shin = hip.rotation.x + knee.rotation.x,
        ankle = -0.39 * swing - 0.36 * air;
      foot.rotation.x = ankle - shin;
      support = max(
        support,
        0.471 * cos(hip.rotation.x) +
          0.466 * cos(shin) +
          0.14 * cos(ankle) -
          0.234 * sin(ankle),
      );
      arm.rotation.x = -0.18 - side * 0.58 * sw + 0.03 * breath;
      arm.rotation.z = side * (0.118 + 0.023 * breath + 0.94 * air);
      elbow.rotation.x = 0.3 + 0.43 * stride + 0.11 * side * sw;
    }
    hips.position.y = mix(support, 1.14, air);
    const lift = clamp(stride + air);
    for (let i = 0; i < strands.count; i++) {
      const u = Math.floor(i / 6) / 20,
        w = (i % 6) / 5 - 0.5;
      strands.setXYZ(
        i,
        w * (0.125 - 0.029 * u) - 0.221 * u + 0.126 * u * sin(4 * t - 5 * u),
        -0.81 * u * (1 - lift) +
          0.081 * u * sin(t * 5 - 7 * u) +
          w * 0.049 * sin(6 * u + t * 3),
        0.305 * (1 - exp(-u * 14)) +
          0.74 * u * lift +
          0.085 * u +
          0.014 * cos(w * 7),
      );
    }
    strands.needsUpdate = true;
    silk.computeVertexNormals();
  };
  actor.tick(0, false);
  return actor;
}

// The shoulder yoke holds a pleated travelling cloak. Adjacent sections
// transfer drag down the cloth, so the hem settles after the wearer stops.
function travelMantle(chest) {
  const cols = 48,
    rows = 48,
    panel = new T.PlaneGeometry(1, 1, cols, rows);
  const verts = panel.attributes.position,
    colors = [],
    lengths = [],
    folds = [];
  const indigo = mode === 4 ? 0x194965 : 0x175252;
  for (let i = 0; i <= rows; i++)
    for (let j = 0; j <= cols; j++) {
      const u = (j / cols) * 2 - 1,
        v = i / rows;
      const rib = sin(u * PI * 5 + v * 0.5) + 0.39 * sin(32 * u - v);
      const edge = Math.min(j, cols - j);
      const border = edge === 1 || i === rows - 2 || i === rows - 5;
      const embroidered =
        i > rows - 10 && i < rows - 5 && Math.abs((j % 8) - 4) === rows - 6 - i;
      const color = C(
        border || embroidered
          ? 0xe8ad50
          : i > rows - 2 || edge === 0
            ? 0x7d2a16
            : indigo,
      );
      colors.push(...color.multiplyScalar(1.1 + rib * 0.19).toArray());
      lengths.push(1.16 - 0.17 * u * u + 0.025 * sin(10 * u));
      folds.push(rib);
    }
  panel.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  const cloak = mesh(
    chest,
    panel,
    new T.MeshStandardMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      roughness: 0.84,
    }),
  );
  finishSurface(cloak, "cloth");
  cloak.material.bumpScale = 0.003;
  cloak.frustumCulled = false;
  const sway = new Float32Array(rows + 1),
    speed = new Float32Array(rows + 1);
  return (t, dt, stride, air, sw) => {
    let remaining = dt;
    while (remaining > 0) {
      const step = min(0.008, remaining);
      for (let i = rows; i > 0; i--) {
        const v = i / rows;
        const target =
          0.14 +
          stride * 0.45 +
          air * 0.87 +
          sin(t * 2.1 - 2 * v) * 0.07 +
          0.07 * sw;
        const tension = (sway[i - 1] - sway[i]) * 410;
        speed[i] += step * (tension + 65 * (target - sway[i]) - 17 * speed[i]);
        sway[i] += step * speed[i];
      }
      remaining -= step;
    }
    for (let j = 0; j <= cols; j++) {
      const u = (j / cols) * 2 - 1;
      let y = 0.56,
        z = 0.225 - 0.133 * u * u;
      for (let i = 0; i <= rows; i++) {
        const v = i / rows,
          k = i * (cols + 1) + j;
        const angle = sway[i] + 0.07 * sin(t * 3 + u * 3 - v * 5);
        if (i) {
          y -= (cos(angle) * lengths[k]) / rows;
          z += (sin(angle) * lengths[k]) / rows;
        }
        const spread = 0.3 + 0.11 * v + 0.19 * v * air;
        const back = Math.max(
          z,
          0.209 - 0.09 * u * u + 0.23 * smooth(0.36, 0.68, v),
        );
        verts.setXYZ(
          k,
          u * spread + v * v * (0.04 * sin(t * 2 - v * 3) + 0.064 * sw),
          y,
          back + (0.014 + 0.026 * v) * folds[k],
        );
      }
    }
    verts.needsUpdate = true;
    panel.computeVertexNormals();
  };
}
