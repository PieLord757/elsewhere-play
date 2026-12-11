let outing = null;
const crossingsGlass = [
  ["Dewfall", 1],
  ["The frozen lock", 2],
  ["Kiln mouth", 3],
  ["Coal tram", 3],
  ["Blue hour", 2],
  ["Lantern marsh", 1],
  ["The root bridge", 1],
  ["Chimney road", 3],
  ["Glacier tongue", 2],
  ["Quartz fault", 2],
  ["The foundry", 3],
  ["Floodplain", 1],
  ["Star nursery", 4],
  ["The last winter", 2],
  ["Daybreak", 1],
];
const courseNames = [
  "Observatory",
  "Rain garden",
  "Glass winter",
  "Ember city",
  "Star nursery",
];
const glassLetters = [
  "Grandfather taught me to blow glass with a straw and a bowl of soapy water.",
  "In winter we pressed the bubbles against the window. Some lasted until breakfast.",
  "The year I turned eight, he put a door in one.",
  "We had to keep the stove lit. The walls were only a breath thick.",
  "A boy tapped on the other side of the ice. I tapped back.",
  "He said their nights grew longer every time we turned down the lamp.",
  "I planted a plum stone beside his house. By supper it was a forest.",
  "Grandfather measured the rings. A minute here cost them a year.",
  "The boy had grown old before I could ask his name.",
  "I begged Grandfather to crack the glass. He asked what they would breathe.",
  "He built a furnace inside the city. They sent back a drawing of the sun.",
  "There was a little empty chair beside it, just my size.",
  "I know where he went now. Someone had to hold the sky up.",
  "I found the straw in his coat. There was still a bubble on the end.",
  "I opened my hand. Inside the bubble, a girl and her grandfather were making a door.",
];
function glassNotes() {
  const towns = Object.values(book.boroughs || {}).reduce((s, v) => s + v, 0);
  return (
    "<h3>The mirror sea</h3><p>" +
    towns +
    " of 45 neighborhoods saved. Rescue one to earn a material. Gold increases towing speed. Blue delays the tide beast after a strike. Each bonus stacks five times. Stay for the rest or return through the atlas. Press R to return to the nearest keeper.</p>" +
    glassLetters
      .map((v, i) =>
        book.boroughs?.[i] >= 2 || book.prisms?.[i] ? "<p>" + v + "</p>" : "",
      )
      .join("")
  );
}
function courseList() {
  const list = document.createElement("div");
  list.id = "courseList";
  list.innerHTML =
    "<h3>Town atlas</h3><p>Visit a town to save more families. Follow the story portal to earn a material.</p>";
  crossingsGlass.forEach(([title, w], i) => {
    const b = document.createElement("button");
    b.innerHTML =
      "<span>" +
      title +
      "</span><small>" +
      courseNames[w] +
      "   " +
      (book.boroughs?.[i] || 0) +
      " of 3</small>";
    b.onclick = () => {
      if (film || outing) return;
      $("#book").hidden = true;
      floatCity(w, i, null);
    };
    list.append(b);
  });
  $("#entries").append(list);
}
// Suspend the parent scene without changing its player, time line or controls.
function away(title, chapter, fog) {
  stopLook();
  const hidden = scene.children.filter(
    (a) => a.visible && a !== sky && !a.isLight,
  );
  hidden.forEach((a) => (a.visible = false));
  const old = {
    fog: scene.fog,
    up: cam.up.clone(),
    pos: cam.position.clone(),
    q: cam.quaternion.clone(),
    yaw,
    pitch,
    h: $("h1").textContent,
    ch: $("#chapter").textContent,
    light: sun.position.clone(),
    target: sun.target.position.clone(),
  };
  yaw = pitch = 0;
  cam.up.set(0, 1, 0);
  scene.fog = fog;
  const root = group();
  $("h1").textContent = title;
  $("#chapter").textContent = chapter;
  document.body.classList.add("rolling");
  $("#rollHUD").hidden = false;
  $("#leapGlass").onclick = () => outing?.use();
  $("#resizeGlass").onclick = () => outing?.change();
  $("#quitGlass").onclick = () => outing?.leave(false);
  function close() {
    document.body.classList.remove("rolling");
    $("#rollHUD").hidden = true;
    hidden.forEach((a) => (a.visible = true));
    const shared = new Set([
      ball,
      round,
      rod,
      cone,
      cube,
      ...Object.values(mats),
    ]);
    root.traverse((a) => {
      if (a.geometry && !shared.has(a.geometry)) a.geometry.dispose();
      if (a.material && !shared.has(a.material)) a.material.dispose();
      if (a.isInstancedMesh) a.dispose();
    });
    scene.remove(root);
    scene.fog = old.fog;
    cam.up.copy(old.up);
    cam.position.copy(old.pos);
    cam.quaternion.copy(old.q);
    sun.position.copy(old.light);
    sun.target.position.copy(old.target);
    sun.target.updateMatrixWorld();
    yaw = old.yaw;
    pitch = old.pitch;
    $("h1").textContent = old.h;
    $("#chapter").textContent = old.ch;
    outing = null;
    joy = [0, 0];
    Object.keys(keys).forEach((k) => (keys[k] = false));
  }
  return { root, close };
}
function outingHUD(text, status, q, space, back) {
  goal(text);
  info(status);
  for (const [sel, value] of [
    ["#rollStats", ""],
    ["#resizeGlass", q],
    ["#leapGlass", space],
    ["#quitGlass", back],
  ]) {
    const el = $(sel);
    if (el.textContent !== value) el.textContent = value;
  }
}
function direction(from, to) {
  let dx = to.x - from.x,
    dz = to.z - from.z;
  return (
    ["↑", "↗", "→", "↘", "↓", "↙", "←", "↖"][
      (Math.round((Math.atan2(dx, -dz) * 4) / PI) + 8) % 8
    ] +
    " " +
    Math.round(Math.hypot(dx, dz)) +
    " m"
  );
}
function floatCity(world, id, win) {
  const [title, w] = crossingsGlass[id];
  if (world !== w) throw Error("Town mismatch");
  const sea = [0, 0x126361, 0x34567d, 0x702e39, 0x211445][w],
    rim = [0, 0x7ce2af, 0xc7f3ff, 0xffb35c, 0xba94ff][w];
  const { root, close } = away(
    title,
    courseNames[w],
    new T.FogExp2([0, 0xadcfbd, 0xabcced, 0xd08467, 0x584b93][w], 0.012),
  );
  const rand = seeded(620 + id),
    player = ranger(),
    pos = V(0, 0, 7),
    vel = V();
  root.add(player);
  const results = ((book.harbors ??= {})[id] ??= {});
  book.boroughs ??= {};
  let active = null,
    giant = false,
    scale = 1,
    nearest = null,
    timeHere = 0,
    earned = !!book.boroughs[id],
    storm = 0;
  const benefit = (side) =>
    min(
      5,
      Object.values(book.harbors)
        .flatMap(Object.values)
        .filter((s) => s === side).length,
    );
  const water = box(root, sea, 0, -1.29, 0, 370, 1.9, 370);
  water.castShadow = false;
  let hills = [],
    spires = [],
    ripples = [];
  for (let i = 0; i < 180; i++) {
    let a = rand(tau),
      r = 60 + rand(90),
      x = r * cos(a),
      z = r * sin(a),
      h = 6 + rand(41),
      s = 3 + rand(10);
    hills.push([x, h * 0.34 - 4, z, s, h, s, sea, 0, a]);
    spires.push([x, h * 0.83 - 4, z, s * 0.78, h * 0.26, s * 0.78, rim, 0, a]);
  }
  for (let i = 0; i < 1100; i++)
    ripples.push([
      rand(136) - 68,
      -0.29,
      rand(136) - 68,
      0.26 + rand(1.7),
      0.017,
      0.054,
      i % 4 ? rim : 0xffdfa6,
    ]);
  batch(root, rod, hills, false);
  batch(root, cone, spires, false);
  const glitter = batch(root, cube, ripples, false, new T.MeshBasicMaterial());
  const docks = [V(-25, 0, 21), V(25, 0, 21)];
  const gold = 0xffce54,
    blue = 0x7aceff;
  docks.forEach((v, i) => {
    const c = i ? blue : gold;
    for (let j = 0; j < 3; j++)
      ring(root, v.x, 0.05 + j * 0.12, v.z, 6 + j * 0.43, c).rotation.x =
        PI / 2;
    for (let s of [-1, 1]) {
      mesh(root, rod, 0x6d493e, v.x + s * 6, 2, v.z, 0.27, 5, 0.27);
      mesh(root, round, c, v.x + s * 6, 5, v.z, 0.6, 1, 0.6, true);
    }
  });
  const residents = [
    "Pip",
    "Orla",
    "Jun",
    "Ada",
    "Sol",
    "Kit",
    "Bram",
    "Anya",
    "Lu",
    "Mira",
    "Tom",
    "Bea",
    "Finn",
    "Noor",
    "Joe",
    "Maz",
    "Val",
    "Fleur",
    "Ari",
    "Basil",
    "Lin",
    "Ola",
    "Fern",
    "Iris",
    "Jo",
    "Tao",
    "Mel",
    "Ava",
    "Ruth",
    "Elio",
    "Lena",
    "Nik",
    "Suri",
    "Ben",
    "Dil",
    "Wren",
    "Xia",
    "Cal",
    "Etta",
    "Jin",
    "Asha",
    "Sage",
    "Yara",
    "Gus",
    "Oren",
  ];
  const names = residents.slice(id * 3, id * 3 + 3);
  const streets = [
    [
      "Our children need bread. Take the mill to gold.",
      "Blue has the last safe place for my maps.",
      "My family lives on both shores. You decide.",
    ],
    [
      "My brother is frozen in the grain store. The gold furnaces could thaw him.",
      "Keep our winter songs safe in the blue library.",
      "The lake froze over while I was fishing. Is home still there?",
    ],
    [
      "Gold can turn our last coal into heat for hundreds.",
      "My ledger lists every miner still below. Blue can send help.",
      "We lost the kiln. All I have left is its key.",
    ],
    [
      "The little suns need flour to burn. Gold has enough.",
      "That blue beacon is my mother's handwriting.",
      "We keep finding tiny copies of our own town inside the stars.",
    ],
  ];
  const dangerZones = seq(2 + iLevel(), (i) => {
    const x = (i % 2 ? 1 : -1) * (10 + Math.floor(i / 2) * 7),
      z = 6 + Math.floor(i / 2) * 7;
    const a = group(root, x, 0, z);
    const ringColor = [0, 0x61ddd1, 0xabdbff, 0xff7135, 0xdd89ff][w];
    for (let j = 0; j < 3; j++) {
      const line = ring(a, 0, 0.12 + j * 0.11, 0, 3.9 - j, ringColor);
      line.rotation.x = PI / 2;
    }
    const core = mesh(
      a,
      w === 2 ? cone : round,
      w === 2 ? 0xbfeaff : ringColor,
      0,
      0.18,
      0,
      1.8,
      0.46,
      1.8,
      w !== 2,
    );
    return { a, core, i };
  });
  function iLevel() {
    return Math.floor(id / 5);
  }
  const weather = [
    null,
    "Currents pull sideways.",
    "Ice carries your momentum.",
    "Avoid the fire vents.",
    "Gravity wells bend your path.",
  ][w];

  const islands = seq(3, (i) => {
    const node = group(root),
      origin = V(
        i === 0 ? 0 : i === 1 ? -23 : 23,
        0,
        i === 0 ? -5 : -14 - rand(15),
      );
    node.position.copy(origin);
    mesh(node, rod, 0x784432, 0, -0.88, 0, 6.4, 1.56, 6.4);
    mesh(node, rod, rim, 0, -0.09, 0, 6.5, 0.18, 6.5);
    const windows = [],
      walls = [],
      roofs = [];
    for (let j = 0; j < 8; j++) {
      let a = -2.18 + j * 0.614,
        x = 4.6 * sin(a),
        z = -4.6 * cos(a),
        h = 1.9 + rand(4.5);
      walls.push([
        x,
        h / 2,
        z,
        1.83,
        h,
        1.76,
        j % 2 ? 0xffedd3 : 0xb78861,
        0,
        -a,
      ]);
      roofs.push([
        x,
        h + 0.87,
        z,
        1.8,
        2,
        1.8,
        [0x932c33, 0x163c50, 0xe27c33][i],
        0,
        a,
      ]);
      for (let k = 1; k < h; k += 1.34)
        windows.push([
          x - 0.91 * sin(a),
          k,
          z + 0.91 * cos(a),
          0.53,
          0.68,
          0.13,
          0xffc459,
          0,
          -a,
        ]);
    }
    batch(node, cube, walls);
    batch(node, cone, roofs);
    batch(node, cube, windows, false, new T.MeshBasicMaterial());
    const garden = [],
      bark = [];
    for (let k = 0; k < 6; k++) {
      const x = (k % 2 ? 1 : -1) * (1.7 + rand(1.6)),
        z = 2 + rand(1.5);
      bark.push([x, 0.72, z, 0.13, 1.5, 0.13, 0x674131]);
      garden.push([
        x,
        1.8,
        z,
        0.76,
        world === 2 ? 2.1 : 1.08,
        0.76,
        [0, 0x329665, 0xe9ffff, 0x583848, 0xa159bc][world],
      ]);
    }
    batch(node, rod, bark);
    batch(node, world === 1 ? round : cone, garden);
    const npc = ranger(true);
    node.add(npc);
    npc.position.set(0, 0, 2);
    npc.rotation.y = PI;
    const lamp = gem(node, 0, 3.7, 2, gold);
    const blade = group(node, 0, 6.1, -2);
    mesh(node, rod, 0x784432, 0, 3, -2.2, 0.28, 6, 0.28);
    for (let a = 0; a < 4; a++) {
      const b = group(blade);
      b.rotation.z = (a * PI) / 2;
      box(b, 0xffe8ba, 0.22, 1.43, 0, 0.58, 2.64, 0.11);
    }
    const safe = results[i] !== undefined;
    if (safe) node.position.copy(docks[results[i]]).add(V((i - 1) * 14, 0, 17));
    return { node, npc, lamp, origin, blade, i, safe, talked: false };
  });
  const tow = box(root, gold, 0, 0, 0, 0.14, 0.14, 1, true);
  const whale = group(root);
  mesh(whale, round, 0x28233b, 0, 0.6, 0, 1.8, 1.5, 4);
  for (let s of [-1, 1]) {
    mesh(whale, round, 0xff583a, s * 0.88, 1, -2.89, 0.22, 0.17, 0.19, true);
    mesh(whale, round, 0x3b3357, s * 2, 0.5, 0.3, 2.1, 0.24, 1);
  }
  mesh(whale, cone, 0x322141, 0, 2, 0.3, 0.7, 2, 0.9);
  const wave = ring(whale, 0, 0.16, 0, 4.5, 0xff6243);
  wave.rotation.x = PI / 2;
  const path = seq(11, () =>
    mesh(root, ball, gold, 0, 0.3, 0, 0.14, 0.18, 0.42, true),
  );
  function change() {
    if (active) {
      active = null;
      tell("Tow released.");
    }
    giant = !giant;
    note(giant ? 8 : 28);
  }
  function use() {
    if (active) {
      active = null;
      return;
    }
    if (!nearest || nearest.node.position.distanceTo(pos) > 9)
      return tell("Go closer to the waving keeper.");
    if (!giant) {
      nearest.talked = true;
      note(26);
      tell(names[nearest.i] + "   " + streets[world - 1][nearest.i]);
    } else if (nearest.talked) {
      active = nearest;
      note(11);
    } else tell("Shrink and speak to the keeper first.");
  }
  function leave(done, discard) {
    close();
    if (earned && !discard && win) win();
  }
  function retry() {
    if (nearest) pos.copy(nearest.node.position).add(V(0, 0, 5));
    vel.set(0, 0, 0);
    active = null;
    giant = false;
  }
  function update(dt) {
    timeHere += dt;
    storm = max(0, storm - dt);
    const t = timeHere,
      v = inputs().applyAxisAngle(V(0, 1, 0), -yaw);
    scale = mix(scale, giant ? 3.6 : 1, 1 - exp(-6 * dt));
    player.scale.setScalar(scale);
    vel.lerp(
      v.multiplyScalar(active ? 7 + benefit(0) : giant ? 17 : 10),
      1 - exp(-dt * (w === 2 ? 2.4 : 10)),
    );
    let hazard = "";
    for (const { a, core, i } of dangerZones) {
      const f = 0.5 + 0.5 * sin(2.36 * t + i);
      a.rotation.y = t;
      core.scale.y = w === 3 ? 0.15 + 3 * f : w === 2 ? 1.5 : 0.5 + 0.33 * f;
      const delta = pos.clone().sub(a.position);
      if (delta.length() > 4.2) continue;
      hazard = weather;
      if (w === 1) vel.x += dt * (i % 2 ? -1 : 1) * 32;
      if (w === 2) vel.addScaledVector(delta.normalize(), dt * 6);
      if (w === 3 && f > 0.65) vel.addScaledVector(delta.normalize(), dt * 67);
      if (w === 4) vel.addScaledVector(delta.normalize(), -dt * 46);
    }
    if (active && w === 4) vel.x += dt * 22 * sin(t);
    pos.addScaledVector(vel, dt);
    pos.x = clamp(pos.x, -48, 48);
    pos.z = clamp(pos.z, -48, 48);
    player.position.copy(pos);
    player.tick(t, vel.length() > 1);
    if (vel.length() > 1) player.rotation.y = Math.atan2(-vel.x, -vel.z);
    glitter.position.x = sin(t * 0.72);
    whale.position.set(
      35 * sin(t * 0.52 + id),
      0.23 * sin(t * 3),
      8 + 6 * cos(t * 0.79),
    );
    whale.rotation.y = Math.atan2(
      -17 * cos(t * 0.52 + id),
      4.74 * sin(t * 0.79),
    );
    whale.visible = !storm;
    nearest = null;
    for (const a of islands) {
      a.blade.rotation.z += dt * (a.safe ? 2 : 0.55);
      a.npc.tick(t, false);
      a.npc.wave(t, !a.safe);
      a.lamp.visible = !a.safe && !a.talked;
      a.node.position.y = 0.09 * sin(t * 2 + a.i);
      if (a.safe) continue;
      if (
        !nearest ||
        pos.distanceTo(a.node.position) < pos.distanceTo(nearest.node.position)
      )
        nearest = a;
      if (!a.talked && a.i !== 0)
        a.node.position.x = a.origin.x + sin(t * 0.47 + a.i) * 4;
    }
    if (active) {
      const q = active.node.position;
      const rope = pos.clone().sub(q).setY(0);
      if (rope.length() > 7)
        q.addScaledVector(
          rope.normalize(),
          (q.distanceTo(pos) - 7) * (1 - exp(-dt * 5)),
        );
      if (!storm && q.distanceTo(whale.position) < 4.5) {
        storm = 4 + benefit(1);
        active = null;
        vel.multiplyScalar(-0.6);
        tell("The tide beast cut the line. Press Space to retie it.");
      } else {
        const side = docks.findIndex((v) => v.distanceTo(q) < 6.5);
        if (side >= 0) {
          const a = active;
          a.safe = true;
          active = null;
          results[a.i] = side;
          book.boroughs[id] = Object.keys(results).length;
          earned = true;
          save();
          note(28);
          q.copy(docks[side]).add(V((a.i - 1) * 14, 0, 17));
          shot(
            names[a.i],
            book.boroughs[id] === 2
              ? glassLetters[id]
              : side
                ? "The library opens. Our maps still show the path to your grandfather."
                : "The mill turns. Tonight every family gets a warm loaf.",
            q.clone().add(V(0, 3, 0)),
            4,
            14,
          );
        }
      }
    }
    tow.visible = !!active;
    if (active) {
      const target = active.node.position.clone().add(V(0, 2, 0));
      tow.position.copy(pos).setY(4).lerp(target, 0.5);
      tow.lookAt(target);
      tow.scale.z = 2 * tow.position.distanceTo(target);
    }
    nearest =
      active ||
      islands
        .filter((a) => !a.safe)
        .sort(
          (a, b) =>
            pos.distanceTo(a.node.position) - pos.distanceTo(b.node.position),
        )[0];
    const dest = active ? docks[pos.x > 0 ? 1 : 0] : nearest?.node.position;
    path.forEach((a, i) => {
      a.visible = !!dest;
      if (dest) {
        a.position.lerpVectors(pos, dest, (i + 1) / 12);
        a.position.y = 0.38 + 0.14 * sin(t * 5 - i);
        a.lookAt(dest);
      }
    });
    const near = dest && dest.distanceTo(pos) < 9;
    const task = active
      ? hazard ||
        "Tow past gold for food or blue for books. Avoid the red wake."
      : !nearest
        ? "The town is safe. Return to the observatory."
        : nearest.talked
          ? giant
            ? "Press Space near the island to tow it."
            : "Grow into a giant with Q."
          : giant
            ? "Shrink to speak with " + names[nearest.i] + "."
            : near
              ? "Press Space to talk to " + names[nearest.i] + "."
              : "Walk with WASD toward " + names[nearest.i] + ".";
    outingHUD(
      task,
      (dest ? direction(pos, dest) + "     " : "") +
        (book.boroughs[id] || 0) +
        " of 3 safe",
      giant ? "Shrink" : "Grow",
      active ? "Release" : giant ? "Tow" : "Talk",
      earned && win ? "Take material" : "Return",
    );
    const back = 13 + scale * 4.2;
    cam.position.set(pos.x, back * 0.86, pos.z + back * 0.77);
    cam.lookAt(pos.x, scale, pos.z - 2);
    sun.target.position.copy(pos);
    sun.target.updateMatrixWorld();
    sun.position.copy(pos).add(V(25, 40, 16));
  }
  outing = {
    use,
    change,
    retry,
    update,
    leave,
    pos,
    islands,
    docks,
    get active() {
      return active;
    },
    get nearest() {
      return nearest;
    },
    get earned() {
      return earned;
    },
    get giant() {
      return giant;
    },
  };

  update(0);
}
