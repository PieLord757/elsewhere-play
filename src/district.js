// The clock survives the dynasty. The roof, the bells and the streets weather
// independently so the silhouette still identifies the site at high water.
function clockDistrict(city, ground) {
  const temple = group(),
    lantern = group(temple),
    ruin = group(),
    clocks = group(temple, 0, 6.55, -10.8);
  city.name = "SunCity";
  temple.name = "ClockTemple";
  // Move the clock out of the fairway and build both streets on the new banks.
  const waterfront = floodRequested ? group(scene,0,7.5,9) : city;
  if (floodRequested) {
    temple.position.set(0,3,-26);
    ruin.visible=false;
  }
  const trim = 0xf3cd98,
    amber = 0xd59139,
    verdigris = 0x216068,
    ink = 0x233541;
  const software = isSoftware;
  const detailed = !software && typeof window !== "undefined";
  const clerestory = [],
    rotundas = [],
    dentils = [],
    carved = [],
    louvres = [];
  const rand = seeded(184),
    decor = seeded(7635);
  const walls = [],
    gables = [],
    banners = [],
    stone = [],
    roof = [],
    joinery = [],
    shutters = [],
    lamps = [],
    foliage = [],
    pillars = [],
    frieze = [],
    brass = [],
    patina = [],
    fallen = [],
    moss = [],
    plots = [];
  function place(parent, geometry, list, mat, u = 1, v = 1, shadow = true) {
    if (!list.length) return;
    const b = batch(parent, geometry, list, shadow);
    if (mat) finishSurface(b, mat, u, v);
    return b;
  }
  // Wedge-shaped masonry rendered as a single instanced batch. The inner
  // silhouette is cut away, so sunlight and water can pass below each span.
  function arch(list, x, y, z, radius, thick, depth, n = 15, side = false) {
    for (let i = 0; i < n; i++) {
      const a = ((i + 0.5) * PI) / n,
        w = 2 * (radius + thick) * Math.tan((0.5 * PI) / n),
        h = thick * (i === (n - 1) / 2 ? 1.4 : 1);
      const tint = i === (n - 1) / 2 ? amber : i % 2 ? 0xe2af73 : trim;
      const dx = (radius + thick / 2) * cos(a),
        dy = (radius + thick / 2) * sin(a);
      list.push(
        side
          ? [x, y + dy, z + dx, depth, h, w, tint, PI / 2 - a]
          : [x + dx, y + dy, z, w, h, depth, tint, 0, 0, a - PI / 2],
      );
    }
  }
  // House lots rise up both banks. Reserve the orchard and oak sites and
  // stagger the alleys rather than scattering buildings across the water.
  const shades = [
    0xd68c5f, 0xe5b67d, 0xdfb692, 0xb95d3d, 0xe5c89e, 0xdec191, 0xe6a05f,
  ];
  for (let side of [-1, 1])
    for (let row = 0; row < 3; row++)
      for (let i = 0; i < 7; i++) {
        let x = side * (13.5 + row * 6.8),
          z = 8 - 7 * i + row * 1.1;
        if (
          (side > 0 && row === 0 && abs(z + 17) < 5) ||
          (side < 0 && row === 2 && abs(z + 19) < 5)
        )
          continue;
        const width = 4.6 + rand(0.82),
          depth = 5 + rand(0.66),
          base = ground(x, z),
          levels = 2 + Math.floor(rand(2.2)),
          h = base + levels * 2.65,
          tint = shades[Math.floor(rand(shades.length))];
        if (side === -1 && row === 0 && i === 0) continue;
        plots.push([x, z, width / 2 + 0.29, depth / 2 + 0.29, h + 1.36]);
        walls.push([
          x,
          (h + base - 4) / 2,
          z,
          width,
          h - base + 4,
          depth,
          tint,
        ]);
        stone.push(
          [x, base - 1.08, z, width + 0.18, 3.15, depth + 0.18, 0xad8159],
          [x, h - 0.1, z, width + 0.31, 0.28, depth + 0.31, trim],
        );
        // Observatory houses share the dial's copper and brass vocabulary.
        // Break the repetitive ridge line with offset, vented rooftop lookouts.
        if (detailed && (i + row * 2 + (side > 0 ? 1 : 0)) % 3 === 1) {
          const cx = x - side * 0.61,
            cz = z + 0.83,
            r = 0.95 + row * 0.075;
          const base = h + 1.28;
          rotundas.push([cx, base, cz, r, 1, r, 0x327771]);
          clerestory.push([
            cx,
            base + 0.36,
            cz,
            r * 0.79,
            2.19,
            r * 0.79,
            0xe8bd88,
          ]);
          for (let j = 0; j < 10; j++) {
            const a = (j * tau) / 10,
              dx = sin(a),
              dz = cos(a);
            louvres.push([
              cx + dx * r * 0.784,
              base + 0.84,
              cz + dz * r * 0.784,
              0.264,
              0.73,
              0.087,
              0x192d36,
              0,
              a,
            ]);
            dentils.push([
              cx + dx * r * 0.89,
              base + 1.29,
              cz + dz * r * 0.89,
              0.112,
              0.18,
              0.29,
              0xe4b77c,
              0,
              a,
            ]);
          }
          clerestory.push([cx, base + 2.86, cz, 0.041, 1.03, 0.041, amber]);
        }
        const color = (i + row) % 4 ? 0x9e4026 : verdigris;
        for (let q of [-1, 1]) {
          roof.push([
            x + q * width * 0.247,
            h + 0.71,
            z,
            width * 0.56,
            0.25,
            depth + 0.83,
            color,
            0,
            0,
            -q * 0.43,
          ]);
          if (!software && row === 0)
            for (let j = -7; j <= 7; j++)
              roof.push([
                x + q * width * 0.247,
                h + 0.855,
                z + (j * (depth + 0.72)) / 15,
                width * 0.56,
                0.08,
                0.085,
                0xc66439,
                0,
                0,
                -q * 0.43,
              ]);
        }
        roof.push([x, h + 1.34, z, 0.34, 0.32, depth + 0.92, 0x772e26]);
        if (!software) {
          stone.push(
            [x + 1, h + 1.12, z - 1, 0.68, 2.1, 0.68, tint],
            [x + 1, h + 2.18, z - 1, 0.92, 0.15, 0.92, ink],
          );
        }
        gables.push([x, h - 0.05, z, width, 1.32, depth, tint]);
        if (!software && row < 2) {
          for (let q of [-1, 1]) {
            joinery.push(
              [
                x + q * width * 0.247,
                h + 0.577,
                z + depth * 0.5 + 0.22,
                width * 0.56,
                0.19,
                0.19,
                0x593729,
                0,
                0,
                -q * 0.43,
              ],
              [
                x + q * width * 0.49,
                h + 0.035,
                z,
                0.21,
                0.18,
                depth + 0.68,
                0x593729,
              ],
            );
            for (let k = 0; k < levels; k++)
              stone.push([
                x + q * (width * 0.5 - 0.12),
                base + 1.25 + k * 2.65,
                z + depth * 0.5,
                0.35,
                2.62,
                0.18,
                trim,
              ]);
          }
          joinery.push([
            x,
            h + 0.62,
            z + 0.5 * depth + 0.06,
            0.155,
            1.21,
            0.18,
            0x55311f,
          ]);
        }
        const front = z + depth * 0.5,
          bank = x - side * width * 0.5;
        for (let k = 0; k < levels; k++) {
          let y = base + k * 2.65 + 1.39;
          for (let q of [-1, 1]) {
            const face = x + q * width * 0.24,
              a = z + q * depth * 0.23;
            shutters.push(
              [face, y, front + 0.026, 0.87, 1.43, 0.079, ink],
              [bank - side * 0.025, y, a, 0.08, 1.43, 0.88, ink],
            );
            if (software) continue;
            stone.push(
              [face, y - 0.74, front + 0.1, 1.19, 0.14, 0.36, trim],
              [face, y + 0.75, front + 0.08, 1.24, 0.12, 0.25, trim],
              [bank - side * 0.1, y - 0.73, a, 0.34, 0.16, 1.19, trim],
            );
            if (decor() < 0.23)
              lamps.push([face, y, front + 0.073, 0.72, 1.27, 0.035, 0xffc274]);
            if (detailed && row === 2) {
              // Crossbar and deep reveal on the third tier, visible from the hill.
              joinery.push(
                [face, y, front + 0.1, 0.056, 1.48, 0.092, 0x865039],
                [face, y + 0.12, front + 0.1, 0.92, 0.073, 0.095, 0x7b452c],
              );
            }
            if (row === 2) continue;
            const jamb = bank - side * 0.094;
            if ((i + k + row + q) % 4 === 0)
              lamps.push([
                bank - side * 0.071,
                y,
                a,
                0.035,
                1.3,
                0.77,
                0xffb75a,
              ]);
            joinery.push(
              [jamb, y, a, 0.076, 1.42, 0.061, 0x573627],
              [jamb, y + 0.2, a, 0.076, 0.052, 0.88, 0x573627],
            );
            stone.push([jamb, y + 0.76, a, 0.32, 0.13, 1.21, trim]);
            if (!row && k === levels - 1) {
              arch(stone, jamb, y + 0.82, a, 0.46, 0.115, 0.19, 9, true);
              shutters.push([jamb, y + 0.96, a, 0.095, 0.27, 0.74, ink]);
            }
            for (let s of [-1, 1]) {
              shutters.push(
                [face + s * 0.64, y, front + 0.116, 0.36, 1.39, 0.13, color],
                [bank - side * 0.11, y, a + s * 0.65, 0.13, 1.4, 0.36, color],
              );
            }
            joinery.push(
              [face, y, front + 0.103, 0.069, 1.41, 0.06, 0x572e1f],
              [face, y + 0.18, front + 0.105, 0.86, 0.063, 0.06, 0x572e1f],
            );
          }
          if (!software && row === 0 && k > 0) {
            const bx = bank - side * 1.05;
            joinery.push(
              [bank - side * 0.51, y - 0.98, z, 1.22, 0.16, 4.69, 0x613429],
              [bx, y - 0.08, z, 0.105, 0.12, 4.67, 0x512d21],
            );
            for (let a = -6; a <= 6; a++)
              joinery.push([
                bx,
                y - 0.52,
                z + a * 0.38,
                0.073,
                0.92,
                0.074,
                0x583023,
              ]);
            for (let a of [-1, 1])
              joinery.push([
                bank - side * 0.52,
                y - 1.45,
                z + a * 1.69,
                1.33,
                0.14,
                0.14,
                0x422b1f,
                0,
                0,
                -side * 0.74,
              ]);
            if ((i + k) % 2 === 0) {
              banners.push(
                [bx - side * 0.09, y - 0.78, z, 0.1, 1.54, 1.34, 0xb23422],
                [bx - side * 0.1, y - 1.34, z, 0.1, 0.085, 1.34, 0xe4b04d],
              );
            }
          }
        }
        if (!software)
          for (let q of [-1, 1]) {
            let tx = x + q * 2.96,
              tz = z + 3,
              ty = ground(tx, tz),
              ht = 4 + decor(6);
            foliage.push(
              [tx, ty + ht * 0.48, tz, 0.57, ht * 0.57, 0.58, 0x243d2b],
              [tx, ty + ht * 0.73, tz, 0.39, ht * 0.39, 0.4, 0x445724],
            );
          }
      }
  const profile = (rows, n) =>
    new T.LatheGeometry(
      rows.map(([r, y]) => new T.Vector2(r, y)),
      n,
    );
  if (detailed) {
    const lanternRoof = profile(
      [
        [0.72, 1.34],
        [1.04, 1.39],
        [1.06, 1.48],
        [0.91, 1.51],
        [0.85, 1.82],
        [0.64, 2.12],
        [0.25, 2.38],
        [0.16, 2.54],
        [0.19, 2.61],
        [0.05, 2.72],
      ],
      16,
    );
    place(waterfront, lanternRoof, rotundas, "bronze", 4, 1);
    place(waterfront, rod, clerestory, "limestone", 2, 1);
    joinery.push(...louvres);
    stone.push(...dentils);
  }
  const outline = new T.Shape();
  outline.moveTo(-0.5, 0);
  outline.lineTo(0, 1);
  outline.lineTo(0.5, 0);
  outline.closePath();
  const pediment = new T.ExtrudeGeometry(outline, {
    depth: 1,
    bevelEnabled: false,
  }).translate(0, 0, -0.5);
  place(waterfront, pediment, gables, "plaster", 1.8, 1);
  if (banners.length) {
    const cloth = new T.PlaneGeometry(1, 1, 16, 4);
    const pts = cloth.attributes.position;
    for (let i = 0; i < pts.count; i++) {
      const x = pts.getX(i),
        y = pts.getY(i);
      pts.setXYZ(i, 0.41 * sin(29 * x) + 0.27 * cos(19 * x), y, -x);
    }
    cloth.computeVertexNormals();
    const tapestry = place(waterfront, cloth, banners, "cloth", 1, 1, false);
    tapestry.material.side = T.DoubleSide;
    tapestry.material.flatShading = false;
  }
  place(waterfront, cube, walls, "plaster", 1.8, 2.8);
  place(waterfront, cube, roof, "slate", 2, 3);
  place(waterfront, cube, joinery, "wood", 2, 1, false);
  place(waterfront, cube, stone, "limestone", 1.7, 1);
  place(waterfront, cube, shutters, "wood", 1, 1, false);
  if (foliage.length) {
    // Irregular whorls narrow to a pointed cypress crown.
    const cypress = new T.SphereGeometry(1, 9, 8),
      p = cypress.attributes.position,
      branch = seeded(501);
    for (let j = 0; j < p.count; j++) {
      const taper =
        (0.91 - p.getY(j) * 0.28) *
        (j % 10 === 0 || j % 10 === 9 ? 1 : 0.8 + branch(0.41));
      p.setXYZ(j, p.getX(j) * taper, p.getY(j), p.getZ(j) * taper);
    }
    cypress.computeVertexNormals();
    batch(waterfront, cypress, foliage, true, new T.MeshStandardMaterial());
  }
  if (lamps.length) batch(waterfront, cube, lamps, false, new T.MeshBasicMaterial());
  if (floodRequested) {
    const transform=new T.Matrix4();
    for (const batch of waterfront.children) {
      if(!batch.isInstancedMesh)continue;
      for(let i=0;i<batch.count;i++){
        batch.getMatrixAt(i,transform);
        transform.elements[12]+=Math.sign(transform.elements[12])*20;
        batch.setMatrixAt(i,transform);
      }
      batch.computeBoundingSphere();
    }
  }
  // A single ribbon follows the actual triangles in the 170m terrain.
  // Interpolating the same diagonal keeps the joints flush at the river bend.
  if (!software) {
    const bank = [],
      inlay = [],
      shrubs = [],
      leaves = [],
      blossom = [],
      green = seeded(311);
    const bend = (z) => -0.97 - 0.7 * cos((z - 21) * 0.32),
      edge = (z) => 2.33 + 0.087 * sin(z * 1.8) + 0.035 * cos(z * 4.1);
    function pavementHeight(x, z) {
      const span = 170 / 156,
        x0 = Math.floor(x / span) * span,
        z0 = Math.floor(z / span) * span,
        u = (x - x0) / span,
        v = (z - z0) / span,
        b = ground(x0 + span, z0),
        c = ground(x0, z0 + span);
      return u + v < 1
        ? ground(x0, z0) * (1 - u - v) + u * b + v * c
        : ground(x0 + span, z0 + span) * (u + v - 1) +
            (1 - v) * b +
            (1 - u) * c;
    }
    const ribbon = new T.PlaneGeometry(1, 1, 32, 112);
    const pos = ribbon.attributes.position,
      colors = [];
    for (let i = 0; i < pos.count; i++) {
      const w = pos.getX(i) * 2,
        z = 23.7 - 23 * pos.getY(i),
        x = bend(z) + edge(z) * w;
      pos.setXYZ(i, x, pavementHeight(x, z) + 0.038, z);
      const tint = C(0xc6a57a).lerp(C(0x806540), smooth(0.76, 1, abs(w)));
      colors.push(...tint.toArray());
    }
    ribbon.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    ribbon.computeVertexNormals();
    const path = mesh(
      city,
      ribbon,
      new T.MeshStandardMaterial({ vertexColors: true }),
    );
    path.castShadow = false;
    finishSurface(path, "paving", 1.65, 8.2);
    // A stepped parapet opens onto both sluices and the mill. Dark bands and
    // bronze studs mark the tops of the posts, even in deep shadow.
    for (let side of [-1, 1])
      for (let j = 0; j < 20; j++) {
        if (
          j === 5 ||
          j === 6 ||
          j === 13 ||
          j === 14 ||
          (side > 0 && j > 7 && j < 13)
        )
          continue;
        const z = 34.5 - j * 1.06,
          x = bend(z) + side * 2.57,
          angle = Math.atan(bend(z + 0.5) - bend(z - 0.5)),
          post = j % 4 === 0 || j === 19,
          y = pavementHeight(x, z) + (post ? 1.15 : 0.68);
        bank.push(
          [x, y - 1.05, z, 0.57, 2.1, 1.085, 0xb58859, 0, angle],
          [x, y + 0.08, z, 0.74, 0.17, 1.09, 0xe2b577, 0, angle],
        );
        inlay.push([x, y - 0.11, z, 0.61, 0.094, 1.077, verdigris, 0, angle]);
        if (post) {
          bank.push([x, y + 0.22, z, 0.55, 0.16, 0.78, 0xaa6937, 0, angle]);
          inlay.push([x, y + 0.33, z, 0.39, 0.13, 0.48, amber, 0, angle]);
          for (let k = -1; k <= 1; k++)
            inlay.push([
              x - side * 0.307,
              y - 0.34,
              z + k * 0.19,
              0.052,
              0.139,
              0.139,
              amber,
              PI / 4,
              0,
              0,
            ]);
        }
        for (let n = 0; n < 6; n++) {
          const xx = x + side * (0.43 + green(0.68)),
            zz = z + green(1.22) - 0.6,
            yy = pavementHeight(xx, zz),
            h = 0.15 + green(0.62);
          shrubs.push([
            xx,
            yy + 0.1,
            zz,
            0.34,
            h,
            0.45,
            n % 2 ? 0x536a23 : 0x364b21,
            green(),
            green(),
            green(),
          ]);
          for (let k = 0; k < 9; k++) {
            const a = k * 2.4;
            leaves.push([
              xx + 0.24 * cos(a),
              yy + h * 0.79,
              zz + 0.25 * sin(a),
              0.14,
              0.28,
              0.14,
              k % 2 ? 0x809036 : 0x46591e,
              green(),
              a,
              green(),
            ]);
          }
          if (n % 2 === 0)
            blossom.push([
              xx,
              yy + h + 0.14,
              zz,
              0.12,
              0.139,
              0.1,
              n === 2 ? 0xdd5d2c : 0xffca65,
            ]);
        }
        for (let n = 0; n < 5; n++) {
          const zz = z + green() - 0.5;
          for (let k = 0; k < green(8); k++) {
            leaves.push([
              x - side * (0.36 + green(0.06)) + (zz - z) * angle,
              y + 0.12 - k * 0.107,
              zz + sin(k) * 0.041,
              0.083,
              0.12,
              0.125,
              k % 2 ? 0x344a1b : 0x65812a,
              green(),
              green(),
              green(),
            ]);
          }
        }
      }
    place(city, cube, bank, "limestone", 0.45, 0.42);
    place(city, cube, inlay, "bronze", 1, 1, false);
    if (typeof window !== "undefined")
      batch(
        city,
        woodlandCross(3, 2.6),
        shrubs,
        false,
        woodlandMat("broadleaf"),
      );
    else place(city, ball, shrubs, null);
    const leaf = new T.BufferGeometry();
    leaf.setAttribute(
      "position",
      new T.Float32BufferAttribute(
        [
          0, -1, 0, -0.78, -0.16, 0.32, 0, 0.17, -0.26, 0.78, -0.16, 0.32, 0, 1,
          0.37,
        ],
        3,
      ),
    );
    leaf.setIndex([0, 2, 1, 0, 3, 2, 1, 2, 4, 2, 3, 4]);
    leaf.computeVertexNormals();
    batch(
      city,
      leaf,
      leaves,
      false,
      new T.MeshStandardMaterial({ side: T.DoubleSide }),
    );
    gardenSprig(city, blossom, true);
  }
  // The temple faces the camera from beyond the bend. Its front arch frames
  // the brass instrument. Counterweights visibly move with the timeline.
  for (let s of [-1, 1]) {
    for (let j = 0; j < 5; j++) {
      const z = -12 - j * 3;
      pillars.push(
        [s * 5.95, 3.1, z, 0.68, 9.4, 0.68, trim],
        [s * 5.95, 1.04, z, 0.93, 1.24, 0.93, 0xb67c54],
        [s * 5.95, 7.5, z, 0.92, 0.6, 0.92, amber],
      );
      if (!software) {
        for (let y of [1.65, 1.96, 6.82, 7.23])
          pillars.push([s * 5.95, y, z, 0.77, 0.14, 0.77, verdigris]);
        if (j < 4)
          arch(frieze, s * 5.95, 7.8, z - 1.5, 1.25, 0.36, 1.31, 9, true);
      }
    }
    frieze.push(
      [s * 5.95, 10.45, -18, 1.75, 2.15, 14.8, trim],
      [s * 5.95, 11.42, -18, 2.1, 0.36, 15, amber],
    );
    // Tall bronze-capped bell towers, one sheared off by the flood.
    const x = s * 8.17;
    frieze.push(
      [x, 4.7, -13, 2.9, 13.7, 3.5, 0xd99663],
      [x, 10.82, -13, 3.51, 0.68, 4.11, trim],
      [x, 13.95, -13, 3.54, 0.48, 4.13, amber],
    );
    for (let q of [-1, 1]) {
      for (let e of [-1, 1]) {
        pillars.push([
          x + q * 1.14,
          12.44,
          -13 + e * 1.35,
          0.22,
          2.96,
          0.22,
          trim,
        ]);
        if (!software)
          frieze.push([x + q * 1.32, 5, -13 + e * 1.65, 0.39, 11, 0.47, trim]);
      }
    }
    const bell = mesh(
      temple,
      detailed
        ? profile(
            [
              [0.045, 0.67],
              [0.33, 0.62],
              [0.4, 0.46],
              [0.45, 0.4],
              [0.5, -0.17],
              [0.63, -0.46],
              [0.83, -0.61],
              [0.83, -0.68],
              [0.73, -0.68],
              [0.57, -0.49],
              [0.34, 0.15],
            ],
            24,
          )
        : new T.CylinderGeometry(0.39, 0.8, 1.42, 12),
      0xb36d28,
      x,
      12.75,
      -13,
    );
    finishSurface(bell, "bronze", 1, 1);
    if (detailed) {
      patina.push([x, 14.16, -13, 1, 1, 1, verdigris]);
      arch(frieze, x, 12.73, -11.63, 0.95, 0.225, 0.52, 13);
      for (let k = 0; k < 5; k++) {
        const y = 2 + 1.64 * k;
        arch(frieze, x, y + 0.33, -11.02, 0.33, 0.107, 0.16, 7);
        for (const sign of [-1, 1])
          frieze.push([
            x + sign * 0.38,
            y - 0.12,
            -11.07,
            0.135,
            1.09,
            0.17,
            trim,
          ]);
        frieze.push([x, y, -11.025, 0.048, 1.22, 0.14, amber]);
      }
      for (let k = 0; k < 8; k++) {
        const a = (tau * k) / 8;
        brass.push([
          x + 1.66 * sin(a),
          14.87,
          -13 + 1.66 * cos(a),
          0.052,
          2.24,
          0.052,
          amber,
        ]);
      }
      for (let sign of [-1, 1]) {
        carved.push([x + sign * 1.12, 10.96, -11.65, 0.235, 1, 0.235, trim]);
      }
    } else patina.push([x, 15.76, -13, 1.86, 3.48, 1.86, verdigris]);
    brass.push(
      [x, 17.64, -13, 0.089, 2.32, 0.089, amber],
      [x, 18.13, -13, 0.36, 0.36, 0.36, amber],
    );
    for (let k = 0; k < 5; k++) {
      frieze.push(
        [x, 2 + k * 1.64, -11.19, 0.63, 1.23, 0.18, ink],
        [x, 1.4 + k * 1.64, -11.11, 0.97, 0.16, 0.35, trim],
      );
    }
  }
  for (const z of [-12, -24]) {
    arch(frieze, 0, 5.5, z, 5.3, 0.86, 1.78, software ? 13 : 31);
    frieze.push(
      [0, 11.64, z, 14.78, 0.52, 2.4, trim],
      [0, 12.05, z, 15.13, 0.35, 2.7, verdigris],
    );
    if (!software)
      for (let i = -15; i <= 15; i++) {
        frieze.push([i * 0.452, 11.37, z, 0.21, 0.45, 2.55, amber]);
      }
  }
  for (let j = 0; j < 6; j++)
    frieze.push([
      0,
      -0.66 - j * 0.24,
      -15 + j * 0.53,
      13 + j * 0.35,
      2,
      8,
      j % 2 ? 0xe8bb83 : trim,
    ]);
  pillars.push(
    [0, 12.74, -18, 6.66, 1.29, 6.66, trim],
    [0, 13.45, -18, 6.88, 0.24, 6.88, amber],
  );
  for (let i = 0; i < 28; i++) {
    let a = (i * tau) / 28;
    frieze.push([
      6.64 * sin(a),
      12.81,
      6.64 * cos(a) - 18,
      0.51,
      0.86,
      0.16,
      ink,
      0,
      a,
    ]);
  }
  place(temple, cube, frieze, "limestone", 1.7, 1);
  place(temple, rod, pillars, "limestone", 1, 2);
  if (detailed) {
    // Copper bell cupolas. Flaring skirts and recurved necks catch the rim light.
    const cap = profile(
      [
        [1.44, -0.11],
        [2.26, -0.028],
        [2.32, 0.09],
        [1.95, 0.19],
        [1.73, 0.42],
        [1.62, 0.88],
        [1.52, 1.26],
        [1.18, 1.82],
        [0.67, 2.21],
        [0.48, 2.51],
        [0.42, 2.71],
        [0.49, 2.75],
        [0.47, 2.83],
        [0.27, 2.9],
        [0.12, 3.42],
        [0.001, 3.48],
      ],
      24,
    );
    const c = place(temple, cap, patina, "bronze", 5, 2);
    c.material.flatShading = false;
    const capital = profile(
      [
        [1.34, 0],
        [1.38, 0.19],
        [1.18, 0.29],
        [1, 0.52],
        [0.86, 1.68],
        [0.97, 2.19],
        [1.18, 2.34],
        [1.58, 2.58],
        [1.59, 2.73],
      ],
      14,
    );
    place(temple, capital, carved, "limestone");
  } else place(temple, cone, patina, "bronze", 2, 1);
  const dome = mesh(
    lantern,
    new T.SphereGeometry(
      1,
      software ? 16 : 48,
      software ? 6 : 18,
      0,
      tau,
      0,
      PI / 2,
    ),
    new T.MeshStandardMaterial({ color: 0x247b78, roughness: 0.42 }),
    0,
    13.56,
    -18,
    6.51,
    5.61,
    6.51,
  );
  finishSurface(dome, "bronze", 6, 3);
  if (!software) {
    const ribs = new T.TorusGeometry(1, 0.012, 5, 18, PI);
    const crowns = [];
    for (let j = 0; j < 12; j++)
      crowns.push([0, 13.56, -18, 6.55, 5.68, 6.55, amber, 0, (j * PI) / 12]);
    place(lantern, ribs, crowns, null, 1, 1, false);
  }
  brass.push(
    [0, 20.5, -18, 0.17, 4, 0.17, amber],
    [0, 19.3, -18, 1.09, 0.63, 1.09, amber],
    [0, 20, -18, 0.69, 0.73, 0.69, amber],
  );
  place(lantern, rod, brass, "bronze");
  mesh(lantern, round, 0xffd790, 0, 21.35, -18, 0.46, 0.46, 0.46, true);
  // Bolt the clock to the piers. Only the inner escapement turns.
  const frame = [];
  for (const sign of [-1, 1]) {
    frame.push(
      [sign * 4.76, 6.55, -10.98, 2.58, 0.22, 0.36, verdigris],
      [sign * 5.89, 6.55, -11.32, 0.53, 0.79, 1.36, amber],
      [sign * 1.73, 10.17, -11.04, 0.115, 1.67, 0.23, amber],
      [sign * 1.73, 10.83, -11.26, 0.36, 0.36, 0.91, verdigris],
    );
    if (!software)
      for (let k = -2; k <= 2; k++) {
        frame.push([
          sign * 5.77,
          6.55 + k * 0.48,
          -11.21,
          0.27,
          0.27,
          0.8,
          amber,
          0,
          0,
          PI / 4,
        ]);
        if (k)
          frame.push([
            sign * 4.63,
            6.55 + k * 0.785,
            -10.97,
            2.62,
            0.088,
            0.19,
            amber,
            0,
            0,
            -sign * k * 0.245,
          ]);
      }
  }
  place(temple, cube, frame, "bronze");
  if (!software) {
    for (const [r, t, c] of [
      [3.62, 0.126, verdigris],
      [2.91, 0.082, amber],
    ]) {
      const rail = mesh(
        temple,
        new T.TorusGeometry(r, t, 7, 72),
        c,
        0,
        6.55,
        -10.91,
      );
      finishSurface(rail, "bronze", 10, 1);
    }
  }
  const dial = [],
    glow = [];
  for (let i = 0; i < 48; i++) {
    const a = (tau * i) / 48;
    dial.push([
      3.29 * cos(a),
      3.29 * sin(a),
      0,
      i % 4 ? 0.31 : 0.72,
      0.11,
      0.19,
      amber,
      0,
      0,
      a,
    ]);
    if (i % 4 === 0)
      glow.push([
        2.76 * cos(a),
        2.76 * sin(a),
        0.2,
        0.15,
        0.15,
        0.14,
        0xffdd90,
      ]);
  }
  place(clocks, cube, dial, null, 1, 1, false);
  batch(clocks, ball, glow, false, new T.MeshBasicMaterial());
  for (let radius of [2.91, 3.57]) ring(clocks, 0, 0, 0, radius, 0xffc059);
  const hand = group(clocks);
  mesh(hand, round, 0xffd588, 0, 0, 0, 0.62, 0.62, 0.62, true);
  box(hand, 0xe48a23, 0, 0.66, 0.03, 0.19, 4.32, 0.14);
  mesh(hand, ball, 0xffe49f, 0, 2.35, 0.02, 0.26, 0.55, 0.16, true);
  for (let i = 0; i < (software ? 30 : 250); i++) {
    const s = i % 2 ? 1 : -1,
      x = s * (4.3 + rand(6.1)),
      z = -25 + rand(19),
      y = ground(x, z),
      w = 0.23 + rand(0.62);
    fallen.push([
      x,
      y + 0.13,
      z,
      w,
      0.44,
      0.62,
      0xb5997b,
      rand(0.83),
      rand(4),
      rand(0.6),
    ]);
    if (!software) moss.push([x, y + 0.31, z, w * 0.72, 0.19, 0.44, 0x5a7134]);
  }
  const visit = clockAtelier(city, place);
  place(ruin, cube, fallen, "limestone");
  place(ruin, ball, moss, null, 1, 1, false);
  return (v) => {
    const decay = smooth(1.24, 1.92, v),
      flood = smooth(2.05, 3, v);
    const restored = clamp(book.basin.drop / 5) * flood;
    temple.visible = v > 0.21;
    // The structure rises from its foundations, then slips off its axis.
    temple.position.y =
      -23 * (1 - smooth(0.21, 0.93, v)) -
      decay * 5.3 -
      flood * 3.1 +
      restored * 6;
    temple.rotation.z = -0.078 * (decay - restored);
    lantern.rotation.z = 0.16 * (decay - restored);
    lantern.position.y = -3.1 * (decay - restored);
    clocks.rotation.z = -v * tau * 0.25 - time * 0.023;
    hand.rotation.z = -v * tau - time * 0.31;
    ruin.visible = decay > 0.03;
    ruin.position.y = (decay - 1) * 2;
    // The river simulation supplies a fresh preservation fraction each tick.
    // Sink the foundations instead of flattening windows, roof tiles or people.
    city.position.y = -12.7 * clamp(1.001 - city.scale.y);
    city.scale.y = 1;
    visit(v);
    // Keep the street walkable when players shift onto an occupied lot.
    if (!city.visible) return;
    for (const [x, z, hx, hz, ridge] of plots) {
      if (ridge + city.position.y < p.y - 0.15) continue;
      const dx = p.x - x,
        dz = p.z - z;
      if (abs(dx) >= hx || abs(dz) >= hz) continue;
      // An era shift can raise a building across the map boundary.
      // Choose the closest face the player can actually stand beside.
      const exits = [[x-hx,p.z],[x+hx,p.z],[p.x,z-hz],[p.x,z+hz]]
        .filter(([u,w]) => abs(u) <= 35 && abs(w) <= 35);
      const cost = ([u,w]) => (u-p.x)**2 + (w-p.z)**2;
      exits.sort((a,b) => cost(a)-cost(b));
      if (exits.length) [p.x,p.z] = exits[0];
      cam.position.copy(p);
    }
  };
}

