// One cutout per species, reused across all trees and all sessions.
const woodlandTextures = new Map();
function woodlandMat(species) {
  if (!woodlandTextures.has(species)) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 512;
    const ctx = canvas.getContext("2d"),
      random = seeded(908);
    ctx.lineCap = "round";
    function leaf(x, y, a, size) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);
      ctx.scale(size, size);
      let shade = 158 + Math.floor(random(97));
      ctx.fillStyle = "rgb(" + [shade, shade, shade].join(",") + ")";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      if (species === "maple") {
        for (let j = -3; j <= 3; j++) {
          const direction = j * 0.54,
            length = 1 - abs(j) * 0.15;
          for (const [offset, radius] of [
            [-0.27, 0.35],
            [-0.21, 0.73],
            [-0.14, 0.65],
            [0, 1],
            [0.14, 0.61],
            [0.21, 0.72],
            [0.27, 0.36],
          ])
            ctx.lineTo(
              sin(direction + offset) * radius * length,
              -cos(direction + offset) * radius * length,
            );
        }
      } else {
        ctx.bezierCurveTo(-0.36, -0.16, -0.32, -0.67, 0, -1);
        ctx.bezierCurveTo(0.35, -0.55, 0.35, -0.21, 0, 0);
      }
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,220,.44)";
      ctx.lineWidth = 0.027;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -0.89);
      ctx.stroke();
      ctx.restore();
    }
    if (species === "grass") {
      const gradient = ctx.createLinearGradient(0, 500, 0, 50);
      gradient.addColorStop(0, "#777975");
      gradient.addColorStop(0.68, "#dedede");
      gradient.addColorStop(1, "#fff");
      ctx.fillStyle = gradient;
      for (let i = 0; i < 24; i++) {
        const x = 50 + random(410),
          tip = x + (x - 256) * 0.13 + random(74) - 37,
          h = 32 + random(277);
        ctx.beginPath();
        ctx.moveTo(x - 8, 512);
        ctx.quadraticCurveTo(x, 248, tip, h);
        ctx.quadraticCurveTo(x + 13, 255, x + 7, 512);
        ctx.fill();
      }
    } else if (species === "pine") {
      // Weeping boughs with short drooping needles.
      for (let row = 0; row < 22; row++)
        for (const side of [-1, 1]) {
          const reach = 23 + row * 9 + random(27),
            y = 14 + row * 17 + random(14);
          ctx.strokeStyle = "#565656";
          ctx.lineWidth = 8;
          ctx.beginPath();
          ctx.moveTo(256, y);
          ctx.lineTo(256 + side * reach, y + 49);
          ctx.stroke();
          for (let i = 0; i <= 28; i++) {
            const t = i / 28;
            leaf(
              256 + side * reach * t,
              y + t * 49,
              side * (1.35 + random(1.35)),
              15 + random(35),
            );
          }
        }
    } else if (species === "flower") {
      for (let i = 0; i < 7; i++)
        leaf(256, 256, (tau * i) / 7, 185 + random(65));
      ctx.fillStyle = "#ce871e";
      ctx.beginPath();
      ctx.arc(256, 256, 53, 0, tau);
      ctx.fill();
    } else {
      for (let i = -3; i <= 3; i++) {
        const x = 255 + i * 58,
          y = 70 + abs(i) * 68 + random(43);
        ctx.beginPath();
        ctx.moveTo(252, 467);
        ctx.quadraticCurveTo(240 + i * 26, y + 103, x, y);
        ctx.lineWidth = 5;
        ctx.strokeStyle = "#6c5853";
        ctx.stroke();
        for (let j = 0; j < 18; j++) {
          const f = 1 - j / 19;
          leaf(
            252 + (x - 252) * f,
            467 + (y - 467) * f,
            i * 0.34 + (j % 2 ? 1 : -1) * random(1.57),
            35 + random(39),
          );
        }
      }
    }
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    woodlandTextures.set(species, map);
  }
  const mat = new T.MeshLambertMaterial({
    map: woodlandTextures.get(species),
    alphaTest: species === "grass" ? 0.21 : 0.34,
    side: T.DoubleSide,
  });
  mat.onBeforeCompile = (s) => {
    s.uniforms.breeze = wind;
    s.vertexShader =
      "uniform float breeze;\n" +
      s.vertexShader.replace(
        "#include <begin_vertex>",
        `
      #include <begin_vertex>
      vec3 anchor = instanceMatrix[3].xyz;
      float gust = sin(anchor.x*.57 + anchor.z*.38 + breeze*1.9);
      transformed.x += gust*.046*uv.y;
      transformed.y += sin(breeze*2.4+anchor.y+anchor.z)*.026*uv.x;`,
      );
    // Lift the unlit side with light transmitted through the leaf.
    s.fragmentShader = s.fragmentShader.replace(
      "#include <opaque_fragment>",
      `
      outgoingLight+=diffuseColor.rgb*vec3(.19,.16,.12);
      #include <opaque_fragment>`,
    );
  };
  return mat;
}

