// Reusable relief tiles. Keep the large colour variation in the terrain itself.
// Mipmaps let detail fade without sparkling as the camera gains altitude.
const reliefCache = new Map();
function relief(style) {
  if (reliefCache.has(style)) return reliefCache.get(style);
  const size = 512,
    rand = seeded(3425 + style),
    h = new Float32Array(size * size);
  for (let k = 4; k <= size; k *= 2) {
    let noise = Float32Array.from({ length: k * k }, () => rand() - 0.5);
    const at = (x, y) => noise[(y % k) * k + (x % k)];
    for (let j = 0; j < size; j++) {
      let y = (j * k) / size,
        b = Math.floor(y),
        v = smooth(0, 1, y - b);
      for (let i = 0; i < size; i++) {
        let x = (i * k) / size,
          a = Math.floor(x),
          u = smooth(0, 1, x - a);
        h[j * size + i] +=
          (mix(
            mix(at(a, b), at(a + 1, b), u),
            mix(at(a, b + 1), at(a + 1, b + 1), u),
            v,
          ) *
            0.62) /
          Math.pow(k, 0.32);
      }
    }
  }
  for (let j = 0; j < 2700; j++) {
    let x = Math.floor(rand(size)),
      y = Math.floor(rand(size)),
      r = 1 + Math.floor(rand() ** 4 * 9),
      a = rand(tau),
      shade = rand(0.38) - 0.09;
    for (let yy = -r; yy <= r; yy++)
      for (let xx = -r; xx <= r; xx++) {
        const d =
          ((xx * cos(a) + yy * sin(a)) ** 2 +
            ((yy * cos(a) - xx * sin(a)) * 1.65) ** 2) /
          (r * r);
        if (d < 1)
          h[((y + yy + size) % size) * size + ((x + xx + size) % size)] +=
            shade * sqrt(1 - d);
      }
  }
  let arr = new Uint8Array(h.length * 4);
  for (let i = 0; i < h.length; i++) {
    let x = i % size,
      y = Math.floor(i / size),
      v = h[i];
    if (style === 1) {
      const seam = min((x + 32 * (Math.floor(y / 32) % 2)) % 64, y % 32);
      v = v * 0.56 + (seam < 1 ? -0.38 : seam < 2 ? 0.14 : 0);
    } else if (style === 2) {
      const seam = min(x % 128, y % 128);
      v = v * 0.16 + (seam < 2 ? -0.56 : seam < 4 ? 0.18 : 0);
      if (x % 128 > 7 && x % 128 < 11 && y % 128 > 7 && y % 128 < 11) v = -0.4;
    }
    const n = clamp(196 + v * 144, 30, 255);
    arr.set([n, n, n, 255], 4 * i);
  }
  const tex = new T.DataTexture(arr, size, size);
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.magFilter = T.LinearFilter;
  tex.minFilter = T.LinearMipmapLinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  reliefCache.set(style, tex);
  return tex;
}
function dress(surface, style, repeatX, repeatY, depth) {
  const m = surface.material;
  if (isSoftware || typeof window === "undefined") return;
  const tile = relief(style);
  // UVs belong to the mesh, so the texture and all its mip levels can stay shared.
  const g = surface.geometry.clone(),
    uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, uv.getX(i) * repeatX, uv.getY(i) * repeatY);
  surface.geometry = g;
  m.map = m.bumpMap = tile;
  m.bumpScale = depth;
  m.color.multiplyScalar(1.18);
  m.needsUpdate = true;
}
function quayDetails(city, ground) {
  const blocks = [],
    timber = [],
    awnings = [],
    harvest = [],
    pots = [];
  const rand = seeded(4217),
    wood = 0x633422;
  const dyes = [0x9c3321, 0x185956, 0xa97124, 0x66455a, 0x9c3321];
  const crops = [0xcf351b, 0xc88718, 0x789021, 0x8b3528, 0xebb84a, 0x455e21];
  for (const side of [-1, 1]) {
    for (let j = 0; j < 8; j++) {
      const z = 11 - 2.7 * j,
        x = side * (9.03 + 0.18 * sin(j)),
        y = max(-0.16, ground(x, z) + 0.055),
        h = y + 2.58 + rand(0.23),
        counter = x - 0.67 * side,
        dye = dyes[(j + side + 1) % dyes.length];
      blocks.push(
        [x, y - 1.43, z, 2.49, 2.86, 2.68, 0xb98961],
        [x, y - 0.093, z, 2.65, 0.18, 2.68, 0xe2be89],
      );
      // Side frames carry a cantilever and a low fruit stand.
      for (const q of [-1, 1]) {
        const edge = z + q * 1.125;
        timber.push(
          [x, h - 0.11, edge, 2.41, 0.103, 0.091, wood, 0, 0, 0.149 * side],
          [
            x + side * 0.97,
            (h + y) * 0.5,
            edge,
            0.113,
            h - y + 0.13,
            0.113,
            wood,
          ],
          [
            x - side * 1.006,
            (h + y - 0.22) * 0.5,
            edge,
            0.092,
            h - y - 0.22,
            0.092,
            wood,
          ],
          [counter, y + 0.42, edge, 0.88, 0.84, 0.085, 0x784224],
          [
            counter + side * q * 0.397,
            y + 0.92,
            z,
            0.056,
            0.178,
            2.34,
            0x985333,
          ],
        );
        if (!isSoftware)
          timber.push(
            [
              x - 0.74 * side,
              h - 0.56,
              edge,
              0.839,
              0.066,
              0.066,
              wood,
              0,
              0,
              side * 0.85,
            ],
            [
              x + side * q * 0.992,
              h - 0.087 + q * 0.14,
              z,
              0.1,
              0.09,
              2.47,
              wood,
            ],
          );
      }
      timber.push(
        [counter, y + 0.795, z, 0.85, 0.101, 2.35, 0x945623],
        [counter - side * 0.327, y + 0.405, z, 0.075, 0.77, 2.25, 0x61301a],
      );
      for (let k = 0; k < 4; k++)
        timber.push([
          counter,
          y + 0.919,
          z - 0.1 * 11 + k * 0.734,
          0.78,
          0.177,
          0.05,
          0xb47743,
        ]);
      for (let k = 0; k < 9; k++)
        awnings.push([
          x,
          h,
          z + (k - 4) * 0.28,
          2.53,
          1,
          0.281,
          k % 2 ? 0xffebc5 : dye,
          0,
          side > 0 ? 0 : PI,
        ]);
      for (let k = 0; k < 3; k++) {
        const big = (j + k) % 4 === 0;
        for (let m = 0; m < (isSoftware ? 1 : big ? 4 : 13); m++) {
          const pitch = big ? 0.309 : 0.203,
            col =
              m >= 9 ? ((m - 9) % 2) - 0.5 : big ? (m % 2) - 0.5 : (m % 3) - 1,
            row =
              m >= 9
                ? Math.floor((m - 9) / 2) - 0.5
                : big
                  ? Math.floor(m / 2) - 0.5
                  : Math.floor(m / 3) - 1,
            size = isSoftware ? 0.24 : big ? 0.16 : 0.104 + rand(0.012);
          harvest.push([
            counter + col * pitch + rand(0.024),
            y + 0.85 + size + (m >= 9 ? 0.16 : 0),
            z + (k - 1) * 0.734 + row * pitch + rand(0.024),
            size,
            size * (big ? 1.2 : 0.96),
            size,
            crops[(k + 2 * j) % 6],
            rand(0.24),
            rand(PI),
          ]);
        }
      }
      if (!isSoftware)
        for (let k = 0; k < 3; k++) {
          const w = 0.25 + rand(0.088);
          pots.push([
            x + 0.59 * side,
            y,
            z - 0.71 + k * 0.71,
            w,
            0.52 + rand(0.389),
            w,
            k === 1 ? 0x8e4524 : 0xc07942,
          ]);
        }
    }
  }
  // Each stripe sags between supports and rolls into a scalloped hem.
  const sail = new T.PlaneGeometry(
      1,
      1,
      isSoftware ? 2 : 6,
      isSoftware ? 2 : 4,
    ),
    pts = sail.attributes.position;
  for (let i = 0; i < pts.count; i++) {
    const u = pts.getX(i),
      v = pts.getY(i),
      edge = u < -0.499,
      along = edge ? -0.481 : u,
      wave = cos(PI * v);
    pts.setXYZ(
      i,
      along,
      0.378 * along -
        0.081 * (1 - 4 * along * along) -
        (edge ? 0.17 + 0.073 * wave : 0.017 * wave),
      -v,
    );
  }
  sail.computeVertexNormals();
  finishSurface(batch(city, cube, blocks), "limestone", 1, 1);
  finishSurface(
    batch(
      city,
      sail,
      awnings,
      true,
      new T.MeshStandardMaterial({ side: T.DoubleSide }),
    ),
    "cloth",
    3,
    1,
  );
  finishSurface(batch(city, cube, timber), "wood", 1, 1);
  const fruit = ball.clone();
  fruit.setAttribute("normal", fruit.attributes.position.clone());
  batch(
    city,
    fruit,
    harvest,
    false,
    new T.MeshStandardMaterial({ roughness: 0.56 }),
  );
  if (pots.length) {
    const profile = [
      [0.48, 0],
      [0.53, 0.063],
      [0.91, 0.41],
      [1, 0.666],
      [0.86, 0.79],
      [0.45, 0.91],
      [0.51, 0.979],
      [0.46, 1],
      [0.34, 0.98],
      [0.31, 0.73],
    ].map(([a, b]) => new T.Vector2(a, b));
    const urn = new T.LatheGeometry(profile, 12);
    finishSurface(
      batch(
        city,
        urn,
        pots,
        false,
        new T.MeshStandardMaterial({ side: T.DoubleSide }),
      ),
      "plaster",
    );
  }
  if (!isSoftware) {
    // Scatter stones along the historical shoreline. Sample the bank on
    // both sides to follow the actual meanders and leave the channel clear.
    const stones = [],
      reeds = [],
      shore = seeded(7539);
    for (let side of [-1, 1])
      for (let k = 0; k < 135; k++) {
        const z = 17 - k * 0.204,
          river = 7 * sin(0.13 * z);
        let lo = 0,
          hi = 8;
        for (let n = 0; n < 8; n++) {
          const mid = (lo + hi) / 2;
          if (ground(river + side * mid, z) < -0.86) lo = mid;
          else hi = mid;
        }
        const x = river + side * (lo + shore(0.69) - 0.18);
        if (abs(x) > 7.54 || shore() < 0.19) continue;
        const y = ground(x, z),
          s = 0.065 + shore(0.28);
        stones.push([
          x,
          y - 0.034,
          z,
          s,
          s * 0.68,
          s * 1.36,
          k % 3 ? 0x87664c : 0xb6976c,
          shore(0.26),
          shore(PI),
          shore(0.27),
        ]);
        if (shore() < 0.34)
          for (let n = 0; n < 14; n++) {
            const h = 0.31 + shore(0.63);
            reeds.push([
              x + shore(0.32) - 0.16,
              y + h * 0.32,
              z + shore(0.39) - 0.19,
              0.019,
              h,
              0.027,
              n % 3 ? 0x7c8029 : 0xb8a147,
              shore(0.8) - 0.4,
              shore(PI),
              shore(0.54) - 0.27,
            ]);
          }
      }
    if (stones.length)
      finishSurface(
        batch(city, fruit, stones, false, new T.MeshStandardMaterial()),
        "limestone",
      );
    if (reeds.length)
      batch(city, new T.ConeGeometry(1, 1, 3, 1, true), reeds, false);
  }
  const people = seq(6, (i) => {
    let a = ranger(i % 2 === 0);
    city.add(a);
    a.scale.setScalar(0.86);
    return a;
  });
  return (t) =>
    people.forEach((a, i) => {
      let f = 0.22 * t + i * 1.92,
        x = (i % 2 ? 1 : -1) * (7.11 + 0.46 * sin(f * 2)),
        z = 2 + 4.1 * sin(f) - (i % 2 ? 4 : -4);
      a.position.set(x, max(ground(x, z), -0.8), z);
      a.rotation.y = cos(f) > 0 ? PI : 0;
      a.tick(t + i, true);
    });
}
function portTrim(parent, walls) {
  let pipes = [],
    panels = [],
    ribs = [];
  for (let i = 0; i < walls.length; i += 2) {
    const [x, , z, , , , , , a] = walls[i],
      h = walls[i + 1][1];
    for (let s of [-1, 1]) {
      for (let d of [-1, 1]) {
        let u = 0.69 * s,
          v = 0.58 * d;
        ribs.push([
          x + u * cos(a) + v * sin(a),
          h * 0.5 - 1,
          z - u * sin(a) + v * cos(a),
          0.094,
          h + 2.15,
          0.094,
          0xd78539,
          0,
          a,
        ]);
      }
    }
    panels.push([x, h + 0.17, z, 0.84, 0.13, 0.72, 0x556672, 0, a]);
    for (let l = 0; l < 5; l++)
      panels.push([
        x,
        h + 0.25,
        z - 0.22 + 0.11 * l,
        0.48,
        0.054,
        0.064,
        0x18283b,
      ]);
    pipes.push([x + 0.4, h + 0.43, z - 0.21, 0.036, 0.98, 0.036, 0xf3e2c6]);
  }
  batch(parent, cube, panels);
  batch(parent, cube, ribs);
  batch(parent, rod, pipes);
}

