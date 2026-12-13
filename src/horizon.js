// The original six samples per mountain are part of the campaign seed.
function riverHorizon(ground, city) {
  for (let i = 0; i < 130 * 6; i++) r();
  const random = seeded(489);
  // Ring ridges with folded strata, scree fans and broken cliff faces.
  for (let band = 0; band < 3; band++) {
    const n = isSoftware ? 128 : 512,
      rows = isSoftware ? 3 : 11,
      vertices = [],
      colors = [],
      indices = [];
    const ridge = new Float32Array(n);
    for (let scale = 8; scale <= n; scale *= 2) {
      const peaks = seq(scale, () => random() - 0.5);
      for (let j = 0; j < n; j++) {
        const u = (j * scale) / n,
          k = Math.floor(u);
        ridge[j] +=
          mix(peaks[k], peaks[(k + 1) % scale], u - k) *
          Math.pow(8 / scale, 0.64);
      }
    }
    for (let i = 0; i < n; i++) {
      const a = (i * tau) / n,
        x = sin(a),
        z = -cos(a),
        distance = 68 + band * 33 + 7 * sin(6 * a);
      const peak =
        (21 + 14 * band + ridge[i] * 28 + 7 * cos(9 * a + band)) *
        (0.67 + 0.33 * smooth(0, 0.75, abs(x)));
      for (let j = 0; j <= rows; j++) {
        const t = j / rows,
          d = distance + 21 * t + 3 * ridge[i] + random(1.9);
        const h = mix(-8, peak, t);
        vertices.push(x * d, h, z * d);
        const col = C([0x805645, 0x464556, 0x616789][band]).lerp(
          C(0xe4b995),
          smooth(0.48, 0.94, t + ridge[i] * 0.12) * 0.58,
        );
        if (band === 2 && h > 48 + 2 * sin(13 * a)) col.set(0xffedd6);
        colors.push(...col.multiplyScalar(0.68 + random(0.33)).toArray());
        if (j === rows) continue;
        const b = i * (rows + 1) + j,
          c = ((i + 1) % n) * (rows + 1) + j;
        indices.push(b, c, b + 1, c, c + 1, b + 1);
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    const cliffs = new T.Mesh(
      geo,
      new T.MeshStandardMaterial({
        vertexColors: true,
        flatShading: true,
        side: T.DoubleSide,
      }),
    );
    if (!isSoftware) cliffs.scale.y = 0.24;
    scene.add(cliffs);
    if (band === 2) escarpment(false, cliffs);
  }
  const y = ground(0, 34);
  const timber = [],
    tiles = [],
    vines = [],
    flowers = [],
    chain = [];
  const detailed = !isSoftware && typeof window !== "undefined";
  const plinths = [],
    brackets = [],
    rims = [],
    lamps = [],
    housings = [],
    ribs = [];
  // An old vine-covered pergola sits over the road out of the upper gardens.
  for (let side of [-1, 1]) {
    for (let z of [29, 33, 36]) {
      let x = side * 3.64;
      timber.push(
        [x, y + 0.2, z, 0.32, 9.4, 0.32, 0x492822],
        [x, y + 4.15, z, 0.23, 1.65, 0.28, 0x5b2920, 0, 0, side * 0.79],
      );
      if (detailed) {
        plinths.push([x, y, z, 1, 1, 1, 0xd7b48c]);
        // Small haunches below the beam, dark undercuts and a threaded collar.
        for (const height of [0.04, 0.26, 1.55, 1.82])
          rims.push([x, y + height, z, 0.392, 0.038, 0.392, 0xb48039]);
        brackets.push([x, y + 1.93, z, 0.62, 0.11, 0.62, 0x315754]);
        if (z === 29) {
          const cx = x - side * 0.74;
          const lampY = y + 2.67;
          brackets.push(
            [x - side * 0.4, y + 4.24, z, 0.91, 0.058, 0.074, 0xb88b3a],
            [
              x - side * 0.38,
              y + 4.01,
              z,
              0.83,
              0.056,
              0.063,
              0x895a34,
              0,
              0,
              -side * 0.57,
            ],
            [cx, y + 3.65, z, 0.031, 1.21, 0.031, 0x382628],
          );
          housings.push([cx, lampY, z, 1, 1, 1, 0x865332]);
          lamps.push([cx, lampY, z, 0.17, 0.447, 0.17, 0xffba61]);
          for (let k = 0; k < 8; k++) {
            const a = (k * PI) / 4;
            ribs.push([
              cx + 0.176 * sin(a),
              lampY,
              z + 0.176 * cos(a),
              0.018,
              0.5,
              0.018,
              0x4a3328,
              0,
              a,
            ]);
          }
          for (const h of [-0.19, 0.19])
            rims.push([cx, lampY + h, z, 0.195, 0.038, 0.195, 0xd2a555]);
        }
      } else
        tiles.push(
          [x, y - 0.75, z, 0.69, 5.2, 0.7, 0x987349],
          [x, y + 1.83, z, 0.83, 0.17, 0.82, 0xe6bc81],
          [x, y + 4.46, z, 0.56, 0.32, 0.58, 0xe9ae58],
        );
    }
    if (!isSoftware)
      for (const z of [29, 33, 36]) {
        if (!detailed)
          for (const [h, w] of [
            [0.18, 0.74],
            [1.61, 0.76],
            [1.95, 0.48],
            [2.04, 0.41],
          ])
            tiles.push([side * 3.64, y + h, z, w, 0.073, w, 0xc89e62]);
        for (let k = 0; k < 8; k++)
          timber.push([
            side * 3.64 + 0.14 * sin((k * PI) / 4),
            y + 3.12,
            z + 0.14 * cos((k * PI) / 4),
            0.11,
            2.28,
            0.11,
            0x915137,
            0,
            (k * PI) / 4,
          ]);
      }
    timber.push([side * 3.6, y + 4.78, 32, 0.36, 0.41, 9, 0x522f27]);
  }
  for (let a = 0; a < 12; a++) {
    let z = 28.6 + a * 0.72;
    timber.push([0, y + 4.96, z, 8.36, 0.23, 0.19, 0x64392b]);
    if (isSoftware) continue;
    for (let k = 0; k < 14; k++) {
      let x = (random() > 0.5 ? 1 : -1) * (1.8 + random(2.65)),
        h = 4.94 - random(1.84);
      vines.push([
        x,
        y + 4.84,
        z,
        0.52,
        0.22,
        0.4,
        0x415426,
        random(),
        random(),
        random(),
      ]);
      if (h > 4.7) continue;
      chain.push([x, y + (h + 5) * 0.5, z, 0.021, 5 - h, 0.021, 0x383e23]);
      for (let l = 0; l < 10; l++) {
        const q = l / 10,
          size = 0.1 + random(0.09);
        vines.push([
          x + sin(l * 2) * 0.12,
          y + mix(h, 5, q),
          z + cos(l) * 0.11,
          size,
          0.045,
          size * 0.7,
          [0x384424, 0x718234, 0x526229][l % 3],
          random(),
          l,
          random() - 0.5,
        ]);
        if (k % 3 === 0)
          flowers.push([
            x + sin(l * 2) * q * 0.08,
            y + h + q * 0.45,
            z + cos(l) * 0.07,
            0.05 + q * 0.06,
            0.092,
            0.078,
            l < 5 ? 0xba4055 : 0xfc8691,
          ]);
      }
    }
  }
  finishSurface(batch(city, cube, timber), "wood", 2, 1);
  if (tiles.length) finishSurface(batch(city, cube, tiles), "limestone");
  if (detailed) {
    // Turn the stone and bronze in profile. Cut ten vertical flutes into the
    // shaft before baking normals. Keep the base and neck circular.
    function turn(profile, segments, flutes = false) {
      const g = new T.LatheGeometry(
        profile.map(([r, h]) => new T.Vector2(r, h)),
        segments,
      );
      const pos = g.attributes.position;
      if (flutes)
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i),
            z = pos.getZ(i),
            h = pos.getY(i);
          const f =
            h > 0.3 && h < 1.54
              ? 1 - 0.064 * (1 + cos(10 * Math.atan2(x, z)))
              : 1;
          pos.setXYZ(i, x * f, h, z * f);
        }
      g.computeVertexNormals();
      return g;
    }
    const shaft = turn(
      [
        [0.45, -3.4],
        [0.45, -0.14],
        [0.4, -0.06],
        [0.39, 0.04],
        [0.427, 0.081],
        [0.425, 0.146],
        [0.36, 0.22],
        [0.36, 0.31],
        [0.32, 1.5],
        [0.34, 1.55],
        [0.37, 1.59],
        [0.39, 1.69],
        [0.445, 1.76],
        [0.43, 1.82],
        [0.455, 1.86],
        [0.45, 1.89],
        [0.19, 1.89],
      ],
      40,
      true,
    );
    const stone = finishSurface(
      batch(city, shaft, plinths),
      "limestone",
      1.1,
      1.4,
    );
    stone.material.flatShading = false;
    const housing = turn(
      [
        [0.001, -0.52],
        [0.063, -0.455],
        [0.044, -0.39],
        [0.165, -0.285],
        [0.212, -0.243],
        [0.211, -0.204],
        [0.128, -0.211],
        [0.128, 0.207],
        [0.202, 0.219],
        [0.245, 0.252],
        [0.242, 0.278],
        [0.129, 0.339],
        [0.066, 0.44],
        [0.074, 0.487],
        [0.012, 0.512],
      ],
      16,
    );
    finishSurface(batch(city, housing, housings, false), "bronze", 2, 1);
    finishSurface(
      batch(city, new T.CylinderGeometry(1, 1, 1, 24), rims, false),
      "bronze",
      2,
      1,
    );
    finishSurface(batch(city, cube, brackets.concat(ribs), false), "bronze");
    const glass = batch(
      city,
      new T.CylinderGeometry(1, 1, 1, 16),
      lamps,
      false,
      new T.MeshBasicMaterial(),
    );
    glass.material.color.multiplyScalar(3.6);
  }
  if (vines.length) {
    gardenSprig(city, vines);
    gardenSprig(city, flowers, true);
    batch(city, cube, chain, false);
  }
}

