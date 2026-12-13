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
    passage = book.meridian === 4,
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
    finishSurface(
      batch(node, cube, walls),
      w === 3 ? "limestone" : "plaster",
      1,
      2,
    );
    finishSurface(batch(node, cone, roofs), "slate", 2, 1);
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
  // The clock's ship sails ahead of the tow and vanishes after its intervention.
  const pilot = passage ? group(root) : null;
  let farewell = 0;
  if (pilot) {
    const hull = new T.CylinderGeometry(1.25, 0.69, 0.59, 10);
    finishSurface(
      mesh(pilot, hull, 0x294550, 0, 0.02, 0, 0.56, 1, 1.22),
      "wood",
    );
    mesh(pilot, rod, 0xffc97b, 0, 0.29, 0, 0.68, 0.12, 1.51, true);
    mesh(pilot, rod, 0x7e4f35, 0, 1.57, 0, 0.072, 2.47, 0.072);
    const sheet = new T.BufferGeometry();
    sheet.setAttribute(
      "position",
      new T.Float32BufferAttribute(
        [
          0.01, 2.7, 0, 0.01, 0.63, 0, 1.39, 0.63, 0.36, -0.04, 2.34, 0, -1.02,
          0.62, 0.25, -0.04, 0.62, 0,
        ],
        3,
      ),
    );
    mesh(
      pilot,
      sheet,
      new T.MeshBasicMaterial({ color: 0xffebac, side: T.DoubleSide }),
    );
    mesh(pilot, round, 0x85fdff, 0, 2.77, 0, 0.17, 0.17, 0.17, true);
    annulus(pilot, 1.86, -0.24, 0.044, 0x98e8ff);
  }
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
    if (pilot) {
      farewell = max(0, farewell - dt);
      pilot.visible = passage || farewell > 0;
      if (passage) {
        pilot.position.set(
          pos.x + 3.55 * cos(0.65 * t),
          0.02 + 0.11 * sin(t * 2.2),
          pos.z + 3.55 * sin(0.65 * t),
        );
        pilot.rotation.y = PI - 0.65 * t;
        pilot.rotation.z = 0.09 * sin(2.15 * t);
      } else if (farewell > 0) {
        pilot.position.y += dt * 5;
        pilot.scale.setScalar(farewell);
      }
    }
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
        if (passage) {
          passage = false;
          farewell = 1;
          note(31);
          tell("The little boat turned the beast aside. The line holds.");
        } else {
          active = null;
          vel.multiplyScalar(-0.6);
          tell("The tide beast cut the line. Press Space to retie it.");
        }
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