// The workshop has an open threshold, real window apertures and a pitched
// ceiling. All furniture and the clock are local to the sinking district.
function clockAtelier(city, place) {
  const room = group(city, -13.5, 0.43, 8),
    wood = [],
    stucco = [],
    metal = [],
    fabric = [],
    paper = [],
    glints = [];
  const walnut = 0x573023,
    cedar = 0x915336,
    cream = 0xeab980,
    gold = 0xf9b949,
    blue = 0x1c4345;
  room.name = "Atelier";
  const bank = 2.49;
  stucco.push(
    [0, -0.87, 0, 5.22, 1.74, 5.14, 0xb57b50],
    [0, 1.86, -bank, 5.1, 3.72, 0.23, cream],
  );
  for (let i = 0; i < 5; i++)
    stucco.push([
      0,
      -i * 0.21 - 0.12,
      2.72 + i * 0.375,
      2.72,
      0.24,
      0.38,
      i % 2 ? 0xc69360 : cream,
    ]);
  wood.push(
    [0, 0.023, 0, 5, 0.047, 5, cedar],
    [0, 3.01, bank, 5.12, 0.28, 0.45, walnut],
    [0, 3.66, 0, 0.27, 0.28, 5.68, walnut],
  );
  for (let side of [-1, 1]) {
    stucco.push(
      [side * 1.79, 1.49, bank, 1.55, 2.98, 0.22, cream],
      [0, 3.33, side * bank, 5.05, 0.69, 0.22, cream],
      [side * bank, 0.51, 0, 0.24, 1.02, 5, cream],
      [side * bank, 3.28, 0, 0.24, 0.87, 5, cream],
    );
    for (let z of [-2.03, 0, 2.03])
      stucco.push([
        side * bank,
        1.93,
        z,
        0.24,
        1.88,
        z === 0 ? 0.42 : 0.88,
        cream,
      ]);
    for (let z of [-0.91, 0.91]) {
      wood.push(
        [side * 2.46, 1.94, z, 0.16, 1.98, 0.067, walnut],
        [side * 2.46, 2.32, z, 0.16, 0.077, 1.57, walnut],
        [side * 2.45, 1.04, z, 0.49, 0.135, 1.76, cedar],
      );
    }
    wood.push(
      [side * 1.08, 1.49, bank, 0.22, 3.03, 0.45, walnut],
      [side * 1.36, 4.22, 0, 3.26, 0.21, 5.92, walnut, 0, 0, -side * 0.46],
      [side * 2.21, 3.42, 0, 0.22, 0.23, 5.55, walnut],
    );
    for (let i = 0; i < 5; i++) {
      const z = i * 1.14 - 2.28;
      wood.push(
        [side * 1.21, 4.07, z, 2.77, 0.22, 0.2, cedar, 0, 0, -side * 0.46],
        [side * 1.96, 3.12, z, 1.51, 0.16, 0.22, walnut, 0, 0, -side * 0.86],
        [side * 2.28, 1.74, z, 0.17, 3.49, 0.2, walnut],
      );
      metal.push([side * 2.28, 2.68, z, 0.21, 0.14, 0.24, gold]);
    }
    for (let i = 0; i < 9; i++)
      stucco.push([
        0,
        3.71 + i * 0.137,
        side * bank,
        4.83 - i * 0.52,
        0.15,
        0.2,
        cream,
      ]);
    // The hinged door panels rest against the street facade.
    wood.push([side * 1.69, 1.43, 2.72, 1.01, 2.83, 0.14, blue]);
    for (let y of [0.31, 1.47, 2.58])
      metal.push([side * 1.69, y, 2.81, 0.97, 0.087, 0.07, gold]);
    metal.push([side * 1.94, 1.27, 2.84, 0.13, 0.24, 0.08, gold]);
  }
  // Recess under the eaves, inlaid runner, shelves and the clockmaker's bench.
  wood.push(
    [0, 0.94, -1.74, 4.47, 0.18, 1.08, cedar],
    [0, 2.08, -2.285, 2.38, 2.41, 0.18, blue],
    [-1.91, 0.98, -0.14, 0.81, 0.15, 2.13, walnut],
  );
  for (let x of [-2, -0.58, 0.58, 2])
    for (let z of [-2.12, -1.36])
      wood.push([x, 0.48, z, 0.135, 0.95, 0.135, walnut]);
  for (let z of [-1.03, 0.66])
    wood.push([-1.98, 0.51, z, 0.51, 0.96, 0.12, walnut]);
  fabric.push(
    [0, 0.061, 0.61, 2.34, 0.025, 3.14, 0x87261d],
    [0, 0.081, 0.61, 2.09, 0.017, 2.91, gold],
    [0, 0.095, 0.61, 2, 0.013, 2.81, 0x922f22],
  );
  for (let z of [-0.31, 0.59, 1.49])
    fabric.push(
      [0, 0.106, z, 0.63, 0.009, 0.63, blue, 0, PI / 4],
      [0, 0.114, z, 0.42, 0.008, 0.42, gold, 0, PI / 4],
    );
  const random = seeded(325);
  if (!isSoftware) {
    for (let i = 0; i < 16; i++) {
      let h = 0.28 + random(0.36);
      wood.push([
        -2,
        1.055 + h * 0.5,
        -1 + i * 0.097,
        0.42,
        h,
        0.088,
        [blue, walnut, 0xa63823][i % 3],
      ]);
      for (let y of [h + 0.968, h + 1.007])
        metal.push([-1.782, y, -1 + i * 0.097, 0.027, 0.014, 0.086, gold]);
      metal.push([-1.78, 1.14, -1 + i * 0.097, 0.035, 0.037, 0.087, gold]);
    }
    for (let i = 0; i < 12; i++) {
      let x = 1.44 + random(0.15),
        y = 1.05 + i * 0.044;
      paper.push([
        x,
        y,
        -1.74,
        0.58,
        0.045,
        0.71,
        i % 3 ? 0xffe7b7 : 0xc99551,
        0,
        random(0.37),
      ]);
    }
    for (let i = 0; i < 7; i++) {
      const x = -1.91 + i * 0.18;
      wood.push([x, 1.078, -1.59, 0.086, 0.084, 0.37, walnut, 0, -0.13]);
      metal.push([x - 0.034, 1.08, -1.32, 0.044, 0.047, 0.18, gold]);
    }
    // A broken tooth, set aside beside a freshly copied page.
    metal.push([-0.467, 1.082, -1.6, 0.08, 0.105, 0.092, gold, 0, 0.64]);
    wood.push(
      [0.94, 1.13, -1.65, 0.22, 0.2, 0.22, blue],
      [0.94, 1.24, -1.65, 0.14, 0.055, 0.14, 0x100e19],
    );
    metal.push(
      [0.94, 1.224, -1.65, 0.185, 0.056, 0.185, gold],
      [1.065, 1.575, -1.65, 0.018, 0.77, 0.016, cream, 0, 0, -0.366],
    );
    for (let j = 0; j < 26; j++) {
      const u = j / 26;
      paper.push([
        1.021 + 0.182 * u,
        1.46 + 0.471 * u,
        -1.65,
        0.024 + 0.16 * sin(PI * u),
        0.018,
        0.018,
        j % 5 ? 0xf8e8c7 : 0xcfab72,
        0,
        0,
        -0.183,
      ]);
    }
    for (let s of [-1, 1]) {
      metal.push(
        [s * 1.135, 2.173, -2.18, 0.032, 2.075, 0.048, gold],
        [0, 2.175 + s * 1.056, -2.18, 2.29, 0.03, 0.042, gold],
      );
      for (let t of [-1, 1])
        metal.push([
          1.038 * s,
          2.17 + t * 0.953,
          -2.159,
          0.15,
          0.15,
          0.06,
          gold,
          0,
          0,
          PI / 4,
        ]);
    }
    for (let j = 0; j < 84; j++) {
      const a = (j * tau) / 84;
      metal.push([
        -0.18 + 0.823 * sin(a),
        2.27 + 0.823 * cos(a),
        -2.182,
        j % 7 ? 0.015 : 0.036,
        j % 7 ? 0.053 : 0.137,
        0.042,
        gold,
        0,
        0,
        -a,
      ]);
    }
    paper.push([0.18, 1.048, -1.79, 0.91, 0.025, 0.63, 0xffe0a1, 0, 0.18]);
    for (let i = 0; i < 13; i++)
      metal.push([
        0.17,
        1.065,
        -2 + i * 0.034,
        0.31 + random(0.32),
        0.006,
        0.009,
        walnut,
        0,
        0.18,
      ]);
  }
  const machine = group(room, 0, 2.18, -2.02);
  const gears = [];
  for (const [x, y, size, n] of [
    [-0.18, 0.09, 0.66, 24],
    [0.65, -0.46, 0.33, 12],
    [-0.93, -0.57, 0.33, 12],
  ]) {
    const gear = group(machine, x, y, 0);
    const teeth = [];
    for (let i = 0; i < n; i++) {
      const a = (i * tau) / n;
      teeth.push([
        size * sin(a),
        size * cos(a),
        0,
        0.078,
        0.105,
        0.092,
        gold,
        0,
        0,
        -a,
      ]);
    }
    for (let j = 0; j < 4; j++)
      teeth.push([
        0,
        0,
        0,
        size * 1.88,
        0.06,
        0.078,
        0xffcf6c,
        0,
        0,
        (j * PI) / 4,
      ]);
    teeth.push([0, 0, 0.027, 0.17, 0.17, 0.122, walnut]);
    place(gear, cube, teeth, "bronze");
    mesh(
      gear,
      new T.TorusGeometry(size - 0.041, 0.052, isSoftware ? 3 : 7, n * 2),
      gold,
    );
    gears.push(gear);
  }
  for (let i = 0; i < 12; i++) {
    const a = (i * tau) / 12;
    glints.push([
      -0.18 + 0.53 * sin(a),
      2.27 + 0.53 * cos(a),
      -1.944,
      0.032,
      0.083,
      0.019,
      0xffcf71,
      0,
      0,
      -a,
    ]);
  }
  const minute = group(machine, -0.18, 0.09, 0.122);
  box(minute, 0xffde88, 0, 0.19, 0, 0.054, 0.72, 0.04, true);
  const pendulum = group(machine, -0.18, 0.09, 0.15);
  box(pendulum, gold, 0, -0.49, 0, 0.029, 0.97, 0.036);
  mesh(pendulum, round, gold, 0, -0.97, 0, 0.121, 0.121, 0.04);
  // Sleeved lamp on the bench and a matching clock over the entrance.
  for (let x of [-1.57, 1.57]) {
    wood.push([x, 1.96, -2.14, 0.23, 1.94, 0.28, walnut]);
    for (let y of [1.72, 2.4]) metal.push([x, y, -1.98, 0.34, 0.1, 0.46, gold]);
    glints.push([x, 2.06, -1.87, 0.217, 0.59, 0.216, 0xffc46e]);
  }
  ring(room, 0, 3.72, 2.69, 0.51, 0xffd38c);
  metal.push([0, 3.72, 2.69, 0.71, 0.71, 0.13, blue, 0, 0, PI / 4]);
  glints.push(
    [0, 3.85, 2.78, 0.042, 0.29, 0.031, gold],
    [0.09, 3.72, 2.78, 0.2, 0.04, 0.032, gold],
  );
  batch(room, cube, glints, false, new T.MeshBasicMaterial());
  place(room, cube, wood, "wood", 2, 1);
  place(room, cube, stucco, "plaster", 1, 1);
  place(room, cube, fabric, "cloth", 2, 2, false);
  place(room, cube, metal, "bronze", 1, 1, false);
  place(room, cube, paper, null, 1, 1, false);
  let prompt,
    previousX = 0,
    previousZ = 0,
    inside = false;
  function recall() {
    if (!prompt.enabled) return;
    book.atelier = true;
    save();
    note(12);
    note(19);
    shot(
      "The missing minute",
      "My father filed one tooth off the wheel. Every noon the clock stops for a minute. That was how long it took us to run home from the river.",
      machine.getWorldPosition(V()),
      6.6,
      0.22,
    );
    film.push = 0.23;
  }
  return (v) => {
    if (!prompt) {
      prompt = tag(machine, "Listen to the clock", recall, 0.85, 6);
      fieldNote("The clockmaker", () =>
        book.atelier
          ? "He gave the children one extra minute to reach home."
          : "In the Sun dynasty, follow the left bank to the open doors beneath a gold clock.",
      );
    }
    prompt.enabled = false;
    let x = p.x + 13.5,
      z = p.z - 8;
    const y = room.position.y + city.position.y;
    if (!city.visible || y + 4.9 < p.y - 0.18) {
      inside = false;
      return;
    }
    const angle = time * 0.14;
    gears[0].rotation.z = angle;
    gears[1].rotation.z = -2 * angle + 0.17;
    gears[2].rotation.z = -2 * angle + 0.23;
    minute.rotation.z = -time * 0.42;
    pendulum.rotation.z = 0.22 * sin(time * 3.5);
    if (abs(x) > 3.2 || abs(z) > 4.55) {
      previousX = x;
      previousZ = z;
      inside = false;
      return;
    }
    const threshold = abs(x) < 0.8 && z > 1.98;
    const placed = Math.hypot(x - previousX, z - previousZ) > 1.01;
    if (
      !inside &&
      abs(x) < 2.06 &&
      z > -1.05 &&
      z < 2.32 &&
      (placed ||
        (abs(x) < 0.8 && abs(previousX) < 0.8) ||
        (abs(previousX) < 2.06 && previousZ < 2.32))
    )
      inside = true;
    if (inside && z > 2.74 && abs(x) < 0.8) inside = false;
    if (inside) {
      x = clamp(x, -1.29, 2.04);
      z = clamp(z, -0.98, abs(x) < 0.8 ? 2.92 : 2.06);
      p.y = max(p.y, y + 2.25);
      prompt.enabled = Math.round(v) === 1 && y > 0.1;
    } else if (abs(x) < 2.83 && abs(z) < 2.83 && !threshold) {
      if (abs(x) > abs(z)) x = x < 0 ? -2.83 : 2.83;
      else z = z < 0 ? -2.83 : 2.83;
    }
    if (abs(x) < 1.38 && z >= 2.12 && z <= 4.41)
      p.y = max(
        p.y,
        y + 2.25 - 0.21 * clamp(Math.floor((z - 2.53) / 0.375), 0, 5),
      );
    previousX = x;
    previousZ = z;
    p.set(x - 13.5, p.y, z + 8);
    cam.position.copy(p);
  };
}
