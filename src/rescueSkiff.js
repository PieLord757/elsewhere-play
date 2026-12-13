// The river launch uses the waterline as its origin. The passenger deck is
// 35 cm above that line and the stem points down local negative Z.
function rescueSkiff() {
  const boat = group();
  boat.name = "The kingfisher";
  const spruce = 0xc1834a,
    tar = 0x3b201c,
    copper = 0xeaa74a,
    jade = 0x176468,
    ivory = 0xffe9bc,
    red = 0xae4024;
  const boards = [],
    fittings = [],
    lamps = [],
    shafts = [];
  const width = (u) => 1.04 - (u < 0 ? 0.98 : 0.45) * u * u;
  const sheer = (u) => u * u * (u < 0 ? 0.47 : 0.19);
  // Sweep the cross-section from the narrow stem to the square stern.
  // Each pair of chines has its own colour and grain direction.
  const profile = [
    [0, -0.32, tar],
    [0.64, -0.17, tar],
    [0.87, 0.045, red],
    [0.915, 0.17, 0x763724],
    [0.951, 0.31, 0x975131],
    [0.973, 0.45, jade],
    [0.984, 0.55, copper],
    [0.988, 0.58, jade],
    [1, 0.68, tar],
    [1, 0.735, spruce],
    [0.906, 0.735, tar],
    [0.906, 0.67, 0x865131],
    [0.864, 0.31, tar],
  ];
  const pos = [],
    uv = [],
    rgb = [],
    indices = [];
  const panel = (a, b, c, d, color, u, v) => {
    const n = pos.length / 3,
      tone = C(color);
    for (const point of [a, b, c, d]) {
      pos.push(...point);
      rgb.push(tone.r, tone.g, tone.b);
    }
    uv.push(u, 0, v, 0, v, 0.18, u, 0.18);
    indices.push(n, n + 1, n + 2, n, n + 2, n + 3);
  };
  for (const sign of [-1, 1]) {
    const corner = (i, u) => {
      const [scale, h] = profile[i];
      return [
        sign * width(u) * scale,
        h + sheer(u) * smooth(0.23, 0.71, h),
        2.3 * u,
      ];
    };
    for (let i = 0; i < profile.length - 1; i++) {
      for (let j = 0; j < 28; j++) {
        const u = j / 14 - 1,
          v = (j + 1) / 14 - 1;
        panel(
          corner(i, u),
          corner(i, v),
          corner(i + 1, v),
          corner(i + 1, u),
          profile[i][2],
          j / 14,
          (j + 1) / 14,
        );
      }
      for (const u of [-1, 1]) {
        const a = corner(i, u),
          b = corner(i + 1, u);
        panel(a, b, [0, b[1], b[2]], [0, a[1], a[2]], profile[i][2], 0, 0.55);
      }
    }
    for (let i = 1; i < 16; i++) {
      const u = i / 8 - 1;
      fittings.push([
        sign * (width(u) + 0.006),
        0.5 + sheer(u) * 0.65,
        2.3 * u,
        0.021,
        0.05,
        0.021,
        copper,
        0,
        0,
        PI / 2,
      ]);
      if (i % 2)
        boards.push([
          sign * 0.863 * width(u),
          0.5 + sheer(u) * 0.5,
          u * 2.3,
          0.063,
          0.37 + sheer(u),
          0.1,
          tar,
          0,
          -sign * u * 0.37,
          -sign * 0.09,
        ]);
    }
    boards.push([sign * 0.93, 0.76, 0.78, 0.17, 0.1, 0.34, copper]);
    // Raised lamp cages leave the central view ahead unobstructed.
    const x = sign * 0.685,
      z = 1.81;
    fittings.push(
      [x, 0.86, z, 0.045, 0.54, 0.045, tar],
      [x, 1.12, z, 0.16, 0.055, 0.16, copper],
      [x, 1.47, z, 0.16, 0.055, 0.16, tar],
      [x, 1.57, z, 0.049, 0.095, 0.049, copper],
    );
    lamps.push([x, 1.3, z, 0.118, 0.31, 0.118, 0xffda75]);
    for (let k = 0; k < 6; k++)
      fittings.push([
        x + 0.13 * sin((k * PI) / 3),
        1.3,
        z + 0.13 * cos((k * PI) / 3),
        0.012,
        0.33,
        0.012,
        tar,
      ]);
    // Each sweep pivots at its own oarlock. The blade dives on the pull
    // and clears the water on the return stroke.
    const shaft = group(boat, sign * 0.96, 0.84, 0.78);
    shafts.push({ shaft, sign });
    batch(shaft, cube, [
      [sign * 0.98, 0, 0, 2.96, 0.068, 0.068, spruce],
      [sign * 2.18, 0, 0, 0.83, 0.08, 0.23, jade],
      [sign * 2.32, 0, 0, 0.076, 0.085, 0.235, ivory],
      [sign * 2.56, 0, 0, 0.08, 0.085, 0.23, copper],
      [sign * 0.12, 0, 0, 0.18, 0.083, 0.083, tar],
      [-sign * 0.43, 0, 0, 0.26, 0.084, 0.084, red],
    ]);
  }
  const skin = new T.BufferGeometry();
  skin.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  skin.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  skin.setAttribute("color", new T.Float32BufferAttribute(rgb, 3));
  skin.setIndex(indices);
  skin.computeVertexNormals();
  finishSurface(
    mesh(
      boat,
      skin,
      new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide }),
    ),
    "wood",
  );
  for (let i = 0; i < 32; i++) {
    const z = 4.6 * ((i + 0.5) / 32 - 0.5);
    boards.push([
      0,
      0.302,
      z,
      1.78 * width(z / 2.3),
      0.096,
      0.141,
      i % 3 ? spruce : 0xab7142,
    ]);
  }
  // Transom bench, mooring line, brass cleats and the painted bow cap.
  boards.push(
    [0, 0.68, 1.03, 1.7, 0.1, 0.4, spruce],
    [0, 0.63, -0.65, 1.63, 0.1, 0.42, spruce],
    [0, 0.68, 1.93, 1.19, 0.13, 0.63, tar],
    [0, 0.76, 1.93, 1.18, 0.045, 0.57, jade],
    [0, 0.86, -1.85, 0.7, 0.08, 0.58, red],
    [0, 0.97, -2.22, 0.13, 0.7, 0.16, tar],
    [0, 1.34, -2.22, 0.16, 0.12, 0.2, copper],
    [0, 0.51, 2.32, 0.85, 0.23, 0.03, jade],
  );
  for (let i = 0; i < 3; i++) {
    const rope = mesh(
      boat,
      new T.TorusGeometry(0.13 + i * 0.044, 0.024, 5, 22),
      0xd5a771,
      -0.26,
      0.819,
      1.92,
    );
    rope.rotation.x = PI / 2;
  }
  fittings.push(
    [0.27, 0.91, 1.92, 0.047, 0.27, 0.047, copper],
    [0.27, 1.03, 1.92, 0.048, 0.32, 0.048, copper, 0, 0, PI / 2],
  );
  finishSurface(batch(boat, cube, boards), "wood");
  finishSurface(batch(boat, rod, fittings), "bronze");
  const glow = batch(boat, rod, lamps, false, new T.MeshBasicMaterial());
  const spray = batch(
    boat,
    round,
    Array.from({ length: 72 }, () => [0, 0, 0, 1, 1, 1, 0xe5fcff]),
    false,
    new T.MeshBasicMaterial({
      transparent: true,
      opacity: 0.7,
      depthWrite: false,
    }),
  );
  spray.frustumCulled = false;
  spray.renderOrder = 3;
  const drop = new T.Object3D();
  let previous,
    phase = 0,
    trail = 0;
  boat.tick = (t, speed, turn) => {
    const dt = previous === undefined ? 0 : clamp(t - previous, 0, 0.1);
    previous = t;
    const power = clamp(abs(speed) / 12);
    phase += dt * (1.8 + power * 4.7);
    boat.stroke = power * sin(phase);
    trail += dt * (0.24 + power * 0.94);
    for (const { shaft, sign } of shafts) {
      const stroke = clamp(power * 1.8 - turn * sign * 0.52);
      shaft.rotation.y =
        -sign * (stroke * 0.58 * sin(phase) - 0.34 * (1 - stroke));
      shaft.rotation.z = -sign * (0.21 + stroke * (0.04 + 0.21 * cos(phase)));
    }
    glow.material.color.setScalar(1.5 + 0.13 * cos(t * 7) + 0.08 * sin(t * 14));
    spray.visible = power > 0.025;
    if (!spray.visible) return;
    for (let i = 0; i < spray.count; i++) {
      const u = (trail + i * 0.618034) % 1,
        side = i % 2 ? 1 : -1;
      const spread = 0.11 * sin(i * 9.1 + u * 3);
      const size = (0.065 + 0.075 * power) * sin(u * PI);
      drop.position.set(
        side * (0.74 + u * 1.48 + spread) - turn * u * u,
        0.038 + power * 0.115 * sin(i * 3.5 + u * 5) ** 2,
        -1.17 + u * (4.2 + 3.3 * power),
      );
      drop.scale.set(size, size * 0.32, size * (1.2 + 1.7 * power));
      drop.rotation.y = side * 0.29 - turn * u * 0.35;
      drop.updateMatrix();
      spray.setMatrixAt(i, drop.matrix);
    }
    spray.instanceMatrix.needsUpdate = true;
  };
  return boat;
}
