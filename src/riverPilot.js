// Build a single articulated mesh per pilot. The bind pose faces negative Z.
// The small pieces share vertex colours, one material and one shadow draw.
function riverPilot(index = 0) {
  const who = Math.abs(Math.trunc(index)) % 4;
  const [coat, lining, skin, hair, height] = [
    [0x236875, 0xe96a30, 0xc47d55, 0x291c21, 0.91],
    [0x833546, 0x49afae, 0x905639, 0x191827, 0.98],
    [0x2e4366, 0xf0ad3e, 0xe1a071, 0x42312e, 1.04],
    [0xb04a27, 0x1e5966, 0xb97148, 0xd3c2ad, 1],
  ][who];
  const leather = 0x532f28,
    ink = 0x211c2a,
    brass = 0xffbc59,
    linen = 0xffe5b4;
  const actor = group(),
    bones = [],
    position = [],
    color = [],
    weights = [],
    joints = [],
    faces = [];
  function joint(parent, x, y, z) {
    const j = new T.Bone();
    j.position.set(x, y, z);
    if (parent) parent.add(j);
    j.userData.slot = bones.length;
    bones.push(j);
    return j;
  }
  const pelvis = joint(null, 0, 0.96, 0),
    spine = joint(pelvis, 0, 0.06, 0),
    head = joint(spine, 0, 0.54, -0.018),
    lids = joint(head, 0, 0.189, -0.132);
  const cape = joint(spine, 0, 0.465, 0.147),
    hem = joint(cape, 0, -0.428, 0.083);
  const legs = [],
    arms = [];
  pelvis.updateMatrixWorld(true);
  // The profile runs from bottom to top. Rows give height, lateral radius,
  // depth radius and optional forward displacement of the ring centre.
  function part(node, tint, x, y, z, rows, n = 10) {
    const base = position.length / 3,
      c = C(tint);
    const center = V().setFromMatrixPosition(node.matrixWorld);
    rows.forEach(([h, w, d, offset = 0], row) => {
      for (let k = 0; k < n; k++) {
        const a = (k * tau) / n;
        position.push(
          center.x + x + sin(a) * w,
          center.y + y + h,
          center.z + z + offset + cos(a) * d,
        );
        color.push(c.r, c.g, c.b);
        weights.push(1, 0, 0, 0);
        joints.push(node.userData.slot, 0, 0, 0);
        if (row) {
          const i = base + (row - 1) * n + k,
            b = base + (row - 1) * n + ((k + 1) % n);
          faces.push(i, b, i + n, b, b + n, i + n);
        }
      }
    });
  }
  function oval(node, c, x, y, z, w, h, d, n = 8) {
    part(
      node,
      c,
      x,
      y,
      z,
      [
        [-h, 0, 0],
        [-0.68 * h, 0.74 * w, 0.74 * d],
        [0, w, d],
        [0.68 * h, 0.74 * w, 0.74 * d],
        [h, 0, 0],
      ],
      n,
    );
  }
  function band(node, c, y, w, h, d, z = 0, x = 0) {
    part(
      node,
      c,
      x,
      y,
      z,
      [
        [-h / 2, 0, 0],
        [-h / 2, w, d],
        [h / 2, w, d],
        [h / 2, 0, 0],
      ],
      12,
    );
  }
  // The coat tapers to a cinched belt. The outer lapel crosses the chest.
  part(
    spine,
    coat,
    0,
    0,
    0,
    [
      [-0.22, 0, 0],
      [-0.22, 0.275, 0.192],
      [-0.05, 0.21, 0.155],
      [0.11, 0.19, 0.137],
      [0.33, 0.242, 0.17],
      [0.432, 0.26, 0.139],
      [0.5, 0.12, 0.099],
      [0.5, 0, 0],
    ],
    16,
  );
  band(spine, lining, -0.193, 0.273, 0.027, 0.195);
  band(spine, leather, 0.027, 0.218, 0.095, 0.17);
  oval(spine, brass, 0, 0.03, -0.171, 0.054, 0.046, 0.013);
  oval(spine, ink, 0, 0.03, -0.185, 0.025, 0.025, 0.008);
  for (let i = 0; i < 9; i++) {
    const u = i / 8;
    oval(
      spine,
      leather,
      0.356 * (u - 0.5),
      0.084 + u * 0.36,
      -0.15 + 0.03 * abs(2 * u - 1) - 0.036 * sin(u * PI),
      0.048,
      0.048,
      0.018,
    );
  }
  for (let i = 0; i < 4; i++)
    oval(spine, brass, 0.062, 0.13 + i * 0.078, -0.158, 0.015, 0.016, 0.012);
  oval(spine, leather, 0.205, -0.043, -0.093, 0.094, 0.11, 0.066);
  oval(spine, brass, 0.205, -0.022, -0.161, 0.016, 0.015, 0.009);
  band(spine, skin, 0.525, 0.098, 0.149, 0.091);
  for (let i = 0; i < 3; i++)
    oval(
      spine,
      i === 1 ? linen : lining,
      0,
      0.464 + i * 0.036,
      -0.019,
      0.252 - i * 0.019,
      0.062,
      0.188 - i * 0.013,
      14,
    );
  part(
    head,
    skin,
    0,
    0,
    0,
    [
      [0.01, 0.047, 0.055, -0.04],
      [0.051, 0.104, 0.111, -0.015],
      [0.145, 0.147, 0.152],
      [0.218, 0.15, 0.155],
      [0.32, 0.133, 0.13],
      [0.37, 0, 0],
    ],
    16,
  );
  oval(head, hair, 0, 0.249, 0.051, 0.172, 0.19, 0.157, 16);
  oval(head, hair, 0, 0.317, -0.008, 0.164, 0.116, 0.168, 14);
  oval(head, skin, 0, 0.148, -0.147, 0.027, 0.045, 0.033);
  oval(head, 0x76392e, 0, 0.089, -0.135, 0.041, 0.009, 0.008);
  for (const s of [-1, 1]) {
    oval(head, skin, s * 0.142, 0.16, 0.007, 0.032, 0.053, 0.031);
    oval(head, brass, s * 0.152, 0.111, -0.008, 0.015, 0.025, 0.013);
    oval(lids, ink, s * 0.063, 0, -0.012, 0.019, 0.023, 0.011);
    oval(lids, linen, s * 0.063 - 0.005, 0.007, -0.022, 0.005, 0.005, 0.004, 5);
    oval(head, hair, s * 0.066, 0.236, -0.139, 0.045, 0.012, 0.014);
    oval(head, hair, s * 0.132, 0.254, -0.072, 0.029, 0.091, 0.053);
    const thigh = joint(pelvis, s * 0.117, -0.005, 0),
      shin = joint(thigh, 0, -0.419, 0),
      boot = joint(shin, 0, -0.412, 0);
    const arm = joint(spine, s * 0.261, 0.408, 0),
      elbow = joint(arm, 0, -0.322, 0);
    legs.push({ thigh, shin, boot, s });
    arms.push({ arm, elbow, s });
    thigh.updateMatrixWorld(true);
    arm.updateMatrixWorld(true);
    oval(thigh, ink, 0, -0.218, 0, 0.116, 0.306, 0.124);
    oval(shin, ink, 0, -0.115, 0, 0.093, 0.181, 0.09);
    part(shin, leather, 0, 0, 0, [
      [-0.431, 0.092, 0.096],
      [-0.28, 0.08, 0.083],
      [-0.122, 0.104, 0.115],
      [-0.09, 0.102, 0.11],
    ]);
    band(shin, lining, -0.105, 0.109, 0.036, 0.121);
    oval(boot, leather, 0, -0.034, -0.055, 0.102, 0.085, 0.175);
    oval(boot, ink, 0, -0.092, -0.057, 0.108, 0.032, 0.18);
    oval(arm, coat, 0, -0.134, 0, 0.107, 0.229, 0.108);
    band(arm, brass, -0.19, 0.111, 0.017, 0.112);
    oval(elbow, coat, 0, -0.082, 0, 0.094, 0.168, 0.089);
    band(elbow, lining, -0.177, 0.091, 0.087, 0.091);
    band(elbow, brass, -0.218, 0.089, 0.016, 0.09);
    oval(elbow, skin, 0, -0.302, 0, 0.059, 0.118, 0.062);
    oval(elbow, skin, -s * 0.044, -0.288, -0.033, 0.031, 0.062, 0.041);
  }
  // Different silhouettes distinguish the apprentice, navigator, lookout
  // and elder, even before their names appear.
  if (who === 0) {
    oval(head, coat, 0, 0.367, 0.016, 0.196, 0.147, 0.204, 14);
    band(head, lining, 0.319, 0.209, 0.066, 0.21);
    oval(head, brass, 0, 0.319, -0.21, 0.028, 0.026, 0.012);
  } else if (who === 1) {
    oval(head, hair, 0, 0.42, 0.127, 0.135, 0.15, 0.145);
    band(head, brass, 0.395, 0.14, 0.032, 0.146, 0.118);
    for (let i = 0; i < 5; i++)
      oval(
        head,
        i === 4 ? brass : hair,
        0.143,
        0.15 - i * 0.066,
        0.148,
        0.058,
        0.057,
        0.052,
      );
  } else if (who === 2) {
    part(
      head,
      0xbb7431,
      0,
      0,
      0,
      [
        [0.316, 0, 0],
        [0.303, 0.344, 0.338],
        [0.347, 0.228, 0.225],
        [0.508, 0.046, 0.046],
        [0.51, 0, 0],
      ],
      20,
    );
    band(head, lining, 0.38, 0.2, 0.033, 0.2);
  } else {
    oval(head, hair, 0, 0.055, 0.12, 0.163, 0.212, 0.111);
    for (let j = 0; j < 4; j++)
      oval(
        head,
        j === 1 ? brass : coat,
        0,
        0.326 + 0.033 * j,
        0.013,
        0.19 - j * 0.012,
        0.069,
        0.19 - j * 0.014,
        14,
      );
  }
  // A double sided woven mantle, with a second bone below the shoulders.
  for (let row = 0; row <= 12; row++) {
    const u = row / 12,
      v = smooth(0.29, 0.77, u);
    for (let i = 0; i <= 10; i++) {
      const q = (i - 5) / 5,
        idx = position.length / 3;
      position.push(
        q * (0.24 + 0.102 * u),
        1.485 - 0.8 * u + 0.06 * q * q * u,
        0.164 + 0.208 * u - 0.093 * q * q + 0.014 * cos(q * PI * 4),
      );
      const c = C(
        row === 11 || abs(q) === 1
          ? brass
          : abs(row - 5) + abs(i - 5) === 3
            ? linen
            : lining,
      );
      color.push(c.r, c.g, c.b);
      weights.push(1 - v, v, 0, 0);
      joints.push(cape.userData.slot, hem.userData.slot, 0, 0);
      if (row && i) faces.push(idx - 12, idx - 1, idx, idx - 12, idx, idx - 11);
    }
  }
  const geo = new T.BufferGeometry();
  geo.setIndex(faces);
  geo.setAttribute("position", new T.Float32BufferAttribute(position, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(color, 3));
  geo.setAttribute("skinWeight", new T.Float32BufferAttribute(weights, 4));
  geo.setAttribute("skinIndex", new T.Uint16BufferAttribute(joints, 4));
  geo.computeVertexNormals();
  const figure = new T.SkinnedMesh(
    geo,
    new T.MeshStandardMaterial({
      vertexColors: true,
      side: T.DoubleSide,
      roughness: 0.81,
    }),
  );
  figure.add(pelvis);
  const rig = new T.Skeleton(bones);
  figure.bind(rig);
  geo.addEventListener("dispose", () => rig.dispose());
  figure.boundingSphere = new T.Sphere(V(0, 1, 0), 1.67);
  figure.castShadow = figure.receiveShadow = true;
  actor.add(figure);
  actor.scale.setScalar(height);
  actor.tick = (time, walking) => {
    const t = time + who * 1.73,
      w = t * 8.6,
      swing = sin(w),
      breath = sin(t * 2.55);
    let support = 0;
    spine.rotation.set(
      walking ? -0.116 : -0.025 + 0.026 * breath,
      walking ? 0.16 * swing : 0.083 * sin(t * 1.4),
      walking ? 0.045 * cos(w) : 0.018 * breath,
    );
    head.rotation.set(
      0.044 * sin(t * 2.2),
      0.22 * sin(t * 0.92) - spine.rotation.y * 0.78,
      0.039 * cos(t * 1.21),
    );
    lids.scale.y = 1 - 0.95 * smooth(0.992, 1, cos(t * 1.85));
    cape.rotation.x = (walking ? -0.31 : -0.06) + 0.054 * sin(t * 3.6);
    hem.rotation.set(
      -0.09 + 0.146 * sin(t * 4.4),
      0.15 * sin(t * 3),
      0.062 * cos(t * 2),
    );
    for (const { thigh, shin, boot, s } of legs) {
      const lift = walking ? max(0, s * cos(w)) : 0;
      thigh.rotation.x = walking ? 0.536 * s * swing + 0.25 * lift : 0.02 * s;
      shin.rotation.x = -0.79 * lift - 0.047;
      const knee = thigh.rotation.x + shin.rotation.x;
      boot.rotation.x = -knee * 0.66;
      // Ground the lower boot at the current stride, including toe pitch.
      const foot = knee + boot.rotation.x;
      const sole =
        0.092 * cos(foot) -
        0.057 * sin(foot) +
        Math.hypot(0.032 * cos(foot), 0.18 * sin(foot));
      support = max(
        support,
        0.005 + 0.419 * cos(thigh.rotation.x) + 0.412 * cos(knee) + sole,
      );
    }
    pelvis.position.y = support;
    for (const { arm, elbow, s } of arms) {
      arm.rotation.set(
        walking ? -0.48 * s * swing : 0.105 + 0.06 * breath,
        0,
        s * 0.104,
      );
      elbow.rotation.set(walking ? 0.26 : 0.54 + 0.1 * sin(t * 1.83 + s), 0, 0);
    }
  };
  // Apply after the idle pose. The boat supplies the same stroke phase
  // that drives the two oarlocks, independent of frame rate.
  actor.sit = (stroke = null) => {
    pelvis.position.y = 0.56;
    for (const { thigh, shin, boot } of legs) {
      thigh.rotation.x = 1.43;
      shin.rotation.x = -1.36;
      boot.rotation.x = -0.07;
    }
    if (stroke === null) return;
    spine.rotation.x = 0.22 * stroke - 0.04;
    for (const { arm, elbow, s } of arms) {
      arm.rotation.set(0.32 + stroke * 0.52, 0, s * 0.47);
      elbow.rotation.x = 0.64 - stroke * 0.25;
    }
  };
  actor.wave = (t, active) => {
    if (!active) return;
    const { arm, elbow } = arms[0];
    arm.rotation.set(0.48, 0, -2.08 + 0.13 * cos(t * 4));
    elbow.rotation.set(0.24, 0, -0.91 + 0.49 * sin(t * 6.6));
    head.rotation.z = -0.091;
  };
  actor.tick(0, false);
  return actor;
}
