let chambersMode = false;
const onCoast = () => mode === 4 && !expedition && !skyChapter && !chambersMode;
$("#shore").onclick = () => {
  chambersMode = !chambersMode;
  start(4);
};
const coastLines = [
  "My brother held the gate. I ran for the boat.",
  "I jumped overboard when I heard him calling.",
  "The drowned gave me their wings. Now I can go back.",
];
const shores = [
  [0, 0, 64, 13, "The ferry landing"],
  [-48, -105, 47, 22, "The windmill"],
  [106, -68, 62, 34, "Cinder village"],
  [-138, 36, 58, 16, "The lavender grove"],
  [76, 143, 64, 26, "The observatory"],
  [0, -236, 51, 28, "The gate"],
  [-166, -187, 46, 47, "West crag"],
  [182, 32, 40, 14, "The shallows"],
];
function coastGround(x, z) {
  let y = -4;
  for (let [a, b, w, h] of shores) {
    let u = (x - a) / w,
      v = (z - b) / w,
      d = u * u + v * v;
    if (d < 1.4) y = max(y, h * (1 - smooth(0.04, 1.18, d)) - 4);
  }
  return (
    y +
    (0.48 * sin(x * 0.24 + z * 0.09) +
      0.34 * cos(z * 0.38) +
      1.2 * sin(x * 0.1) * cos(z * 0.13)) *
      smooth(0, 10, Math.hypot(x, z))
  );
}
function archipelago(solids) {
  setup(0x183f74, 0x9d9bc1, 0.0036);
  let land = terrain(
    coastGround,
    (x, z, y) =>
      y < 1.5
        ? 0xf3ce94
        : y > 36
          ? 0xccced6
          : y > 24
            ? 0x797273
            : x < -80
              ? 0x926788
              : z < -175
                ? 0x497677
                : 0x93a049,
    650,
    352,
  );
  land.material.flatShading = false;
  const sea = mesh(
    scene,
    new T.PlaneGeometry(1480, 1480).rotateX(-PI / 2),
    lakeMaterial(0x086e83),
  );
  sea.castShadow = sea.receiveShadow = false;
  const needles = [],
    rock = [],
    tile = [],
    light = [],
    pine = [],
    bark = [],
    flowers = [],
    orchard = [];
  // Offset ridges leave a low saddle behind the eclipse.
  const ridge = [];
  for (let j = 0; j < 240; j++) {
    let a = j * 2.4,
      d = r(313, 474),
      h = r(40, 174);
    ridge.push([
      d * sin(a),
      -14,
      d * cos(a),
      r(30, 89),
      h *
        (0.6 + 0.4 * sin(5 * a)) *
        (0.26 + 0.74 * smooth(0.04, 0.5, abs(sin(a)))),
      r(34, 82),
      0x3c4966,
      0.08,
      a,
      r(-0.26, 0.26),
    ]);
  }
  for (let [cx, cz, w, h] of shores) {
    for (let j = 0; j < 490; j++) {
      let a = r(0, tau),
        d = w * sqrt(r(0.05, 1.16)),
        x = cx + d * sin(a),
        z = cz + d * cos(a),
        y = coastGround(x, z);
      let l = r(0.25, 2.5);
      if (y < 2)
        rock.push([
          x,
          y - 0.64,
          z,
          l,
          l * 0.72,
          l * 0.89,
          0x545166,
          a,
          j,
          0.16,
        ]);
      else if (j % 4 === 0 && abs(x) > 7) {
        let s = r(0.65, 1.6);
        if (cx === -138 && j % 16 === 0) orchard.push([x, y, z, s]);
        else {
          bark.push([x, y + s, z, 0.2 * s, 4 * s, 0.2 * s, 0x493038]);
          for (let k = 0; k < 21; k++) {
            let a = k * 2.4,
              l = s * (1.25 - k * 0.043);
            needles.push([
              x + l * 0.72 * cos(a),
              y + (1.8 + k * 0.18) * s,
              z + l * 0.72 * sin(a),
              l * 0.54,
              s * 0.63,
              l * 0.86,
              [0x1f4945, 0x2d6056, 0x437969][k % 3],
              0.54,
              -a + PI / 2,
              0.12,
            ]);
          }
          for (let k = 0; k < 4; k++)
            pine.push([
              x,
              y + (2.1 + k) * s,
              z,
              (1.7 - 0.29 * k) * s,
              3 * s,
              (1.7 - 0.29 * k) * s,
              [0x143f43, 0x265656, 0x387265, 0x628657][k],
            ]);
        }
      } else if (y > 2)
        for (let k = 0; k < 7; k++)
          flowers.push([
            x + r(-0.8, 0.8),
            y + r(0.01, 0.26),
            z + r(-0.8, 0.8),
            0.13,
            0.17,
            0.12,
            j % 3 ? 0xffbf63 : 0xfff4cd,
          ]);
    }
  }
  const pineCount = pine.length;
  const field = group();
  grass(field, coastGround, (x, z) => coastGround(x, z) > 1, 19000);
  // Keep the same random stream for the rest of the islands.
  for (const tile of leafTiles) {
    const m = tile.mesh;
    if (m.parent !== field) continue;
    const a = m.instanceMatrix.array,
      colors = m.instanceColor.array;
    let count = 0;
    for (let i = 0; i < m.count; i++) {
      const offset = i * 16;
      if (inPierGarden(a[offset + 12], a[offset + 14])) continue;
      if (count !== i) {
        a.copyWithin(count * 16, offset, offset + 16);
        colors.copyWithin(count * 3, i * 3, i * 3 + 3);
      }
      count++;
    }
    tile.total = m.count = count;
    m.computeBoundingSphere();
  }
  if (!isSoftware) pierGarden();
  woodlandFloor(scene, coastGround, () => 0, true);
  trees(scene, orchard, [0xe8778e, 0xe6a4c7, 0xa766a0]);
  // A broken aqueduct points at the last island. Each span has a navigable arch.
  for (let i = 0; i < 12; i++) {
    let x = 25,
      z = -29 - i * 16,
      h = 32 + i * 0.68;
    if (i === 5 || i === 8) continue;
    solids.push({ x, z, w: 2.5, d: 2, top: h + 0.75 });
    tile.push(
      [x, h / 2 - 3, z, 5, h + 6, 4, 0x554858],
      [x, h, z, 6, 1.5, 6, 0xb07a53],
    );
    if ([4, 7, 11].includes(i)) continue;
    solids.push({ x, z: z - 8, w: 2.5, d: 8.05, top: h + 1.6, low: h - 0.2 });
    for (let j = 0; j < 18; j++) {
      let a = (PI * (j + 0.5)) / 18;
      tile.push([
        x,
        h - 9 + 8 * sin(a),
        z - 8 + 8 * cos(a),
        4.6,
        2.1,
        1.48,
        j % 3 ? 0x966851 : 0xe6ba82,
        -a + PI / 2,
      ]);
    }
    tile.push([x, h + 1, z - 8, 5, 1.2, 16.1, 0x483c51]);
    light.push([x - 2.52, h + 1, z - 8, 0.12, 0.16, 16, 0xffc467]);
  }
  for (let i = 0; i < 24; i++) {
    let a = i * 2.4,
      d = r(12, 41),
      x = 106 + sin(a) * d,
      z = -68 + cos(a) * d,
      y = coastGround(x, z),
      h = r(4, 10);
    solids.push({ x, z, w: 2.5, d: 2.5, top: y + h + 0.35 });
    tile.push(
      [x, y + h / 2 - 3, z, 5, h + 6, 5, 0xb65b43],
      [x, y + h, z, 6, 0.65, 6, 0x442a45],
    );
    pine.push([x, y + h + 2, z, 4, 4, 4, 0x513451]);
    for (let j = 0; j < 3; j++)
      for (let k of [-1, 1])
        light.push([
          x + k * 1.22,
          y + h - 1.5 - j * 2,
          z + 2.52,
          0.68,
          1.1,
          0.09,
          0xffcb65,
        ]);
  }
  const mill = group(scene, -55, coastGround(-55, -105), -105);
  mesh(mill, new T.CylinderGeometry(2.3, 4, 16, 18), 0xecd4ac, 0, 6, 0);
  mesh(mill, cone, 0x9e4042, 0, 16, 0, 3.7, 5, 3.7);
  if (!isSoftware && typeof window !== "undefined") {
    towerGallery(mill, 3.84, 0.82, 4, 18, 0.38);
    const eaves = [];
    for (let i = 0; i < 36; i++) {
      const a = (i * tau) / 36;
      for (let j = 0; j < 10; j++) {
        const r = 3.75 - j * 0.348;
        eaves.push([
          sin(a) * r,
          13.82 + j * 0.48,
          cos(a) * r,
          0.19 * r,
          0.14,
          0.86,
          j % 2 ? 0x86392b : 0xa44433,
          0.87,
          a,
        ]);
      }
    }
    finishSurface(batch(mill, cube, eaves, false), "slate", 1, 1);
  }
  const blades = group(mill, 0, 12, 3.5);
  for (let i = 0; i < 4; i++) {
    let arm = group(blades);
    arm.rotation.z = (i * PI) / 2;
    box(arm, 0x473742, 0, 5, 0, 0.27, 10, 0.3);
    box(arm, 0xffddae, 1, 6, 0, 1.8, 7, 0.1);
    for (let j = 3; j < 10; j++) box(arm, 0x824931, 1, j, 0.1, 2, 0.11, 0.1);
  }
  let sphere = group(scene, 84, coastGround(84, 143) + 9, 143);
  for (let i = 0; i < 7; i++)
    ring(sphere, 0, 0, 0, 8 + i * 0.2, 0xffbb63).rotation.y = i * 0.46;
  for (let side of [-1, 1]) {
    for (let j = 0; j < 5; j++) {
      let x = side * (13 + j * 4),
        h = 60 - j * 9;
      tile.push([x, h / 2, -242, 4, h, 9, 0x293248]);
      pine.push([x, h + 5, -242, 3, 12, 4, 0xdca766]);
    }
  }
  const eclipse = group(scene, 0, 56, -246);
  mesh(eclipse, round, 0x160f27, 0, 0, 0, 19, 19, 3, true);
  for (let j = 0; j < 5; j++)
    ring(eclipse, 0, 0, 0, 19 + j * 0.8, 0xffbb68).rotation.x = 0.06 * j;
  for (let j = 0; j < 70; j++) {
    let a = (j * tau) / 70;
    box(
      eclipse,
      0xffd598,
      25 * sin(a),
      25 * cos(a),
      0,
      0.14,
      j % 5 ? 2 : 7,
      0.2,
      true,
    ).rotation.z = -a;
  }
  if (!isSoftware) for (const r of ridge) r[4] *= 0.29;
  const peaks = batch(
    scene,
    new T.CylinderGeometry(0.13, 1, 2, 7),
    ridge,
    false,
  );
  escarpment(true, peaks);
  const coastalForest = !isSoftware && typeof window !== "undefined";
  if (!coastalForest)
    groundCover(
      scene,
      ball,
      needles,
      new T.MeshStandardMaterial({ flatShading: true }),
      120,
    );
  if (!isSoftware) finishSurface(batch(scene, ball, rock, false), "rock");
  dress(batch(scene, cube, tile), 1, 1.5, 2, 0.065);
  // One continuous canopy retains the full silhouette in software.
  if (isSoftware) {
    const crowns = bark.map(([x, y, z, w]) => {
      const scale = w * 5;
      return [
        x,
        y + 2.6 * scale,
        z,
        1.85 * scale,
        6 * scale,
        1.85 * scale,
        0x265656,
      ];
    });
    batch(scene, cone, crowns);
  } else if (coastalForest) {
    // The rest of the cone batch is rooftops, not trees.
    batch(
      scene,
      woodlandCross(2.55, 1.38),
      pine.slice(0, pineCount),
      true,
      woodlandMat("pine"),
    );
    finishSurface(batch(scene, cone, pine.slice(pineCount)), "slate", 3, 2);
  } else batch(scene, cone, pine);
  if (!isSoftware) for (const row of rock) solidRock(row);
  for (const trunk of bark) solidTrunk(trunk);
  batch(scene, rod, bark);
  groundCover(
    scene,
    ball,
    flowers.filter(([x, , z]) => !inPierGarden(x, z)),
    new T.MeshStandardMaterial({ flatShading: true }),
    75,
  );
  batch(scene, cube, light, false, new T.MeshBasicMaterial());
  return (t) => {
    blades.rotation.z = t * 0.47;
    sphere.rotation.y = t * 0.34;
    eclipse.rotation.z = t * 0.06;
  };
}

