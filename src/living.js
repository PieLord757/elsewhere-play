// Roots in connected groves protect the flood plain. Orchards need a living
// grove nearby to establish villages. Quarrying a grove changes its neighbors.
function riverRoots(ground, lake, city) {
  const plots = (book.plots ??= []);
  let era = 1,
    editing = false,
    local = null;
  const layers = [];
  function make(a) {
    const rand = seeded(a.seed),
      root = group(scene, a.x, ground(a.x, a.z), a.z);
    const live = group(root),
      camp = group(root);
    let logs = [],
      leaves = [];
    for (let i = 0; i < 18; i++) {
      let angle = i * 2.4,
        r = 1 + rand(4.3),
        x = r * cos(angle),
        z = r * sin(angle),
        y = ground(a.x + x, a.z + z) - root.position.y,
        h = 1.7 + rand(3.1);
      logs.push([x, y + h * 0.45, z, 0.14, h, 0.14, 0x623423]);
      leaves.push([
        x,
        y + h,
        z,
        1.1,
        1.6,
        1.1,
        a.type === 1
          ? i % 2
            ? 0xffb479
            : 0xcb514b
          : i % 2
            ? 0x2b764b
            : 0x83a331,
      ]);
    }
    batch(live, rod, logs);
    batch(live, ball, leaves);
    for (let s of [-1, 1]) {
      box(camp, 0xe2c597, s * 2, 1, 0, 2.1, 2, 2.2);
      mesh(camp, cone, 0x87352b, s * 2, 2.65, 0, 2, 1.8, 2);
      box(camp, 0xffdc73, s * 2, 1, 1.12, 0.51, 0.6, 0.1, true);
    }
    const walker = ranger(true);
    camp.add(walker);
    const stake = mesh(root, rod, 0xffdd94, 0, 0.7, 0, 0.12, 1.4, 0.12);
    const lamp = mesh(
      root,
      round,
      a.type ? 0xff9463 : 0x76ffba,
      0,
      1.53,
      0,
      0.23,
      0.23,
      0.23,
      true,
    );
    layers.push({ a, root, live, camp, walker, stake, lamp });
  }
  plots.forEach(make);
  function recalc() {
    for (let a of plots)
      a.link = plots.some(
        (b) => a !== b && !b.type && Math.hypot(a.x - b.x, a.z - b.z) <= 15,
      );
    const groves = plots.filter((a) => !a.type && a.link).length;
    book.basin = {
      groves,
      villages: plots.filter((a) => a.type && a.link).length,
      drop: min(5, groves * 1.22),
    };
  }
  recalc();
  const modeBtn = tool("Shape history", () => {
    editing = !editing;
  });
  function plant(type) {
    if (!editing || era > 1) return;
    if (local) return tell("Move at least six meters from the last plot.");
    if (plots.length >= 16) return tell("Clear a plot first.");
    const a = {
      x: p.x,
      z: p.z,
      type,
      era,
      seed: Math.floor((p.x + 76) * 833 + (p.z + 72) * 101),
    };
    plots.push(a);
    make(a);
    recalc();
    save();
    note(20);
    tell(
      type
        ? "An orchard will feed a village near a forest."
        : "Plant another grove within 15 m to hold the river.",
    );
  }
  const oak = tool("Plant forest", () => plant(0)),
    fruit = tool("Plant orchard", () => plant(1));
  const cut = tool("Clear plot", () => {
    if (!local || era > local.a.era) return;
    const i = layers.indexOf(local);
    scene.remove(local.root);
    layers.splice(i, 1);
    plots.splice(i, 1);
    local = null;
    recalc();
    save();
  });
  const compare = tool(
    "See flood",
    () => (slider.value = era === 3 ? 0 : 1000),
  );
  fieldNote(
    "Roots and roofs",
    () =>
      "<p>Choose Shape history. In the first two ages, plant forests 6 to 15 m apart. Each connected forest lowers the final flood by 1.22 m, up to 5 m. Orchards within 15 m of a forest support villages. Return to the planting era to clear land. Four linked forests and two villages unlock a new ending.</p>",
  );
  return {
    before(v) {
      era = Math.round(v);
      const late = smooth(2.04, 3, v);
      lake.position.y -= book.basin.drop * late;
      city.scale.y += late * 0.13 * book.basin.drop;
      for (const { a, live, camp, walker, root, stake, lamp } of layers) {
        const growth = smooth(a.era, a.era + 1.4, v);
        root.visible = v >= a.era - 0.03;
        live.visible = growth > 0.01;
        live.scale.setScalar(0.05 + growth);
        camp.visible = !!(a.type && a.link && growth > 0.65);
        camp.position.y = max(0, lake.position.y - root.position.y + 0.18);
        stake.visible = lamp.visible = growth < 0.3;
        if (camp.visible) {
          walker.position.set(3 * sin(time), 0, 2.6);
          walker.rotation.y = cos(time) > 0 ? -PI / 2 : PI / 2;
          walker.tick(time, true);
        }
      }
    },
    after() {
      local = layers.find(({ a }) => Math.hypot(a.x - p.x, a.z - p.z) < 6);
      modeBtn.textContent = editing ? "Story trail" : "Shape history";
      oak.hidden = fruit.hidden = !editing || era > 1;
      cut.hidden = !editing || !local || era > local.a.era;
      compare.hidden = !editing;
      compare.textContent = era === 3 ? "First age" : "See flood";
      if (editing) {
        goal(
          era > 1
            ? "Inspect the new shoreline. Rewind to change it."
            : local
              ? "Walk 6 to 15 m to link another plot."
              : "Plant two neighboring forests. Add an orchard nearby.",
        );
        info(
          book.basin.groves +
            " linked forests    " +
            book.basin.villages +
            " villages    Flood reduced " +
            book.basin.drop.toFixed(1) +
            " m",
        );
      }
    },
  };
}

