// Pier coordinates are shared with the pilot's docking checks. Local +X
// faces the fairway on both banks. Keep the outer two metres free for crew.
function tidePort(lake) {
  const random = seeded(39714),
    root = group(),
    updates = [];
  root.name = "The floating exchange";
  const walnut = 0x633628,
    oak = 0xbb7b44,
    bronze = 0xd6a351,
    brass = 0xffcd69,
    linen = 0xffedc3;
  const docks = [
    [-19, -19, 0xbe4023],
    [19, -17, 0x157775],
    [-19, 12, 0x3c5087],
    [19, 14, 0xd98e23],
  ];
  const lit = new T.MeshBasicMaterial(),
    lineMat = new T.LineBasicMaterial({ color: 0x99825d });
  for (const [i, [x, z, color]] of docks.entries()) {
    const deck = group(root, x, 0.6, z);
    deck.name = ["Fruit quay", "Silk house", "Net loft", "Flour mill"][i];
    if (x > 0) deck.rotation.y = PI;
    const boards = [],
      poles = [],
      glow = [],
      wares = [],
      cloth = [],
      cord = [];
    function line(a, b) {
      cord.push(...a, ...b);
    }
    function cable(a, b, depth) {
      let last = a;
      for (let k = 1; k <= 12; k++) {
        const u = k / 12,
          point = a.map(
            (n, j) => mix(n, b[j], u) - (j === 1 ? depth * 4 * u * (1 - u) : 0),
          );
        line(last, point);
        last = point;
      }
    }
    // Deck, floating hulls, iron hoops and rope lashings.
    for (let n = 0; n < 32; n++)
      boards.push([
        n * 0.25 - 3.875,
        -0.08,
        0,
        0.25,
        0.16,
        8,
        n % 3 ? 0xa76d46 : 0xc48c54,
      ]);
    for (let s of [-1, 1]) {
      boards.push(
        [s * 3.83, -0.32, 0, 0.3, 0.32, 7.98, walnut],
        [0, -0.32, s * 3.84, 7.98, 0.32, 0.31, walnut],
      );
      poles.push([s * 3.46, -0.67, 0, 0.39, 7.86, 0.39, walnut, PI / 2]);
      for (let j = -3; j <= 3; j += 2)
        poles.push([s * 3.46, -0.67, j, 0.407, 0.16, 0.407, bronze, PI / 2]);
      for (let a of [-1, 1]) {
        poles.push(
          [a * 3.78, 0.11, s * 3.76, 0.15, 1.58, 0.15, walnut],
          [a * 3.78, 0.92, s * 3.76, 0.16, 0.09, 0.16, bronze],
        );
        for (let k = 0; k < 4; k++)
          poles.push([
            a * 3.78,
            0.4 + k * 0.052,
            s * 3.76,
            0.168,
            0.048,
            0.168,
            0xd2ad77,
          ]);
      }
      cable([-3.78, 0.6, s * 3.76], [3.78, 0.6, s * 3.76], 0.31);
    }
    // Open counter with a timber back wall, pigeonholes and two hanging lamps.
    for (let k = 0; k < 16; k++)
      boards.push([
        -3.32,
        1.72,
        (k - 7.5) * 0.38,
        0.16,
        3.44,
        0.37,
        k % 3 ? walnut : 0x794329,
      ]);
    for (let s of [-1, 1]) {
      for (let a of [-3.12, 0.95])
        boards.push(
          [a, 1.68, s * 2.98, 0.17, 3.42, 0.17, walnut],
          [a, 2.53, s * 2.98, 0.21, 0.12, 0.21, brass],
        );
      boards.push([-1.06, 3.29, s * 2.98, 4.46, 0.21, 0.21, oak]);
      for (let j = 0; j < 4; j++)
        boards.push([-1.1, 0.25 + 0.31 * j, s * 2.98, 4, 0.293, 0.095, color]);
      const v = s * 2.52;
      poles.push([1.19, 2.97, v, 0.022, 1, 0.022, walnut]);
      for (let a of [-1, 1])
        poles.push([1.19, 2.43 + a * 0.29, v, 0.14, 0.09, 0.14, bronze]);
      glow.push([1.19, 2.43, v, 0.195, 0.28, 0.195, 0xffc05b]);
    }
    for (let h of [0.92, 1.63, 2.34]) {
      boards.push([-2.9, h, 0, 0.76, 0.095, 5.78, oak]);
      for (let k = -5; k <= 5; k++) {
        const size = 0.115 + random(0.068),
          v = k * 0.49;
        wares.push([
          -2.97,
          h + 0.21,
          v,
          size,
          0.2,
          size,
          k % 3 ? 0x79afb1 : 0xd97238,
        ]);
        poles.push([-2.97, h + 0.42, v, 0.077, 0.11, 0.077, bronze]);
      }
    }
    boards.push(
      [0.37, 0.53, 0, 0.66, 0.97, 5.66, walnut],
      [0.37, 1.04, 0, 0.91, 0.11, 5.86, oak],
    );
    for (let k = -2; k <= 2; k++) {
      boards.push(
        [0.38, 1.16, k * 1.07, 0.84, 0.16, 0.97, 0xc19361],
        [0.77, 0.56, k * 1.07, 0.05, 0.79, 0.9, color],
      );
      if (i === 1) {
        for (let n = 0; n < 3; n++)
          cloth.push([
            0.4,
            1.31 + n * 0.142,
            k * 1.07,
            0.74,
            0.14,
            0.76,
            [0xe9c09a, color, 0x914057][(n + k + 3) % 3],
          ]);
      } else
        for (let n = 0; n < 12; n++) {
          const tint =
            i === 0
              ? [0xd94524, 0xe9b626, 0xabc64b][(k + 2) % 3]
              : i === 2
                ? 0x72b3ba
                : 0xffdb83;
          wares.push([
            0.4 + random(0.44) - 0.22,
            1.27 + random(0.17),
            k * 1.07 + random(0.66) - 0.33,
            i === 2 ? 0.29 : 0.125,
            0.12,
            0.126,
            tint,
            0,
            random(0.67),
          ]);
        }
    }
    // Striped canvas bends over the ribs. Separate courses make the eaves sag.
    const high = i === 1 ? 5.24 : 4;
    for (let n = -7; n <= 7; n++) {
      const c = n % 2 ? color : linen;
      for (let k = 0; k < 6; k++) {
        const u = k / 6,
          next = (k + 1) / 6,
          y = (t) => mix(high, 3.32, t) - 0.42 * sin(PI * t);
        const dy = y(next) - y(u);
        cloth.push([
          -3.48 + 0.86 * (k + 0.5),
          y(u) + dy / 2,
          n * 0.45,
          Math.hypot(0.86, dy) + 0.024,
          0.075,
          0.451,
          c,
          0,
          0,
          Math.atan2(dy, 0.86),
        ]);
      }
      cloth.push([
        1.68,
        3.17,
        n * 0.45,
        0.075,
        0.34 + 0.09 * cos(n * PI),
        0.447,
        c,
      ]);
    }
    boards.push(
      [-3.36, (high + 3.35) / 2, 0, 0.22, high - 3.26, 6.64, walnut],
      [1.52, 3.22, 0, 0.19, 0.21, 6.53, walnut],
    );
    const mast = i === 2 ? 7.86 : i === 3 ? 6.44 : high + 0.98;
    poles.push(
      [-2.3, mast / 2, 0, 0.105, mast, 0.105, walnut],
      [-2.3, mast, 0, 0.16, 0.24, 0.16, bronze],
    );
    for (let s of [-1, 1])
      cable([-2.3, mast - 0.18, 0], [-3.78, 0.62, s * 3.76], 0.18);
    if (i === 2) {
      // A seine hauled over a crossbar. Floats follow its hanging lower edge.
      poles.push([-2.31, 7.19, 0, 0.088, 6.54, 0.088, oak, PI / 2]);
      const net = (u, v) => [
        -2.3 + 0.45 * v,
        7.13 - 2.35 * v - 0.48 * v * sin(PI * u),
        6 * u - 3,
      ];
      for (let j = 0; j <= 24; j++) {
        const u = j / 24;
        for (let k = 0; k < 10; k++) {
          const a = net(u, k / 10);
          line(a, net(u, (k + 1) / 10));
          if (j < 24) line(a, net(u + 1 / 24, k / 10));
        }
        if (j % 2 === 0) wares.push([...net(u, 1), 0.103, 0.14, 0.1, 0xe29b53]);
      }
    }
    if (i === 3) {
      const rotor = group(deck, -1.54, 6, 0),
        sails = [];
      for (let k = 0; k < 6; k++) {
        const a = (k * tau) / 6;
        sails.push(
          [0, -sin(a) * 1.2, cos(a) * 1.2, 0.13, 0.12, 2.4, walnut, a],
          [
            0.07,
            -sin(a) * 1.69,
            cos(a) * 1.69,
            0.08,
            0.62,
            1.26,
            k % 2 ? linen : color,
            a,
          ],
        );
      }
      poles.push([-1.85, 6, 0, 0.175, 1.2, 0.175, bronze, 0, 0, PI / 2]);
      batch(rotor, cube, sails);
      updates.push(
        (t, dt, phase) => (rotor.rotation.x += dt * (0.57 + phase * 0.21)),
      );
    }
    const flag = new T.PlaneGeometry(1.35, 0.71, 8, 2);
    flag.translate(0.675, 0, 0);
    const sail = new T.MeshStandardMaterial({ color, side: T.DoubleSide });
    mesh(deck, flag, sail, -2.28, mast - 0.51, 0);
    const points = flag.attributes.position;
    const ropes = new T.BufferGeometry();
    ropes.setAttribute("position", new T.Float32BufferAttribute(cord, 3));
    deck.add(new T.LineSegments(ropes, lineMat));
    finishSurface(batch(deck, cube, boards), "wood", 2, 1);
    finishSurface(batch(deck, cube, cloth, false), "cloth");
    batch(deck, rod, poles, false);
    batch(deck, ball, wares, false);
    batch(deck, round, glow, false, lit);
    const signal = mesh(
      deck,
      round,
      0xffeea0,
      -2.3,
      mast + 0.22,
      0,
      0.125,
      0.19,
      0.125,
      true,
    );
    updates.push((t, dt, phase, saved) => {
      const beat = 1.3 * t + i * 1.76;
      deck.position.y = 0.6 + 0.032 * sin(beat);
      for (let j = 0; j < points.count; j++) {
        const u = points.getX(j);
        points.setZ(
          j,
          u * (0.14 + 0.026 * phase) * sin(5 * u - 4 * t + i + points.getY(j)),
        );
      }
      points.needsUpdate = true;
      signal.visible = i < saved;
    });
  }
  let clock = 0;
  root.position.y = lake.position.y;
  return (dt, phase, saved) => {
    clock += dt;
    root.position.y = lake.position.y;
    for (const animate of updates) animate(clock, dt, phase, saved);
  };
}