// Ragged flight feathers grow in three overlapping fans. Bake both rows,
// the gilt rachis and the split vanes into a single draw per bone.
function coastPlumage(actor) {
  const mantle = group(actor, 0, 1.55, 0.21);
  mantle.visible = false;
  const shade = new T.MeshBasicMaterial({
    vertexColors: true,
    side: T.DoubleSide,
  });
  const fins = [0, 1, 2].map((k) => {
    const xyz = [],
      rgb = [],
      index = [];
    const steps = isSoftware ? 8 : 16;
    const width = [1.03, 0.95, 0.98][k];
    const sea = C(0x195766),
      pearl = C(0xfff6d3),
      surf = C(0x83edff),
      bronze = C(0xbd6926);
    for (let row = 0; row < 3; row++) {
      const n = [7, 8, 7][k] + row;
      for (let j = 0; j < n; j++) {
        const f = j / (n - 1);
        const outer = k === 2;
        const x = f * width;
        const span =
          (outer ? 0.41 + 1.17 * f : 0.24 + 0.2 * k + 0.09 * f) *
          [1, 0.6, 0.32][row];
        const length =
          [1.34 + 0.4 * f, 1.74 + 0.38 * f, 2.12 - 1.67 * f][k] *
          [1, 0.64, 0.33][row];
        const a = Math.atan2(span, length);
        const half = (outer ? 0.22 : 0.135) * [1, 0.93, 0.81][row];
        const base = xyz.length / 3;
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const taper = Math.pow(max(0, sin(PI * u)), 0.52) * (1 - 0.24 * u);
          const cx = x + span * u - 0.11 * sin(PI * u);
          const cy = 0.14 * row + 0.14 * sin(PI * u) - 0.18 * u * u + 0.03 * f;
          const cz = length * u - 0.09 * row;
          for (let q = 0; q < 6; q++) {
            const w = [-1, -0.12, -0.044, 0.044, 0.12, 1][q];
            const offset =
              half * w * taper * (i % 4 === 2 && i > steps / 2 ? 0.84 : 1);
            xyz.push(
              cx + offset * cos(a),
              cy - abs(w) * 0.087 * taper,
              cz - offset * sin(a),
            );
            const ink = sea.clone();
            const spine = q === 2 || q === 3;
            if (spine) ink.copy(pearl).lerp(bronze, u * 0.6);
            else if (row === 0)
              ink.lerp(surf, 0.25 + 0.75 * u).lerp(pearl, u * u * u);
            else if (row === 1) ink.lerp(pearl, 0.28 + 0.72 * u);
            else ink.copy(bronze).lerp(pearl, u);
            ink.multiplyScalar(q === 0 ? 0.56 : q === 5 ? 0.76 : 1);
            if (i === steps - 2 && row < 2) ink.copy(pearl);
            rgb.push(ink.r, ink.g, ink.b);
            if (i > 0 && q > 0) {
              const b = base + i * 6 + q;
              index.push(b - 7, b - 6, b, b - 7, b, b - 1);
            }
          }
        }
      }
    }
    const geo = new T.BufferGeometry();
    geo.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
    geo.setAttribute("color", new T.Float32BufferAttribute(rgb, 3));
    geo.setIndex(index);
    return geo;
  });
  const wings = [-1, 1].map((side) => {
    const socket = group(mantle, 0.19 * side, 0, 0);
    socket.scale.x = side;
    const root = group(socket);
    const elbow = group(root, 1.03, 0, 0),
      wrist = group(elbow, 0.95, 0, 0);
    [root, elbow, wrist].forEach((node, i) => {
      mesh(node, fins[i], shade, 0, 0, 0, 1, 1, 1, true);
      mesh(node, round, 0xfce6a2, 0.5, 0.18, -0.11, 0.56, 0.047, 0.063, true);
    });
    const tip = group(wrist, 2.56, -0.15, 0.45);
    mesh(tip, round, 0xc2ffff, 0, 0, 0, 0.075, 0.075, 0.115, true);
    const heel = group(actor, 0.23 * side, 0.06, 0.16);
    return { root, elbow, wrist, tip, heel, wake: coastWake(side) };
  });
  let spread = 0,
    phase = 0,
    glide = 0,
    skimming = false;
  return (dt, t, flying, moving, fast, vy, skim = false) => {
    if (!flying && (spread < 0.02 || dt === 0)) {
      if (mantle.visible || skimming || skim) {
        mantle.visible = false;
        for (const w of wings) w.wake(skim ? w.heel : null, dt, false);
        skimming = skim;
      }
      spread = 0;
      return;
    }
    mantle.visible = true;
    spread = mix(spread, flying ? 1 : 0, 1 - exp(-dt * 9));
    glide = mix(glide, moving ? (fast ? 1 : 0.7) : 0, 1 - exp(-dt * 5));
    phase += dt * (5.4 + clamp(vy / 12, -1, 1) - glide * 1.6);
    const amp = (1 - 0.8 * glide) * 0.32;
    mantle.scale.setScalar(max(0.001, spread));
    // Let the shoulders pitch forward while the flight plane stays level.
    // The downturned trailing edge remains visible from the chase camera.
    mantle.rotation.x = 0.29 - actor.rotation.x - 0.065 * glide;
    for (const { root, elbow, wrist, tip, wake } of wings) {
      root.rotation.z = 0.53 + sin(phase) * amp;
      elbow.rotation.z = -0.61 + sin(phase - 0.8) * amp * 0.57;
      wrist.rotation.z =
        0.59 + sin(phase - 1.43) * amp * 0.88 + 0.045 * sin(t * 3.8);
      wrist.rotation.y = -0.09 - 0.29 * glide - 0.6 * (1 - spread);
      wrist.rotation.x = 0.09 + 0.12 * cos(phase - 1);
      wake(spread > 0.65 && moving ? tip : null, dt, fast);
    }
  };
}