function pilotSkiff(here, loc) {
  const { root, close } = away(
    "Lifeboat",
    loc[here][5] + " orbit",
    new T.FogExp2(0x221943, 0.004),
  );
  const fleet = (book.fleet ??= { jobs: [], cells: 0, engine: 0 });
  const pos = V(0, 0, 15),
    vel = V(),
    ship = group(root);
  mesh(ship, cone, 0xfff3c5, 0, 0, 0, 0.78, 3, 0.8).rotation.x = -PI / 2;
  mesh(ship, round, 0x263558, 0, 0.35, -0.42, 0.39, 0.44, 0.55);
  for (let s of [-1, 1])
    box(ship, 0xe7834e, 0.66 * s, 0, 0.42, 0.96, 0.23, 1.3).rotation.y =
      s * 0.48;
  const plume = mesh(ship, cone, 0x99fbff, 0, 0, 1.8, 0.36, 2, 0.3, true);
  plume.rotation.x = PI / 2;
  const base = V(0, 0, 15),
    dock = ring(root, 0, 0, 15, 3, 0x77ffca);
  dock.rotation.x = PI / 2;
  for (let i = 0; i < 8; i++)
    box(
      root,
      0x8ddbd6,
      3 * cos((i * PI) / 4),
      0,
      15 + 3 * sin((i * PI) / 4),
      0.38,
      0.48,
      0.63,
    );
  const sunBody = mesh(root, round, loc[here][4], 0, -2, 0, 5.4);
  const haze = ring(root, 0, -0.3, 0, 6, 0xffad79);
  haze.rotation.x = PI / 2;
  for (let i = 0; i < 26; i++) {
    const a = i * 2.399,
      y = 1 - i / 13,
      r = Math.sqrt(1 - y * y);
    const tower = group(
      sunBody,
      5.12 * r * cos(a),
      5.12 * y,
      5.12 * r * sin(a),
    );
    tower.quaternion.setFromUnitVectors(
      V(0, 1, 0),
      tower.position.clone().normalize(),
    );
    mesh(tower, rod, 0x37425f, 0, 0.18, 0, 0.24, 0.62 + (i % 4) * 0.18, 0.24);
    mesh(
      tower,
      round,
      0xffce80,
      0,
      0.69 + (i % 4) * 0.09,
      0,
      0.14,
      0.12,
      0.14,
      true,
    );
  }
  const rocks = [],
    rand = seeded(here + 2026);
  for (let i = 0; i < 460; i++) {
    const a = rand(tau),
      r = 23 + rand(11),
      s = rand(0.63);
    rocks.push([
      r * cos(a),
      -6 + rand(2),
      r * sin(a),
      s,
      s,
      s,
      i % 2 ? 0x594d70 : 0xd5a594,
    ]);
  }
  batch(root, ball, rocks, false);
  const stars = [];
  for (let i = 0; i < 1000; i++)
    stars.push([
      rand(125) - 62,
      -8 - rand(9),
      rand(125) - 62,
      0.055,
      0.055,
      0.055,
      0xe9fbff,
    ]);
  batch(root, ball, stars, false, new T.MeshBasicMaterial());
  const pods = seq(3, (i) => {
    const node = group(root);
    mesh(node, rod, 0xe0c7ad, 0, 0, 0, 0.65, 1.3, 0.65);
    ring(node, 0, 0.3, 0, 1.5, 0xffda52).rotation.x = PI / 2;
    return node;
  });
  const course = seq(9, () =>
    mesh(root, ball, 0xffdf74, 0, 0, 0, 0.12, 0.11, 0.26, true),
  );
  let cargo = -1,
    t = 0,
    fuel = 100,
    brake = 0,
    boost = 0,
    focus;
  function retry() {
    pos.copy(base);
    vel.set(0, 0, 0);
    fuel = 100;
    cargo = -1;
    boost = brake = 0;
  }
  function change() {
    if (booster()) return;
    if (!boost && fuel >= 9) {
      fuel -= 9;
      boost = 0.55;
      note(18);
    }
  }
  function booster() {
    if (pos.distanceTo(base) > 3 || fleet.cells < 2 || fleet.engine >= 4)
      return false;
    fleet.cells -= 2;
    fleet.engine++;
    save();
    note(29);
    tell("Thrusters improved.");
    return true;
  }
  function use() {
    brake = 0.72;
  }
  function update(dt) {
    t += dt;
    const input = inputs().applyAxisAngle(V(0, 1, 0), -yaw);
    brake = max(0, brake - dt);
    boost = max(0, boost - dt);
    const n = Math.ceil(dt * 90);
    for (let i = 0; i < n; i++) {
      const h = dt / n;
      if (
        pos.distanceTo(base) < 2.95 &&
        input.length() < 0.01 &&
        vel.length() < 0.55
      ) {
        vel.set(0, 0, 0);
        continue;
      }
      vel.addScaledVector(
        pos,
        (-h * (170 + here * 35)) / Math.pow(max(5, pos.length()), 3),
      );
      if (fuel > 0) {
        vel.addScaledVector(
          input,
          (8 + fleet.engine * 2) * (boost ? 3 : 1) * h,
        );
        fuel = max(
          0,
          fuel -
            h *
              (["sky", "duet"].includes(book.deep?.fate) ? 0.6 : 1) *
              (input.length() * 2 + (brake ? 1 : 0)),
        );
        if (brake) vel.multiplyScalar(exp(-5 * h));
      }
      vel.clampLength(0, 21);
      pos.addScaledVector(vel, h);
      if (pos.length() < 5.7 || pos.length() > 41 || fuel === 0) {
        retry();
        tell("Lifeboat recovered. Try a wider orbit.");
        break;
      }
    }
    let target = base,
      dist = Infinity;
    pods.forEach((a, i) => {
      const angle =
        (i * tau) / 3 +
        1.02 +
        here * 0.33 +
        (i === 1 ? -1 : 1) * t * (0.09 + here * 0.012);
      const r = 11 + i * 3;
      a.position.set(r * cos(angle), 0, r * sin(angle));
      a.visible = !fleet.jobs.includes(here * 3 + i) && cargo !== i;
      a.rotation.y = t;
      const d = a.position.distanceTo(pos);
      if (a.visible && cargo < 0 && d < dist) {
        target = a.position;
        dist = d;
        focus = i;
      }
    });
    if (cargo < 0 && dist < 2.4 && vel.length() < 5) {
      cargo = focus;
      note(23);
      target = base;
    }
    if (pos.distanceTo(base) < 3 && vel.length() < 4) {
      fuel = 100;
      if (cargo !== -1) {
        fleet.jobs.push(here * 3 + cargo);
        fleet.cells++;
        cargo = -1;
        save();
        note(32);
        tell("Crew home. Two cells upgrade the engine at the dock.");
      }
    }
    ship.position.copy(pos);
    if (vel.length() > 0.3) ship.rotation.y = Math.atan2(-vel.x, -vel.z);
    plume.visible = input.length() > 0.1;
    plume.scale.y = boost ? 4 : 1.5 + 0.21 * sin(48 * t);
    sunBody.rotation.y = t * 0.2;
    course.forEach((a, i) => {
      a.position.lerpVectors(pos, target, (i + 1) / 10);
      a.lookAt(target);
    });
    const clear = dist === Infinity && cargo === -1;
    const prompt =
      cargo !== -1
        ? "Return to the green dock below 4 m per second."
        : clear
          ? "All three crews are safe. Visit another planet."
          : dist < 5
            ? "Brake below 5 m per second to catch the pod."
            : "Thrust with WASD. Brake near a gold pod. Avoid the planet.";
    outingHUD(
      prompt,
      Math.round(vel.length()) +
        " m per second    Fuel " +
        Math.ceil(fuel) +
        "    " +
        fleet.jobs.length +
        " of 15 crews",
      pos.distanceTo(base) <= 3 && fleet.cells >= 2 && fleet.engine < 4
        ? "Upgrade"
        : "Boost",
      "Brake",
      "Land",
    );
    cam.position.set(pos.x * 0.72, 39, pos.z * 0.72 + 9);
    cam.lookAt(pos.x * 0.72, 0, pos.z * 0.72);
  }
  outing = {
    pos,
    vel,
    pods,
    base,
    get cargo() {
      return cargo;
    },
    change,
    use,
    update,
    retry,
    leave: close,
  };
  update(0);
}
// A crossing costs light. Islands offer shelter. Storm cells move across the channel.
function nightWatch(pos) {
  const stories = [
    [
      "Ada",
      1,
      3,
      "When my wife died I planted lavender on her grave. I thought she might follow the smell back.",
      "We planted the cuttings together. She knew me by the dirt under my nails.",
      "I left a sprig on the ferry seat. The woman beside me reached for my hand.",
    ],
    [
      "Sol",
      7,
      2,
      "I promised my father I would finish his kiln. I was twelve. I never even liked clay.",
      "Father handed me his apron. I hung it on the wall. Today we made bread instead.",
      "He waved from the chimney. For once he let me choose where to go.",
    ],
    [
      "Kit",
      6,
      4,
      "I watched that roof every night. My mother kept the telescope pointed at our window.",
      "The telescope was still warm. She taught me the names of my own stars.",
      "I took the lens with me. Now every ship has a way to find north.",
    ],
  ];
  const past = (book.passages ??= []);
  let on = false,
    carrying = false,
    light = 100,
    item = 0,
    route = 0;
  const escort = ranger(true);
  const cloak = mesh(
    escort,
    cone,
    0x68fff6,
    0,
    0.93,
    0.12,
    0.53,
    1.4,
    0.53,
    true,
  );
  const travelers = [0xffbf57, 0x91f1ff, 0xf398d0];
  const glow = new T.PointLight(0xffd476, 0, 12);
  scene.add(glow);
  const posts = shores.map((s, i) => {
    const v = pos(i),
      a = group(scene, v.x, v.y, v.z);
    mesh(a, rod, 0x4a313b, 0, 3, 0, 0.24, 6, 0.24);
    const flame = mesh(a, round, 0xffdc64, 0, 6.2, 0, 0.74, 1.42, 0.74, true);
    const hoop = ring(a, 0, 1, 0, 10, 0xffc356);
    hoop.rotation.x = PI / 2;
    return { v, a, flame };
  });
  const storms = seq(4, (i) => {
    const a = group();
    const rand = seeded(i + 34);
    let cloud = [],
      rain = [];
    for (let k = 0; k < 40; k++)
      cloud.push([
        rand(27) - 13,
        35 + rand(6),
        rand(27) - 13,
        6,
        4,
        7,
        0x393255,
      ]);
    for (let k = 0; k < 140; k++)
      rain.push([
        rand(28) - 14,
        rand(34),
        rand(28) - 14,
        0.049,
        1 + rand(3),
        0.049,
        0xbdacfa,
        0,
        0,
        0.14,
      ]);
    batch(a, ball, cloud, false);
    const streak = batch(a, cube, rain, false, new T.MeshBasicMaterial());
    const rim = ring(a, 0, 0.7, 0, 19, 0xc7a0ff);
    rim.rotation.x = PI / 2;
    return { a, streak };
  });
  const watch = tool("Night watch", () => {
    on = !on;
    carrying = false;
    light = 100;
    item = past.length;
    route = 0;
  });
  const choice = tool("Change shore", () => {
    route = 1 - route;
    note(20);
  });
  let dest;
  const face = tool("Face lantern", () => {
    if (dest) {
      yaw = Math.atan2(p.x - dest.x, p.z - dest.z);
      pitch = -0.06;
    }
  });
  fieldNote(
    "Night watch",
    () =>
      "Meet a traveler at the lantern. Take them home to make future crossings brighter or guide them to the gate to quiet a storm. Fly clear of violet rain. Rest near an island to refill the light. " +
      past.map((v, i) => stories[i][4 + v]).join(" "),
  );
  const tickWatch = (dt, blocked) => {
    const busy = blocked || past.length === 3;
    watch.hidden = busy;
    watch.textContent = on ? "End watch" : "Night watch";
    const running = on && !busy;
    choice.hidden = !running || !carrying;
    face.hidden = !running;
    let danger = false,
      shelter = false;
    posts.forEach(({ v, a, flame }, i) => {
      const lit = past.some((v, j) => !v && stories[j][2] === i);
      a.visible = running || lit;
      flame.scale.y = 1.5 + 0.4 * sin(elapsed * 4 + i);
      if (Math.hypot(v.x - p.x, v.z - p.z) < 18) shelter = true;
    });
    storms.forEach(({ a, streak }, i) => {
      a.visible = running && i >= past.filter(Boolean).length;
      a.position.set(
        136 * sin(elapsed * 0.23 + i * 1.73),
        0,
        -170 + 87 * i + 24 * cos(elapsed * 0.28 + i),
      );
      streak.position.y = -(elapsed * 18) % 4;
      if (a.visible && Math.hypot(a.position.x - p.x, a.position.z - p.z) < 19)
        danger = true;
    });
    escort.visible = running;
    glow.intensity = running ? light * 0.54 : 0;
    if (!running) return;
    const [name, from, home, line, stay, sail] = stories[item];
    cloak.material = paintFeather(travelers[item]);
    dest = posts[carrying ? (route ? 5 : home) : from].v;
    const d = Math.hypot(p.x - dest.x, p.z - dest.z);
    if (!carrying) {
      escort.position.copy(dest).add(V(2, 0, 0));
      escort.tick(elapsed, false);
      escort.wave(elapsed, true);
      if (d < 12 && abs(p.y - dest.y) < 18) {
        carrying = true;
        light = 100;
        shot(name, line, dest.clone().add(V(0, 2, 0)), 5, 6);
        return;
      }
    } else {
      escort.wave(elapsed, false);
      escort.tick(elapsed, true);
      escort.position.lerp(
        p.clone().add(V(1.8 * cos(yaw), 1.8, -1.8 * sin(yaw))),
        1 - exp(-dt * 4),
      );
      escort.rotation.y = yaw;
      light = clamp(
        light +
          dt *
            (shelter ? 28 : danger ? -26 : -4 + past.filter((v) => !v).length),
        0,
        100,
      );
      if (!light) {
        carrying = false;
        route = 0;
        light = 100;
        tell(
          name +
            " returned to the first lantern. Take shelter between flights.",
        );
        return;
      }
      if (d < 12 && abs(p.y - dest.y) < 18) {
        past.push(route);
        save();
        on = false;
        carrying = false;
        shot(name, route ? sail : stay, dest.clone().add(V(0, 3, 0)), 6, 8);
        return;
      }
    }
    glow.position.copy(escort.position).add(V(0, 2, 0));
    choice.textContent = route ? "Take home" : "Take to gate";
    goal(
      (danger && !shelter ? "Leave the rain! " : "") +
        (carrying ? "Guide " + name + " to " : "Meet " + name + " at ") +
        shores[carrying ? (route ? 5 : home) : from][4] +
        ".",
    );
    info(
      headingTo(dest) +
        "    Lantern " +
        Math.round(light) +
        "    " +
        past.length +
        " of 3",
    );
  };
  Object.defineProperty(tickWatch, "active", { get: () => on });
  return tickWatch;
}
