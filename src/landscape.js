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
    trim = [],
    awnings = [],
    posts = [];
  for (let side of [-1, 1])
    for (let j = 0; j < 8; j++) {
      const z = 11 - 2.7 * j,
        x = side * (8.8 + 0.6 * sin(j));
      let y = ground(x, z);
      for (let k = 0; k < 4; k++) {
        blocks.push([
          x,
          y - 0.8 - k * 0.21,
          z + k * 0.16,
          2 + k * 0.22,
          1.65,
          2.6,
          0xe2ae78,
        ]);
      }
      posts.push(
        [x - 0.8 * side, y + 1.28, z - 1, 0.07, 2.93, 0.07, 0x513532],
        [x + 0.8 * side, y + 1.28, z + 1, 0.07, 2.93, 0.07, 0x513532],
      );
      for (let k = 0; k < 9; k++)
        awnings.push([
          x,
          y + 2.62,
          z - 1.15 + k * 0.28,
          2.63,
          0.065,
          0.29,
          k % 2 ? 0xffddaa : j % 3 ? 0xac3525 : 0x207d80,
          0,
          0,
          0.14 * side,
        ]);
      for (let k = 0; k < 5; k++)
        trim.push([
          x - 0.9 * side,
          y + 0.32,
          z + 0.39 * k - 0.78,
          0.37,
          0.32,
          0.35,
          [0xd64818, 0xc8aa35, 0x447c34][(j + k) % 3],
        ]);
    }
  finishSurface(batch(city, cube, blocks), "limestone", 1, 1);
  finishSurface(batch(city, cube, awnings), "cloth", 3, 1);
  finishSurface(batch(city, rod, posts), "wood", 1, 3);
  batch(city, round, trim);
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
        z = 2 + 8.3 * sin(f);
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
  batch(rooms[1], rod, limbs);
  batch(rooms[1], round, canopy);
  const willow = batch(rooms[1], ball, fronds, false);
  batch(rooms[2], new T.CylinderGeometry(0.08, 1, 1, 5), ice);
  batch(rooms[2], round, frost);
  dress(batch(rooms[3], cube, stacks), 1, 0.62, 1.77, 0.075);
  batch(rooms[3], new T.ConeGeometry(1, 1, 4), roofs);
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