// Stream a tapered ribbon in world space behind each outermost quill.
// The soft edge and narrow core share the same strip and blend together.
function coastWake(side) {
  const count = 26,
    history = Array.from({ length: count }, () => V());
  const geo = new T.BufferGeometry(),
    pos = new T.BufferAttribute(new Float32Array(count * 4 * 3), 3);
  pos.setUsage(T.DynamicDrawUsage);
  const colors = [],
    index = [];
  for (let j = 0; j < count; j++) {
    const gain = (1 - j / (count - 1)) ** 1.6;
    for (let k = 0; k < 4; k++) {
      const light = k === 0 || k === 3 ? 0 : gain;
      colors.push(0.35 * light, 0.91 * light, light);
      if (k && j) {
        const b = j * 4 + k;
        index.push(b - 5, b - 4, b, b - 5, b, b - 1);
      }
    }
  }
  geo.setIndex(index);
  geo.setAttribute("position", pos);
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  const mat = new T.MeshBasicMaterial({
    vertexColors: true,
    transparent: true,
    depthWrite: false,
    fog: false,
    blending: T.AdditiveBlending,
    side: T.DoubleSide,
  });
  mat.forceSinglePass = true;
  const ribbon = mesh(scene, geo, mat, 0, 0, 0, 1, 1, 1, true);
  ribbon.frustumCulled = false;
  ribbon.visible = false;
  const head = V(),
    across = V(),
    tangent = V();
  return (tip, dt, fast) => {
    if (!tip) {
      ribbon.visible = false;
      return;
    }
    tip.getWorldPosition(head);
    if (!ribbon.visible || history[0].distanceToSquared(head) > 64)
      for (const v of history) v.copy(head);
    ribbon.visible = true;
    // A cascade of first order filters with a fixed delay per stage.
    const lag = dt / (dt + 0.0105);
    history[0].copy(head);
    for (let i = 1; i < count; i++) history[i].lerp(history[i - 1], lag);
    for (let i = 0; i < count; i++) {
      const v = history[i];
      tangent.subVectors(
        history[max(0, i - 1)],
        history[min(count - 1, i + 1)],
      );
      across.subVectors(cam.position, v).cross(tangent).normalize();
      const width = (fast ? 0.17 : 0.095) * (1 - i / count) * side;
      for (let k = 0; k < 4; k++) {
        const d = [-1, -0.105, 0.105, 1][k] * width;
        pos.setXYZ(
          i * 4 + k,
          v.x + across.x * d,
          v.y + across.y * d,
          v.z + across.z * d,
        );
      }
    }
    pos.needsUpdate = true;
  };
}

