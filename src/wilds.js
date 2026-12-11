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