// The mechanism is built in the station clock's local XY plane. The timetable
// owns the moving hand, the carrier rings own the planets, and the recovered
// ship chart has priority over them both.
function grandOrrery(face) {
  const brass = 0xb67934,
    edge = 0xffcf79,
    blued = 0x1e3440,
    copper = 0x91462a;
  const frame = [],
    ivory = [],
    bolts = [],
    cogs = [],
    axes = [];
  const turned = (rows, tint, segments = 96) => {
    const shape = new T.LatheGeometry(
      rows.map(([r, z]) => new T.Vector2(r, z)),
      segments,
    );
    const obj = mesh(
      face,
      shape,
      new T.MeshStandardMaterial({
        color: tint,
        metalness: 0.48,
        roughness: 0.33,
        side: T.DoubleSide,
      }),
    );
    obj.rotation.x = PI / 2;
    obj.castShadow = false;
    finishSurface(obj, "bronze", 11, 1);
    return obj;
  };
  // Flared bell housing, rolled outer lip, front bezel and recessed gasket.
  turned(
    [
      [3.67, -0.75],
      [4.11, -0.75],
      [4.14, -0.67],
      [4.25, -0.62],
      [4.29, -0.51],
      [4.29, -0.34],
      [4.22, -0.29],
      [4.25, -0.23],
      [4.14, -0.18],
      [4.12, -0.01],
      [4.08, 0.04],
      [4.02, 0.04],
      [4, 0.1],
      [3.91, 0.1],
      [3.89, 0.05],
      [3.74, 0.11],
      [3.62, 0.11],
      [3.6, 0.06],
      [3.6, -0.2],
    ],
    0xe8b370,
  );
  turned(
    [
      [3.65, 0.105],
      [3.79, 0.14],
      [3.82, 0.115],
      [3.98, 0.126],
      [4, 0.106],
    ],
    blued,
  );
  turned(
    [
      [2.95, -0.15],
      [2.99, 0.018],
      [3.04, 0.066],
      [3.105, 0.066],
      [3.17, -0.1],
    ],
    edge,
  );
  // Lapis enamel. Baked radial graduations and twelve engraved solar houses
  // allow inspection at arm's length without instancing thousands of letters.
  const enamel = document.createElement("canvas");
  enamel.width = enamel.height = 1024;
  const ctx = enamel.getContext("2d");
  ctx.translate(512, 512);
  const lapis = ctx.createRadialGradient(-130, -160, 20, 0, 0, 512);
  lapis.addColorStop(0, "#24798a");
  lapis.addColorStop(0.7, "#0d3048");
  lapis.addColorStop(1, "#04131e");
  ctx.fillStyle = lapis;
  ctx.fillRect(-512, -512, 1024, 1024);
  ctx.strokeStyle = "#dcaf68";
  for (const r of [
    116, 122, 175, 205, 255, 321, 326, 408, 414, 469, 481, 493,
  ]) {
    ctx.lineWidth = r === 408 ? 3 : 1.3;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, tau);
    ctx.stroke();
  }
  ctx.save();
  for (let j = 0; j < 360; j++) {
    ctx.rotate(tau / 360);
    ctx.fillStyle = j % 15 ? "#bd9770" : "#fff1bc";
    ctx.fillRect(-1, -406, 2, j % 15 ? (j % 5 ? 7 : 13) : 23);
    if (j % 30 === 0) {
      ctx.beginPath();
      ctx.moveTo(0, -325);
      ctx.lineTo(14, -358);
      ctx.lineTo(0, -376);
      ctx.lineTo(-14, -358);
      ctx.closePath();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-7, -331);
      ctx.quadraticCurveTo(-60, -389, -98, -366);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(7, -331);
      ctx.quadraticCurveTo(60, -389, 98, -366);
      ctx.stroke();
    }
  }
  ctx.restore();
  const texture = new T.CanvasTexture(enamel);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  const dial = mesh(
    face,
    new T.CircleGeometry(3.63, 112),
    new T.MeshBasicMaterial({ map: texture }),
    0,
    0,
    -0.12,
  );
  dial.castShadow = false;
  dial.material.addEventListener("dispose", () => texture.dispose());
  // Counter-rotating trains. Tooth pitch is constant. The small gears make
  // exactly two revolutions for each revolution of the main wheel.
  function gear(x, y, z, n, speed, phase) {
    const g = group(face, x, y, z),
      r = n * 0.03125,
      parts = [];
    for (let j = 0; j < n; j++) {
      const a = (j * tau) / n;
      for (const [rad, w, h, d, tint, offset] of [
        [r - 0.12, 0.21, 0.21, 0.15, brass, 0],
        [r + 0.02, 0.092, 0.14, 0.13, edge, 0],
        [r - 0.2, 0.2, 0.04, 0.05, copper, 0.091],
      ])
        parts.push([
          sin(a) * rad,
          cos(a) * rad,
          offset,
          w,
          h,
          d,
          tint,
          0,
          0,
          -a,
        ]);
    }
    for (let j = 0; j < 6; j++) {
      const a = (j * tau) / 6;
      for (const s of [-1, 1]) {
        const rx = s * 0.065,
          ry = (r - 0.06) * 0.5;
        parts.push([
          rx * cos(a) + ry * sin(a),
          ry * cos(a) - rx * sin(a),
          0,
          0.06,
          r - 0.2,
          0.095,
          brass,
          0,
          0,
          -a + s * 0.085,
        ]);
      }
    }
    const teeth = batch(
      g,
      cube,
      parts,
      false,
      new T.MeshStandardMaterial({ metalness: 0.32, roughness: 0.42 }),
    );
    finishSurface(teeth, "bronze");
    axes.push(
      [x, y, z, 0.26, 0.45, 0.26, brass, PI / 2],
      [x, y, z + 0.245, 0.16, 0.058, 0.16, blued, PI / 2],
    );
    bolts.push([x, y, z + 0.29, 0.085, 0.085, 0.04, edge]);
    cogs.push({ g, speed, phase });
  }
  for (const s of [-1, 1]) {
    const x = s * 5.79;
    gear(x, 1.55, -0.48, 48, 0.113 * s, 0);
    gear(x, 3.8, -0.48, 24, -0.226 * s, PI / 24);
    const pier = s * 7.73;
    // The pier supports both gear shafts and the outer race. A ribbed shaft
    // carries the gallery rail. A keystone locks the two braces to the wheel.
    frame.push(
      [pier, -1.03, -0.84, 0.63, 12.5, 0.8, blued],
      [s * 5.97, 1.55, -0.83, 3.52, 0.23, 0.19, copper],
      [s * 6.78, 3.8, -0.83, 2.35, 0.18, 0.19, brass],
      [s * 4.74, 3.13, -0.83, 3.56, 0.23, 0.2, brass, 0, 0, s * 0.49],
      [s * 6.06, 4.86, -0.87, 3.53, 0.17, 0.6, blued],
      [s * 3.16, 4.46, -0.86, 6.2, 0.16, 0.23, brass, 0, 0, s * 0.13],
    );
    for (const h of [-6.94, -6.47, -2.04, 1.55, 3.8, 4.7, 5.03]) {
      frame.push(
        [pier, h, -0.83, 0.91, 0.21, 0.98, brass],
        [pier, h + 0.154, -0.83, 0.77, 0.08, 0.91, copper],
      );
      bolts.push([pier, h, -0.27, 0.092, 0.092, 0.067, edge]);
    }
    for (let j = -2; j <= 2; j++)
      axes.push([pier + j * 0.114, -1, -0.414, 0.036, 11.9, 0.036, brass]);
    for (let j = 0; j < 15; j++) {
      const a = (j * PI) / 28;
      frame.push([
        s * (4.3 + 3.39 * sin(a)),
        1.43 + 3.35 * cos(a),
        -0.9,
        0.39,
        0.095,
        0.18,
        edge,
        0,
        0,
        -s * a,
      ]);
    }
    for (let j = 0; j < 7; j++)
      ivory.push([
        s * (4.78 + 0.39 * j),
        4.86,
        -0.549,
        0.23,
        0.05,
        0.023,
        0xffc064,
      ]);
  }
  for (let j = 0; j < 144; j++) {
    const a = (tau * j) / 144;
    const major = j % 12 === 0;
    frame.push([
      4.22 * sin(a),
      4.22 * cos(a),
      -0.09,
      0.096,
      0.25,
      0.14,
      copper,
      0,
      0,
      -a,
    ]);
    if (j % 3 === 0)
      bolts.push([
        3.87 * sin(a),
        3.87 * cos(a),
        0.152,
        0.063,
        0.063,
        0.045,
        edge,
      ]);
    if (major)
      ivory.push([
        3.87 * sin(a),
        3.87 * cos(a),
        0.196,
        0.13,
        0.13,
        0.083,
        edge,
        0,
        0,
        -a + PI / 4,
      ]);
  }
  finishSurface(batch(face, cube, frame, false), "bronze");
  finishSurface(batch(face, rod, axes, false), "bronze");
  batch(face, round, bolts, false, new T.MeshBasicMaterial());
  batch(face, cube, ivory, false, new T.MeshBasicMaterial());
  const machine = group(face);
  const carriers = [];
  for (const [j, r] of [1.33, 1.94, 2.61].entries()) {
    const pivot = group(machine, 0, 0, 0.19 + j * 0.16);
    const angle = [-0.33, 0.45, -0.12][j];
    pivot.rotation.z = angle;
    const wheel = group(pivot);
    const track = mesh(pivot, new T.TorusGeometry(r, 0.026, 5, 96), edge);
    track.castShadow = false;
    const tint = [0x56c4ff, 0xff8956, 0x8adfcb][j];
    const balance = box(wheel, copper, r * 0.35, 0, 0, 1.3 * r, 0.06, 0.04);
    balance.castShadow = false;
    const planet = mesh(
      wheel,
      new T.SphereGeometry(0.146 + j * 0.038, 26, 16),
      new T.MeshStandardMaterial({
        color: tint,
        roughness: 0.3,
        emissive: tint,
        emissiveIntensity: 0.46,
      }),
      r,
      0,
      0,
    );
    planet.castShadow = false;
    mesh(
      wheel,
      round,
      edge,
      -r * 0.26,
      0,
      0,
      0.105,
      0.105,
      0.048,
      true,
    ).castShadow = false;
    if (j === 2)
      mesh(
        wheel,
        new T.TorusGeometry(0.31, 0.037, 6, 48),
        edge,
        r,
        0,
        0,
      ).rotation.x = 1.14;
    carriers.push(wheel);
  }
  return (t, complete) => {
    machine.visible = !complete;
    for (const { g, speed, phase } of cogs) g.rotation.z = speed * t + phase;
    for (let i = 0; i < 3; i++)
      carriers[i].rotation.z =
        t * [0.43, -0.274, 0.163][i] + [0.42, 1.65, 2.35][i];
  };
}