function coast() {
  const solids = [],
    animate = archipelago(solids),
    player = journeyRanger(),
    brother = ranger(true),
    speed = V();
  const pos = (i) => {
    let [x, z] = shores[i];
    return V(x, coastGround(x, z), z);
  };
  const target = pos(5);
  brother.position.copy(target);
  brother.rotation.y = PI;
  const seven = featureActive();
  const held = seven ? [] : (book.rescues ??= []);
  let collected = new Set(book.caught || []),
    fly = false,
    lastDirection = 0,
    focus = null,
    ending = false,
    point = collected.size;
  p.copy(pos(0));
  pitch = -0.065;
  $("#chapter").textContent = seven ? "Seven Nights" : "The drowned coast";
  // A closed migration path doubles as a hands-free trip around the coast.
  const route = new T.CatmullRomCurve3(
    [
      [-32, 23, -15],
      [-68, 37, -96],
      [-153, 68, -184],
      [0, 75, -224],
      [92, 58, -80],
      [164, 45, 32],
      [70, 51, 141],
      [-125, 36, 48],
    ].map((a) => V(...a)),
    true,
  );
  const rayfish = flightCreature(scene, crossings[4].colors, true);
  rayfish.scale.setScalar(3.2);
  let riding = false,
    along = 0,
    assist = false;
  function board() {
    if (film || ending || riding || p.distanceTo(rayfish.position) > 46) return;
    riding = true;
    fly = false;
    assist = false;
    speed.set(0, 0, 0);
    note(26);
    tell("Space to jump off and fly");
  }
  const ride = tag(rayfish, "Ride the sky ray", board, 2.9, 52);
  // Keep pitch and bank local to the travel heading, even when flying south.
  player.rotation.order = "YXZ";
  const plumage = coastPlumage(player);
  const calls = [
    [
      "Neri",
      "The wind tore my letters out of my hands. Will you catch them?",
      "One envelope has your name on it. Ivo paid for two tickets.",
    ],
    [
      "Sol",
      "The fire took our roofs. I can still hear the swifts under the tiles.",
      "Three small hearts beat inside your coat. Ivo opened the cages before the fire.",
    ],
    [
      "Ona",
      "I planted a tree for each of my daughters. Follow the blooms to find them.",
      "They’re taller than I am now. Tell Ivo I kept his scarf.",
    ],
    [
      "Tavi",
      "My constellations drifted out to sea. Bring me the brightest three.",
      "I watched your brother turn the ferry around. He was looking for you.",
    ],
  ];
  // Flocks move through distinct habitats. A call starts pursuit, but never locks travel.
  const homes = (seven ? [] : calls).map(([name, line, finish], i) => {
    const origin = pos(i + 1),
      host = ranger();
    host.position.copy(origin);
    const lamp = group(scene, origin.x, origin.y + 4, origin.z);
    mesh(lamp, round, 0xffc766, 0, 0, 0, 0.64, 1, 0.64, true);
    ring(lamp, 0, 0, 0, 1.55, 0xffd577);
    const motes = Array.from({ length: 3 }, (_, j) => {
      let a = group();
      a.name = "voice";
      let col = [0xffebac, 0x9dfdff, 0xff88bd, 0xffdc54][i];
      mesh(a, round, col, 0, 0, 0, 0.43, 0.43, 0.43, true);
      for (let s of [-1, 1])
        mesh(a, round, col, s * 0.72, 0, 0, 0.87, 0.09, 0.37, true);
      return a;
    });
    let mark = tag(
      host,
      "Hear " + name,
      () => {
        if (film || p.distanceTo(origin) > 17) return;
        assist = false;
        focus = i;
        point = 0;
        collected.clear();
        book.caught = [];
        book.focus = i;
        save();
        shot(name, line, origin.clone().add(V(0, 1.7, 0)), 5, 4);
      },
      3,
      24,
    );
    return { origin, host, lamp, motes, mark, name, finish };
  });
  if (Number.isInteger(book.focus) && !held.includes(book.focus))
    focus = book.focus;
  const talk = seven
    ? null
    : tag(
        brother,
        "Talk to Ivo",
        () => {
          if (film || p.distanceTo(target) > 18) return;
          ending = true;
          shot(
            "Ivo",
            held.length === 4
              ? "Every light is back. We can leave the gate open for whoever comes next."
              : "I stayed so the others could cross. Will you stay with me, or take me home?",
            target.clone().add(V(0, 1.5, 0)),
            5,
            4,
          );
        },
        3,
        26,
      );
  function end(choice) {
    if (!ending) return;
    ending = false;
    book.fate = choice;
    save();
    shot(
      "The last ferry",
      book.passages?.length === 3
        ? choice === "stay"
          ? book.passages.includes(0)
            ? "Ada, Sol and Kit marked a new route between the lamps. Ivo and I take the first watch."
            : "All three travelers sailed. Ivo and I keep the lamps burning in the empty harbor."
          : book.passages.includes(1)
            ? "Our friends kept two seats on the ferry. Ivo falls asleep before the shore disappears."
            : "Three households wave us off. For once Ivo lets the islanders tend the lighthouse."
        : choice === "stay"
          ? "We light two lanterns on the pier. In the dark, a third answers."
          : held.length === 4
            ? "The ferry is full of familiar voices. For the first time in years, my brother sleeps."
            : "Ivo steps aboard. For miles we hear the wind calling out the names of those still lost.",
      brother.position.clone(),
      7,
      10,
    );
  }
  const stay = seven ? null : tool("Keep the lighthouse", () => end("stay")),
    home = seven ? null : tool("Sail together", () => end("sail"));
  const leave = seven ? null : tool("Keep exploring", () => (ending = false));
  let objective = target;
  function face() {
    assist = seven || focus !== null;
    if (riding) return;
    aimCall();
  }
  function aimCall() {
    let d = objective.clone().sub(p);
    yaw = Math.atan2(-d.x, -d.z);
    pitch = clamp(Math.atan2(d.y, Math.hypot(d.x, d.z)) - 0.065, -0.7, 0.55);
  }
  const guide = tool("Face call", face);
  extraKey = (k) => {
    if (k === "KeyF") face();
  };
  function change() {
    if (riding) {
      riding = false;
      p.y += 3;
      speed.set(0, 0, 0);
    }
    fly = !fly;
    speed.y = fly ? 9 : -5;
    note(fly ? 24 : 12);
  }
  journal = () =>
    "<p>Find Ivo beneath the eclipse. You can fly straight to him or help the islanders first. Return to him whenever you like.</p><p>Spread your wings and move forward. Look up to climb or down to dive. Fold your wings to land. Skim the sea on foot. Select Face call to track a flying light as you move. Drag to steer freely. Click the passing sky ray for a ride. Jump off above any island.</p>" +
    calls
      .map(
        ([n, , line], i) =>
          "<h3>" +
          shores[i + 1][4] +
          "</h3><p>" +
          n +
          ". " +
          (held.includes(i) ? line : "Listen for a call near the lantern.") +
          "</p>",
      )
      .join("") +
    (book.fate
      ? "<p>" +
        (book.fate === "stay"
          ? "You keep the lighthouse with Ivo."
          : "Ivo sails with you.") +
        "</p>"
      : "");
  const forward = V();
  const pier = memorialPier(solids),
    bell = !seven && bellPassage();
  const harbor = !seven && harborWatch();
  const watch = !seven && nightWatch(pos);
  const night =
    seven &&
    (sagaActive()?tideSaga:sevenNights)(pos, brother, (v) => {
      objective = v;
      assist = false;
      face();
    });
  let rush = 0;
  // Keep the view on the player side of a pier or arch. Split curved
  // soffits into narrow strips so the camera can follow through the opening.
  const obstacles = [];
  for (const s of solids) {
    const segments = s.low == null ? 1 : 16;
    for (let k = 0; k < segments; k++) {
      const dz = (2 * s.d) / segments;
      const z = s.z - s.d + dz * k;
      const low =
        s.low == null
          ? -12
          : s.low - 10 + sqrt(max(0, 64 - (z + dz * 0.5 - s.z) ** 2));
      obstacles.push(
        new T.Box3(V(s.x - s.w, low, z), V(s.x + s.w, s.top, z + dz)),
      );
    }
  }
  const sight = new T.Ray(),
    hit = V();
  let reach = Infinity;
  function camera(floor, dt) {
    let distance = (riding ? 19 : fly ? 10 : 6) * zoom;
    cam.position.copy(p).addScaledVector(forward, -distance * cos(pitch));
    cam.position.y += 2.3 - distance * sin(pitch);
    const procession = night?.procession && fly && !riding;
    if (procession) cam.position.y += distance * 0.34 * cos(pitch);
    cam.position.y = max(
      cam.position.y,
      floor(cam.position.x, cam.position.z) + 1.12,
    );
    sight.origin.copy(p).y += 1.5;
    sight.direction.subVectors(cam.position, sight.origin);
    shortenView(sight.origin, cam.position);
    let clear = sight.origin.distanceTo(cam.position);
    sight.direction.normalize();
    for (const box of obstacles) {
      if (!box.containsPoint(sight.origin) && sight.intersectBox(box, hit))
        clear = min(clear, max(0.45, hit.distanceTo(sight.origin) - 0.32));
    }
    reach = clear < reach ? clear : mix(reach, clear, 1 - exp(-6 * dt));
    sight.at(reach, cam.position);
    cam.lookAt(sight.origin);
    // Lower the courier in frame so the wing tips leave the moth visible.
    if (procession) cam.rotateX(0.21);
    cam.rotateZ(player.rotation.z * rush * 0.18);
    const wide = min(136, fov() + rush * 8);
    if (abs(cam.fov - wide) > 0.025) {
      cam.fov = wide;
      cam.updateProjectionMatrix();
    }
  }
  update = (dt) => {
    let t = elapsed;
    animate(t);
    pier(t);
    if (!seven && harbor(dt, riding || ending)) {
      bell.tick(dt, true, false);
      scene.userData.airborne = true;
      watch(dt, true);
      guide.hidden = true;
      ride.enabled = false;
      talk.enabled = false;
      stay.hidden = leave.hidden = home.hidden = true;
      for (let h of homes) h.mark.enabled = false;
      fly = false;
      assist = false;
      speed.set(0, 0, 0);
      player.position.copy(p).add(V(0, 0, -2).applyAxisAngle(V(0, 1, 0), yaw));
      player.rotation.set(0, yaw, 0);
      player.tick(t, false);
      plumage(0, 0, false, false, false, 0);
      return;
    }

    // Wait by the landing until the player leaves or boards.
    if (riding || along > 0 || p.lengthSq() > 245)
      along = (along + dt / 82) % 1;
    rayfish.position.copy(route.getPointAt(along));
    const heading = route.getTangentAt(along);
    rayfish.rotation.y = Math.atan2(-heading.x, -heading.z);
    rayfish.flap(t * 0.55, false, 0.2);
    rayfish.rotation.z = 0.08 * sin(t * 0.7);
    ride.enabled = !riding && !ending && p.distanceTo(rayfish.position) < 46;
    if (
      assist &&
      (seven || focus !== null) &&
      !drag &&
      abs(pendingX) + abs(pendingY) < 0.005
    )
      aimCall();
    else if (drag || abs(pendingX) + abs(pendingY) > 0.005) assist = false;
    if (riding) {
      yaw = rayfish.rotation.y;
      pitch = -0.24;
    }

    let input = riding || (seven && night.choosing()) ? V() : inputs(),
      moving = input.lengthSq() > 0.01,
      fast = keys.ShiftLeft || keys.ShiftRight;
    if (ending && moving) ending = false;
    let floor = (x, z) => max(0.08, coastGround(x, z));
    let pace = fly
      ? fast
        ? 41
        : 23
      : floor(p.x, p.z) < 0.2
        ? 16
        : fast
          ? 12
          : 7;
    forward.set(-sin(yaw), 0, -cos(yaw));
    let lift = fly ? input.dot(forward) * sin(pitch + 0.065) * pace : 0;
    if (fly && bell.lift && !watch.active && input.z < -0.3 && pitch > -0.25)
      lift = max(22, lift);
    speed.x = mix(speed.x, input.x * pace, 1 - exp(-dt * 8));
    speed.z = mix(speed.z, input.z * pace, 1 - exp(-dt * 8));
    speed.y = fly
      ? mix(speed.y, lift, 1 - exp(-dt * 3))
      : max(-36, speed.y - dt * 32);
    const before = p.clone();
    p.addScaledVector(speed, dt);
    p.x = clamp(p.x, -277, 277);
    p.z = clamp(p.z, -277, 277);
    let y = floor(p.x, p.z);
    if (!riding)
      for (const s of solids) {
        const dx = p.x - s.x,
          dz = p.z - s.z,
          ox = s.w + 0.35 - abs(dx),
          oz = s.d + 0.35 - abs(dz);
        if (ox <= 0 || oz <= 0) continue;
        const archBottom =
          s.low == null ? -Infinity : s.low - 10 + sqrt(max(0, 64 - dz * dz));
        if (p.y + 2 < archBottom) continue;
        if (p.y - speed.y * dt >= s.top - 1.1) y = max(y, s.top);
        else if (ox < oz) {
          p.x += Math.sign(dx || 1) * ox;
          speed.x = 0;
        } else {
          p.z += Math.sign(dz || 1) * oz;
          speed.z = 0;
        }
      }
    if (p.y < y + (fly ? 2.2 : 0)) {
      p.y = y + (fly ? 2.2 : 0);
      speed.y = max(speed.y, 0);
    }
    p.y = min(p.y, 126);
    if (!riding) slideScenery(before, p);
    p.x = clamp(p.x, -277, 277);
    p.z = clamp(p.z, -277, 277);
    if (riding) {
      p.copy(rayfish.position);
      p.y += 1.32;
      speed.set(0, 0, 0);
      player.rotation.y = yaw;
    }
    scene.userData.airborne = fly || riding || p.y > y + 0.3;
    player.position.copy(p);
    player.tick(t, moving && !fly);
    if (moving) {
      const delta = Math.atan2(-input.x, -input.z) - player.rotation.y;
      player.rotation.y +=
        Math.atan2(sin(delta), cos(delta)) * (1 - exp(-dt * 12));
    }
    player.rotation.x = mix(
      player.rotation.x,
      fly && moving ? -0.62 : 0,
      1 - exp(-dt * 7),
    );
    const turn = player.rotation.y - lastDirection;
    lastDirection = player.rotation.y;
    const bank =
      fly && moving
        ? clamp(
            (Math.atan2(sin(turn), cos(turn)) / max(0.001, dt)) * 0.17,
            -0.66,
            0.66,
          )
        : 0;
    rush = mix(
      rush,
      fly ? smooth(12, 41, speed.length()) : 0,
      1 - exp(-4 * dt),
    );
    player.rotation.z = mix(player.rotation.z, bank, 1 - exp(-dt * 6));
    plumage(dt, t, fly, moving, fast, speed.y, moving && !riding && p.y < 0.2);
    sun.target.position.copy(p);
    sun.target.updateMatrixWorld();
    sun.position.copy(p).add(V(45, 38, -65));
    if (seven) {
      camera(floor, dt);
      guide.hidden = riding || night.choosing();
      const prev = objective;
      objective = night.tick(dt, riding, fly, change);
      if (prev !== objective || night.choosing() || p.distanceTo(objective) < 4)
        assist = false;
      return;
    }
    sky.material.uniforms.night.value = 0.18 + 0.13 * sin(t * 0.017);
    if (book.fate === "stay") {
      sky.material.uniforms.night.value = 0.72;
      sun.intensity = 1.6;
    } else sun.intensity = 3.15;
    if (book.fate === "sail") {
      brother.position.lerp(p.clone().add(V(2, 0, 1)), 1 - exp(-dt * 3));
      brother.rotation.y = player.rotation.y;
    } else brother.position.copy(target);
    brother.tick(t, book.fate === "sail" && moving);
    brother.wave(t, book.fate !== "sail");
    talk.enabled =
      !watch.active && !riding && !ending && p.distanceTo(target) < 18;
    let near = talk.enabled ? talk : null,
      nearest = Infinity;
    objective = target;
    for (let [i, h] of homes.entries()) {
      let d = p.distanceTo(h.origin),
        done = held.includes(i),
        active = !watch.active && focus === i;
      h.host.tick(t, false);
      h.host.wave(t, !done);
      h.host.rotation.y = Math.atan2(h.origin.x - p.x, h.origin.z - p.z);
      h.lamp.rotation.y = t;
      h.lamp.position.y = h.origin.y + 4 + 0.35 * sin(t * 2);
      h.lamp.visible = !done;
      h.mark.enabled = !watch.active && !riding && !done && !active && d < 17;
      if (h.mark.enabled) near = h.mark;
      if (!done && focus === null && d < nearest) {
        objective = h.origin;
        nearest = d;
      }
      h.motes.forEach((a, j) => {
        a.visible = active && !collected.has(j);
        if (!a.visible) return;
        let angle = j * 2.1 + t * [0.17, 0.38, 0.13, 0.24][i],
          radius = [21, 31, 17, 46][i] + j * 3;
        a.position
          .copy(h.origin)
          .add(
            V(
              radius * cos(angle),
              [6, 13, 3, 22][i] + j * 2 + sin(angle * 3) * 2,
              radius * sin(angle),
            ),
          );
        a.rotation.y = -angle;
        a.rotation.z = sin(t * 7) * 0.26;
        if (!riding && p.distanceTo(a.position) < 6) {
          assist = false;
          a.visible = false;
          collected.add(j);
          point = collected.size;
          book.caught = [...collected];
          save();
          note(21 + point * 4);
          if (point === 3) {
            held.push(i);
            focus = null;
            delete book.focus;
            delete book.caught;
            save();
            shot(h.name, h.finish, h.origin, 5, 7);
          } else tell(point + " of 3 voices");
        }
      });
    }
    if (focus !== null) {
      let h = homes[focus];
      objective = h.motes.find((a) => a.visible)?.position || h.origin;
    }
    bell.tick(dt, watch.active || riding || ending || focus !== null, fly);
    const echo = bell.destination;
    if (focus === null && echo && !watch.active && !ending && !riding)
      objective = echo;
    else if (focus === null && p.distanceTo(target) < 45) objective = target;
    let local = shores.find(([x, z, w]) => Math.hypot(x - p.x, z - p.z) < w);
    info(local?.[4] || "The open sea");
    goal(
      riding
        ? "Jump off above any island. Your wings open automatically."
        : ending
          ? "What do we do now?"
          : near
            ? near.el.textContent
            : focus !== null
              ? "Fly through the lights for " +
                homes[focus].name +
                ".  " +
                point +
                " of 3"
              : echo && !watch.active
                ? "Fly through Ivo’s golden echo. " +
                  (book.bellPassage - 1) +
                  " of 5"
                : book.fate
                  ? "Explore the coast."
                  : held.length === 4
                    ? "Return to Ivo beneath the eclipse."
                    : "Find Ivo beneath the eclipse or follow a call.",
    );
    meter(
      ending
        ? ""
        : headingTo(objective) + "    " + held.length + " of 4 stories",
    );
    stay.hidden = home.hidden = leave.hidden = !ending;
    guide.hidden = ending || riding || watch.active;
    if (watch.active) {
      assist = false;
      meter("");
    }
    action(
      riding
        ? "Jump off"
        : ending
          ? ""
          : near
            ? near.el.textContent
            : fly
              ? "Fold wings"
              : "Spread wings",
      near ? near.fn : change,
    );
    watch(dt, ending || riding);
    camera(floor, dt);
  };
}