// A roof is a refuge only if its foundations survive the next two eras.
function swiftHouse(ground, lake) {
  const perch = group(scene, -5.2, 0, 23),
    post = group(perch),
    nest = group(perch, 0, 1.38, 0);
  const timber = 0x5d3421;
  finishSurface(box(post, timber, 0, -2.4, 0, 0.2, 7.8, 0.2), "wood", 1, 4);
  finishSurface(box(post, timber, 0, 1.07, 0, 1.52, 0.13, 1.05), "wood");
  for (let side of [-1, 1]) {
    finishSurface(
      box(post, 0x286572, side * 0.44, 1.92, 0, 1.12, 0.095, 1.32),
      "slate",
    ).rotation.z = -side * 0.45;
    box(post, timber, side * 0.65, 1.45, 0, 0.085, 0.82, 0.085);
  }
  mesh(post, rod, 0xc79443, 0, 2.2, 0, 0.065, 0.38, 0.065);
  const twigs = [],
    rand = seeded(892);
  for (let j = 0; j < 52; j++) {
    const a = j * 2.4,
      d = 0.24 + rand(0.14);
    twigs.push([
      d * sin(a),
      -0.2 + rand(0.12),
      d * cos(a),
      0.32,
      0.035,
      0.042,
      j % 2 ? 0x9c6437 : 0xe7b878,
      0,
      a,
      0.17,
    ]);
  }
  batch(nest, cube, twigs, false);
  for (let i = -1; i <= 1; i++)
    mesh(nest, ball, 0xc9ece0, i * 0.15, -0.105, 0, 0.092, 0.14, 0.083);
  const flock = group(),
    birdCount = isSoftware ? 8 : 34;
  const shape = new T.BufferGeometry(),
    verts = new Float32Array(birdCount * 18);
  shape.setAttribute(
    "position",
    new T.BufferAttribute(verts, 3).setUsage(T.DynamicDrawUsage),
  );
  const birds = new T.Mesh(
    shape,
    new T.MeshBasicMaterial({ color: 0x30212a, side: T.DoubleSide }),
  );
  birds.frustumCulled = false;
  flock.add(birds);
  let vNow = 1,
    step = book.swifts || 0;
  const resting = ground(-5.2, 23);
  const labels = [
    "Check the empty nest",
    "Brace the foundation",
    "Weave living roots",
    "Release the swifts",
  ];
  const ages = [1, 0, 2, 3];
  const hints = [
    "Look for a tiny green roof on the left of the upper road in the Sun dynasty.",
    "Stay by the nest. Return to the Dune sea and brace its foundation.",
    "In Wildwood, bind the nest post into the growing roots.",
    "Visit the Inland sea and open the nest above the flood.",
    "The swifts ride the wind over the river. Their refuge survived the flood.",
  ];
  const link = tag(
    perch,
    labels[step] || "Swift refuge",
    () => {
      if (step >= 4 || film || p.distanceTo(perch.position) > 9) return;
      if (Math.round(vNow) !== ages[step]) return tell(hints[step]);
      book.swifts = ++step;
      save();
      note(18 + step * 2, 2);
      if (step === 4)
        shot(
          "The first migration",
          "The three chicks rise into the wind. Other wings join them above the drowned clock.",
          V(0, 7, -12),
          6,
          4,
        );
      else tell(hints[step]);
    },
    2.45,
    9,
  );
  fieldNote("A roof above the river", () => hints[step]);
  const braces = group(perch),
    roots = group(perch);
  for (let side of [-1, 1]) {
    box(braces, 0x9b6845, side * 0.34, -0.4, 0, 0.13, 2.15, 0.16).rotation.z =
      side * 0.35;
    for (let i = 0; i < 6; i++)
      mesh(roots, ball, 0x577330, side * 0.2, 0.15 * i, 0, 0.36, 0.13, 0.22);
  }
  return (v) => {
    vNow = v;
    const rise = smooth(2, 3, v);
    perch.position.y =
      step >= 3 ? max(resting, lake.position.y + 0.33) : resting;
    post.rotation.z = step >= 2 ? 0 : rise * 0.7;
    braces.visible = step >= 2;
    roots.visible = step >= 3;
    nest.visible = step >= 3 && step < 4;
    link.enabled = step < 4;
    if (link.enabled)
      link.el.textContent =
        ages[step] === Math.round(v) ? labels[step] : "Recall the next era";
    flock.visible = step === 4 || (v < 1.7 && v > 0.55);
    if (!flock.visible) return;
    shape.setDrawRange(0, (step === 4 ? birdCount : 6) * 6);
    for (let i = 0; i < shape.drawRange.count / 6; i++) {
      const a = elapsed * 0.35 + i * 0.17,
        radius = 10 + 5 * sin(i * 3.6),
        x = radius * sin(a),
        z = -9 + radius * cos(a),
        y = 11 + 2 * sin(2 * a) + 1.7 * sin(i * 2.3),
        flap = 0.32 * sin(14 * elapsed + i * 1.7),
        dx = 0.52 * sin(a),
        dz = 0.52 * cos(a);
      verts.set(
        [
          x - dx,
          y + flap,
          z - dz,
          x + 0.18 * cos(a),
          y,
          z - 0.18 * sin(a),
          x - 0.18 * cos(a),
          y,
          z + 0.18 * sin(a),
          x + dx,
          y + flap,
          z + dz,
          x + 0.18 * cos(a),
          y,
          z - 0.18 * sin(a),
          x - 0.18 * cos(a),
          y,
          z + 0.18 * sin(a),
        ],
        i * 18,
      );
    }
    shape.attributes.position.needsUpdate = true;
  };
}