// Grandfather's reading room. All permanent fittings share a small set of batches.
// This generator is independent of the world and rescue seeds.
function meridianWorkshop(rooms) {
  const room = rooms[0],
    archive = group(room),
    rand = seeded(21731);
  const timber = [],
    metal = [],
    rivets = [],
    books = [],
    panes = [],
    glass = [],
    brights = [],
    oak = 0x693728,
    ink = 0x1a2936,
    gilt = 0xc28545,
    patina = 0x246267;
  const paint = (obj, s, n = 1, v = 1) => finishSurface(obj, s, n, v);
  const brass = () =>
    new T.MeshStandardMaterial({ metalness: 0.43, roughness: 0.33 });
  const luminous = () => new T.MeshBasicMaterial();
  const profiles = [
    0x70403b, 0x3d5460, 0x985137, 0x575740, 0x206467, 0x5d3546, 0x986f50,
  ];
  const low = isSoftware;
  // The inner edge is outside the walkable disk. Leave tall sections of glass
  // between the stacks facing sunrise, so direct sunlight reaches the instruments.
  for (let j = 0; j < 24; j++) {
    const a = ((j + 0.5) * tau) / 24,
      x = sin(a),
      z = cos(a);
    const put = (list, u, y, r, w, h, d, c, tilt = 0) =>
      list.push([r * x + u * z, y, r * z - u * x, w, h, d, c, 0, a, tilt]);
    const shelf = j % 4 < 2 || z < -0.89;
    put(timber, 0, 0.61, 15.7, 4.22, 1.29, 0.74, oak);
    for (const y of [0.15, 1.24, 5.31, 9.31, 12.83]) {
      put(timber, 0, y, 15.77, 4.26, 0.29, 0.88, 0x502d27);
      put(metal, 0, y + 0.12, 15.31, 4.08, 0.05, 0.1, gilt);
    }
    if (shelf) {
      put(timber, 0, 5.06, 16.04, 4, 7.71, 0.26, 0x231725);
      for (let k = 0; k < 10; k++) {
        let y = 1.39 + k * 0.77;
        put(timber, 0, y, 15.75, 3.87, 0.088, 0.68, oak);
        if (low && k % 3) continue;
        for (let u = -1.77; u < 1.63; ) {
          let w = 0.1 + rand(0.17),
            h = 0.35 + rand(0.34);
          if (rand() < 0.14) {
            u += 0.2;
            continue;
          }
          const r = 15.49 + rand(0.14);
          put(
            books,
            u + w * 0.5,
            y + 0.05 + h * 0.5,
            r,
            w - 0.012,
            h,
            0.36,
            profiles[Math.floor(rand(profiles.length))],
          );
          if (!low && rand() < 0.64)
            put(
              metal,
              u + w * 0.5,
              y + 0.09 + h * 0.64,
              r - 0.182,
              w * 0.83,
              0.035,
              0.011,
              gilt,
            );
          u += w;
        }
      }
    } else {
      for (let s = -2; s <= 2; s++)
        put(metal, s * 0.64, 5.36, 15.99, 0.053, 8, 0.053, patina);
      for (let y = 2.2; y <= 8.4; y += 1.04)
        put(metal, 0, y, 15.96, 4.07, 0.042, 0.057, patina);
      for (let s of [-1, 1])
        put(glass, s * 1.62, 5.26, 16.04, 0.6, 7.8, 0.03, 0x577292);
    }
    for (let s of [-1, 1]) {
      put(timber, s * 1.96, 6.4, 15.16, 0.23, 12.8, 0.27, 0x36252b);
      for (const y of [0.29, 3.9, 8, 12.41]) {
        put(metal, s * 1.96, y, 15.16, 0.33, 0.34, 0.39, gilt);
        put(rivets, s * 1.96, y, 14.94, 0.08, 0.08, 0.08, 0xffde8f);
      }
      put(metal, s * 1.26, 11.21, 15.39, 0.09, 3.21, 0.084, gilt, -s * 0.45);
      put(
        glass,
        s * 1.7,
        11,
        15.55,
        0.37,
        3.13,
        0.05,
        s > 0 ? 0xdb9752 : 0x377684,
      );
    }
    if (low) continue;
    for (let k = 0; k < 11; k++) {
      let u = (k - 5) * 0.356;
      put(
        metal,
        u,
        12.39 - 0.4 * u * u,
        15.05,
        0.39,
        0.083,
        0.15,
        gilt,
        Math.atan(-0.8 * u),
      );
    }
    // Backlit reeded glass screens the silhouettes outside the archive.
    put(panes, 0, 11.05, 15.89, 4.19, 3.28, 0.04, 0xffffff);
    if (!shelf) put(panes, 0, 5.33, 16.23, 4.19, 7.89, 0.04, 0xffffff);
    for (let t = -2; t <= 2; t++) {
      const u = t * 0.6,
        h = 2.88 - 0.4 * u * u;
      put(metal, u, 9.46 + h * 0.5, 15.49, 0.043, h, 0.07, patina);
      put(metal, u, 10.26, 15.46, 0.22, 0.22, 0.03, gilt, PI / 4);
    }
    for (const y of [9.83, 10.26, 10.72])
      put(metal, 0, y, 15.41, 4.01, 0.04, 0.09, patina);
    // Brass dome ribs converge at the open oculus.
    for (let k = 0; k < 9; k++) {
      const arc = (theta) =>
        V(
          15.21 * x * cos(theta),
          12.79 + 10 * sin(theta),
          15.21 * z * cos(theta),
        );
      const from = arc((k * PI) / 21),
        to = arc(((k + 1) * PI) / 21);
      const mid = from.clone().lerp(to, 0.5);
      const dir = to.clone().sub(from);
      const q = new T.Quaternion().setFromUnitVectors(
        V(0, 1, 0),
        dir.clone().normalize(),
      );
      const e = new T.Euler().setFromQuaternion(q);
      metal.push([
        mid.x,
        mid.y,
        mid.z,
        0.14,
        dir.length() + 0.025,
        0.18,
        0x98613e,
        e.x,
        e.y,
        e.z,
      ]);
    }
  }
  paint(batch(archive, cube, timber, true), "wood", 3, 1);
  paint(batch(archive, cube, metal, false, brass()), "bronze");
  if (!low) batch(archive, ball, rivets, false, luminous());
  paint(batch(archive, cube, books, false), "cloth");
  if (!low)
    batch(
      archive,
      cube,
      panes,
      false,
      new T.ShaderMaterial({
        vertexShader: `
      varying vec2 st;
      varying vec3 pos;
      void main() {
        st=uv;
        vec4 p=modelMatrix*instanceMatrix*vec4(position,1.);
        pos=p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
        fragmentShader: `
      varying vec2 st;
      varying vec3 pos;
      void main() {
        float glow=exp(-.009*dot(pos.xy-vec2(-10.,7.),pos.xy-vec2(-10.,7.)));
        vec3 color=mix(vec3(.48,.235,.15),vec3(.065,.18,.4),smoothstep(2.,12.,pos.y));
        float w=st.x*3.8;
        vec2 uv=vec2(w,pos.y*.84);
        float waviness=.04*sin(40.*uv.y+sin(29.*uv.x))+.033*sin(122.*uv.x+sin(12.*uv.y));
        float glass=.89+.08*cos(uv.x*92.+waviness*6.)+waviness;
        color+=glow*vec3(1.13,.69,.33);
        vec2 lead=abs(fract(vec2(uv.x+uv.y,uv.x-uv.y))-.5);
        float line=max(lead.x,lead.y);
        float edge=max(.007,fwidth(line));
        float grid=1.-smoothstep(.471-edge,.471+edge,line);
        color*=glass*mix(.29,1.,grid);
        gl_FragColor=vec4(color,1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
      }),
    );
  batch(
    archive,
    cube,
    glass,
    false,
    new T.MeshBasicMaterial({
      transparent: true,
      opacity: 0.48,
      depthWrite: false,
    }),
  );
  if (!low)
    for (let angle of [0.25, 0.72, 1.345])
      annulus(
        archive,
        15.21 * cos(angle),
        12.79 + 10 * sin(angle),
        0.085,
        gilt,
      );
  // A fine brass compass rose surrounds the loose miniature worlds.
  for (let j = 0; j < 120; j += low ? 5 : 1) {
    const a = (j * tau) / 120,
      h = j % 15 === 0 ? 2.24 : j % 5 === 0 ? 0.67 : 0.24,
      r = 4.99 - h * 0.5;
    brights.push([
      r * sin(a),
      0.045,
      r * cos(a),
      j % 15 === 0 ? 0.1 : 0.029,
      0.021,
      h,
      0xbf9353,
      0,
      a,
    ]);
  }
  batch(archive, cube, brights, false, luminous());
  const floor = mesh(
    archive,
    new T.CylinderGeometry(5.23, 5.23, 0.06, 72),
    new T.MeshStandardMaterial({ color: 0x284555, roughness: 0.32 }),
    0,
    -0.019,
    0,
  );
  paint(floor, "slate", 5, 5);
  if (!isSoftware && typeof window !== "undefined") curators(archive);
  if (!isSoftware && typeof window !== "undefined") {
    floor.material.userData.polished = true;
    floor.material.bumpScale = 0.015;
    registerWaterMirror(floor.material);
  }
  const fittings = [],
    feet = [],
    papers = [],
    varnish = [];
  for (const sign of [-1, 1]) {
    const x = sign * 3;
    for (const [y, r, h, c] of [
      [0.1, 1.66, 0.19, ink],
      [0.22, 1.59, 0.09, gilt],
      [0.32, 1.49, 0.14, oak],
      [0.87, 1.42, 0.1, gilt],
      [1, 1.6, 0.14, oak],
      [1.09, 1.62, 0.044, gilt],
    ])
      feet.push([x, y, -4, r, h, r, c]);
    for (let k = 0; k < 36; k++) {
      const a = (k * tau) / 36;
      fittings.push([
        x + 1.35 * sin(a),
        0.63,
        -4 + 1.35 * cos(a),
        0.094,
        0.52,
        0.11,
        gilt,
        0,
        a,
      ]);
    }
    // Brass meridians and a suspended needle cradle each globe.
    const bezel = group(archive, x, 3, -4);
    bezel.rotation.set(0, 0.43 * sign, -0.39 * sign);
    for (let rad of [2.32, 2.45])
      mesh(
        bezel,
        new T.TorusGeometry(rad, 0.047, low ? 3 : 6, low ? 32 : 72),
        gilt,
      );
    const divisions = [];
    for (let k = 0; k < 120; k += low ? 5 : 1) {
      const a = (k * tau) / 120;
      divisions.push([
        2.385 * sin(a),
        2.385 * cos(a),
        0,
        0.027,
        k % 5 ? 0.13 : 0.24,
        0.06,
        k % 5 ? gilt : 0xffdf96,
        0,
        0,
        -a,
      ]);
    }
    batch(bezel, cube, divisions, false, brass());
    for (let side of [-1, 1]) {
      mesh(bezel, rod, ink, 0, side * 2.42, 0, 0.124, 0.41, 0.124);
      mesh(bezel, round, gilt, 0, side * 2.66, 0, 0.16);
    }
    // Narrow glassmaker's bench with drawers, books and brass handles.
    const bx = sign * 6.4,
      bz = -2.62;
    varnish.push(
      [bx, 1.19, bz, 2.28, 0.19, 1.38, oak],
      [bx, 0.62, bz, 2.12, 1.07, 1.21, 0x40252a],
    );
    for (let j = 0; j < 3; j++)
      for (let s of [-1, 1]) {
        varnish.push([
          bx + s * 0.51,
          0.27 + j * 0.32,
          bz + 0.621,
          0.96,
          0.29,
          0.062,
          0x935435,
        ]);
        fittings.push([
          bx + s * 0.51,
          0.27 + j * 0.32,
          bz + 0.69,
          0.21,
          0.065,
          0.09,
          gilt,
        ]);
      }
    for (let k = 0; k < 5; k++) {
      const ux = bx + 0.52 * sign,
        uy = 1.34 + 0.129 * k,
        a = rand(0.28);
      papers.push([ux, uy, bz, 0.65, 0.102, 0.8, 0xe9c786, 0, a]);
      varnish.push([ux, uy + 0.058, bz, 0.71, 0.024, 0.84, profiles[k], 0, a]);
    }
    for (let k = 0; k < 4; k++)
      papers.push([
        bx - 0.43 * sign + rand(0.16),
        1.3 + 0.009 * k,
        bz + rand(0.21),
        0.78,
        0.007,
        0.87,
        0xf0d195,
        0,
        rand(0.56) - 0.3,
      ]);
  }
  paint(batch(archive, cube, varnish), "wood", 2, 1);
  paint(batch(archive, rod, feet, false, brass()), "bronze");
  paint(batch(archive, cube, papers, false), "plaster");
  batch(archive, cube, fittings, false, brass());
  // Set a midnight enamel sky inside the existing station clock.
  const face = group(archive, 0, 7.3, -12.6);
  const clockwork =
    !low && typeof window !== "undefined" ? grandOrrery(face) : null;
  mesh(
    face,
    new T.CylinderGeometry(3.81, 3.81, 0.16, 72),
    0x0d2340,
    0,
    0,
    -0.22,
  ).rotation.x = PI / 2;
  const points = [];
  for (let i = 0; i < (low ? 100 : 380); i++) {
    const d = sqrt(rand()) * 3.58,
      a = rand(tau),
      s = 0.008 + rand(0.024);
    points.push([
      d * sin(a),
      d * cos(a),
      -0.1,
      s,
      s,
      s,
      rand() < 0.7 ? 0x83c5f6 : 0xffdb86,
    ]);
  }
  batch(face, ball, points, false, luminous());
  for (const radius of [1.17, 2.05, 2.84, 3.08])
    mesh(
      face,
      new T.TorusGeometry(radius, 0.013, low ? 3 : 4, low ? 32 : 72),
      0xb57d4f,
      0,
      0,
      -0.064,
    );
  const sunDial = group(face, 0, 0, 0.27);
  const teeth = [];
  for (let j = 0; j < 36; j++) {
    const a = (j * tau) / 36;
    teeth.push([
      0.68 * sin(a),
      0.68 * cos(a),
      0,
      0.053,
      j % 2 ? 0.3 : 0.76,
      0.088,
      0xffc25c,
      0,
      0,
      -a,
    ]);
  }
  batch(sunDial, cube, teeth, false, luminous());
  mesh(sunDial, round, 0xffdc82, 0, 0, 0, 0.58, 0.58, 0.25, true);
  // Working telescope. Its brass collar turns to point toward each missing star.
  const cradle = group(archive, 4.48, 0, 0.12);
  const tripod = [],
    rings = [];
  for (let j = 0; j < 3; j++) {
    const a = (j * tau) / 3;
    const at = V(0.96 * sin(a), 0, 0.96 * cos(a));
    const leg = mesh(
      cradle,
      rod,
      oak,
      at.x * 0.5,
      1.04,
      at.z * 0.5,
      0.072,
      2.27,
      0.072,
    );
    paint(leg, "wood", 1, 3);
    leg.quaternion.setFromUnitVectors(
      V(0, 1, 0),
      V(-at.x, 2.08, -at.z).normalize(),
    );
    tripod.push([at.x, 0.1, at.z, 0.112, 0.19, 0.112, gilt]);
  }
  tripod.push(
    [0, 2, 0, 0.27, 0.26, 0.27, gilt],
    [0, 2.17, 0, 0.14, 0.24, 0.14, ink],
  );
  batch(cradle, rod, tripod, false, brass());
  const gimbal = group(cradle, 0, 2.33, 0),
    scope = group(gimbal);
  scope.rotation.x = PI / 2 + 0.36;
  for (const [y, r, h, c] of [
    [-0.5, 0.16, 0.96, ink],
    [0.47, 0.21, 1.34, patina],
    [1.23, 0.27, 0.47, ink],
    [-1.19, 0.085, 0.54, gilt],
    [-1.47, 0.12, 0.08, ink],
  ])
    rings.push([0, y, 0, r, h, r, c]);
  for (const [y, r] of [
    [-1.01, 0.18],
    [-0.78, 0.18],
    [-0.1, 0.23],
    [0.27, 0.23],
    [0.9, 0.23],
    [1.02, 0.28],
    [1.45, 0.3],
  ])
    rings.push([0, y, 0, r, 0.086, r, gilt]);
  const turned = low ? rod : new T.CylinderGeometry(1, 1, 1, 32);
  if (!low) {
    // Graduated brass collar and knurled focus ring.
    const ticks = [];
    for (let k = 0; k < 64; k++) {
      const a = (k * tau) / 64;
      ticks.push([
        0.211 * sin(a),
        0.78,
        0.211 * cos(a),
        0.009,
        k % 4 ? 0.062 : 0.136,
        0.006,
        gilt,
        0,
        a,
      ]);
      ticks.push([
        0.162 * sin(a),
        -0.512,
        0.162 * cos(a),
        0.009,
        0.31,
        0.012,
        0x805039,
        0,
        a,
      ]);
    }
    batch(scope, cube, ticks, false, brass());
    for (let i = 0; i < 5; i++)
      rings.push([
        0,
        1.14 + 0.049 * i,
        0,
        0.276,
        0.013,
        0.276,
        i % 2 ? ink : gilt,
      ]);
  }
  paint(batch(scope, turned, rings, true, brass()), "bronze", 2, 1);
  mesh(scope, turned, 0xb9efff, 0, 1.49, 0, 0.24, 0.025, 0.24, true);
  // The ship chart doubles as a rescue upgrade. Chart stars are walkable
  // without entering a portal or changing the train and garden story states.
  const chart = group(face, 0, 0, 0.63),
    lines = [],
    constellations = [];
  const route = [
    [-2, 0.08],
    [-1.27, -0.99],
    [1.24, -0.99],
    [2, 0.08],
    [-2, 0.08],
    [0, 0.08],
    [0, 2.09],
    [1.56, 0.47],
    [0, 0.47],
  ];
  for (let j = 1; j < route.length; j++) {
    const [x, y] = route[j - 1],
      [u, v] = route[j];
    lines.push([
      (x + u) * 0.5,
      (y + v) * 0.5,
      0,
      Math.hypot(u - x, v - y),
      0.047,
      0.021,
      0x7de7ff,
      0,
      0,
      Math.atan2(v - y, u - x),
    ]);
    constellations.push([u, v, 0, 0.09, 0.09, 0.09, 0xfff5c1]);
  }
  batch(chart, cube, lines, false, luminous());
  batch(chart, ball, constellations, false, luminous());
  const stars = [
    [7.3, -6.1, "by the eastern shelves"],
    [-7.6, -6.35, "behind the garden globe"],
    [-1.15, 8.43, "behind the entrance"],
  ];
  // A faint trail guides the player when a star is behind the camera.
  const guide = batch(
    archive,
    ball,
    seq(16, () => [0, 0, 0, 0.045, 0.045, 0.045, 0xffda75]),
    false,
    luminous(),
  );
  guide.frustumCulled = false;
  const bead = new T.Object3D();
  const beacon = group(archive);
  const rays = [];
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4;
    rays.push([
      0,
      0,
      0,
      0.065,
      i % 2 ? 0.68 : 1.23,
      0.065,
      i % 2 ? 0xffdd84 : 0xffedbe,
      0,
      0,
      a,
    ]);
  }
  batch(beacon, cube, rays, false, luminous());
  mesh(beacon, round, 0xc9fbff, 0, 0, 0, 0.22, 0.22, 0.22, true);
  let leg = book.meridian || 0;
  const telescopeTag = tag(
    cradle,
    "Look through the telescope",
    () => {
      if (leg || film || outing) return;
      book.meridian = leg = 1;
      save();
      shot(
        "The lost boat",
        "Grandfather drew a boat between the stars. Three have fallen onto the floor. Follow the sparks and walk through each one.",
        V(0, 7.3, -12.6),
        5.8,
        1.4,
      );
    },
    1.36,
    10,
  );
  fieldNote("The lost boat", () =>
    leg === 4
      ? "The boat sails again. Its light protects your towline from the first tide beast strike on each visit."
      : leg
        ? "Walk through the star " +
          stars[leg - 1][2] +
          ". Follow the gold sparks across the observatory floor."
        : "Look through the brass telescope to the right of the globes.",
  );
  return (dt, stage, anim) => {
    telescopeTag.enabled = stage === 0 && !anim && !leg;
    if (stage !== 0) return;
    clockwork?.(elapsed, leg === 4);
    sunDial.rotation.z = elapsed * 0.11;
    chart.visible = leg === 4;
    const next = stars[leg - 1];
    beacon.visible = guide.visible = !!next;
    if (!next) {
      gimbal.rotation.y = 0.95 + 0.24 * sin(0.14 * elapsed);
      return;
    }
    const [x, z] = next,
      dist = Math.hypot(x - p.x, z - p.z);
    gimbal.rotation.y = Math.atan2(
      cradle.position.x - x,
      cradle.position.z - z,
    );
    beacon.position.set(x, 1.72 + 0.19 * sin(elapsed * 2), z);
    beacon.rotation.y = elapsed;
    for (let k = 0; k < guide.count; k++) {
      const d = ((k + elapsed * 3) % guide.count) / guide.count;
      bead.position.set(
        mix(p.x, x, d),
        0.24 + d * d + 0.105 * sin(k + elapsed * 3),
        mix(p.z, z, d),
      );
      bead.scale.setScalar(0.035 + d * 0.046);
      bead.updateMatrix();
      guide.setMatrixAt(k, bead.matrix);
    }
    guide.instanceMatrix.needsUpdate = true;
    if (anim || film || dist > 1.24) return;
    book.meridian = ++leg;
    save();
    note(17 + leg * 3);
    if (leg === 4) {
      chart.visible = true;
      guide.visible = beacon.visible = false;
      shot(
        "Safe passage",
        "The clock shows his little boat. Once on every voyage, it will turn the tide beast away from your rope.",
        V(0, 7.3, -12.6),
        5.9,
        1.6,
      );
    } else tell("The next star is " + stars[leg - 1][2] + ".");
  };
}

// A cutaway alpine catchment. Share buffers between portals to the same place.
const miniatureModels = new WeakMap();
function diorama(parent, type) {
  if (!miniatureModels.has(scene)) miniatureModels.set(scene, []);
  const models = miniatureModels.get(scene);
  if (models[type]) {
    const copy = models[type].clone();
    parent.add(copy);
    return copy;
  }
  const dome = group(parent),
    frost = type === 1,
    rand = seeded(137 + type);
  models[type] = dome;
  // Fold a continuous mesh under the shore to form the pendant rock.
  const topo = new T.SphereGeometry(1, 128, 72),
    pos = topo.attributes.position,
    colors = [],
    rock = C(frost ? 0x27496e : 0x372929),
    snow = C(frost ? 0xe1faff : 0xffeace),
    heath = C(frost ? 0x78b0cf : 0x77a437),
    grit = (x, z) =>
      sin(13 * x + 4 * z) * sin(11 * z - x) * 0.087 +
      cos(22 * x - 9 * z) * sin(24 * z) * 0.049 +
      sin(59 * x + 11 * z) * cos(41 * z) * 0.027,
    peaks = frost
      ? [
          [-0.88, -0.48, 1.32],
          [0.11, -0.65, 1.86],
          [0.68, -0.5, 1.52],
          [1.12, 0.18, 1.09],
        ]
      : [
          [-0.94, -0.46, 1.16],
          [-0.35, -0.92, 1.45],
          [0.38, -0.8, 0.99],
          [1, -0.46, 0.82],
        ],
    terrain = (x, z) => {
      const n = grit(x, z),
        d = Math.hypot(x, z);
      let h = 0.12 + 0.08 * sin(5 * x + z) * cos(3 * z) + 0.14 * cos(2 * z);
      for (const [u, v, s] of peaks)
        h = max(
          h,
          s - Math.hypot(x - u + n * 0.4, z - v) * (frost ? 1.87 : 1.36),
        );
      const river = 1 - smooth(0.1, 0.37, abs(x - 0.19 * sin(4 * z)));
      return (
        -0.34 +
        (h + n * (0.45 + h) - 0.35 * river * smooth(-0.65, 0.2, z)) *
          (1 - smooth(1.37, 1.94, d))
      );
    };
  for (let i = 0; i < pos.count; i++) {
    let x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i);
    const edge = 1.88 + grit(2 * x, 2 * z) * 0.5;
    x *= edge;
    z *= edge;
    const n = grit(x, z),
      top = y >= 0;
    const h = top
      ? terrain(x, z)
      : -0.34 + y * (0.66 + n * 1.4 + 0.14 * sin(14 * x + 13 * z));
    const shade = rock
      .clone()
      .lerp(heath, smooth(-0.35, -0.13, h) * (1 - smooth(0.06, 0.38, h)))
      .lerp(snow, smooth(frost ? -0.22 : 0.52, frost ? 0.65 : 0.96, h + n * 3))
      .multiplyScalar((0.67 + rand(0.42) + n * 1.42) * (top ? 1 : 0.72));
    pos.setXYZ(i, x, h, z);
    colors.push(shade.r, shade.g, shade.b);
  }
  topo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  topo.computeVertexNormals();
  mesh(
    dome,
    topo,
    new T.MeshStandardMaterial({ vertexColors: true, roughness: 0.85 }),
  ).castShadow = false;
  const water = mesh(
    dome,
    new T.CylinderGeometry(1.65, 1.64, 0.045, 64),
    new T.MeshStandardMaterial({
      color: frost ? 0x7ecfff : 0x269688,
      roughness: 0.16,
      emissive: 0x0a3943,
    }),
    0,
    -0.323,
    0,
  );
  water.castShadow = false;
  const cottages = [],
    lights = [],
    grove = [];
  for (let i = 0; i < 8; i++) {
    const x = (i % 2 ? 1 : -1) * (0.5 + 0.29 * (i % 4 > 1) + rand(0.08)),
      z = 0.22 + Math.floor(i / 4) * 0.41 + rand(0.12),
      y = terrain(x, z),
      h = i === 0 ? 0.49 : 0.14 + rand(0.08);
    cottages.push([x, y + h / 2 - 0.05, z, 0.19, h + 0.1, 0.16, 0xc89968]);
    for (const side of [-1, 1]) {
      cottages.push([
        x + side * 0.06,
        y + h + 0.05,
        z,
        0.19,
        0.025,
        0.22,
        frost ? 0xeafaff : 0x9a4027,
        0,
        0,
        -side * 0.77,
      ]);
      lights.push([
        x + side * 0.048,
        y + h - 0.055,
        z + 0.082,
        0.032,
        0.056,
        0.005,
        0xffcc62,
      ]);
      lights.push([
        x + side * 0.096,
        y + h - 0.055,
        z,
        0.004,
        0.056,
        0.034,
        0xffe7a5,
      ]);
    }
  }
  batch(dome, cube, cottages, false);
  batch(dome, cube, lights, false, new T.MeshBasicMaterial());
  // Staggered sprays of drooping needles keep the conifers legible in silhouette.
  const needles = [];
  for (let j = 0; j < 42; j++) {
    const a = j * 2.4,
      y = (j + 1) / 43,
      l = (1 - y) * (0.15 + rand(0.19)) + 0.025;
    needles.push(
      0,
      y + 0.024,
      0,
      l * sin(a - 0.57),
      y - l * 0.5,
      l * cos(a - 0.57),
      l * sin(a + 0.57),
      y - l * 0.5,
      l * cos(a + 0.57),
    );
  }
  const fir = new T.BufferGeometry();
  fir.setAttribute("position", new T.Float32BufferAttribute(needles, 3));
  fir.computeVertexNormals();
  for (let j = 0; j < (frost ? 150 : 430); j++) {
    const x = rand(3.6) - 1.8,
      z = rand(3.6) - 1.8,
      y = terrain(x, z);
    if (
      y < -0.28 ||
      y > 0.5 ||
      Math.hypot(x, z) > 1.73 ||
      (abs(x) < 0.98 && z > 0.1 && z < 0.9)
    )
      continue;
    const h = 0.18 + rand(0.43) * (z > 1 ? 0.4 : 1);
    grove.push([
      x,
      y - 0.035,
      z,
      h * 0.86,
      h,
      h * 0.86,
      frost
        ? j % 3
          ? 0x36607c
          : 0xb4d6da
        : [0x164637, 0x325621, 0x728634, 0x1b6356][j % 4],
      0,
      rand(tau),
    ]);
  }
  batch(
    dome,
    fir,
    grove,
    false,
    new T.MeshStandardMaterial({ side: T.DoubleSide }),
  );
  // Reflected clerestory and lamp glints follow the eye. No extra scene capture.
  const crystal = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    vertexShader: `
      varying vec3 n,v;
      void main(){
        vec4 p=modelMatrix*vec4(position,1.);
        n=mat3(modelMatrix)*normal;
        v=cameraPosition-p.xyz;
        gl_Position=projectionMatrix*viewMatrix*p;
      }`,
    fragmentShader: `
      varying vec3 n,v;
      void main(){
        vec3 N=normalize(n), V=normalize(v), R=reflect(-V,N);
        float edge=pow(1.-max(0.,dot(N,V)),3.);
        vec2 uv=vec2(atan(R.x,R.z)*3.81972,R.y*3.);
        vec2 cell=abs(fract(uv)-.5);
        float frame=1.-smoothstep(.42,.49,max(cell.x,cell.y));
        float pane=smoothstep(.23,.28,R.y)*(1.-smoothstep(.80,.85,R.y))*frame;
        float light=pow(max(0.,dot(R,normalize(vec3(-.72,.52,.39)))),12.);
        float glint=pow(max(0.,dot(R,normalize(vec3(.86,.33,.29)))),135.);
        vec3 tint=mix(vec3(.33,.63,.84),vec3(1.,.8,.49),smoothstep(-.3,.2,R.x));
        float alpha=.025+.65*edge+pane*(.084+.55*light)+.9*glint;
        gl_FragColor=vec4(tint+light*.56+glint, min(.96,alpha));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  mesh(dome, new T.SphereGeometry(2.12, 64, 40), crystal).castShadow = false;
  ring(dome, 0, 0, 0, 2.11, 0xffeaad);
  ring(dome, 0, -0.41, 0, 2.11).rotation.x = PI / 2;
  return dome;
}