// Eight matching roofs. Shape the copper fascia, tile rolls and lacquered
// soffit from the same cross section so the viewer can fly underneath.
function buildPierRoofs(seats) {
  const skins = [],
    edges = [],
    timbers = [],
    caps = [],
    brackets = [];
  for (const [x, y, z] of seats) {
    skins.push([x, y, z, 1, 1, 1, 0x437082]);
    caps.push([x, y + 0.45, z, 1, 1, 1, 0xf7bd66]);
    for (const side of [-1, 1]) {
      edges.push([x, y, z, 1, 1, 1, 0xf4ba63, 0, side > 0 ? 0 : PI]);
      brackets.push([x, y - 0.38, z, 1, 1, 1, 0xaf5231, 0, side > 0 ? 0 : PI]);
      for (const face of [-1, 1]) {
        caps.push([
          x + side * 1.58,
          y + 0.36,
          z + face * 0.89,
          0.56,
          0.56,
          0.56,
          0xe7a155,
        ]);
        timbers.push([
          x + side * 0.36,
          y - 0.27,
          z + face * 0.45,
          0.97,
          0.18,
          0.19,
          0x603127,
        ]);
        timbers.push([
          x + side * 0.77,
          y - 0.105,
          z + face * 0.45,
          0.93,
          0.128,
          0.225,
          0xaa4730,
        ]);
      }
      for (let j = 0; j < 9; j++) {
        const q = (j + 0.5) / 9;
        timbers.push([
          x + side * q * 1.46,
          y - 0.06 + 0.15 * q ** 4,
          z,
          0.095,
          0.12,
          1.63 + 0.21 * q ** 3,
          0x693122,
        ]);
      }
    }
  }
  const trim = new T.MeshStandardMaterial({ side: T.DoubleSide });
  function build(list, g, surface, repeat, casts = false) {
    finishSurface(batch(scene, g, list, casts, trim), surface, repeat, 1);
  }
  // A steep crown flattens out, then lifts towards each corner.
  const section = (u, v) =>
    0.098 + 0.39 * (1 - abs(u)) ** 2 + 0.19 * u ** 6 + 0.114 * u ** 4 * v ** 4;
  const tiles = new T.PlaneGeometry(1, 1, 32, 32),
    p = tiles.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) * 2,
      v = -p.getY(i) * 2;
    p.setXYZ(
      i,
      u * 1.58,
      section(u, v) + 0.039 * Math.cos(PI * 16 * v),
      v * (0.81 + 0.116 * u ** 4),
    );
  }
  tiles.computeVertexNormals();
  build(skins, tiles, "slate", 2, true);
  // Mould a recessed shadow line below the gold lip. Roll the ends under.
  const profile = [
    [0.018, 0],
    [0.046, 0.027],
    [0.038, 0.057],
    [-0.028, 0.06],
    [-0.042, 0.034],
    [-0.131, 0.026],
    [-0.142, 0.055],
    [-0.176, 0.043],
    [-0.176, -0.07],
  ];
  const fascia = new T.PlaneGeometry(1, 1, 32, profile.length - 1),
    f = fascia.attributes.position;
  for (let i = 0; i < f.count; i++) {
    const u = f.getX(i) * 2,
      [dy, dz] = profile[Math.floor(i / 33)];
    f.setXYZ(i, u * 1.58, section(u, 1) + dy, 0.81 + 0.116 * u ** 4 + dz);
  }
  fascia.computeVertexNormals();
  build(edges, fascia, "bronze", 4);
  const ornament = new T.LatheGeometry(
    [
      [0.122, -0.042],
      [0.133, 0.027],
      [0.079, 0.047],
      [0.061, 0.113],
      [0.109, 0.167],
      [0.079, 0.228],
      [0.049, 0.244],
      [0.081, 0.279],
      [0.038, 0.31],
      [0.004, 0.457],
    ].map(([x, y]) => new T.Vector2(x, y)),
    10,
  );
  build(caps, ornament, "bronze", 1);
  build(timbers, cube, "wood", 1);
  // Carved cloud brackets with a pierced teardrop under each arm.
  const cloud = new T.Shape();
  cloud.moveTo(0.215, 0);
  cloud.lineTo(1.28, 0);
  cloud.bezierCurveTo(1.33, -0.28, 1.01, -0.28, 0.96, -0.145);
  cloud.bezierCurveTo(0.66, -0.29, 0.76, -0.58, 0.53, -0.49);
  cloud.bezierCurveTo(0.69, -0.86, 0.33, -0.59, 0.275, -1.13);
  cloud.lineTo(0.215, -1.1);
  cloud.closePath();
  const slot = new T.Path();
  slot.moveTo(0.393, -0.128);
  slot.bezierCurveTo(0.27, -0.58, 0.42, -0.58, 0.78, -0.128);
  slot.closePath();
  cloud.holes.push(slot);
  const brace = new T.ExtrudeGeometry(cloud, {
    depth: 0.17,
    curveSegments: 5,
    bevelSegments: 1,
    bevelSize: 0.017,
    bevelThickness: 0.015,
  });
  brace.translate(0, 0, -0.085);
  build(brackets, brace, "wood", 1, true);
}

