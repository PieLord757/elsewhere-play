// Five local species per habitat. Columns are rig, coat, size, stride and markings.
const fauna = [
  ["Snow leopard", 11, 0xe6ddc7, 1.22, 23, "spots"],
  ["Arctic fox", 1, 0xeef4ff, 0.84, 16],
  ["Yak", 5, 0x463638, 1.26, 13, "horn"],
  ["Snowy owl", 6, 0xf6f2e2, 1.24, 30],
  ["Mountain goat", 9, 0xe3dfca, 0.92, 18],
  ["Pronghorn", 9, 0xd99650, 1, 25],
  ["Bison", 5, 0x512f22, 1.43, 16, "horn"],
  ["Prairie dog", 4, 0xb77832, 0.8, 9],
  ["Kestrel", 3, 0xcc8055, 0.58, 34],
  ["Coyote", 7, 0xb19469, 0.89, 19],
  ["Moose", 2, 0x623725, 1.38, 17],
  ["Black bear", 5, 0x292638, 1, 14],
  ["Wolverine", 7, 0x482e20, 0.7, 14, "stripe"],
  ["Goshawk", 3, 0x738495, 0.85, 35],
  ["Tundra swan", 10, 0xfff7f1, 2, 26, "neck"],
  ["Puma", 11, 0xb38351, 1.24, 26, "tail"],
  ["Red panda", 1, 0xaf4221, 0.87, 11, "stripe"],
  ["Musk deer", 9, 0x756044, 0.76, 15],
  ["Vulture", 10, 0x584330, 2.5, 27],
  ["Luna moth", 8, 0xafffbb, 1.1, 11],
  ["Tiger", 11, 0xe88930, 1.51, 24, "stripe"],
  ["Elk", 2, 0x996540, 1.18, 21],
  ["Peregrine", 10, 0x435976, 1.33, 49],
  ["Badger", 7, 0x696769, 0.69, 12, "mask"],
  ["Monarch", 8, 0xff982c, 0.92, 16],
  ["Cheetah", 11, 0xf7c04e, 1.17, 38, "spots"],
  ["Gazelle", 9, 0xe2a771, 0.86, 27],
  ["Zebra", 7, 0xfbf6ed, 1.45, 22, "stripe"],
  ["Lion", 11, 0xd19d49, 1.44, 21, "mane"],
  ["Secretary bird", 3, 0xc3c6cc, 0.91, 23, "crest"],
  ["Jaguar", 11, 0xdc9320, 1.31, 22, "spots"],
  ["Tapir", 5, 0x373344, 0.72, 12, "saddle"],
  ["Macaw", 10, 0xdf3930, 1.61, 32, "crest"],
  ["Morpho", 8, 0x25aaff, 1.3, 14],
  ["Ocelot", 11, 0xc29057, 0.88, 19, "spots"],
  ["Caribou", 2, 0x927564, 1.1, 19],
  ["Silver fox", 1, 0x667080, 1.12, 17],
  ["Puffin", 10, 0x283049, 1.08, 22, "bill"],
  ["Mountain hare", 4, 0xf2f5ff, 1.14, 16],
  ["Lammergeier", 3, 0x8d593e, 1.42, 36],
  ["Fennec", 1, 0xf6d290, 0.69, 14, "ears"],
  ["Oryx", 9, 0xdad8bf, 1.16, 26],
  ["Jackal", 7, 0x9d6634, 0.79, 21],
  ["Desert lynx", 11, 0xe39956, 1.05, 23, "ears"],
  ["Barn owl", 6, 0xf5dfad, 0.97, 27],
];
const family = (i) => fauna[i - 12]?.[1] ?? i;
function localAnimal(id) {
  const [, base, c, size, , mark] = fauna[id - 12],
    a = creature(base);
  a.scale.multiplyScalar(size);
  a.traverse((m) => {
    if (!m.isMesh) return;
    const hex = m.material.color.getHex();
    if (
      [
        0x291c30, 0x2b2232, 0xffad27, 0xead1a3, 0xfed595, 0xeac7a0, 0xffe7be,
      ].includes(hex)
    )
      return;
    m.material = paintFeather(c);
  });
  const dark = 0x302331;
  if (mark === "mane")
    mesh(a, round, 0x864224, 0, 1.26, -0.65, 0.62, 0.67, 0.41);
  if (mark === "saddle")
    mesh(a, round, 0xfdf7ea, 0, 0.9, 0.24, 0.73, 0.66, 0.53);
  if (mark === "neck") {
    mesh(a, rod, c, 0, 0.55, -0.5, 0.1, 1, 0.1);
    mesh(a, round, c, 0, 1, -0.53, 0.18);
  }
  if (mark === "bill")
    mesh(a, cone, 0xff8d26, 0, 0.26, -0.76, 0.21, 0.54, 0.23).rotation.x =
      -PI / 2;
  if (mark === "crest") mesh(a, cone, 0xffdc61, 0, 0.6, -0.43, 0.15, 0.51, 0.1);
  for (let s of [-1, 1]) {
    if (mark === "ears")
      mesh(a, cone, c, s * 0.27, 1.66, -0.72, 0.16, 0.65, 0.12).rotation.z =
        -s * 0.32;
    if (mark === "horn")
      mesh(
        a,
        cone,
        0xe4c196,
        s * 0.46,
        1.34,
        -0.77,
        0.16,
        0.81,
        0.1,
      ).rotation.z = -s * 1.1;
    if (mark === "stripe")
      for (let k = 0; k < 5; k++)
        mesh(
          a,
          round,
          dark,
          s * 0.29,
          1,
          0.24 * k - 0.48,
          0.16,
          0.39,
          0.055,
        ).rotation.x = 0.19;
    if (mark === "spots")
      for (let k = 0; k < 10; k++)
        mesh(
          a,
          ball,
          dark,
          s * 0.389,
          0.82 + 0.21 * (k % 2),
          0.11 * k - 0.47,
          0.043,
          0.077,
          0.065,
        );
    if (mark === "mask")
      mesh(a, round, 0xfff8ea, s * 0.15, 1.25, -1.1, 0.053, 0.25, 0.11);
  }
  if (base === 11)
    mesh(a, round, c, 0, 0.94, 1.26, 0.11, 0.12, 0.78).rotation.x = -0.19;
  return a;
}
function wardens(floor, spawn, regions) {
  const state = (book.hunt ??= {
    cleared: [],
    drops: [],
    amber: 0,
    power: 0,
    heart: 0,
  });
  const camps = [];
  fauna.forEach(([, base], i) => {
    const zone = Math.floor(i / 5),
      x = ((zone % 3) - 1) * 600,
      z = (Math.floor(zone / 3) - 1) * 600;
    for (let k = 0; k < 9; k++) {
      const rad = 42 + k * 29,
        theta = 1.257 * (i % 5) + k * 2.4;
      spawn(i + 12, x + rad * sin(theta), z - rad * cos(theta));
    }
  });
  spawn(32, -9, -12);
  spawn(34, 6, -10);
  spawn(36, 12, -23);
  for (let j = 0; j < 27; j++) {
    let x = ((j % 3) - 1) * 600 + [-145, 15, 144][Math.floor(j / 9)],
      z =
        ((Math.floor(j / 3) % 3) - 1) * 600 +
        [90, -46, -164][Math.floor(j / 9)];
    const origin = V(x, floor(x, z), z),
      boss = j >= 18;
    const site = group(scene, x, origin.y, z);
    for (let k = 0; k < 5; k++)
      mesh(
        site,
        cone,
        0x493054,
        3 * sin(k * 1.25),
        1,
        3 * cos(k * 1.25),
        0.42,
        3 + k * 0.61,
        0.4,
      );
    const fire = mesh(site, round, 0xff4466, 0, 5, 0, 0.8, 1.5, 0.8, true);
    const m = group(),
      face = group(m, 0, 1.4, 0);
    mesh(face, round, 0x201c32, 0, 0, 0, 1.3, 1.5, 1.15);
    for (let s of [-1, 1]) {
      mesh(face, cone, 0x703351, s * 0.72, 1.3, 0, 0.33, 1.89, 0.3).rotation.z =
        -s * 0.28;
      mesh(
        face,
        round,
        0xff654f,
        s * 0.38,
        0.22,
        -1.04,
        0.26,
        0.092,
        0.11,
        true,
      );
    }
    const danger = ring(m, 0, 0.13, 0, 5, 0xff4433);
    danger.rotation.x = PI / 2;
    if (boss) face.scale.setScalar(1.45);
    m.position.copy(origin);
    const drop = gem(scene, x, origin.y + 1, z, 0xffd85f);
    const loot = state.drops.find((d) => d.id === j);
    if (loot) drop.position.fromArray(loot.at);
    camps.push({
      m,
      origin,
      fire,
      face,
      danger,
      drop,
      id: j,
      hp: boss ? 14 : 6,
      boss,
      wind: 0,
      cool: 0,
    });
  }
  let form = 0,
    focus = null,
    rest = 0,
    hp = 6 + state.heart * 2,
    hurt = 0,
    trail = false,
    locked = false;
  const blast = ring(scene, 0, 0, 0, 1, 0xffec92);
  blast.rotation.x = PI / 2;
  function attack() {
    if (locked || rest > 0 || !focus) return;
    let type = family(form),
      range = [3, 6, 8, 10].includes(type)
        ? 29
        : [2, 5, 9].includes(type)
          ? 9
          : 14;
    if (focus.m.position.distanceTo(p) > range)
      return tell("Get closer. Range " + range + " m.");
    rest = type === 11 ? 0.32 : 0.67;
    blast.position.copy(focus.m.position);
    blast.position.y += 0.6;
    focus.face.rotation.z = 0.26;
    focus.hp -=
      ([2, 5, 9].includes(type) ? 4 : type === 11 ? 2 : 1) + state.power;
    note(7);
    focus.cool += 0.13;
    if (focus.hp <= 0) {
      state.cleared.push(focus.id);
      focus.drop.position.copy(focus.m.position);
      focus.drop.position.y += 1;
      state.drops.push({ id: focus.id, at: focus.drop.position.toArray() });
      focus = null;
      save();
      tell("Collect the amber where the shade fell.");
    }
  }
  const hit = tool("Strike", attack),
    hunt = tool("Hunt shades", () => {
      trail = !trail;
      if (trail) {
        const target = camps
          .filter((a) => !state.cleared.includes(a.id))
          .sort(
            (a, b) => a.m.position.distanceTo(p) - b.m.position.distanceTo(p),
          )[0];
        if (target) {
          yaw = Math.atan2(
            p.x - target.m.position.x,
            p.z - target.m.position.z,
          );
          pitch = -0.13;
        }
      }
    });
  function spend(key) {
    const cost = state[key] + 1;
    if (state.amber < cost || state[key] >= 4) return;
    state.amber -= cost;
    state[key]++;
    hp = 6 + 2 * state.heart;
    save();
    note(23);
  }
  const damage = tool("Power", () => spend("power")),
    heart = tool("Heart", () => spend("heart"));
  return {
    attack,
    log: () =>
      "<h3>The hollow court</h3><p>Press B near a shade to strike. Leave its red circle before the pulse. Birds can strike from above. Cats strike quickly. Heavy forms hit hardest. Walk into amber to collect it. Spend it on power or health.</p><p>" +
      state.cleared.length +
      " of 27 dens cleared. Amber " +
      state.amber +
      ". Power " +
      state.power +
      ". Hearts " +
      (6 + 2 * state.heart) +
      ".</p>" +
      regions
        .map(
          (name, i) =>
            "<p>" +
            name +
            ". " +
            fauna
              .slice(i * 5, i * 5 + 5)
              .map((a) => a[0])
              .join(", ") +
            "</p>",
        )
        .join(""),
    tick(dt, id, busy) {
      locked = busy;
      form = id;
      rest = max(0, rest - dt);
      hurt = max(0, hurt - dt);
      blast.visible = rest > 0.02;
      blast.scale.setScalar(1 + (1 - rest / 0.68) * 4);
      let closest = Infinity,
        next = null,
        loot = null;
      focus = null;
      for (const a of camps) {
        const { m, origin, fire, danger, drop, face } = a;
        const dead = state.cleared.includes(a.id);
        fire.visible = m.visible = !dead;
        drop.visible = dead && state.drops.some((d) => d.id === a.id);
        if (drop.visible) {
          drop.rotation.y = elapsed * 3;
          if (drop.position.distanceTo(p) < 4) {
            state.drops = state.drops.filter((d) => d.id !== a.id);
            state.amber += a.boss ? 3 : 1;
            hp = 6 + state.heart * 2;
            note(27);
            save();
            tell("Amber collected. Choose power or health.");
          } else if (!loot || drop.position.distanceTo(p) < loot.distanceTo(p))
            loot = drop.position;
        }
        if (dead) continue;
        let d = m.position.distanceTo(p);
        if (d < closest) {
          closest = d;
          next = m.position;
        }
        if (d > 43 || busy || (!trail && d > 22 && !a.wind)) continue;
        if (!focus || d < focus.m.position.distanceTo(p)) focus = a;
        face.rotation.z *= exp(-9 * dt);
        face.rotation.y = Math.atan2(m.position.x - p.x, m.position.z - p.z);
        face.position.y = 1.7 + 0.26 * sin(elapsed * 4);
        a.cool = max(0, a.cool - dt);
        danger.visible = a.wind > 0;
        if (a.wind > 0) {
          a.wind -= dt;
          danger.scale.setScalar(1 + 0.08 * sin(elapsed * 24));
          if (a.wind <= 0 && d < 5.5 && hurt <= 0) {
            hurt = 1;
            hp -= a.boss ? 3 : 2;
            veil = 0.42;
            note(-6);
            if (hp <= 0) {
              p.set(0, floor(0, 0), 3);
              hp = 6 + state.heart * 2;
              hurt = 4;
              tell("Your sister calls you back to the tree.");
            }
          }
        } else if (d < 5 && !a.cool) {
          a.wind = 1.15;
          a.cool = 2.5;
        } else if (d > 2 && origin.distanceTo(p) < 47) {
          const dir = p.clone().sub(m.position).setY(0).normalize();
          m.position.addScaledVector(dir, dt * (a.boss ? 6 : 4));
          m.position.y = floor(m.position.x, m.position.z);
        }
      }
      hunt.textContent = trail ? "Return to trail" : "Hunt shades";
      hit.hidden = !focus || busy;
      hit.textContent = "Strike   B";
      for (const [button, key, name] of [
        [damage, "power", "Power"],
        [heart, "heart", "Health"],
      ]) {
        button.hidden = state.amber <= state[key] || state[key] >= 4;
        button.textContent = name + "   " + (state[key] + 1) + " amber";
      }
      if (busy) return;
      if (focus) {
        goal(
          focus.wind > 0
            ? "Dodge the red circle!"
            : "Press B to strike the shade. Move closer for a hit.",
        );
        info(
          "Health " +
            hp +
            "    Shade " +
            focus.hp +
            "    " +
            headingTo(focus.m.position),
        );
      } else if (loot && (trail || loot.distanceTo(p) < 32)) {
        goal("Collect amber");
        info(headingTo(loot));
      } else if (trail) {
        goal(
          next
            ? "Follow the red flame. Defeat its shade."
            : "All dens are clear.",
        );
        info(
          state.cleared.length + " of 27    " + (next ? headingTo(next) : ""),
        );
      }
    },
  };
}
// A shared tile of tapered hairs. The UVs run along the articulated limb,
// so the coat follows the animal when it turns or crouches.
let sharedFur;
function furTile() {
  if (sharedFur) return sharedFur;
  const side = 256,
    pixels = new Uint8ClampedArray(side * side * 4).fill(255);
  let seed = 7449;
  function next() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  for (let j = 0; j < 7900; ++j) {
    const x = next() * side,
      y = next() * side,
      len = 5 + next() * 19,
      tone = 60 + next() * 195;
    const bend = next() * 4 - 2 + 3 * sin(x * 0.098175);
    for (let k = 0; k < len; k++) {
      const w = k / len,
        dx = x + bend * w * w,
        base = Math.floor(dx);
      const v = ((Math.floor(y) + k) & 255) * side;
      for (let d = 0; d <= 1; ++d) {
        let i = 4 * (v + ((base + d) & 255));
        const f = (d ? dx - base : 1 - (dx - base)) * (1 - w) * 0.93;
        pixels[i] =
          pixels[i + 1] =
          pixels[i + 2] =
            pixels[i] * (1 - f) + tone * f;
      }
    }
  }
  const tex = new T.DataTexture(new Uint8Array(pixels.buffer), side, side);
  tex.generateMipmaps = true;
  tex.magFilter = T.LinearFilter;
  tex.minFilter = T.LinearMipmapLinearFilter;
  tex.wrapS = tex.wrapT = T.RepeatWrapping;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return (sharedFur = tex);
}
function wildlifeSkin(furry = false) {
  const parts = new Map(),
    coat = new T.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.84,
      map: furry ? furTile() : null,
    });
  function skin(bone, rows, n = 14, upright = false, yaw = 0) {
    if (!parts.has(bone))
      parts.set(bone, { p: [], c: [], i: [], uv: [], seams: [] });
    const { p, c, i, uv, seams } = parts.get(bone);
    rows.forEach(([z, x, y, w, h, color, bib], j) => {
      const base = p.length / 3;
      if (furry) seams.push([base, base + n]);
      for (let k = 0; k < n + Number(furry); k++) {
        if (furry) uv.push(k / n, z * 1.7);
        const angle = (tau * k) / n,
          dy = sin(angle),
          a = x + w * cos(angle),
          b = y + h * dy;
        if (upright) p.push(a, -z, b);
        else if (yaw)
          p.push(a * cos(yaw) + z * sin(yaw), b, z * cos(yaw) - a * sin(yaw));
        else p.push(a, b, z);
        const tint = C(
          typeof color === "function"
            ? color(dy, k % n, j)
            : bib && dy < -0.35
              ? bib
              : color,
        ).multiplyScalar(0.93 + 0.07 * cos(7 * angle + 2 * j));
        c.push(tint.r, tint.g, tint.b);
        if (j && k < n) {
          const l = base + k,
            r = base + (furry ? k + 1 : (k + 1) % n);
          const step = n + Number(furry);
          i.push(l - step, r - step, l, l, r - step, r);
        }
      }
    });
  }
  function oval(b, x, y, z, w, h, d, col, n = 8) {
    skin(
      b,
      Array.from({ length: 6 }, (_, i) => {
        let a = (PI * i) / 5;
        return [z - d * cos(a), x, y, w * sin(a), h * sin(a), col];
      }),
      n,
    );
  }
  function finish() {
    for (const [bone, { p, c, i, uv, seams }] of parts) {
      const geo = new T.BufferGeometry();
      geo.setAttribute("position", new T.Float32BufferAttribute(p, 3));
      geo.setAttribute("color", new T.Float32BufferAttribute(c, 3));
      geo.setIndex(i);
      geo.computeVertexNormals();
      if (furry) {
        geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
        const normals = geo.attributes.normal;
        for (const [a, b] of seams) {
          const blended = new T.Vector3()
            .fromBufferAttribute(normals, a)
            .add(new T.Vector3().fromBufferAttribute(normals, b))
            .normalize();
          for (const i of [a, b])
            normals.setXYZ(i, blended.x, blended.y, blended.z);
        }
      }
      mesh(bone, geo, coat);
    }
  }
  return { skin, oval, finish };
}
// The rib cage carries the neck and tail. Knees rotate separately so
// the feet clear the ground on recovery and stay level during stance.
function woodlandMammal(id) {
  const base = family(id),
    [name, , fur, size, , mark] = fauna[id - 12] || [
      wildlife[id],
      base,
      [
        0, 0, 0xa36139, 0, 0xbe926c, 0x60402d, 0, 0x84827e, 0, 0xa98961, 0,
        0xcb8955,
      ][base],
      1,
    ],
    hare = base === 4,
    bear = base === 5,
    cat = base === 11,
    fox = base === 1,
    horse = name === "Zebra",
    tall = base === 2 || base === 9 || horse,
    h = tall ? 1.22 : bear ? 0.84 : hare ? 0.69 : 0.85,
    w = bear ? 0.53 : hare ? 0.32 : 0.34,
    dark = C(fur).multiplyScalar(0.39),
    warm = C(fur).lerp(C(0xffdca2), 0.16),
    cream = bear ? warm : 0xf6e7d2,
    ink = 0x211c20,
    { skin, oval, finish } = wildlifeSkin(true),
    actor = group(),
    body = group(actor, 0, h, 0),
    head = group(
      body,
      0,
      tall ? 0.72 : hare ? 0.41 : 0.31,
      tall ? -0.92 : hare ? -0.64 : -0.75,
    ),
    tail = group(body, 0, 0.05, hare ? 0.54 : 0.72),
    ears = [],
    limbs = [];
  actor.scale.setScalar(
    size * (bear ? 1.51 : hare ? 0.52 : base === 2 ? 1.27 : 1),
  );
  const stripe = mark === "stripe",
    spots = mark === "spots" || id === 11;
  function pattern(y, k, j) {
    if (y < -0.61) return cream;
    if (mark === "saddle" && j > 10 && j < 26) return cream;
    if (stripe && sin(j * 1.38 + 1.9 * y + sin(j * 0.49 + y * 4)) > 0.36)
      return ink;
    if (spots && sin(j * 1.65 + y * 4) * cos(14 * y + sin(j * 2)) > 0.51)
      return ink;
    return y > 0.68 ? dark : fur;
  }
  const profile = [
    [-0.93, 0, 0, 0],
    [-0.75, 0.04, 0.76, 0.39],
    [-0.52, 0.04, 1, 0.49],
    [-0.18, -0.02, 1, 0.41],
    [0.2, 0.035, 0.84, 0.32],
    [0.53, 0.01, 1, 0.4],
    [0.76, -0.02, 0.73, 0.29],
    [0.87, 0, 0, 0],
  ];
  const rings = [];
  for (let j = 0; j < profile.length - 1; j++) {
    const n = stripe || spots || mark === "saddle" ? 6 : 2;
    for (let k = 0; k < n; k++) {
      let [z, y, r, d] = profile[j].map(
        (v, i) => v + ((profile[j + 1][i] - v) * k) / n,
      );
      rings.push([
        z * (hare ? 0.74 : 1),
        0,
        y,
        r * w,
        d * (bear ? 1.31 : hare ? 0.8 : 1),
        pattern,
      ]);
    }
  }
  rings.push([hare ? 0.65 : 0.87, 0, 0, 0, 0, fur]);
  skin(body, rings, spots || stripe ? 32 : 18);
  const neck = group(body, 0, 0.13, -0.54);
  neck.rotation.x = -0.43;
  oval(
    neck,
    0,
    tall ? 0.23 : 0,
    0,
    bear ? 0.43 : 0.285,
    tall ? 0.59 : 0.35,
    0.34,
    mark === "mane" ? dark : fur,
    16,
  );
  if (mark === "mane" || mark === "horn")
    oval(body, 0, 0.24, -0.48, 0.51, 0.57, 0.42, dark, 16);
  const snout = tall ? 0.71 : cat || hare ? 0.39 : 0.61;
  skin(
    head,
    [
      [-snout, 0, -0.095, 0, 0, ink],
      [-snout * 0.91, 0, -0.1, 0.123, 0.104, cream],
      [-snout * 0.68, 0, -0.084, 0.153, 0.14, warm, cream],
      [-0.194, 0, 0.01, 0.225, 0.232, fur, cream],
      [-0.046, 0, 0.028, 0.31, 0.302, fur, cream],
      [0.125, 0, 0.027, 0.299, 0.283, dark, cream],
      [0.29, 0, 0, 0.16, 0.179, dark],
      [0.36, 0, 0, 0, 0, dark],
    ],
    20,
  );
  oval(head, 0, -0.059, -snout + 0.023, 0.094, 0.063, 0.056, ink, 12);
  if (bear) head.scale.setScalar(1.24);
  for (const s of [-1, 1]) {
    const ear = group(head, s * 0.2, 0.188, 0.036),
      length = hare ? 0.75 : bear ? 0.21 : mark === "ears" ? 0.54 : 0.336;
    ears.push(ear);
    skin(
      ear,
      [
        [-length, s * 0.079, 0, 0, 0, ink],
        [
          -length * 0.76,
          s * 0.061,
          0.01,
          bear ? 0.108 : 0.057,
          0.049,
          dark,
          0xaf715d,
        ],
        [-length * 0.34, s * 0.02, 0, 0.114, 0.076, fur, 0xd49381],
        [0, 0, 0, 0.118, 0.072, fur],
      ],
      12,
      true,
    );
    if (cat && (id === 11 || mark === "ears"))
      skin(
        ear,
        [
          [-length - 0.11, s * 0.13, 0.05, 0, 0, ink],
          [-length + 0.087, s * 0.06, 0, 0.042, 0.037, ink],
        ],
        7,
        true,
      );
    oval(head, s * 0.213, 0.062, -0.184, 0.066, 0.057, 0.057, ink, 12);
    oval(head, s * 0.225, 0.062, -0.215, 0.046, 0.043, 0.034, 0xb47c33);
    oval(head, s * 0.228, 0.062, -0.24, 0.022, 0.031, 0.016, ink);
    oval(head, s * 0.219, 0.078, -0.255, 0.009, 0.009, 0.007, 0xffffff, 6);
    oval(
      head,
      s * 0.204,
      0.138,
      -0.19,
      0.064,
      0.025,
      0.036,
      mark === "mask" ? cream : warm,
    );
    if (cat || fox || base === 7) {
      oval(head, s * 0.115, -0.124, -snout * 0.74, 0.108, 0.085, 0.105, cream);
      for (let i = 0; i < 3; i++)
        skin(
          head,
          [
            [-snout * 0.82, 0.142 * s, -0.11 + i * 0.018, 0.006, 0.005, dark],
            [-snout * 0.63, 0.28 * s, -0.121 + i * 0.023, 0.004, 0.004, cream],
            [-snout * 0.4, 0.47 * s, -0.163 + i * 0.036, 0, 0, cream],
          ],
          5,
        );
    }
    if ((tall && !horse) || mark === "horn") {
      const ant = group(head, s * 0.136, 0.243, 0.1),
        branched = base === 2,
        horn = mark === "horn";
      ant.rotation.z = -s * (horn ? 1.16 : 0.39);
      const bone = branched ? 0xd8b98a : 0x674a34;
      skin(
        ant,
        [
          [-0.89, 0.11 * s, 0.47, 0, 0, cream],
          [-0.71, 0.094 * s, 0.27, 0.031, 0.035, bone],
          [-0.47, 0.09 * s, 0.095, 0.049, 0.054, bone],
          [-0.23, 0.054 * s, 0.027, 0.06, 0.062, bone],
          [0, 0, 0, 0.075, 0.082, dark],
        ],
        9,
        true,
      );
      if (horn) ant.scale.setScalar(0.66);
      if (branched)
        for (let j = 0; j < 3; j++) {
          let y = 0.21 + j * 0.194,
            z = [0.03, 0.08, 0.19][j];
          skin(
            ant,
            [
              [-y - 0.363, s * 0.018, z - 0.161, 0, 0, cream],
              [-y - 0.129, s * 0.076, z - 0.098, 0.029, 0.033, bone],
              [-y, s * 0.071, z, 0.037, 0.042, bone],
            ],
            8,
            true,
          );
        }
    }
    for (const back of [false, true]) {
      const hip = group(
          actor,
          s * w * 0.61,
          h,
          (back ? 0.47 : -0.47) * (hare ? 0.74 : 1),
        ),
        knee = group(hip, 0, -h * 0.53, 0),
        radius = bear ? 0.176 : tall ? 0.075 : 0.092;
      limbs.push({ hip, knee, back, s });
      skin(
        hip,
        [
          [-0.26, 0, 0, 0, 0, dark],
          [0, 0, 0, radius * 1.66, back ? 0.227 : 0.17, fur],
          [h * 0.25, 0, back ? -0.053 : 0.03, radius * 1.41, 0.151, fur],
          [h * 0.52, 0, 0, radius, 0.09, warm],
          [h * 0.58, 0, 0, 0, 0, warm],
        ],
        10,
        true,
      );
      skin(
        knee,
        [
          [-0.08, 0, 0, 0, 0, warm],
          [0, 0, 0, radius, 0.089, warm],
          [0.16 * h, 0, back ? 0.078 : 0.01, radius * 0.82, 0.075, dark],
          [0.397 * h, 0, 0, radius * 0.63, 0.062, dark],
          [0.445 * h, 0, -0.012, radius * 0.56, 0.057, ink],
        ],
        10,
        true,
      );
      oval(
        knee,
        0,
        -0.47 * h + 0.066,
        -0.048,
        radius * 1.24,
        0.066,
        tall ? 0.113 : 0.147,
        tall ? ink : dark,
      );
      if (!tall)
        for (let d = -1; d <= 1; d++)
          oval(
            knee,
            radius * 0.65 * d,
            -0.47 * h + 0.046,
            -0.139,
            radius * 0.49,
            0.045,
            0.077,
            dark,
            6,
          );
    }
  }
  if ((cat && id !== 11) || fox || base === 7) {
    let r = cat ? 0.071 : fox ? 0.205 : 0.153;
    skin(
      tail,
      Array.from({ length: 14 }, (_, i) => [
        i * 0.092,
        0.109 * sin(i * 0.39),
        -0.51 * sin(i * 0.214),
        i === 13 ? 0 : r * (i < 2 ? 0.65 : 1),
        i === 13 ? 0 : r,
        fox && i >= 10 ? cream : i > 10 || (stripe && i % 3 === 0) ? ink : fur,
      ]),
      12,
    );
  } else oval(tail, 0, -0.049, 0.113, 0.132, 0.164, 0.18, hare ? cream : dark);
  finish();
  actor.tick = (t, moving) => {
    const phase = t * (bear ? 7 : hare ? 13 : 10),
      bob = hare ? sin(phase) : cos(2 * phase);
    body.position.y = h + (moving ? 0.034 * bob : 0.011 * sin(2 * t));
    body.rotation.z = moving ? 0.035 * sin(phase) : 0;
    head.rotation.x = moving
      ? 0.073 * bob
      : 0.079 * sin(1.3 * t) + 0.38 * Math.pow(max(0, sin(0.69 * t)), 9);
    head.rotation.y = (moving ? 0.067 : 0.34) * sin(t * 1.38);
    tail.rotation.y = 0.35 * sin(t * (moving ? 5 : 2));
    tail.rotation.x = 0.082 * sin(phase * 0.49);
    for (let i = 0; i < 2; i++)
      ears[i].rotation.z =
        (i ? 1 : -1) *
        (-0.23 - 0.36 * Math.pow(max(0, sin(t * 3 + i * 3)), 18));
    for (const { hip, knee, back, s } of limbs) {
      const cycle = phase + (back ? PI : 0) + (s > 0 && !hare ? PI : 0);
      const swing = moving ? 0.47 * sin(cycle) : 0,
        lift = moving ? max(0, cos(cycle)) : 0;
      knee.rotation.x = (back ? -0.69 : 0.68) * lift;
      hip.rotation.x = swing - 0.42 * knee.rotation.x;
      hip.position.y =
        h *
        (0.53 * cos(hip.rotation.x) +
          0.47 * cos(hip.rotation.x + knee.rotation.x) +
          0.175 * lift);
    }
  };
  return actor;
}
function forestBird(id) {
  const base = family(id),
    owl = base === 6,
    raven = base === 10,
    [, , coat, size, , mark] = fauna[id - 12] || [
      ,
      ,
      owl ? 0xbd976b : raven ? 0x292944 : 0x63422e,
      1,
    ],
    shade = C(coat).multiplyScalar(0.42),
    tip = C(coat).multiplyScalar(0.19),
    cream = raven ? coat : 0xffedc8,
    beak = raven && mark !== "bill" ? 0x241d29 : 0xe59823,
    actor = group(),
    body = group(actor, 0, 0.1, 0),
    head = group(
      body,
      0,
      mark === "neck" ? 0.59 : 0.18,
      mark === "neck" ? -0.92 : -0.53,
    ),
    wings = [],
    { skin, oval, finish } = wildlifeSkin();
  actor.scale.setScalar(size * (raven ? 0.67 : 1));
  skin(
    body,
    [
      [-0.72, 0, 0.1, 0, 0, cream],
      [-0.49, 0, 0.04, 0.249, 0.263, coat, cream],
      [-0.13, 0, 0, 0.32, 0.299, coat, cream],
      [0.29, 0, 0, 0.224, 0.226, shade, cream],
      [0.73, 0, 0.022, 0, 0, shade],
    ],
    18,
  );
  if (mark === "neck")
    skin(body, [
      [-1, 0, 0.62, 0, 0, cream],
      [-0.86, 0, 0.5, 0.119, 0.146, cream],
      [-0.7, 0, 0.26, 0.142, 0.214, cream],
      [-0.46, 0, 0.091, 0.19, 0.193, cream],
    ]);
  oval(
    head,
    0,
    0,
    0,
    owl ? 0.35 : 0.25,
    owl ? 0.33 : 0.227,
    0.256,
    raven || owl ? coat : cream,
    14,
  );
  skin(head, [
    [-0.52, 0, -0.16, 0, 0, tip],
    [-0.466, 0, -0.036, 0.052, 0.054, beak],
    [-0.31, 0, -0.027, 0.111, 0.092, beak],
    [-0.163, 0, -0.016, 0.139, 0.133, beak],
  ]);
  for (let i = -4; i <= 4; i++)
    skin(
      body,
      [
        [0.22, 0.021 * i, 0, 0.064, 0.041, coat],
        [0.76, 0.063 * i, 0.032, 0.078, 0.022, shade],
        [1.04, 0.081 * i, 0.079, 0.084, 0.016, cream],
        [1.25 - 0.011 * i * i, 0.08 * i, 0.092, 0, 0, tip],
      ],
      8,
    );
  for (const s of [-1, 1]) {
    if (owl)
      oval(head, 0.147 * s, 0.016, -0.21, 0.173, 0.192, 0.068, cream, 12);
    if (mark === "crest")
      oval(head, 0.046 * s, 0.232, 0.141, 0.045, 0.081, 0.215, 0xffbe45);
    oval(
      head,
      0.162 * s,
      0.031,
      owl ? -0.269 : -0.163,
      owl ? 0.094 : 0.056,
      owl ? 0.095 : 0.053,
      0.049,
      0xf79e26,
    );
    oval(
      head,
      0.162 * s,
      0.031,
      owl ? -0.302 : -0.19,
      owl ? 0.051 : 0.039,
      owl ? 0.057 : 0.034,
      0.034,
      0x161423,
    );
    oval(
      head,
      0.153 * s,
      0.05,
      owl ? -0.334 : -0.222,
      0.009,
      0.009,
      0.009,
      0xffffff,
      6,
    );
    const shoulder = group(body, s * 0.189, 0, -0.096),
      wrist = group(shoulder, s * 0.97, 0, -0.067);
    wings.push({ s, shoulder, wrist });
    oval(shoulder, s * 0.51, 0, 0, 0.692, 0.102, 0.278, coat, 16);
    for (let j = 0; j < 8; j++) {
      let x = j * 0.132;
      skin(
        shoulder,
        [
          [-0.18, s * x, 0, 0.089, 0.043, coat],
          [0.19, s * x, 0, 0.118, 0.049, coat],
          [0.48, s * (x + 0.087), 0, 0.122, 0.025, shade],
          [0.639, s * (x + 0.107), 0, 0.083, 0.021, coat],
          [0.71, s * (x + 0.127), 0, 0, 0, tip],
        ],
        8,
      );
      let dx = 1.33 - 0.096 * j;
      skin(
        wrist,
        [
          [-0.22 + j * 0.084, 0, 0, 0.166, 0.058, coat],
          [-0.201 + j * 0.095, s * dx * 0.39, 0, 0.313, 0.063, shade],
          [-0.13 + j * 0.119, s * dx * 0.78, 0, 0.271, 0.041, coat],
          [0.035 + j * 0.117, s * dx * 0.941, 0, 0.136, 0.024, tip],
          [0.16 + j * 0.106, s * dx, 0, 0, 0, tip],
        ],
        9,
      );
    }
  }
  finish();
  actor.tick = (t, moving) => {
    const phase = t * (raven ? 7.2 : 4.9),
      power = 0.12 + 0.88 * Math.pow(0.5 + 0.5 * sin(1.04 * t), 0.61);
    for (const { s, shoulder, wrist } of wings) {
      shoulder.rotation.z = s * (0.136 + 0.61 * sin(phase) * power);
      wrist.rotation.z = s * (-0.124 + 0.52 * sin(phase - 1.44) * power);
      wrist.rotation.y = -s * (0.089 + 0.24 * power * max(0, cos(phase)));
    }
    body.position.y = 0.1 - 0.087 * power * sin(phase);
    head.rotation.y = (moving ? 0.18 : owl ? 1.17 : 0.42) * sin(t * 1.81);
    head.rotation.x = -0.138 + 0.103 * sin(t * 2.27);
  };
  return actor;
}
function meadowMoth(id) {
  const [, , color, size] = fauna[id - 12] || [, , 0xafffff, 1];
  const actor = group(),
    { skin, oval, finish } = wildlifeSkin(),
    wings = [],
    edge = 0x1f1930;
  actor.scale.setScalar(size * 1.4);
  oval(actor, 0, 0, 0, 0.085, 0.088, 0.334, edge);
  oval(actor, 0, 0.022, -0.241, 0.109, 0.108, 0.119, 0x625554);
  for (const s of [-1, 1]) {
    oval(actor, s * 0.073, 0.041, -0.299, 0.053, 0.061, 0.058, edge);
    skin(
      actor,
      [
        [-0.584, s * 0.18, 0.229, 0.005, 0.006, edge],
        [-0.473, s * 0.107, 0.207, 0.009, 0.008, edge],
        [-0.297, s * 0.044, 0.083, 0.009, 0.011, edge],
      ],
      6,
    );
    const wing = group(actor, 0.049 * s, 0.038, 0);
    wings.push(wing);
    // Veins radiate from the thorax towards the outer rim.
    for (let i = 0; i < 13; i++) {
      const angle = -1.12 + i * 0.19,
        r = i < 7 ? 0.773 : 0.548;
      const x = s * r * cos(angle),
        z = r * sin(angle),
        width = r * 0.104;
      const vane = wing;
      skin(
        vane,
        [
          [0, 0, 0, 0.013, 0.012, edge],
          [0.34 * r, 0, 0, width * 0.4, 0.013, color],
          [0.76 * r, 0, 0, width * 0.84, 0.012, color],
          [0.83 * r, 0, 0, width, 0.011, edge],
          [0.884 * r, 0, 0, width, 0.01, i % 2 ? edge : 0xfff8e4],
          [0.941 * r, 0, 0, width, 0.009, edge],
          [r, 0, 0, 0, 0, edge],
        ],
        6,
        false,
        Math.atan2(x, z),
      );
    }
  }
  finish();
  actor.tick = (t) => {
    wings[0].rotation.z = -0.41 - 0.82 * sin(t * 22);
    wings[1].rotation.z = -wings[0].rotation.z;
    actor.rotation.x = 0.12 * cos(t * 11);
  };
  return actor;
}
