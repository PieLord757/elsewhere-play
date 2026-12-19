// Only the player uses the articulated traveller. Bake all of the trim for a
// rigid segment into one mesh. The crowd keeps the inexpensive distant rig.
function courierLio() {
  if (isSoftware || typeof window === "undefined") return ranger(true);
  return journeyRanger(true);
}
function journeyRanger(courier = false) {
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
    cloth = courier ? 0xb26026 : mode === 4 ? 0x2b575e : 0x215251,
    dark = 0x162f36,
    pants = 0x302f36,
    sole = 0x241c1a,
    hair = 0x241817,
    skin = 0xb97b51,
    red = courier ? 0x185d81 : mode === 4 ? 0xbe411c : 0xb63416;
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
  if (courier) {
    bun.visible = false;
    actor.scale.setScalar(0.94);
    // Peaked wool cap, leather visor and brass insignia.
    oval(head, 0x193447, 0, 0.309, 0.015, 0.203, 0.119, 0.215);
    band(head, 0x132531, 0, 0.27, 0, 0.188, 0.072, 0.19);
    band(head, brass, 0, 0.249, 0, 0.192, 0.012, 0.192);
    oval(head, 0x241919, 0, 0.236, -0.145, 0.192, 0.015, 0.136);
    oval(head, brass, 0, 0.289, -0.194, 0.028, 0.031, 0.012);
  }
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
  // A compass hangs from a retaining strap. Its hinged case and the bead on
  // the hairpin move independently of the luggage and the head.
  let compass, pendant, needle;
  if (detail) {
    compass = group(pack, 0.113, 0.018, 0.185);
    for (let i = 0; i < 5; i++)
      oval(
        compass,
        i % 2 ? brass : lining,
        0,
        -0.011 - i * 0.017,
        0,
        0.007,
        0.012,
        0.008,
      );
    const dial = -0.129;
    for (const [z, r, col] of [
      [0, 0.068, lining],
      [0.014, 0.063, brass],
      [0.021, 0.051, 0x113739],
    ]) {
      band(compass, col, 0, dial, z, r, 0.016, r, 0, PI / 2);
    }
    for (let j = 0; j < 8; j++) {
      const a = (j * PI) / 4;
      block(
        compass,
        0xfde6ae,
        0.04 * sin(a),
        dial + 0.04 * cos(a),
        0.031,
        0.004,
        0.01,
        0.003,
        -a,
      );
    }
    needle = group(compass, 0, dial, 0.034);
    for (const side of [-1, 1]) {
      block(
        needle,
        side > 0 ? 0xff7646 : 0xfcf6d0,
        0,
        side * 0.016,
        0,
        0.009,
        0.036,
        0.005,
      );
      for (let i = 0; i < 7; i++)
        block(
          pack,
          0xf0c273,
          side * 0.134,
          0.077 + i * 0.019,
          0.16,
          0.003,
          0.011,
          0.003,
        );
    }
    oval(compass, brass, 0, dial, 0.039, 0.008);
    pendant = group(bun, -0.135, 0.113, 0.011);
    band(pendant, brass, 0, -0.054, 0, 0.004, 0.081, 0.004);
    oval(pendant, 0x59d3c6, 0, -0.098, 0, 0.014, 0.025, 0.014);
    oval(pendant, brass, 0, -0.122, 0, 0.009);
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
    if (bone === compass || bone === needle || bone === pendant) {
      m.material = material.clone();
      m.material.roughness = 0.35;
      m.material.metalness = 0.32;
    } else if (bone !== head && bone !== bun) {
      finishSurface(
        m,
        bone === pack || limbs.some((a) => a.knee === bone || a.foot === bone)
          ? "leather"
          : "cloth",
      );
      if (m.material !== material) m.material.bumpScale = 0.004;
    }
  }
  const cols = detail ? 12 : 5,
    rows = detail ? 36 : 20;
  const silk = new T.PlaneGeometry(1, 1, cols, rows),
    strands = silk.attributes.position,
    scarf = mesh(
      chest,
      silk,
      new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide }),
      -0.174,
      0.65,
      0.16,
    );
  const trim = [];
  for (let i = 0; i <= rows; i++)
    for (let j = 0; j <= cols; j++) {
      const edge = min(j, cols - j),
        end = rows - i;
      const weave =
        edge === 0 ||
        end === 2 ||
        end === 4 ||
        (detail &&
          end >= 6 &&
          end <= 12 &&
          abs(j - cols / 2) + abs(end - 9) === 3);
      trim.push(...C(weave ? 0xffc36d : end < 2 ? 0x792210 : red).toArray());
    }
  silk.setAttribute("color", new T.Float32BufferAttribute(trim, 3));
  scarf.frustumCulled = false;
  finishSurface(scarf, "cloth");
  const mantle =
    detail && typeof window !== "undefined" ? travelMantle(chest) : null;
  // Read displacement from the actor so the coastal acceleration, film
  // blocking and direct valley controls all use the same gait.
  const last = V();
  let previous = 0,
    lastYaw = 0,
    stride = 0,
    air = 0,
    phase = 0,
    pace = 0,
    bank = 0,
    twist = 0,
    incline = 0,
    momentum = 0,
    lift = 0,
    landing = 0,
    facing = 1,
    direction = 1,
    glance = 0,
    bag = 0,
    bagRate = 0,
    swing = 0,
    swingRate = 0;
  actor.tick = (t, moving) => {
    const elapsed = t - previous,
      dt = clamp(elapsed, 0, 0.075),
      ease = 1 - exp(-12 * dt),
      follow = 1 - exp(-7 * dt),
      dx = actor.position.x - last.x,
      dz = actor.position.z - last.z,
      distance = Math.hypot(dx, dz),
      yaw = actor.rotation.y,
      stepOK = elapsed > 0 && elapsed < 0.15 && distance < elapsed * 48,
      speed = stepOK ? distance / elapsed : 0,
      rate = stepOK
        ? Math.atan2(sin(yaw - lastYaw), cos(yaw - lastYaw)) / elapsed
        : 0,
      climb = stepOK ? (actor.position.y - last.y) / elapsed : 0;
    previous = t;
    last.copy(actor.position);
    lastYaw = yaw;
    const airborne = scene.userData.airborne ? 1 : 0;
    if (!airborne && air > 0.75) landing = 1;
    landing *= exp(-10 * dt);
    air = mix(air, airborne, ease);
    const desired = moving ? clamp(speed / 1.4) : 0;
    pace = mix(pace, desired * speed, ease);
    stride = mix(stride, desired * (1 - air), ease);
    momentum = mix(
      momentum,
      clamp((desired * speed - pace) * 0.15, -1, 1),
      follow,
    );
    bank = mix(bank, clamp(rate * 0.13, -1, 1), follow);
    incline = mix(incline, clamp(climb * 0.08, -1, 1), follow);
    let angle = 0;
    if (desired && mode === 2 && !airborne) {
      // Aim stays fixed while walking sideways. Pivot the pelvis under it.
      const forward = -(dx * sin(yaw) + dz * cos(yaw)) / distance;
      if (abs(forward) > 0.16) direction = Math.sign(forward);
      angle = Math.atan2(
        direction * (dz * sin(yaw) - dx * cos(yaw)),
        direction * forward * distance,
      );
    }
    facing = mix(facing, direction, 1 - exp(-19 * dt));
    twist = mix(twist, angle, ease);
    const run = smooth(2.2, 7, pace),
      sprint = smooth(7, 12, pace),
      cadence = 1.16 + run * 0.88 + sprint * 0.59,
      stance = mix(0.59, 0.27, run) - 0.072 * sprint;
    phase = (phase + dt * cadence * (moving ? 1 : stride)) % 1;
    const rhythm = tau * phase,
      sw = cos(rhythm) * stride,
      lateral = sin(rhythm) * stride,
      breath = sin(2.3 * t) + 0.25 * sin(3.77 * t),
      settle = (1 - stride) * (1 - air),
      idle = settle * sin(t * 0.79) * 0.037,
      look = sin(t * 0.73) + 0.31 * sin(t * 1.19);
    glance = mix(
      glance,
      clamp(look * 2, -1, 1) * settle * 0.25 + bank * 0.37,
      follow,
    );
    mantle?.(t, dt, stride, air, sw, bank, momentum);
    hips.position.x = idle + 0.035 * sw - 0.065 * bank * stride;
    hips.rotation.y = twist + 0.11 * lateral * facing;
    chest.rotation.set(
      -0.13 * stride -
        0.11 * sprint -
        0.02 * breath -
        0.17 * momentum -
        0.16 * landing -
        0.06 * incline,
      -0.78 * twist - 0.25 * lateral * facing + 0.026 * breath + bank * 0.11,
      0.046 * sw + 0.18 * bank * stride - idle,
    );
    head.rotation.set(
      0.12 * stride +
        0.095 * sprint +
        0.026 * cos(1.55 * t) +
        0.087 * momentum +
        0.13 * incline +
        0.09 * landing,
      0.12 * lateral * facing - 0.21 * twist + glance,
      -0.032 * sw - 0.09 * bank + 0.05 * settle * sin(1.5 * t),
    );
    // Suspended masses lag the torso. Short substeps keep the springs
    // stable when frames arrive at irregular intervals.
    for (let left = dt; left > 0; left -= 0.008) {
      const h = min(0.008, left);
      bagRate +=
        h *
        (225 * (0.029 * stride * cos(2 * rhythm) - 0.061 * landing - bag) -
          17 * bagRate);
      bag += h * bagRate;
      swingRate +=
        h *
        (142 * (0.21 * sw - 0.51 * bank + 0.12 * idle - swing) - 8 * swingRate);
      swing += h * swingRate;
    }
    pack.position.y = 0.33 + bag + 0.007 * breath;
    if (mantle) pack.position.z = 0.336 + 0.019 * breath;
    pack.rotation.set(
      -bag * 2.2 + 0.11 * momentum,
      0.067 * sw,
      -0.05 * lateral,
    );
    bun.rotation.x =
      0.08 * stride * sin(2 * rhythm - 0.9) + 0.024 * breath + 0.13 * momentum;
    if (compass) {
      const difference = yaw - swing - needle.rotation.z;
      needle.rotation.z +=
        Math.atan2(sin(difference), cos(difference)) * follow;
      compass.rotation.set(
        -0.14 - 0.16 * stride - 0.12 * air - 0.5 * abs(bagRate),
        0,
        swing,
      );
      pendant.rotation.set(
        -0.18 + 0.115 * breath - 0.21 * stride,
        0,
        -0.28 - swing * 0.74,
      );
    }
    // Feet travel backwards under load, then roll off the toe and recover.
    // Solve the two leg links to the ankle so contact lasts through stance.
    const reach = min(0.434, (pace * stance) / (2 * cadence)) * stride,
      height =
        1.067 -
        stride * (0.048 + 0.057 * run) +
        stride * (0.031 + 0.016 * run) * -cos(2 * rhythm) -
        0.099 * landing -
        0.005 * breath;
    hips.position.y = mix(height, 1.14, air);
    for (const { side, hip, knee, foot, arm, elbow } of limbs) {
      const cycle = (phase + (side < 0 ? 0.5 : 0) + 0.5 * stance) % 1,
        u = clamp((cycle - stance) / (1 - stance)),
        recover = sin(PI * u),
        offset =
          cycle < stance
            ? 1 - (2 * cycle) / stance
            : 2 * smooth(0.04, 0.94, u) - 1,
        footZ = reach * offset * facing,
        roll = stride * recover * (-0.33 - 0.36 * run + 0.82 * u) * facing,
        soleY = 0.136 * cos(roll) + max(-0.234 * sin(roll), 0.086 * sin(roll)),
        clearance = height - soleY - recover * stride * (0.11 + 0.22 * run),
        length = clamp(Math.hypot(footZ, clearance), 0.08, 0.937),
        thigh =
          Math.atan2(footZ, clearance) +
          Math.acos(
            clamp(
              (length * length + 0.471 ** 2 - 0.466 ** 2) / (0.942 * length),
              -1,
              1,
            ),
          ),
        bend = -Math.acos(
          clamp(
            (length * length - 0.471 ** 2 - 0.466 ** 2) / (2 * 0.471 * 0.466),
            -1,
            1,
          ),
        );
      hip.rotation.x = mix(thigh, 0.21 * side - 0.09, air);
      knee.rotation.x = mix(bend, -0.46, air);
      foot.rotation.x =
        mix(roll, -0.36, air) - hip.rotation.x - knee.rotation.x;
      const pump = side * sin(rhythm - 0.19) * stride * facing;
      arm.rotation.set(
        -0.16 +
          pump * (0.45 + 0.24 * run) -
          0.23 * run +
          0.029 * breath -
          0.18 * air,
        -0.1 * side * run,
        side *
          (0.128 +
            0.023 * breath +
            0.94 * air +
            0.14 * landing +
            0.11 * abs(bank)),
      );
      elbow.rotation.x =
        0.29 + 0.36 * stride + 0.54 * run - 0.19 * pump + 0.15 * landing;
    }
    lift = mix(lift, clamp(stride + air + 0.24 * momentum), follow);
    // Integrate a ribbon along its centreline. Its arc length stays fixed
    // through acceleration, and ripples travel from the knot to the tip.
    let x = 0,
      y = 0,
      z = 0;
    const ds = 1.08 / rows;
    for (let row = 0; row <= rows; row++) {
      const u = row / rows,
        gust = t * 6.4 - u * 8,
        bend = 1.36 * exp(-u * 5.4),
        pitch = mix(0.04 + bend, 1.61, lift) + u * 0.29 * sin(gust),
        sweep = clamp(
          -0.25 -
            0.42 * exp(-u * 8) +
            u * (0.49 * sin(t * 4 - u * 6) + 0.42 * bank - 0.08 * swingRate),
          -0.88,
          0.88,
        ),
        roll = 0.07 + u * (0.78 * sin(gust + 0.33) + bank);
      if (row) {
        x += ds * sin(sweep);
        y -= ds * cos(sweep) * cos(pitch);
        z += ds * cos(sweep) * sin(pitch);
      }
      for (let col = 0; col <= cols; col++) {
        const w = (col / cols - 0.5) * (0.138 - 0.03 * u),
          offset = w * sin(roll) + 0.007 * sin((col * PI * 3) / cols + u * 6);
        strands.setXYZ(
          row * (cols + 1) + col,
          x + w * cos(roll),
          y + offset * sin(pitch),
          z + offset * cos(pitch),
        );
      }
    }
    strands.needsUpdate = true;
    silk.computeVertexNormals();
  };
  if (courier) {
    let blend = 0,
      prior = 0;
    actor.wave = (t, on) => {
      const dt = clamp(t - prior, 0, 0.1);
      prior = t;
      blend = mix(
        blend,
        on ? smooth(0.12, 0.66, cos(t * 1.3)) : 0,
        1 - exp(-dt * 7),
      );
      const { arm, elbow } = limbs[0];
      arm.rotation.z -= blend * 1.31;
      arm.rotation.x += blend * 0.62;
      elbow.rotation.z -= blend * (1.3 + 0.33 * sin(t * 10));
      elbow.rotation.x += blend * 0.24;
    };
  }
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
  return (t, dt, stride, air, sw, bank, momentum) => {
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
          0.07 * sw +
          0.22 * momentum;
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
          u * spread +
            v * v * (0.04 * sin(t * 2 - v * 3) + 0.064 * sw + 0.24 * bank),
          y,
          back + (0.014 + 0.026 * v) * folds[k],
        );
      }
    }
    verts.needsUpdate = true;
    panel.computeVertexNormals();
  };
}