// A family hung one light here for every passage that never came home.
// The memorial uses a private stream so repairs never move a tree or a quest.
function memorialPier(solids) {
  const random = seeded(1782),
    wood = [],
    stone = [],
    brass = [],
    roofs = [],
    seats = [],
    lamps = [],
    cords = [],
    bands = [],
    banners = [],
    halos = [];
  const gold = 0xcd8841,
    black = 0x2b2631,
    umber = 0x542d2b,
    cream = 0xffdc8b;
  const timber = (x, y, z, w, h, d, c = umber, roll = 0) =>
    wood.push([x, y, z, w, h, d, c, 0, 0, roll]);
  const carved = !isSoftware && typeof window !== "undefined";
  function light(x, y, z, s) {
    lamps.push([
      x,
      y,
      z,
      0.23 * s,
      0.62 * s,
      0.23 * s,
      random() > 0.38 ? 0xffbd51 : 0xff7836,
    ]);
    for (let f of [-1, 1])
      (carved ? bands : brass).push([
        x,
        y + f * 0.324 * s,
        z,
        (carved ? 0.183 : 0.37) * s,
        0.074 * s,
        (carved ? 0.183 : 0.37) * s,
        black,
      ]);
    brass.push([x, y - 0.52 * s, z, 0.049 * s, 0.33 * s, 0.049 * s, 0x97281b]);
    if (!isSoftware) {
      halos.push(x, y, z);
      if (!carved)
        for (let i = -2; i <= 2; i++) {
          let r = (0.236 - 0.011 * i * i) * s;
          bands.push([
            x,
            y + i * 0.12 * s,
            z,
            r,
            (i === 0 ? 0.022 : 0.012) * s,
            r,
            0x592618,
          ]);
        }
      for (let f of [-1, 1]) {
        bands.push([
          x,
          y + f * 0.302 * s,
          z,
          0.197 * s,
          0.038 * s,
          0.197 * s,
          gold,
        ]);
        for (let side of [-1, 1])
          brass.push([
            x + side * 0.153 * s,
            y,
            z + f * 0.153 * s,
            0.019 * s,
            0.56 * s,
            0.019 * s,
            black,
            0,
            PI / 4,
          ]);
      }
    }
  }
  // Path of worn paving stones. Leave the center open for a direct takeoff.
  for (let i = 0; i < 27; i++) {
    const z = 3 - i * 0.75;
    for (let j = -2; j <= 2; j++) {
      let x = j * 0.83 + 0.14 * (i % 2),
        y = coastGround(x, z);
      if (abs(j) === 2 && random() < 0.28) continue;
      stone.push([
        x,
        y - 0.142 + random(0.022),
        z,
        0.8,
        0.36,
        0.718,
        [0x78686a, 0xb5947c, 0x8b7b74, 0xa78670][Math.floor(random(4))],
        0,
        0.052 * (random() - 0.5),
      ]);
      if (!isSoftware && i < 17 && j === 0 && i % 2 === 0)
        brass.push([x, y + 0.06, z, 0.16, 0.012, 0.16, gold, 0, PI / 4]);
    }
  }
  for (const side of [-1, 1]) {
    for (let j = 0; j < 4; j++) {
      const x = side * (4.45 + 0.45 * j),
        z = -2 - 5.4 * j,
        y = coastGround(x, z),
        h = 5.4 - 0.65 * j;
      const crown = y + h;
      if (carved) seats.push([x, crown, z]);
      solids.push({ x, z, w: 0.48, d: 0.48, top: crown + 0.95 });
      stone.push(
        [x, y + 0.14, z, 1.18, 1.21, 1.18, 0x645563],
        [x, y + 0.76, z, 1.29, 0.18, 1.29, 0xae8863],
      );
      timber(x, y + h * 0.5, z, 0.53, h, 0.53);
      for (let a of [0.92, 1.28, h - 0.76, h - 0.34, h])
        brass.push([x, y + a, z, 0.596, 0.11, 0.596, gold]);
      timber(x, crown - 0.39, z, 2.68, 0.22, 0.38, black);
      for (let f of [-1, 1]) {
        if (!carved)
          timber(
            x + 0.63 * f,
            crown - 0.89,
            z,
            0.185,
            1.43,
            0.2,
            umber,
            -f * 0.83,
          );
        if (carved)
          cords.push([
            x + f * 1.15,
            crown - 0.65,
            z,
            0.018,
            0.53,
            0.018,
            black,
          ]);
        light(x + f * 1.15, crown - 0.99, z, 0.98 - 0.1 * j);
        if (!isSoftware) {
          if (!carved)
            for (let a = 0; a < 8; a++) {
              const u = a * 0.5 - 0.25;
              bands.push([
                x + f * (0.17 + 0.32 * u),
                crown + 0.213 + 0.046 * (u - 2.3) ** 2,
                z,
                0.042,
                1.53,
                0.042,
                a % 2 ? 0x547d74 : 0x26343a,
                PI / 2,
              ]);
            }
          for (let face of [-1, 1]) {
            timber(
              x + f * 0.203,
              crown - h * 0.47,
              z + face * 0.277,
              0.046,
              h - 1.12,
              0.046,
              0x7d4a36,
            );
            for (let k = 0; k < 4; k++)
              timber(
                x + f * (0.48 + 0.171 * k),
                crown - 0.21 + 0.041 * k,
                z + face * 0.225,
                0.112,
                0.26,
                0.16,
                umber,
                f * 0.48,
              );
          }
        }
        if (carved) continue;
        // Deep, swept copper eaves over each memorial post.
        for (let a = 0; a < 4; a++)
          roofs.push([
            x + f * (0.17 + 0.32 * a),
            crown + 0.14 + 0.046 * (a - 2.3) ** 2,
            z,
            0.37,
            0.128,
            1.48,
            0x30515a,
            0,
            0,
            f * (a - 2.3) * 0.19,
          ]);
        brass.push([x + f * 1.29, crown + 0.29, z, 0.072, 0.26, 1.51, gold]);
      }
      timber(x, crown + 0.49, z, 0.21, 0.18, 1.61);
      if (!carved)
        brass.push([x, crown + 0.76, z, 0.17, 0.55, 0.17, gold, 0, PI / 4]);
      if (j === 0) {
        // A folded, split-tail banner with a brass solar motif.
        const silk = new T.PlaneGeometry(
            1.08,
            3.12,
            isSoftware ? 3 : 16,
            isSoftware ? 5 : 22,
          ),
          attr = silk.attributes.position;
        for (let i = 0; i < attr.count; i++) {
          const u = attr.getX(i),
            v = attr.getY(i);
          attr.setZ(i, 0.08 * sin(u * 13 + v) + 0.07 * sin(v * 4));
          attr.setY(i, v + (0.62 * max(0, 0.5 - abs(u)) * (1.56 - v)) / 3.12);
        }
        silk.computeVertexNormals();
        let a = mesh(
          scene,
          silk,
          new T.MeshStandardMaterial({ side: T.DoubleSide, color: 0xa72b26 }),
          x,
          crown - 2.15,
          z + 0.44,
        );
        finishSurface(a, "cloth", 1, 2);
        const g = a.geometry;
        banners.push({ a, rest: g.attributes.position.clone() });
        // The embroidery is part of the cloth, including at the moving hem.
        g.setAttribute("loom", silk.attributes.uv.clone());
        a.material.onBeforeCompile = (shader) => {
          shader.vertexShader =
            "attribute vec2 loom; varying vec2 threadUV;\n" +
            shader.vertexShader.replace(
              "#include <begin_vertex>",
              "#include <begin_vertex>\nthreadUV=loom;",
            );
          shader.fragmentShader =
            "varying vec2 threadUV;\n" +
            shader.fragmentShader.replace(
              "#include <color_fragment>",
              `
            #include <color_fragment>
            vec2 clothP=(threadUV-vec2(.5,.59))*vec2(1.,2.89);
            float edgeDist=min(.5-abs(clothP.x),2.89*min(threadUV.y,1.-threadUV.y));
            float phi=atan(clothP.y,clothP.x);
            float r=length(clothP);
            float petals=abs(r-.207-.05*cos(12.*phi))-.012;
            float fillet=min(abs(edgeDist-.044)-.012,abs(edgeDist-.08)-.005);
            float rays=min(abs(r-.322)-.008,min(abs(r-.285)-.007,petals));
            float ornament=min(fillet,min(rays,abs(clothP.x)+abs(clothP.y)-.13));
            float aa=max(.002,fwidth(ornament));
            diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.94,.52,.126),1.-smoothstep(-aa,aa,ornament));
          `,
            );
        };
        timber(x, crown - 0.56, z + 0.44, 1.32, 0.062, 0.063, black);
        for (let f of [-1, 1])
          brass.push([
            x + f * 0.59,
            crown - 0.56,
            z + 0.44,
            0.07,
            0.09,
            0.09,
            gold,
          ]);
      }
      if (j < 3 && !isSoftware) {
        // Hang the lanterns on a bowed rope running down each side.
        const next = coastGround(x + side * 0.45, z - 5.4) + h - 0.65;
        const pt = (f) =>
          V(
            x + side * 0.45 * f,
            mix(crown, next, f) - 0.42 - 3.5 * f * (1 - f),
            z - 5.4 * f,
          );
        for (let k = 0; k < 12; k++) {
          const from = pt(k / 12),
            to = pt((k + 1) / 12),
            d = to.clone().sub(from),
            mid = from.lerp(to, 0.5);
          const e = new T.Euler().setFromQuaternion(
            new T.Quaternion().setFromUnitVectors(
              V(0, 1, 0),
              d.clone().normalize(),
            ),
          );
          cords.push([
            ...mid.toArray(),
            0.022,
            d.length() + 0.012,
            0.022,
            black,
            e.x,
            e.y,
            e.z,
          ]);
          if (k % 4 === 2) light(mid.x, mid.y - 0.31, mid.z, 0.84);
        }
      }
      // Votive tablets, flowers and pools of wax at the foot of each post.
      for (let k = 0; k < (isSoftware ? 3 : 13); k++) {
        const dx = x - side * (0.78 + random(0.83)),
          dz = z + random(2) - 1,
          dy = coastGround(dx, dz),
          h = 0.1 + random(0.32);
        if (k % 3 === 0)
          timber(
            dx,
            dy + 0.14,
            dz,
            0.22,
            0.58,
            0.075,
            0xba7052,
            (random() - 0.5) * 0.48,
          );
        else {
          stone.push([
            dx,
            dy + h * 0.5 - 0.05,
            dz,
            0.098,
            h + 0.1,
            0.098,
            0xf6ce9f,
          ]);
          lamps.push([dx, dy + h + 0.06, dz, 0.028, 0.092, 0.028, 0xffcd5b]);
        }
      }
    }
  }
  if (carved) buildPierRoofs(seats);
  let paver = cube;
  if (!isSoftware) {
    const outline = new T.Shape();
    outline.moveTo(-0.456, -0.36);
    for (const [x, z] of [
      [-0.33, -0.47],
      [0.399, -0.46],
      [0.47, -0.38],
      [0.461, 0.368],
      [0.367, 0.469],
      [-0.406, 0.47],
      [-0.47, 0.419],
    ])
      outline.lineTo(x, z);
    outline.closePath();
    paver = new T.ExtrudeGeometry(outline, {
      depth: 0.878,
      bevelThickness: 0.061,
      bevelSize: 0.03,
      bevelSegments: 1,
    })
      .center()
      .rotateX(-PI / 2);
    finishSurface(
      batch(scene, new T.CylinderGeometry(1, 1, 1, 12), bands, false),
      "bronze",
    );
  }
  for (const [rows, kind] of [
    [stone, "limestone"],
    [wood, "wood"],
    [brass, "bronze"],
    [roofs, "slate"],
  ]) {
    if (!rows.length) continue;
    const item = batch(scene, rows === stone ? paver : cube, rows);
    finishSurface(item, kind, 1, 1);
  }
  if (!isSoftware) batch(scene, rod, cords, false);
  const bright = new T.MeshBasicMaterial({
    color: C(0xffffff).multiplyScalar(2.3),
  });
  const shade = isSoftware
    ? new T.CylinderGeometry(1, 0.91, 1, 8)
    : new T.LatheGeometry(
        Array.from(
          { length: 13 },
          (_, i) => new T.Vector2(0.99 - 0.007 * (i - 6) ** 2, i / 12 - 0.5),
        ),
        16,
      );
  // The bamboo hoops interrupt the transmitted light. Fade fine lines
  // with distance, before they become narrower than one screen pixel.
  const paper = carved ? bright.clone() : bright;
  if (carved)
    paper.onBeforeCompile = (s) => {
      s.vertexShader =
        "varying vec2 paperUV;\n" +
        s.vertexShader.replace(
          "#include <begin_vertex>",
          "#include <begin_vertex>\n paperUV=uv;",
        );
      s.fragmentShader =
        "varying vec2 paperUV;\n" +
        s.fragmentShader.replace(
          "#include <color_fragment>",
          `
      #include <color_fragment>
      float v=paperUV.y, x=paperUV.x;
      float flex=.009*sin(25.1327*x);
      float hoop=abs(fract((v+flex)*10.)-.5);
      float fibre=smoothstep(.31,.49,hoop)*.75;
      float crest=abs(fract(4.*x)-.5)+abs(v-.5)*1.48;
      float ink=1.-smoothstep(.008,.032,abs(crest-.181));
      float metal=1.-smoothstep(.017,.03,abs(fract(x*8.)-.5));
      float detail=1.-smoothstep(.016,.12,fwidth(v));
      diffuseColor.rgb*=mix(vec3(.55,.16,.051),vec3(1.31,1.12,.8),sin(v*3.14159));
      diffuseColor.rgb*=1.-detail*max(fibre,max(.96*metal,.83*ink));
    `,
        );
    };
  batch(scene, shade, lamps, false, paper);
  const glows = new T.BufferGeometry();
  glows.setAttribute("position", new T.Float32BufferAttribute(halos, 3));
  const haze = new T.Points(
    glows,
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader:
        "void main(){vec4 v=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(1480./max(1.,-v.z),1.,270.);gl_Position=projectionMatrix*v;}",
      fragmentShader:
        "void main(){vec2 q=gl_PointCoord-0.5;gl_FragColor=vec4(1.,.34,.06,.29*exp(-dot(q,q)*18.));}",
    }),
  );
  scene.add(haze);
  // Floating paper lights mark updrafts over the ferry channel.
  const fleet = group(),
    papers = [],
    feet = [];
  for (let i = 0; i < (isSoftware ? 28 : 180); i++) {
    let s = 0.32 + random(0.73),
      x = random(158) - 79,
      y = 4 + random(64),
      z = -28 - random(163);
    papers.push([x, y, z, 0.44 * s, s, 0.44 * s, i % 4 ? 0xff9836 : 0xffda78]);
    feet.push([x, y - 0.55 * s, z, 0.64 * s, 0.11 * s, 0.64 * s, umber]);
  }
  batch(fleet, new T.CylinderGeometry(1, 0.72, 1, 6), papers, false, bright);
  batch(fleet, cube, feet, false);
  return (t) => {
    haze.visible = !isSoftware && graphics.level < 2;
    fleet.position.set(
      4 * sin(0.13 * t),
      2.5 * sin(0.34 * t),
      2 * cos(0.2 * t),
    );
    for (const [i, { a, rest }] of banners.entries()) {
      if (a.position.distanceTo(cam.position) > 45) continue;
      const g = a.geometry,
        pos = g.attributes.position;
      for (let k = 0; k < pos.count; k++) {
        const x = rest.getX(k),
          drop = 1 - g.attributes.loom.getY(k),
          wave = 3.4 * t + 2 * i - 8 * drop + 3 * x;
        pos.setXYZ(
          k,
          x + drop * drop * (0.22 + 0.13 * sin(wave)),
          rest.getY(k) + 0.07 * drop * drop * cos(wave),
          rest.getZ(k) +
            drop * (0.25 + 0.18 * sin(wave) + 0.07 * sin(1.9 * wave)),
        );
      }
      pos.needsUpdate = true;
      g.computeVertexNormals();
    }
  };
}

