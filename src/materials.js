// Each tile is periodic. Relief, weathering and highlights share the same pattern.
// Keep albedo linear and tinted by instance colors. Channels R and G in the
// second texture hold displacement (bump) and roughness respectively.
const openingTextures = [];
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
// Both sheets use the same pipeline online and in the bundled offline game.
const sheets = [
  { src: "masonry.webp", names: ["limestone", "wood", "plaster", "bronze"] },
  {
    src: "earth.webp",
    names: [
      "grass",
      "soil",
      "rock",
      "bark",
      "metal",
      "slate",
      "cloth",
      "leather",
      "paving",
    ],
  },
];
const sheetBase =
  typeof window === "undefined"
    ? ""
    : document.currentScript?.src ||
      document.querySelector('script[src*="game.js"]')?.src ||
      location.href;
const measuredTiles = {
  soil: ["scan_soil_color.webp", "scan_soil_arm.webp", "scan_soil_normal.webp"],
  metal: [
    "scan_metal_color.webp",
    "scan_metal_arm.webp",
    "scan_metal_normal.webp",
  ],
  wood: ["scan_wood_color.webp", "scan_wood_arm.webp", "scan_wood_normal.webp"],
  rock: ["scan_rock_color.webp", "scan_rock_arm.webp", "scan_rock_normal.webp"],
  grass: [
    "scan_grass_color.webp",
    "scan_grass_arm.webp",
    "scan_grass_normal.webp",
  ],
  bronze: [
    "scan_bronze_color.webp",
    "scan_bronze_arm.webp",
    "scan_bronze_normal.webp",
  ],
};
// Allocate final GPU dimensions once. Generate noise only when a source fails.
function textureSlots(kind, size, scanned) {
  const colors = scanned
    ? [0xffc6c6c6, 0xff00d5ff, 0xffff8080]
    : [0xffc6c6c6, 0xff00d580];
  const slots = colors.map((color) => {
    const pixels = new Uint32Array(size * size).fill(color);
    const tex = new T.DataTexture(new Uint8Array(pixels.buffer), size, size);
    tex.wrapS = tex.wrapT = scanned
      ? T.RepeatWrapping
      : T.MirroredRepeatWrapping;
    tex.magFilter = T.LinearFilter;
    tex.minFilter = T.LinearMipmapLinearFilter;
    tex.generateMipmaps = true;
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  });
  surfaceLibrary.set(kind, slots);
  return slots;
}
function fallbackSurface(kind, slots) {
  makeSurface(kind).forEach((src, i) => {
    const tex = slots[i],
      size = tex.image.width,
      w = src.image.width;
    const data = new Uint32Array(tex.image.data.buffer);
    const original = new Uint32Array(src.image.data.buffer);
    for (let y = 0; y < size; y++) {
      const row = Math.floor((y * w) / size) * w;
      for (let x = 0; x < size; x++)
        data[y * size + x] = original[row + Math.floor((x * w) / size)];
    }
    tex.needsUpdate = true;
    src.dispose();
  });
}
// Stable texture objects keep shader programs and instanced materials valid
// while loading. Publish all maps at once, or retain the procedural fallback.
function scannedTile(kind, urls) {
  const size = 640;
  const maps = textureSlots(kind, size, true);
  const ready = Promise.all(
    urls.map(
      (src) =>
        new Promise((resolve) => {
          const img = new Image();
          img.onload = () => resolve(img);
          img.onerror = () => resolve(null);
          img.src = new URL(src, sheetBase).href;
        }),
    ),
  ).then((images) => {
    if (images.some((i) => !i)) return fallbackSurface(kind, maps);
    const c = document.createElement("canvas");
    c.width = c.height = size;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.translate(0, size);
    ctx.scale(1, -1);
    images.forEach((img, j) => {
      ctx.drawImage(img, 0, 0);
      const pixels = ctx.getImageData(0, 0, size, size).data;
      // Base paint comes from the game. Preserve the scanned chroma and
      // local contrast but normalize exposure to the existing palette.
      if (j === 0) {
        let avg = 0;
        for (let i = 0; i < pixels.length; i += 4)
          avg += pixels[i] * 0.25 + pixels[i + 1] * 0.55 + pixels[i + 2] * 0.2;
        avg /= size * size;
        for (let i = 0; i < pixels.length; i += 4) {
          const l =
            pixels[i] * 0.25 + pixels[i + 1] * 0.55 + pixels[i + 2] * 0.2;
          for (let k = 0; k < 3; k++)
            pixels[i + k] = 194 + 1.66 * (l - avg) + 0.82 * (pixels[i + k] - l);
        }
      }
      maps[j].image.data.set(pixels);
      maps[j].needsUpdate = true;
      maps[j].userData.loaded = true;
    });
  });
  openingTextures.push(ready);
  return maps;
}
function surfacePair(kind) {
  if (surfaceLibrary.has(kind)) return surfaceLibrary.get(kind);
  if (measuredTiles[kind]) return scannedTile(kind, measuredTiles[kind]);
  const sheet = sheets.find((s) => s.names.includes(kind));
  const size = 512;
  if (!sheet) {
    const pair = makeSurface(kind);
    surfaceLibrary.set(kind, pair);
    return pair;
  }
  const pair = textureSlots(kind, size, false);
  sheet.ready ||= new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = new URL(sheet.src, sheetBase).href;
  });
  openingTextures.push(sheet.ready);
  sheet.ready.then((image) => {
    if (!image) return fallbackSurface(kind, pair);
    const tile = document.createElement("canvas");
    tile.width = tile.height = size;
    const ctx = tile.getContext("2d"),
      index = sheet.names.indexOf(kind),
      n = Math.sqrt(sheet.names.length),
      span = image.width / n;
    ctx.translate(0, size);
    ctx.scale(1, -1);
    ctx.drawImage(
      image,
      (index % n) * span + 2,
      Math.floor(index / n) * span + 2,
      span - 4,
      span - 4,
      0,
      0,
      size,
      size,
    );
    const pixels = ctx.getImageData(0, 0, size, size).data;
    const color = pair[0].image.data,
      relief = pair[1].image.data;
    let mean = 0;
    for (let i = 0; i < pixels.length; i += 4)
      mean += pixels[i] * 0.25 + pixels[i + 1] * 0.55 + pixels[i + 2] * 0.2;
    mean /= size * size;
    const metal = kind === "bronze" || kind === "metal";
    for (let i = 0; i < pixels.length; i += 4) {
      const l = pixels[i] * 0.25 + pixels[i + 1] * 0.55 + pixels[i + 2] * 0.2;
      const h = (l - mean) * 0.0055;
      for (let c = 0; c < 3; c++)
        color[i + c] =
          255 * clamp(0.78 + h + (pixels[i + c] - l) * 0.004, 0.06, 1);
      relief[i] = 255 * clamp(0.5 + h);
      relief[i + 1] = 255 * clamp((metal ? 0.43 : 0.82) - h * 0.4);
    }
    for (const tex of pair) {
      tex.needsUpdate = true;
      tex.userData.loaded = true;
    }
  });
  return pair;
}
function finishSurface(mesh, kind, repeatX = 1, repeatY = 1) {
  if (
    isSoftware ||
    typeof window === "undefined" ||
    !mesh?.geometry?.attributes.uv ||
    !mesh.material?.isMeshStandardMaterial
  )
    return mesh;
  const [color, detail, normal] = surfacePair(kind),
    m = (mesh.material = mesh.material.clone());
  if (repeatX !== 1 || repeatY !== 1) {
    const g = (mesh.geometry = mesh.geometry.clone()),
      uv = g.attributes.uv;
    for (let i = 0; i < uv.count; i++)
      uv.setXY(i, uv.getX(i) * repeatX, uv.getY(i) * repeatY);
  }
  m.map = color;
  m.roughnessMap = detail;
  if (normal) {
    m.normalMap = normal;
    m.normalScale.setScalar(kind === "metal" ? 0.5 : 0.83);
    m.bumpMap = null;
    m.aoMap = detail;
    m.aoMapIntensity = 0.68;
  } else m.bumpMap = detail;
  m.roughness = 1;
  m.bumpScale = kind === "cloth" ? 0.012 : kind === "limestone" ? 0.085 : 0.044;
  m.metalness = kind === "bronze" || kind === "metal" ? 0.45 : 0;
  m.color.multiplyScalar(1.14);
  return mesh;
}