// Sweep fluted rings along bent limbs. Bury both ends inside the adjacent
// branch so moving under the tree never exposes a flat cylinder end.
function woodlandLimbs() {
  const position = [],
    uv = [],
    colors = [],
    indices = [],
    random = seeded(3901);
  function grow(base, tip, radius, color, twig = false) {
    const d = tip.clone().sub(base),
      length = d.length();
    if (length < 0.001) return;
    const direction = d.normalize(),
      right = V(0, 0, 1);
    if (abs(direction.z) > 0.95) right.set(1, 0, 0);
    right.cross(direction).normalize();
    const forward = direction.clone().cross(right),
      bark = C(color).multiplyScalar(1.87),
      sides = twig ? 5 : radius > 0.55 ? 20 : radius > 0.2 ? 10 : 6,
      steps = twig ? 1 : radius > 0.55 ? 9 : radius > 0.2 ? 5 : 3,
      phase = random(tau),
      repeats = max(1, Math.round((tau * radius) / 1.4)),
      bend = min(0.11 * length, radius * 0.68),
      point = V();
    for (let j = 0; j <= steps; j++) {
      const t = j / steps,
        bulge = sin(PI * t),
        width =
          radius *
          (1 - 0.44 * t + 0.24 * (1 - t) ** 6 + 0.04 * sin(phase + 6 * t)),
        cx = bulge * bend * cos(phase + t * 2),
        cy = bulge * bend * sin(phase + t * 1.7);
      for (let i = 0; i <= sides; i++) {
        const a = (tau * i) / sides,
          groove = sin(5 * a + phase + t * 2) * 0.09 + 0.05 * cos(3 * a + t),
          w = width * (1 + groove),
          k = position.length / 3;
        point
          .copy(base)
          .addScaledVector(direction, length * t + radius * (t - 0.5) * 0.69)
          .addScaledVector(right, cx + cos(a) * w)
          .addScaledVector(forward, cy + sin(a) * w);
        position.push(point.x, point.y, point.z);
        uv.push((i / sides) * repeats, (t * length) / 1.4);
        const light = (0.67 + 0.33 * t) * (1 + groove * 1.4);
        colors.push(bark.r * light, bark.g * light, bark.b * light);
        if (i && j)
          indices.push(
            k - sides - 2,
            k - sides - 1,
            k,
            k - sides - 2,
            k,
            k - 1,
          );
      }
    }
  }
  function plant(parent) {
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(position, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(indices);
    g.computeVertexNormals();
    const trunk = new T.Mesh(
      g,
      new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide }),
    );
    trunk.castShadow = trunk.receiveShadow = true;
    finishSurface(trunk, "bark");
    parent.add(trunk);
  }
  return { grow, plant };
}

// The core sprays stay visible at every distance. Drop the small twigs
// independently using the existing camera and frame-time budgets.
function woodlandCrowns(
  parent,
  crowns,
  edges = [],
  species = "maple",
  sprayCount = 7,
) {
  const random = seeded(607),
    sprays = [];
  for (const [x, y, z, w, h, d, color] of crowns) {
    for (let i = 0; i < sprayCount; i++) {
      const a = i * 2.4 + random(0.34);
      sprays.push([
        x + sin(a) * w * 0.44,
        y + h * (random() - 0.5),
        z + cos(a) * d * 0.44,
        w * 1.76,
        h * 1.8,
        d * 1.76,
        color,
        i < 3 ? -1.28 : random(0.96) - 0.48,
        a,
        random(tau),
      ]);
    }
  }
  const mat = woodlandMat(species),
    plane = new T.PlaneGeometry();
  batch(parent, plane, sprays, true, mat);
  groundCover(parent, plane, edges, mat, 39);
}
function woodlandTrees(parent, points, crowns, forest) {
  const limbs = woodlandLimbs(),
    random = seeded(2043);
  // The permanent trees on the upper bank survive every era. The growing
  // forest shares their seed and must not draw a second trunk in the same spot.
  if (forest) {
    crowns = crowns.filter((_, i) => points[Math.floor(i / 9)][2] <= 12);
    points = points.filter((row) => row[2] <= 12);
  }
  let j = 0;
  for (const [x, y, z, s] of points) {
    const foot = V(x, y - 0.34 * s, z),
      fork = V(
        x + s * (random(0.72) - 0.36),
        y + s * 2.6,
        z + s * (random(0.72) - 0.36),
      );
    limbs.grow(foot, fork, s * 0.34, 0x50372b);
    for (let k = 0; k < 9; k++) {
      const [px, py, pz] = crowns[j++],
        tip = V(px, py, pz);
      const joint = fork.clone().lerp(tip, 0.56);
      joint.y -= s * random(0.43);
      limbs.grow(fork, joint, s * 0.14, 0x4e352a, forest);
      limbs.grow(joint, tip, s * 0.084, 0x58392e, forest);
    }
  }
  limbs.plant(parent);
  woodlandCrowns(parent, crowns, [], "broadleaf", forest ? 5 : 7);
}

function woodlandMeadow(start) {
  const blade = woodlandMat("grass"),
    bloom = woodlandMat("flower");
  const spray = new T.PlaneGeometry(10.6, 1.03).rotateY(0.32);
  const petals = new T.PlaneGeometry(1.55, 1.55).rotateX(-0.89);
  for (const { mesh } of leafTiles.slice(start)) {
    const flower = mesh.geometry === ball;
    mesh.geometry = flower ? petals : spray;
    mesh.material = flower ? bloom : blade;
    mesh.computeBoundingSphere();
  }
}

// Three intersecting planes form a distant tree crown, including the view from above.
function woodlandCross(width, height) {
  const vertices = [],
    uv = [],
    index = [];
  for (let i = 0; i < 3; i++) {
    const a = (i * PI) / 3;
    for (const side of [-1, 1])
      for (const up of [-1, 1]) {
        const x = side * width * 0.5,
          z = up * height * (i === 2 ? 0.44 : 0.13);
        vertices.push(
          cos(a) * x - sin(a) * z,
          up * height * (i === 2 ? 0.23 : 0.5),
          sin(a) * x + cos(a) * z,
        );
        uv.push(0.5 + side * 0.5, 0.5 + up * 0.5);
      }
    const k = i * 4;
    index.push(k, k + 2, k + 1, k + 1, k + 2, k + 3);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}