// Different silhouettes, materials and weather for each nested world.
function glassDistricts(rooms) {
  const rand = seeded(1949),
    canopy = [],
    fronds = [],
    limbs = [],
    ice = [],
    frost = [],
    windows = [],
    roofs = [],
    stacks = [],
    stars = [];
  for (let i = 0; i < 31; i++) {
    const a = (tau * i) / 31,
      d = 17.8 + rand(1.7),
      x = d * cos(a),
      z = d * sin(a),
      h = 5 + rand(9);
    for (let k = 0; k < 6; k++) {
      let q = a + k * 2.4,
        b = x + cos(q) * 1.78,
        c = z + sin(q) * 1.78,
        y = h * 0.67 + rand(2);
      limbs.push([
        x + 0.82 * cos(q),
        y - 1.04,
        z + 0.82 * sin(q),
        0.19,
        3,
        0.19,
        0x463534,
        0,
        -q,
        -0.69,
      ]);
      canopy.push([
        b,
        y,
        c,
        2.45,
        1.04,
        2.37,
        [0x295641, 0x478351, 0x699348][k % 3],
        0.12,
        a,
        0.04,
      ]);
      for (let n = 0; n < 12; n++) {
        let r = (n * tau) / 12,
          shade = n % 2 ? 0x6fa441 : 0x436637;
        for (let j = 0; j < 6; j++)
          fronds.push([
            b + cos(r) * 1.85 + 0.18 * sin(j),
            y - j * 0.47,
            c + sin(r) * 1.86,
            0.17,
            0.39,
            0.1,
            shade,
            0.24,
            q,
            0.31,
          ]);
      }
    }
    for (let k = 0; k < 6; k++) {
      let u = rand(tau),
        v = rand(3),
        l = h * (k ? 0.14 + rand(0.65) : 1);
      ice.push([
        x + cos(u) * v,
        l * 0.49,
        z + sin(u) * v,
        0.32 + rand(1.44),
        l,
        0.5 + rand(1.2),
        [0x578bb9, 0x84c5e9, 0xceebef][k % 3],
        0.23 * cos(u),
        a,
        0.27 * sin(u),
      ]);
      frost.push([
        x + cos(u) * v,
        0.18,
        z + sin(u) * v,
        2.4,
        1.06,
        2.7,
        0xd8ecff,
      ]);
    }
    const height = h * 0.83;
    stacks.push(
      [
        x,
        height * 0.5,
        z,
        2.9,
        height,
        2.84,
        i % 2 ? 0x994735 : 0xdf9d60,
        0,
        -a,
      ],
      [x + 0.52, height + 1, z, 0.37, 3.5, 0.34, 0x62363a],
    );
    roofs.push([x, height + 1, z, 2.45, 2.46, 2.45, 0x5c2d44, 0, -a + 0.785]);
    for (let j = 0; j < height - 1; j += 1.37)
      for (let v of [-0.78, 0, 0.78]) {
        windows.push([
          x - 1.47 * cos(a) - v * sin(a),
          j + 0.8,
          z - 1.47 * sin(a) + v * cos(a),
          0.07,
          0.81,
          0.37,
          rand() > 0.31 ? 0xffc860 : 0x402236,
          0,
          -a,
        ]);
      }
    for (let k = 0; k < 34; k++) {
      let s = rand(0.14) + 0.03;
      stars.push([
        x + rand(6) - 3,
        7 + sin(a * 3) * 2 + rand(3),
        z + rand(6) - 3,
        s,
        s,
        s,
        k % 2 ? 0xf8d987 : 0x93dfff,
      ]);
    }
  }
  finishSurface(batch(rooms[1], rod, limbs), "bark", 1, 3);
  const crown = isSoftware ? round : new T.IcosahedronGeometry(1, 2);
  if (!isSoftware) {
    const p = crown.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), y = p.getY(i), z = p.getZ(i);
      const r = 1 + 0.13 * sin(14 * x + 3 * z) * cos(7 * y - 5 * z);
      p.setXYZ(i, x * r, y * r, z * r);
    }
  }
  finishSurface(
    batch(rooms[1], crown, canopy, true, new T.MeshStandardMaterial()),
    "bark",
    4,
    2,
  );
  // Four folded triangles per leaf replace twenty faces on each of 13,392 buds.
  const blade = new T.BufferGeometry();
  blade.setAttribute(
    "position",
    new T.Float32BufferAttribute(
      [0, 1, 0, -1, 0.12, 0, 0, 0, 0.8, 1, 0.12, 0, 0, -1, -0.73],
      3,
    ),
  );
  blade.setIndex([0, 1, 2, 0, 2, 3, 1, 4, 2, 2, 4, 3]);
  blade.computeVertexNormals();
  const willow = batch(
    rooms[1],
    blade,
    fronds,
    false,
    new T.MeshStandardMaterial({ side: T.DoubleSide }),
  );
  batch(
    rooms[2],
    new T.CylinderGeometry(0.08, 1, 1, isSoftware ? 5 : 8),
    ice,
    true,
    new T.MeshStandardMaterial({
      flatShading: true,
      roughness: 0.16,
      metalness: 0.24,
      emissive: 0x092944,
    }),
  );
  batch(rooms[2], round, frost, true, new T.MeshStandardMaterial());
  finishSurface(batch(rooms[3], cube, stacks), "plaster", 1, 3);
  finishSurface(batch(rooms[3], new T.ConeGeometry(1, 1, 4), roofs), "slate", 4, 1);
  batch(rooms[3], cube, windows, false, new T.MeshBasicMaterial());
  const galaxy = batch(
    rooms[4],
    round,
    stars,
    false,
    new T.MeshBasicMaterial(),
  );
  const pools = [];
  for (let side of [-1, 1]) {
    const pool = group(rooms[1], side * 6, 0, -4);
    mesh(pool, rod, 0x186573, 0, 0.14, 0, 2.33, 0.18, 2.33);
    annulus(pool, 2.38, 0.27, 0.11, 0xad8058);
    let pads = [],
      petals = [];
    for (let i = 0; i < 20; i++) {
      let a = i * 2.4,
        d = 0.7 + rand(1.3),
        x = d * cos(a),
        z = d * sin(a);
      pads.push([x, 0.26, z, 0.31, 0.04, 0.32, 0x427448]);
      if (i % 3 === 0)
        for (let j = 0; j < 7; j++)
          petals.push([
            x + cos(j * 0.9) * 0.09,
            0.36,
            z + sin(j * 0.9) * 0.09,
            0.055,
            0.13,
            0.08,
            0xffb09e,
            0.6,
            -j * 0.9,
            0.17,
          ]);
    }
    batch(pool, rod, pads);
    batch(pool, round, petals);
    pools.push(annulus(pool, 0.62, 0.25, 0.012, 0xa4f9ef));
  }
  return (t) => {
    willow.rotation.y = 0.012 * sin(t * 1.6);
    galaxy.rotation.y = t * 0.066;
    pools.forEach((o, i) =>
      o.scale.setScalar(0.04 + 3.2 * ((t * 0.62 + i * 0.4) % 1)),
    );
  };
}