// Ring the departure bell and follow its echo across the narrows.
// Each completed passage persists. Returning players can use the lift at will.
function bellPassage() {
  const bell = group(scene, 3.32, 11.1, -4.2);
  const profile = [
    [0.01, 0.44],
    [0.16, 0.42],
    [0.25, 0.29],
    [0.31, -0.09],
    [0.43, -0.32],
    [0.51, -0.39],
    [0.51, -0.45],
    [0.43, -0.45],
    [0.25, -0.17],
    [0.12, 0.33],
    [0.01, 0.36],
  ].map(([x, y]) => new T.Vector2(x, y));
  finishSurface(
    mesh(bell, new T.LatheGeometry(profile, 22), 0xf7b55b),
    "bronze",
  );
  mesh(bell, rod, 0x37263b, 0, 0.75, 0, 0.044, 0.68, 0.044);
  mesh(bell, round, 0xffc75a, 0, -0.54, 0, 0.13, 0.21, 0.13, true);
  mesh(bell, rod, 0xa13f32, 0, -0.92, 0, 0.034, 0.56, 0.034);
  const bracket = batch(scene, cube, [
    [4.54, 10.18, -4.2, 0.27, 4.82, 0.27, 0x492832],
    [3.92, 12.26, -4.2, 1.92, 0.18, 0.28, 0x633938],
    [4.22, 11.82, -4.2, 0.16, 0.99, 0.16, 0x392a2b, 0, 0, 0.72],
  ]);
  finishSurface(bracket, "wood");
  const path = [
    V(0, 15, -27),
    V(-11, 22, -64),
    V(3, 33, -109),
    V(-21, 42, -155),
    V(0, 41, -208),
  ];
  const eyes = path.map((pos, i) => {
    const eye = group(scene, ...pos.toArray());
    ring(eye, 0, 0, 0, 6.4, 0xffba50);
    const flares = [];
    for (let k = 0; k < 24; k++) {
      let a = (k * tau) / 24;
      flares.push([
        7 * sin(a),
        7 * cos(a),
        0,
        0.19,
        k % 4 ? 0.52 : 2,
        0.2,
        0xffdc7d,
        0,
        0,
        -a,
      ]);
    }
    batch(eye, cube, flares, false, new T.MeshBasicMaterial());
    eye.name = "Wind chime " + (i + 1);
    return eye;
  });
  let shake = 0,
    step = book.bellPassage || 0;
  function strike() {
    if (film || !mark.enabled) return;
    shake = 1;
    note(7, 5);
    note(19, 4);
    note(26, 3);
    if (!step) {
      step = book.bellPassage = 1;
      save();
      shot(
        "The departure bell",
        "Ivo rang it five times when I was late. Fly through the golden echoes to finish his call.",
        path[0],
        5,
        2,
      );
    } else
      tell(
        step > 5
          ? "Fly north through the lanterns to ride the updraft."
          : "Follow the golden echoes toward the gate.",
      );
  }
  const mark = tag(bell, "Ring the departure bell", strike, 0.72, 15);
  fieldNote("The departure bell", () =>
    !step
      ? "Ring the bronze bell to the right of the lantern path."
      : step <= 5
        ? "Fly through the echoes toward the gate. Face call points to the next one. You have reached " +
          (step - 1) +
          " of 5."
        : "You finished Ivo’s call. Fly north from the lantern path for a lift above the islands.",
  );
  return {
    get destination() {
      return path[step - 1];
    },
    get lift() {
      return step > 5 && abs(p.x) < 5 && p.z < 0 && p.z > -31 && p.y < 35;
    },
    tick(dt, blocked, fly) {
      shake = max(0, shake - dt * 0.48);
      bell.rotation.z = shake * 0.4 * sin(15 * elapsed);
      mark.enabled = !blocked && bell.position.distanceTo(p) < 9;
      if (!blocked && fly && path[step - 1]?.distanceTo(p) < 6.5) {
        note(12 + step * 3);
        note(24 + step * 3);
        book.bellPassage = ++step;
        save();
        if (step > 5)
          shot(
            "The fifth echo",
            "One note comes back from the gate. Ivo heard me. The wind will carry us up from the lantern path now.",
            V(0, 56, -246),
            5,
            4,
          );
        else tell(step - 1 + " of 5 echoes");
      }
      eyes.forEach((eye, i) => {
        eye.visible = step === i + 1 && !blocked;
        eye.rotation.z = 0.21 * elapsed;
      });
    },
  };
}

