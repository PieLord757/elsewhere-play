// The nine heralds share a digitigrade skeleton. Local front is +Z.
// Each rigid segment is a single indexed mesh, including the fur and inlay.
function crownBeast(parent, index) {
  const [hide, ruff, metal, fire] = [
    [0x482235, 0xaa3822, 0xffc386, 0xff6228],
    [0x11344a, 0x257373, 0xcab287, 0x47ffef],
    [0x3d271e, 0x884734, 0xea9748, 0xfed254],
    [0x3c5669, 0xc7d5d6, 0x8bcee1, 0x57eeff],
    [0x132d2e, 0x447448, 0xcfc881, 0x8bff6e],
    [0x401d1a, 0xa66024, 0xffca3f, 0xffb20a],
    [0x14152a, 0x34265c, 0xb2b5c9, 0x977fff],
    [0x302040, 0x815178, 0xf1c4b9, 0xff7db2],
    [0x2e1628, 0x962431, 0xffc447, 0xffefad],
  ][index];
  const bone = 0xffedd1,
    coal = 0x130f1c;
  const high = !isSoftware,
    stocky = index === 5 || index === 2;
  const trunk = group(parent, 0, 2.51, 0),
    neck = group(trunk, 0, 0.19, 1.21),
    head = group(neck, 0, 0.68, 0.96),
    jaw = group(head, 0, -0.21, 0.28),
    eyes = group(head),
    sections = new Map(),
    limbs = [],
    fans = [],
    tails = [];
  const ceramic = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.58,
    metalness: 0.14,
  });
  const light = new T.MeshBasicMaterial({ color: fire, vertexColors: true });
  // Sweep elliptical rings along a centreline. Parallel transport prevents
  // the sections of a horn from twisting when a tangent goes vertical.
  function form(root, col, path, n = high ? 9 : 6) {
    let d = sections.get(root);
    if (!d) sections.set(root, (d = { p: [], c: [], f: [] }));
    const color = C(col),
      tangent = V(),
      axis = V(),
      cross = V(),
      v = V();
    const first = d.p.length / 3;
    for (let i = 0; i < path.length; i++) {
      const [x, y, z, w, h = w] = path[i],
        a = path[max(0, i - 1)],
        b = path[min(path.length - 1, i + 1)];
      tangent.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]).normalize();
      if (!i || abs(axis.dot(tangent)) > 0.98) {
        if (abs(tangent.x) < 0.87) axis.set(1, 0, 0);
        else axis.set(0, 1, 0);
      }
      cross.crossVectors(tangent, axis).normalize();
      axis.crossVectors(cross, tangent).normalize();
      for (let j = 0; j < n; j++) {
        const a = (j * tau) / n;
        v.copy(axis)
          .multiplyScalar(w * cos(a))
          .addScaledVector(cross, h * sin(a));
        d.p.push(x + v.x, y + v.y, z + v.z);
        const tone =
          0.9 + (0.12 * v.y) / (max(w, h) || 1) + 0.07 * sin(3 * a + 0.4 * i);
        d.c.push(color.r * tone, color.g * tone, color.b * tone);
        const k = first + i * n + j,
          l = first + i * n + ((j + 1) % n);
        if (i) d.f.push(k - n, l - n, k, k, l - n, l);
        if (j > 0 && j < n - 1) {
          if (i === 0) d.f.push(first, l, k);
          if (i === path.length - 1) d.f.push(first + i * n, k, l);
        }
      }
    }
  }
  const oval = (root, col, x, y, z, w, h, d) =>
    form(
      root,
      col,
      [-1, -0.75, 0, 0.75, 1].map((v) => {
        const r = sqrt(max(0.001, 1 - v * v));
        return [x, y, z + d * v, w * r, h * r];
      }),
    );
  const scale = stocky ? 1.19 : 1;
  form(
    trunk,
    hide,
    [
      [-2, 0.21],
      [-1.71, 0.63],
      [-1.23, 0.86],
      [-0.6, 0.74],
      [0, 0.85],
      [0.83, 1.12],
      [1.41, 1.03],
      [1.85, 0.56],
      [2, 0.07],
    ].map(([z, r]) => [0, z * 0.08, z, 0.92 * r * scale, r]),
    high ? 18 : 9,
  );
  form(neck, ruff, [
    [0, -0.29, -0.4, 0.68],
    [0, 0.2, 0.04, 1.06 * scale],
    [0, 0.52, 0.53, 0.86],
    [0, 0.66, 0.95, 0.51],
  ]);
  oval(head, hide, 0, 0, 0.18, 0.75 * scale, 0.72, 0.83);
  oval(head, ruff, 0, -0.13, 0.85, 0.46, 0.31, 0.63);
  oval(head, coal, 0, -0.065, 1.36, 0.325, 0.185, 0.203);
  oval(jaw, coal, 0, -0.14, 0.55, 0.42, 0.161, 0.64);
  oval(jaw, ruff, 0, -0.23, 0.56, 0.39, 0.134, 0.59);
  // Enamel faceplate, cleft at the bridge of the nose.
  form(head, metal, [
    [0, 0.49, 0.1, 0.31, 0.19],
    [0, 0.58, 0.51, 0.42, 0.15],
    [0, 0.28, 0.93, 0.19, 0.09],
    [0, 0.018, 1.24, 0.08, 0.035],
  ]);
  oval(eyes, 0xffffff, 0, 0.48, 0.795, 0.084, 0.13, 0.067);
  for (const side of [-1, 1]) {
    const draw = (root, col, points, n) =>
      form(
        root,
        col,
        points.map(([x, ...rest]) => [side * x, ...rest]),
        n,
      );
    draw(head, hide, [
      [0.43, 0.24, -0.09, 0.31],
      [0.72, 0.58, -0.21, 0.25, 0.14],
      [0.94, 0.98, -0.42, 0.009],
    ]);
    draw(head, metal, [
      [0.23, 0.25, 0.97, 0.09],
      [0.59, 0.37, 0.72, 0.17],
      [0.94, 0.58, 0.37, 0.012],
    ]);
    draw(eyes, 0xffffff, [
      [0.234, 0.124, 0.965, 0.018],
      [0.418, 0.17, 0.856, 0.078],
      [0.641, 0.246, 0.69, 0.01],
    ]);
    draw(head, bone, [
      [0.32, -0.21, 1.08, 0.1],
      [0.34, -0.42, 1.14, 0.061],
      [0.29, index === 5 ? -0.92 : -0.63, 1.21, 0.006],
    ]);
    for (let j = 0; j < 4; j++)
      draw(
        jaw,
        bone,
        [
          [0.31, -0.136, 0.44 + 0.154 * j, 0.056],
          [0.31, 0.037, 0.48 + 0.154 * j, 0.005],
        ],
        5,
      );
    for (let j = 0; j < 5; j++)
      draw(head, j === 2 ? metal : ruff, [
        [0.49, 0.25 - 0.13 * j, 0.36, 0.184],
        [0.79, 0.13 - 0.175 * j, 0.11, 0.156],
        [1.09 - 0.055 * j, 0.14 - 0.224 * j, -0.22, 0.003],
      ]);
    // Raised constellations echo the territory mark along the shoulders.
    for (let j = 0; j <= index % 3; j++) {
      draw(
        eyes,
        0xffffff,
        [
          [0.56, 0.28 - j * 0.126, 0.64, 0.032],
          [0.754, 0.263 - j * 0.16, 0.482, 0.044],
          [0.836, 0.298 - j * 0.215, 0.371, 0.008],
        ],
        5,
      );
    }
    // Each silhouette tells the story of a territory.
    if (index === 0 || index === 8) {
      draw(head, metal, [
        [0.38, 0.48, 0.22, 0.19],
        [0.62, 0.94, 0.19, 0.14],
        [1.25, 1.15, -0.12, 0.12],
        [1.58, 1.67, -0.51, 0.069],
        [1.59, 2.03, -0.69, 0.004],
      ]);
      for (let j = 0; j < 3; j++)
        draw(head, j === 1 ? metal : bone, [
          [0.63 + 0.32 * j, 0.95 + 0.13 * j, 0.17 - 0.16 * j, 0.088],
          [0.57 + 0.34 * j, 1.25 + 0.22 * j, 0.3 - 0.16 * j, 0.058],
          [0.42 + 0.37 * j, 1.47 + 0.23 * j, 0.36 - 0.23 * j, 0.008],
        ]);
    } else if (index === 1 || index === 5) {
      const curl = [];
      for (let j = 0; j <= 17; j++) {
        const a = j * 0.311,
          r = (1 - j * 0.042) * (index === 5 ? 0.86 : 1.024);
        curl.push([
          0.56 + j * 0.056,
          0.15 + r * cos(a),
          0.15 - r * sin(a),
          0.282 - j * 0.016,
        ]);
      }
      draw(head, metal, curl);
    } else if (index === 4) {
      for (let j = 0; j < 4; j++)
        draw(jaw, j === 0 ? metal : ruff, [
          [0.23, -0.19, 0.82 - 0.13 * j, 0.065],
          [0.53 + j * 0.1, -0.54, 0.93, 0.056],
          [0.84 + 0.16 * j, -0.83, 0.56, 0.043],
          [0.93 + j * 0.13, -1.2, 0.17, 0.003],
        ]);
    } else {
      const pointed = index === 3 ? bone : metal;
      draw(head, pointed, [
        [0.4, 0.37, 0.05, 0.24],
        [0.83, 0.74, -0.16, 0.22],
        [1.39, 0.91, -0.56, 0.133],
        [index === 7 ? 2.15 : 1.64, index === 3 ? 1.99 : 1.25, -0.9, 0.003],
      ]);
      if (index === 2 || index === 7)
        for (let j = 0; j < 4; j++)
          draw(
            head,
            metal,
            [
              [0.7 + 0.26 * j, 0.72 + 0.11 * j, -0.13 - 0.16 * j, 0.083],
              [0.68 + 0.27 * j, 1.18 + 0.24 * j, -0.08 - 0.16 * j, 0.018],
            ],
            4,
          );
    }
    const fan = group(neck, 0.51 * side, 0.41, 0.01);
    fans.push({ side, fan });
    const spread = [1.02, 1.31, 1.03, 0.99, 1.53, 0.93, 2.46, 1.06, 1.83][
      index
    ];
    for (let j = 0; j < (high ? 3 : 2); j++)
      for (let k = 0; k < 9; k++) {
        const a = index === 6 ? 1.12 - 0.235 * k : 1.15 - 0.31 * k,
          dx = cos(a),
          dy = sin(a),
          l = spread * (1 - j * 0.163) * (0.96 + 0.123 * sin(k * 13));
        draw(
          fan,
          j === 1 && k % 2 === 0 ? metal : j === 2 ? hide : ruff,
          [
            [0.14, 0.09, 0.13 * j, 0.165],
            [0.285 + dx * 0.44, dy * 0.51, 0.13 * j, 0.22, 0.15],
            [
              0.39 + dx * 0.77 * l,
              dy * 0.77 * l - 0.04,
              -0.49 * l + 0.13 * j,
              0.158,
              0.102,
            ],
            [0.33 + dx * l, dy * l - 0.21, -1.2 * l + 0.13 * j, 0.003],
          ],
          6,
        );
      }
    for (const front of [1, -1]) {
      const limb = group(trunk, 0.65 * side * scale, 0, 1.18 * front),
        shin = group(limb, 0, -1.15, -0.22 * front);
      form(limb, hide, [
        [0, 0.69, 0, 0.14],
        [0, 0.25, 0, 0.47],
        [0, -0.36, 0.09, 0.51],
        [0, -0.98, -0.23 * front, 0.31],
        [0, -1.3, -0.25 * front, 0.19],
      ]);
      form(shin, hide, [
        [0, 0.18, 0, 0.21],
        [0, -0.08, 0, 0.28],
        [0, -0.61, 0.08 * front, 0.18],
        [0, -1.17, 0.21 * front, 0.236],
      ]);
      for (let j = 0; j < 2; j++)
        form(shin, metal, [
          [0, -0.49 - j * 0.17, 0.083 * front, 0.231],
          [0, -0.564 - j * 0.17, 0.083 * front, 0.225],
        ]);
      const paw = group(shin, 0, -1.14, 0.22 * front);
      oval(paw, coal, 0, 0, 0.12, 0.352, 0.218, 0.43);
      for (let j = -1; j <= 1; j++)
        form(
          paw,
          bone,
          [
            [j * 0.176, 0.01, 0.31, 0.088],
            [j * 0.209, -0.05, 0.5, 0.069],
            [j * 0.23, -0.17, 0.68, 0.005],
          ],
          5,
        );
      limbs.push({ side, front, limb, shin, paw });
    }
  }
  // A raven bill, a marsh lure, charting crystals and a honeycomb visor.
  if (index === 6)
    form(head, metal, [
      [0, 0.32, 0.5, 0.411, 0.23],
      [0, 0.166, 1.127, 0.323, 0.214],
      [0, 0.066, 1.584, 0.279, 0.17],
      [0, -0.116, 1.79, 0.125, 0.122],
      [0, -0.433, 1.764, 0.007],
    ]);
  if (index === 4) {
    form(head, ruff, [
      [0, 0.56, 0.12, 0.14],
      [0, 1.23, 0.15, 0.108],
      [0, 1.56, 0.77, 0.068],
      [0, 1.46, 1.29, 0.052],
      [0, 1.18, 1.53, 0.031],
    ]);
    oval(eyes, 0xffffff, 0, 1.08, 1.53, 0.118, 0.165, 0.118);
  }
  if (index === 3)
    for (let j = -2; j <= 2; j++) {
      const h = 0.74 - 0.175 * abs(j);
      form(
        head,
        metal,
        [
          [0.226 * j, 0.43, 0.21, 0.158],
          [0.248 * j, 0.73, 0.11, 0.136],
          [0.27 * j, 0.94 + h * 0.44, -0.058, 0.102],
          [0.29 * j, 0.94 + h, -0.124, 0.005],
        ],
        5,
      );
    }
  if (index === 5)
    for (let j = -1; j <= 1; j++) {
      const y = 0.566 + 0.145 * abs(j);
      form(
        head,
        metal,
        [
          [0.247 * j, y, 0.33, 0.175],
          [0.247 * j, y, 0.73, 0.153],
        ],
        6,
      );
      form(
        eyes,
        0xffffff,
        [
          [0.247 * j, y, 0.716, 0.108],
          [0.247 * j, y, 0.736, 0.108],
        ],
        6,
      );
    }
  if (index === 8)
    for (let j = -2; j <= 2; j++) {
      form(
        head,
        metal,
        [
          [j * 0.157, 0.61, 0.36, 0.14],
          [j * 0.184, 1.02, 0.4, 0.118],
          [j * 0.21, 1.72 - 0.22 * abs(j), 0.56, 0.012],
        ],
        5,
      );
      oval(eyes, 0xffffff, j * 0.185, 0.94, 0.52, 0.041, 0.09, 0.044);
    }
  let tip = group(trunk, 0, 0.41, -1.67);
  for (let i = 0; i < 5; i++) {
    if (i) tip = group(tip, 0, 0, -0.526);
    const r = 0.31 - i * 0.04;
    form(tip, i === 3 ? metal : hide, [
      [0, 0, 0.061, r],
      [0, 0, -0.28, r + 0.018],
      [0, 0, -0.59, r - 0.031],
    ]);
    if (index === 2 || index === 7 || index === 8)
      form(
        tip,
        metal,
        [
          [0, r * 0.75, -0.12, r * 0.49],
          [0, r + 0.16, -0.23, r * 0.26],
          [0, r + 0.33, -0.416, 0.004],
        ],
        5,
      );
    if (i === 4)
      form(tip, ruff, [
        [0, 0, -0.24, 0.16],
        [0, 0.13, -0.6, 0.383],
        [0, 0.24, -0.92, 0.231],
        [0, 0.41, -1.39, 0.011],
      ]);
    tails.push(tip);
  }
  for (const [root, { p, c, f }] of sections) {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(c, 3));
    g.setIndex(f);
    g.computeVertexNormals();
    const m = mesh(root, g, root === eyes ? light : ceramic);
    m.castShadow = root !== eyes && high;
  }
  sections.clear();
  const world = V(),
    last = parent.getWorldPosition(V()),
    tone = C(fire),
    white = C(0xffffff);
  const upper = Math.hypot(1.15, 0.22),
    lower = Math.hypot(1.14, 0.22),
    shoulder = Math.atan2(0.22, 1.15),
    ankle = Math.atan2(0.22, 1.14);
  let stride = 0,
    phase = 0,
    previous = 0;
  function tick(t, charge = 0, hurt = 0) {
    const dt = clamp(t - previous, 0, 0.075),
      distance = parent.getWorldPosition(world).distanceTo(last);
    previous = t;
    last.copy(world);
    stride = mix(
      stride,
      dt && distance < 3 ? clamp(distance / (dt * 4)) : 0,
      1 - exp(-12 * dt),
    );
    phase += min(0.63, distance * 2.5);
    const breath = sin(t * 2.6 + index),
      crouch = 0.34 * charge + 0.16 * hurt;
    trunk.position.y =
      2.51 + 0.017 * breath - crouch + 0.044 * stride * sin(2 * phase);
    trunk.rotation.z = 0.036 * stride * sin(phase) + hurt * 0.09;
    neck.rotation.x = 0.22 * charge - 0.21 * hurt + 0.035 * breath;
    head.rotation.set(
      0.05 * breath - 0.16 * hurt,
      0.109 * sin(t * 1.13 + index) * (1 - charge),
      0.037 * sin(t * 1.73),
    );
    jaw.rotation.x = 0.093 + 0.041 * breath + 0.46 * charge + 0.29 * hurt;
    ceramic.emissive
      .copy(tone)
      .multiplyScalar(0.17 * charge * charge + 0.61 * hurt);
    light.color.copy(tone).lerp(white, 0.69 * charge);
    for (const { side, fan } of fans)
      fan.rotation.z = side * (charge * 0.39 + 0.041 * breath - 0.12 * hurt);
    // Solve each elbow against the ground plane during the warning crouch.
    // Diagonal paws carry the weight in pairs. The hind hocks bend forward.
    for (const { side, front, limb, shin, paw } of limbs) {
      const cycle = phase + (side * front < 0 ? PI : 0) + 0.12 * front;
      const step = 0.57 * sin(cycle) * stride;
      const lift = max(0, cos(cycle)) * 0.34 * stride;
      const height =
        trunk.position.y +
        limb.position.x * sin(trunk.rotation.z) -
        0.218 -
        lift;
      const length = min(upper + lower, Math.hypot(step, height)),
        angle = Math.atan2(-step, height);
      const proximal = Math.acos(
        clamp(
          (length * length + upper * upper - lower * lower) /
            (2 * length * upper),
          -1,
          1,
        ),
      );
      const distal = Math.acos(
        clamp(
          (length * length + lower * lower - upper * upper) /
            (2 * length * lower),
          -1,
          1,
        ),
      );
      limb.rotation.x = angle + front * (proximal - shoulder);
      shin.rotation.x = angle - front * (distal - ankle) - limb.rotation.x;
      paw.rotation.x = -limb.rotation.x - shin.rotation.x - 0.32 * lift;
    }
    tails.forEach((a, i) => {
      a.rotation.y = 0.31 * sin(t * 2.7 - 0.58 * i + index);
      a.rotation.x =
        0.19 * cos(t * 2.1 - 0.72 * i) + charge * 0.12 - (i === 0 ? 0.61 : 0);
    });
  }
  tick(0);
  return { tick };
}