// Fold the leaves down from a central rib. Five overlapping petals cup each flower.
function gardenSprig(parent, instances, flower = false) {
  const vertices = [],
    indices = [],
    tints = [];
  function vert(x, y, z, v) {
    vertices.push(x, y, z);
    tints.push(v, v, v * 0.93);
  }
  if (flower) {
    for (let k = 0; k < 5; k++) {
      const a = (tau * k) / 5,
        offset = vertices.length / 3;
      vert(0, 0.24, 0, 0.54);
      for (let j = 0; j < 5; j++) {
        const b = (j - 2) * 0.32,
          l = 1.17 - 0.103 * (j - 2) ** 2;
        vert(l * sin(a + b), -0.63 + 0.1 * (j - 2) ** 2, l * cos(a + b), 1.4);
        if (j) indices.push(offset, offset + j, offset + j + 1);
      }
    }
  } else {
    for (let j = 0; j <= 5; j++) {
      const u = j / 5,
        x = 2 * u - 1,
        w = Math.pow(Math.sin(PI * u), 0.74) * (1.21 - 0.59 * u);
      const y = 0.73 * Math.sin(PI * u) - 0.41 * x;
      vert(x, y - w * 0.64, -w, 0.61 + 0.32 * u);
      vert(x, y, 0, 1.18);
      vert(x, y - w * 0.54, w, 0.75 + 0.18 * u);
      if (j)
        for (let e = 0; e < 2; e++) {
          const i = 3 * j + e;
          indices.push(i - 3, i, i - 2, i, i + 1, i - 2);
        }
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(tints, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  const m = new T.MeshLambertMaterial({
    vertexColors: true,
    side: T.DoubleSide,
  });
  m.onBeforeCompile = (s) => {
    s.uniforms.breeze = wind;
    s.vertexShader =
      "uniform float breeze;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `
 #include <begin_vertex>
 vec3 p0=instanceMatrix[3].xyz;
 transformed.y+=.23*(position.x+.8)*sin(2.*breeze+p0.x*1.1+p0.z*.66);
 `,
      );
  };
  batch(parent, g, instances, !flower, m);
}