// Close foliage has arched blades, folded petals and rooted stems.
function inPierGarden(x, z) {
  return abs(x) < 13 && z < 7 && z > -21;
}
function pierGarden() {
  const rand = seeded(3482),
    clumps = [],
    heads = [];
  function patch(flower) {
    const vertices = [],
      colors = [],
      indices = [];
    function point(x, y, z, tint) {
      vertices.push(x, y, z);
      colors.push(...C(tint).toArray());
      return colors.length / 3 - 1;
    }
    function leaf(angle, length, height, start, width, base, tip) {
      const x = cos(angle),
        z = sin(angle),
        dx = width * z,
        dz = -width * x,
        elbow = start + height * 0.71 + length * 0.24;
      let n = point(-dx, start, -dz, base);
      point(dx, start, dz, base);
      point(x * length * 0.37 - dx, elbow, z * length * 0.37 - dz, tip);
      point(x * length * 0.37 + dx, elbow, z * length * 0.37 + dz, tip);
      point(x * length, start + height, z * length, tip);
      indices.push(n, n + 2, n + 1, n + 1, n + 2, n + 3, n + 2, n + 4, n + 3);
    }
    if (flower) {
      for (let i = 0; i < 2; i++) {
        const dx = 0.009 * i,
          dz = 0.009 * (1 - i);
        let n = point(-dx, 0, -dz, 0x30422a);
        point(dx, 0, dz, 0x30422a);
        point(-dx, 0.82, -dz, 0x839333);
        point(dx, 0.82, dz, 0x839333);
        indices.push(n, n + 2, n + 1, n + 1, n + 2, n + 3);
        leaf(i * PI, 0.15, 0.17, 0.24 + i * 0.19, 0.036, 0x43542c, 0x9ba339);
      }
      for (let i = 0; i < 7; i++)
        leaf(
          (i * tau) / 7,
          0.103,
          0.038 + 0.027 * cos(i),
          0.81,
          0.033,
          0xffac33,
          0xffecd2,
        );
      let n = point(0, 0.859, 0, 0xffb31b);
      for (let i = 0; i < 7; i++) {
        const a = (tau * i) / 7;
        point(0.042 * cos(a), 0.835, 0.042 * sin(a), 0xf88010);
        indices.push(n, n + 1 + i, n + 1 + ((i + 1) % 7));
      }
    } else {
      for (let i = 0; i < 5; i++)
        leaf(
          i * 2.4,
          0.055 + 0.075 * i,
          0.72 - 0.13 * i,
          0,
          0.017,
          0x37401a,
          i % 2 ? 0xc6bf64 : 0xd6cc8d,
        );
    }
    const shape = new T.BufferGeometry();
    shape.setAttribute("position", new T.Float32BufferAttribute(vertices, 3));
    shape.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    shape.setIndex(indices);
    shape.computeVertexNormals();
    const mat = new T.MeshLambertMaterial({
      vertexColors: true,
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
        vec2 anchor=instanceMatrix[3].xz;
        float gust=sin(1.8*breeze+dot(anchor,vec2(.82,.37)))+.38*sin(3.2*breeze+anchor.y);
        transformed.xz+=position.y*position.y*gust*vec2(.16,.066);
      `,
        );
    };
    groundCover(scene, shape, flower ? heads : clumps, mat, flower ? 36 : 28);
  }
  for (let i = 0; i < 4800; i++) {
    const x = rand(26) - 13,
      z = rand(28) - 21;
    if (abs(x) < 1.79 + rand(0.43) && z < 3.5 && z > -17) continue;
    const y = coastGround(x, z);
    if (y < 1) continue;
    const s = 0.31 + rand(0.52) + 0.12 * sin(x * 3 + z),
      yaw = rand(tau);
    clumps.push([
      x,
      y - 0.065,
      z,
      s,
      s,
      s,
      i % 2 ? 0xbebe78 : 0xffffcf,
      0,
      yaw,
    ]);
    if (i % 6 === 0 && sin(x * 1.6) + cos(z * 1.2) > 0.35) {
      const h = 0.62 + rand(0.44);
      heads.push([
        x,
        y - 0.06,
        z,
        h,
        h,
        h,
        i % 3 ? 0xffffff : 0xff9c6d,
        0,
        yaw,
        rand(0.45) - 0.225,
      ]);
    }
  }
  // Wind-blown ribbons of flowers follow the ground between the lanterns.
  if (typeof window !== "undefined") {
    const lawn = [],
      clusters = [];
    for (let j = 0; j < 10600; j++) {
      const x = rand(21) - 10.5,
        z = rand(22) - 17;
      if (abs(x) < 1.88 + rand(0.37)) continue;
      const y = coastGround(x, z),
        wave = sin(x * 1.9 + sin(z * 1.2)) + sin(z * 1.7 + x * 0.6);
      if (y < 1) continue;
      const s = 0.19 + rand(0.36) + 0.065 * wave;
      lawn.push([
        x,
        y + s * 0.32,
        z,
        s * 1.6,
        s,
        s * 1.6,
        j % 3 ? 0x98a861 : 0xb69648,
        0,
        rand(tau),
      ]);
      if (wave > 0.72 && j % 2) {
        const c = wave > 1.44 ? 0xffc18e : 0xd8d8ff;
        clusters.push([
          x,
          y + s * 0.76,
          z,
          0.22,
          0.26,
          0.22,
          c,
          -0.62,
          rand(tau),
        ]);
      }
    }
    groundCover(scene, new T.PlaneGeometry(), lawn, woodlandMat("grass"), 32);
    const petal = woodlandMat("flower");
    petal.emissive.set(0x754323);
    groundCover(scene, new T.PlaneGeometry(), clusters, petal, 38);
  }
  patch(false);
  patch(true);
}
