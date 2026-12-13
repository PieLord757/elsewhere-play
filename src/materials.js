// Each tile is periodic. Relief, weathering and highlights share the same pattern.
// Keep albedo linear and tinted by instance colors. Channels R and G in the
// second texture hold displacement (bump) and roughness respectively.
const surfaceLibrary = new Map();
function makeSurface(kind) {
  const size = 256,
    count = size * size,
    random = seeded(610 + kind.charCodeAt(0)),
    albedo = new Uint8Array(4 * count),
    detail = new Uint8Array(4 * count);
  const field = new Float32Array(count);
  for (let n = 4; n <= size; n *= 2) {
    const lattice = Float32Array.from({ length: n * n }, () => random() - 0.5),
      value = (x, y) => lattice[(y % n) * n + (x % n)];
    for (let i = 0; i < count; i++) {
      let x = ((i % size) * n) / size,
        y = (Math.floor(i / size) * n) / size,
        a = Math.floor(x),
        b = Math.floor(y),
        u = smooth(0, 1, x - a),
        v = smooth(0, 1, y - b);
      field[i] +=
        mix(
          mix(value(a, b), value(a + 1, b), u),
          mix(value(a, b + 1), value(a + 1, b + 1), u),
          v,
        ) * Math.pow(4 / n, 0.42);
    }
  }
  const joint = (x, period) => abs(x - period * Math.round(x / period));
  for (let i = 0; i < count; i++) {
    const x = i % size,
      y = Math.floor(i / size),
      f = field[i],
      grain = random() - 0.5,
      u = (tau * x) / size,
      v = (tau * y) / size;
    let h = 0.56 + 0.15 * f + 0.13 * grain,
      a = 0.79 + 0.25 * f + 0.11 * grain,
      rough = 0.87 - 0.16 * f,
      tint = 0.035;
    if (kind === "limestone" || kind === "slate") {
      const brick = kind === "limestone",
        w = brick ? 64 : 32,
        row = Math.floor(y / 32),
        s = joint(x + (row % 2) * w * 0.5, w),
        t = joint(y, 32),
        edge = min(s, t) + 1.35 * f + 0.48 * grain,
        bevel = smooth(0.1, 2.3, edge),
        pit = smooth(0.38, 0.58, -f - grain * 0.34);
      a *=
        0.53 +
        0.47 * bevel -
        0.22 * pit +
        0.08 * cos(row * 13 + Math.floor((x + (row % 2) * w * 0.5) / w) * 5);
      h += 0.11 * bevel - 0.34 * (1 - bevel) - 0.19 * pit;
      if (!brick) {
        rough -= 0.23;
        h += (0.15 * (y % 32)) / 32;
        tint = -0.055;
      }
    } else if (kind === "wood") {
      const rings = sin(v * 32 + 4 * sin(2 * u + v) + 6 * f),
        gap = 1 - smooth(0, 1.6, joint(y, 32));
      a += 0.096 * rings - 0.43 * gap + 0.055 * sin(3 * Math.floor(y / 32));
      h += 0.075 * rings - 0.42 * gap;
      rough -= 0.14;
      tint = 0.11;
    } else if (kind === "cloth") {
      const yarn = sin(u * 64) * cos(v * 64);
      h = 0.5 + 0.16 * yarn + 0.16 * f;
      a += yarn * 0.08;
      rough = 0.96;
      tint = 0;
    } else if (kind === "bronze") {
      let oxide = smooth(0.04, 0.54, f + grain * 0.33);
      tint = 0.05 - oxide * 0.48;
      rough = 0.29 + 0.58 * oxide + 0.08 * grain;
      h = 0.55 + 0.18 * oxide + 0.04 * grain;
      a += 0.12 - 0.3 * oxide;
    } else {
      const chip = smooth(0.32, 0.48, -f + grain * 0.28);
      h -= 0.28 * chip;
      a -= 0.18 * chip;
    }
    albedo.set(
      [
        clamp(a) * 255,
        clamp(a * (1 - tint * 0.42)) * 255,
        clamp(a * (1 - tint)) * 255,
        255,
      ],
      4 * i,
    );
    detail.set([255 * clamp(h), 255 * clamp(rough), 0, 255], 4 * i);
  }
  return [albedo, detail].map((data) => {
    const tile = new T.DataTexture(data, size, size);
    tile.wrapS = tile.wrapT = T.RepeatWrapping;
    tile.magFilter = T.LinearFilter;
    tile.minFilter = T.LinearMipmapLinearFilter;
    tile.generateMipmaps = true;
    tile.anisotropy = 4;
    tile.needsUpdate = true;
    return tile;
  });
}
function finishSurface(mesh, kind, repeatX = 1, repeatY = 1) {
  if (
    isSoftware ||
    typeof window === "undefined" ||
    !mesh?.geometry?.attributes.uv ||
    !mesh.material?.isMeshStandardMaterial
  )
    return mesh;
  if (!surfaceLibrary.has(kind)) surfaceLibrary.set(kind, makeSurface(kind));
  const [color, detail] = surfaceLibrary.get(kind),
    m = (mesh.material = mesh.material.clone());
  if (repeatX !== 1 || repeatY !== 1) {
    const g = (mesh.geometry = mesh.geometry.clone()),
      uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++)
      uv.setXY(i, uv.getX(i) * repeatX, uv.getY(i) * repeatY);
  }
  m.map = color;
  m.bumpMap = m.roughnessMap = detail;
  m.roughness = 1;
  m.bumpScale = kind === "cloth" ? 0.012 : kind === "limestone" ? 0.085 : 0.044;
  m.metalness = kind === "bronze" ? 0.62 : 0;
  m.color.multiplyScalar(1.14);
  return mesh;
}
