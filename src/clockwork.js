// Each borough is attached to a moving gear. Its local spindle drives the
// flight target, the buildings and the residents at exactly the same rate.
function clockworkRepublic() {
  setup(0x172052, 0x60436f, 0.015);
  const state = (book.watch ??= {
    stage: 0,
    lit: [],
    rescued: [],
    cores: 0,
    crashes: 0,
  });
  const cities = ["Saffron", "Bellwater", "Violet", "Briar"];
  const colors = [0xffab4e, 0x37e6ed, 0xe1a5ff, 0x96ee88];
  const rand = seeded(85143),
    gold = 0xc38c4e,
    ivory = 0xffebae;
  const copper = new T.CylinderGeometry(1, 1, 1, 48);
  const night = sky.material.uniforms.night;
  night.value = 0.7;
  const spark = mote(1350, 0xffeeb6, 0.078);
  const basin = group(scene, 0, -5, 0);
  finishSurface(
    mesh(basin, copper, 0x16304c, 0, 0, 0, 45, 1, 45),
    "slate",
    20,
    20,
  );
  for (let r of [6, 22, 30, 32, 41]) {
    const line = ring(basin, 0, 0.8, 0, r, 0xbe8443);
    line.rotation.x = PI / 2;
  }
  const roman = [],
    lamps = [],
    edges = [],
    turrets = [],
    braces = [],
    halo = [];
  for (let i = 0; i < 120; i++) {
    const a = (i * tau) / 120;
    roman.push([
      31 * sin(a),
      -3.9,
      31 * cos(a),
      i % 10 ? 0.13 : 0.44,
      0.26,
      i % 10 ? 0.89 : 2.56,
      ivory,
      0,
      a,
    ]);
    const radius = 42 + rand(7),
      h = 6 + rand(8) + 5 * cos(8 * a);
    const x = radius * sin(a),
      z = radius * cos(a);
    edges.push([
      x,
      h / 2 - 5,
      z,
      1.95,
      h,
      2.65,
      i % 2 ? 0x3b324c : 0x53415c,
      0,
      a,
    ]);
    const peak = h - 5;
    turrets.push([
      x,
      peak + 1.45,
      z,
      1.85,
      3.1,
      2.4,
      i % 4 ? 0x185261 : 0xa13a33,
      0,
      a,
    ]);
    braces.push(
      [x, peak, z, 2.24, 0.25, 2.88, gold, 0, a],
      [x, peak + 3.4, z, 0.09, 1.1, 0.09, gold],
    );
    for (let side of [-1, 1])
      braces.push([
        x + side * 0.88 * cos(a) - 1.27 * sin(a),
        h / 2 - 5,
        z - side * 0.88 * sin(a) - 1.27 * cos(a),
        0.13,
        h,
        0.29,
        0x916b4b,
        0,
        a,
      ]);
    if (i % 4 === 0) {
      halo.push([x, peak + 4, z, 0.14, 0.22, 0.14, ivory]);
      let watch = group(scene, 36 * sin(a), peak * 0.7, 36 * cos(a));
      watch.rotation.y = a + PI;
      mesh(watch, rod, 0x23142c, 0, 0, 0, 1.52, 0.25, 1.52).rotation.x = PI / 2;
      ring(watch, 0, 0, 0.21, 1.44, gold);
      for (let hour = 0; hour < 12; hour++) {
        const u = (hour * PI) / 6;
        const r = 1.24 * sin(u);
        halo.push([
          (36 - 0.24) * sin(a) - r * cos(a),
          peak * 0.7 + 1.24 * cos(u),
          (36 - 0.24) * cos(a) + r * sin(a),
          0.08,
          0.16,
          0.08,
          ivory,
        ]);
      }
      box(watch, ivory, 0, 0.51, 0.27, 0.066, 0.96, 0.06, true);
      box(watch, ivory, 0.32, 0, 0.27, 0.67, 0.08, 0.06, true);
      braces.push([
        (radius + 36) * 0.5 * sin(a),
        peak * 0.7,
        (radius + 36) * 0.5 * cos(a),
        0.46,
        0.44,
        radius - 36,
        gold,
        0,
        a,
      ]);
    }
    for (let n = 0; n < h - 1; n += 2) {
      lamps.push([
        x - sin(a) * 1.35,
        h - n - 6,
        z - cos(a) * 1.35,
        0.37,
        0.86,
        0.16,
        i % 3 ? 0xffc174 : 0xff7c47,
        0,
        a,
      ]);
    }
  }
  finishSurface(batch(scene, cube, edges), "limestone", 2, 7);
  finishSurface(batch(scene, cube, braces), "bronze");
  finishSurface(
    batch(scene, new T.ConeGeometry(1, 1, 6), turrets),
    "slate",
    2,
    2,
  );
  batch(scene, round, halo, false, new T.MeshBasicMaterial());
  batch(scene, cube, roman);
  batch(scene, cube, lamps, false, new T.MeshBasicMaterial());
  // Two monumental watchmakers on the northern parapet.
  exhibit(scene, "statue.glb", [
    [-9, -3, -33, 20, 0.3],
    [9, -3, -33, 20, -0.3],
  ]);
  const gears = [],
    towns = [],
    targets = [],
    homes = [],
    crowd = [];
  const circle = (parent, r, y, col) => {
    const a = ring(parent, 0, y, 0, r, col);
    a.rotation.x = PI / 2;
    return a;
  };
  function gear(x, z, r, teeth, dir) {
    const a = group(scene, x, 0, z),
      parts = [];
    finishSurface(
      mesh(a, copper, 0x734934, 0, -1.1, 0, r, 1.35, r),
      "bronze",
      7,
      7,
    );
    for (let j = 0; j < teeth; j++) {
      const angle = (tau * j) / teeth;
      parts.push([
        r * sin(angle),
        -1.12,
        r * cos(angle),
        (0.46 * tau * r) / teeth,
        1.35,
        1.18,
        gold,
        0,
        angle,
      ]);
    }
    for (let j = 0; j < 8; j++) {
      const angle = (tau * j) / 8;
      parts.push([
        0.5 * r * sin(angle),
        -0.37,
        0.5 * r * cos(angle),
        0.66,
        0.22,
        r * 0.81,
        gold,
        0,
        angle,
      ]);
    }
    finishSurface(batch(a, cube, parts), "bronze", 2, 1);
    mesh(a, copper, 0x155459, 0, -0.44, 0, r * 0.9, 0.16, r * 0.9);
    circle(a, r * 0.92, -0.28, gold);
    circle(a, r * 0.77, -0.25, 0xefa04a);
    gears.push({ a, dir });
    return a;
  }
  const center = gear(0, 0, 8, 32, -1);
  const handPivot = group();
  const hand = group(handPivot, 0, 6.65, 0);
  box(hand, 0x993829, 0, 0, -15, 0.87, 0.22, 27);
  for (const s of [-1, 1])
    box(hand, 0xff7845, s * 0.45, 0.1, -15, 0.1, 0.13, 27, true);
  for (let i = 0; i < 11; i++)
    mesh(
      hand,
      round,
      0xff614c,
      0,
      0.21,
      -3.5 - i * 2.3,
      0.29,
      0.09,
      0.29,
      true,
    );
  mesh(center, copper, gold, 0, 1.5, 0, 1.75, 3, 1.75);
  mesh(center, round, 0xffcd83, 0, 3, 0, 1.89, 1.89, 1.89, true);
  const axis = V(0, 6.7, 0);
  for (let i = 0; i < 4; i++) {
    const a = ((i + 0.5) * PI) / 2;
    const g = gear(17.2 * sin(a), 17.2 * cos(a), 9, 36, 8 / 9);
    const buildings = [],
      roofs = [],
      windows = [],
      rails = [];
    for (let j = 0; j < 16; j++) {
      const angle = ((j + 0.5) * tau) / 16;
      const r = j % 2 ? 6.42 : 5.68,
        x = r * sin(angle),
        z = r * cos(angle),
        h = 1.35 + rand(1.7);
      buildings.push([
        x,
        h * 0.5 - 0.23,
        z,
        1.48,
        h,
        1.46,
        j % 2 ? 0xc9a77d : 0xf1d6b0,
        0,
        angle,
      ]);
      for (let s of [-1, 1])
        rails.push(
          [x, h - 0.11, z, 1.67, 0.13, 1.66, 0x99582b, 0, angle],
          [
            x + s * 0.66 * cos(angle),
            h * 0.5 - 0.23,
            z - s * 0.66 * sin(angle),
            0.12,
            h,
            1.53,
            0x704e33,
            0,
            angle,
          ],
        );
      roofs.push([
        x,
        h + 0.23,
        z,
        1.27,
        1.25,
        1.19,
        j % 3 ? 0x32777a : 0x99514b,
        0,
        angle,
      ]);
      for (let sign of [-1, 1])
        for (let k = 0.35; k < h - 0.31; k += 0.63) {
          windows.push([
            x + sign * 0.755 * sin(angle),
            k,
            z + sign * 0.755 * cos(angle),
            0.46,
            0.34,
            0.065,
            colors[i],
            0,
            angle,
          ]);
        }
      rails.push([8 * sin(angle), 0.2, 8 * cos(angle), 0.1, 1, 0.1, gold]);
    }
    finishSurface(batch(g, cube, buildings), "plaster", 1, 2);
    finishSurface(batch(g, new T.ConeGeometry(1, 1, 4), roofs), "slate", 2, 1);
    batch(g, cube, windows, false, new T.MeshBasicMaterial());
    batch(g, cube, rails);
    const town = group(g, 0, 0, 0);
    towns.push(town);
    const tower = group(g, 0, 0, 3.35);
    mesh(tower, rod, 0xb98763, 0, 1.3, 0, 1.14, 3, 1.14);
    const jewel = mesh(
      tower,
      round,
      colors[i],
      0,
      3.13,
      0,
      0.83,
      0.83,
      0.83,
      true,
    );
    homes.push(jewel);
    const eye = ring(tower, 0, 4.5, 0, 1.27, colors[i]);
    targets.push(eye);
    const person = riverPilot(i);
    g.add(person);
    person.scale.setScalar(0.65);
    crowd.push(person);
    for (const sign of [-1, 1])
      mesh(town, rod, gold, sign * 1.34, 1.6, 0, 0.12, 3.55, 0.12);
    circle(town, 1.5, 2, colors[i]);
  }
  const speed = V(),
    moth = group(),
    flaps = [];
  for (let sign of [-1, 1]) {
    const wing = group(moth, sign * 0.17, 0.09, 0);
    flaps.push(wing);
    for (let j = 0; j < 2; j++) {
      const shape = mesh(
        wing,
        round,
        j ? 0xdc633d : 0xffba48,
        sign * (j ? 0.72 : 1),
        0,
        j ? 0.42 : -0.25,
        j ? 0.78 : 1.32,
        0.068,
        j ? 0.42 : 0.65,
      );
      shape.rotation.y = sign * (j ? -0.42 : 0.28);
      mesh(
        wing,
        round,
        0x263450,
        sign * (j ? 0.94 : 1.42),
        0.048,
        j ? 0.61 : -0.4,
        0.25,
        0.047,
        0.205,
      );
      mesh(
        wing,
        round,
        ivory,
        sign * (j ? 0.94 : 1.42),
        0.087,
        j ? 0.61 : -0.4,
        0.135,
        0.041,
        0.107,
        true,
      );
    }
    mesh(
      moth,
      rod,
      ivory,
      sign * 0.2,
      0.18,
      -0.76,
      0.018,
      0.84,
      0.018,
      true,
    ).rotation.set(-1, 0, -sign * 0.4);
  }
  mesh(moth, round, 0x4d293e, 0, 0, 0, 0.27, 0.26, 1);
  mesh(moth, round, 0xffd773, 0, 0, -0.6, 0.34, 0.33, 0.34);
  const cargo = mesh(
    moth,
    round,
    0x96fcff,
    0,
    0.31,
    0.04,
    0.29,
    0.29,
    0.29,
    true,
  );
  const beacon = gem(scene, 0, 0, 0, 0xfff5ac);
  const robber = group();
  const blade = ring(robber, 0, 0, 0, 1.72, 0xff4d53);
  mesh(robber, round, 0x2d1e36, 0, 0, 0, 0.85, 0.76, 0.85);
  for (let j = 0; j < 8; j++) {
    let a = (j * PI) / 4;
    box(
      robber,
      gold,
      1.45 * sin(a),
      1.45 * cos(a),
      0,
      0.33,
      1.74,
      0.23,
    ).rotation.z = -a;
  }
  mesh(robber, round, 0xff5359, 0, 0, 0.71, 0.39, 0.4, 0.4, true);
  const shock = circle(scene, 1, 6.7, 0xff553e);
  const seal = V(),
    goalPoint = V();
  let t = 0,
    tiny = true,
    frame = 0.44,
    guard = 0,
    energy = 3,
    boost = 0,
    ready = 0,
    bank = 0;
  const stage = () => state.stage;
  const finished = () => stage() === 3;
  const done = () => (stage() === 0 ? state.lit : state.rescued);
  const first = () => cities.findIndex((_, i) => !done().includes(i));
  let choice = state.load ?? first();
  function locate() {
    if (finished()) return goalPoint.copy(axis);
    if (state.load != null) {
      if (stage() === 0) return goalPoint.copy(axis);
      if (stage() === 1)
        return targets[(state.load + 2) % 4].getWorldPosition(goalPoint);
      return goalPoint.copy(robber.position);
    }
    if (stage() === 2) return goalPoint.copy(seal);
    return targets[choice].getWorldPosition(goalPoint);
  }
  function face() {
    const q = locate();
    pendingX = pendingY = 0;
    yaw = Math.atan2(p.x - q.x, p.z - q.z);
    pitch = -0.42;
  }
  function reset() {
    p.set(0, 4.5, 9);
    energy = 3;
    guard = 3;
    boost = 0;
    speed.setScalar(0);
    tiny = state.load == null;
  }
  reset();
  const dist = (q) => Math.hypot(p.x - q.x, p.z - q.z);
  const correct = () => (state.load == null ? tiny : !tiny);
  const inRange = () => dist(locate()) < (state.load == null ? 2.7 : 3.65);
  function resize() {
    if (finished()) return;
    tiny = !tiny;
    note(tiny ? 24 : 11);
  }
  function serve() {
    if (finished()) return resolve("Common hour");
    if (!inRange()) {
      face();
      return;
    }
    if (!correct()) {
      resize();
      return;
    }
    if (state.load == null) {
      state.load = stage() === 2 ? 0 : choice;
      guard = 2;
      save();
      note(22);
      face();
      return;
    }
    const from = state.load;
    delete state.load;
    if (stage() === 2) state.cores++;
    else done().push(from);
    const count = stage() === 2 ? state.cores : done().length;
    if (count === (stage() === 2 ? 3 : 4)) {
      state.stage++;
      speed.setScalar(0);
      guard = 4;
      const [title, line] = [
        [
          "The missing day",
          "The gears turn again. The man who sold us tomorrow has sent his collectors. Move one family from each borough across the dial.",
        ],
        [
          "The tax collector",
          "The automaton carries every missing hour. Steal three orbiting keys. Shrink below the red wave. Grow at the ruby eye.",
        ],
        [
          "The last vote",
          "One bell lets the towns trade safely. Four bells let each town set its own workday. Who should own the hours?",
        ],
      ][stage() - 1];
      shot(title, line, axis, 6, 5);
    } else
      tell(
        stage() === 2
          ? "The red eye fractures."
          : cities[from] +
              (stage() === 0
                ? " winds its clock again."
                : " opens a new home."),
      );
    choice = first();
    save();
    note(28);
    face();
  }
  function resolve(legacy) {
    state.legacy = legacy;
    save();
    requestFrontier(false);
    shot(
      legacy,
      legacy === "Common hour"
        ? "The four bells sound together. Night Post shelter lasts 0.85 seconds longer."
        : "The clocks split. Letters now reach for you from another 42 centimetres.",
      null,
      6,
      4,
    );
  }
  const alternative = tool("Free the towns", () => resolve("Free towns"));
  const swap = tool("Change size", resize);
  const route = tool("Next town", () => {
    if (route.hidden) return;
    do {
      choice = (choice + 1) % 4;
    } while (done().includes(choice));
    face();
  });
  const burst = tool("Dash", () => {
    if (finished() || ready > 0) return;
    boost = 0.4;
    guard = max(guard, 0.54);
    ready = 3;
  });
  tool("Back to Night Post", () => requestFrontier(false));
  const replay = tool("Replay", () => {
    book.watch = {
      stage: 0,
      lit: [],
      rescued: [],
      cores: 0,
      crashes: 0,
      legacy: state.legacy,
    };
    save();
    requestFrontier(true);
  });
  const track = tool("Face target", face);
  extraKey = (k) => {
    if (k === "KeyF") face();
    if (k === "KeyQ") resize();
    if (k === "KeyC") route.onclick();
    if (k === "ShiftLeft" || k === "ShiftRight") burst.onclick();
  };
  journal = () =>
    "<h3>The Clockwork Republic</h3><p>Each borough sits on a moving gear. Fly small to collect a spring, passenger or key. Grow to deliver it. Small moths fly beneath the clock hand. A dash slips through its sweep. Three hits send you back to the dial. Completed deliveries stay saved.</p><p>" +
    cities
      .map(
        (name, i) =>
          name +
          "    " +
          (state.rescued.includes(i)
            ? "Safe"
            : state.lit.includes(i)
              ? "Running"
              : "Stopped"),
      )
      .join("<br>") +
    "</p><p>Returns    " +
    state.crashes +
    "</p>";
  $("#keys").textContent =
    "WASD   Fly    Drag   Steer    F   Face target    Q   Change size    Space   Interact    Shift   Dash    C   Next town";
  $("#chapter").textContent = "The Clockwork Republic";
  function animate() {
    for (const { a, dir } of gears) a.rotation.y = t * dir * 0.24;
    for (let j = 0; j < 4; j++) {
      const a = t * 0.65 + j;
      const npc = crowd[j];
      npc.position.set(4.21 * sin(a), -0.17, 4.21 * cos(a));
      npc.rotation.y = a - PI / 2;
      npc.tick(t + j, true);
      homes[j].scale.setScalar(state.lit.includes(j) ? 1 : 0.48);
      towns[j].rotation.y = t;
      targets[j].rotation.y = -gears[j + 1].a.rotation.y - yaw;
    }
    const angle = t * (0.72 + stage() * 0.17);
    const period = 4.75 - state.cores * 0.42;
    const pulse = (t % period) / period;
    shock.visible = stage() === 2 && pulse > 0.18;
    shock.position.x = 17 * sin(t * 0.34);
    shock.position.z = -14 * cos(t * 0.53);
    shock.scale.setScalar(0.9 + max(0, pulse - 0.18) * 22);
    handPivot.rotation.y = angle;
    hand.visible = !finished();
    seal.set(12 * cos(t * 0.45), 4.5, 12 * sin(t * 0.45));
    robber.visible = stage() === 2;
    robber.position.set(17 * sin(t * 0.34), 6.7, -14 * cos(t * 0.53));
    robber.rotation.z = t * 1.6;
    blade.rotation.x = t;
    spark.rotation.y = 0.013 * t;
  }
  animate();
  face();
  update = (dt) => {
    t += dt;
    animate();
    boost = max(0, boost - dt);
    ready = max(0, ready - dt);
    guard = max(0, guard - dt);
    const move = inputs();
    const factor = boost > 0 ? 26 : tiny ? 14 : 10;
    speed.lerp(move.multiplyScalar(factor), 1 - exp(-dt * 8));
    p.addScaledVector(speed, dt);
    p.y = mix(p.y, tiny ? 4.5 : 6.7, 1 - exp(-dt * 10));
    if (Math.hypot(p.x, p.z) > 28.5) {
      const f = 28.5 / Math.hypot(p.x, p.z);
      p.x *= f;
      p.z *= f;
    }
    const r = handPivot.rotation.y;
    const along = -sin(r) * p.x - cos(r) * p.z;
    const side = cos(r) * p.x - sin(r) * p.z;
    const blast =
      shock.visible && abs(dist(shock.position) - shock.scale.x) < 0.75;
    if (
      !finished() &&
      !tiny &&
      guard <= 0 &&
      ((along > 3 && abs(side) < 1.19) || blast)
    ) {
      guard = 2;
      if (--energy === 0) {
        state.crashes++;
        delete state.load;
        reset();
        save();
        tell("The dial caught you. Completed visits are safe.");
      } else {
        speed.set(8 * cos(r), 0, -8 * sin(r));
        tell(
          blast
            ? "Shock wave. Shrink below the red ring."
            : "Clock strike. Shrink or dash through the next sweep.",
        );
      }
    }
    frame = mix(frame, tiny ? 0.44 : 0.94, 1 - exp(-dt * 10));
    bank = mix(
      bank,
      clamp(speed.x * cos(yaw) - speed.z * sin(yaw), -6, 6) * -0.07,
      1 - exp(-dt * 8),
    );
    moth.position.copy(p);
    moth.position.y += 0.1 * cos(t * 5);
    moth.rotation.set(0.05 * sin(t * 5), yaw, bank, "YXZ");
    moth.scale.setScalar(frame || 0.44);
    for (let i = 0; i < 2; i++)
      flaps[i].rotation.z =
        (i ? 1 : -1) * (0.28 + 0.73 * sin(t * (tiny ? 19 : 13)));
    cargo.visible = state.load != null;
    const q = locate();
    beacon.position.copy(q);
    beacon.position.y += 1.4 + 0.25 * sin(3 * t);
    beacon.rotation.y = t;
    beacon.visible = !finished();
    const d = clamp(-pitch, 0.25, 1.08);
    cam.position.set(
      p.x + sin(yaw) * 7,
      p.y + 1.95 + 8 * d,
      p.z + cos(yaw) * 7,
    );
    cam.lookAt(p.x - sin(yaw) * 4, p.y, p.z - cos(yaw) * 4);
    route.hidden = stage() > 1 || state.load != null || done().length >= 3;
    swap.hidden = burst.hidden = finished();
    alternative.hidden = replay.hidden = !finished();
    burst.textContent = ready > 0 ? "Dash in " + Math.ceil(ready) : "Dash";
    swap.textContent = tiny ? "Grow" : "Shrink";
    const carrying = state.load != null;
    const destination =
      stage() === 2
        ? carrying
          ? "the ruby eye"
          : "the orbiting key"
        : carrying
          ? stage() === 0
            ? "the central spindle"
            : cities[(state.load + 2) % 4]
          : cities[choice];
    goal(
      finished()
        ? "Choose who sets the workday."
        : (correct()
            ? "Fly to "
            : carrying
              ? "Grow and reach "
              : "Shrink and reach ") +
            destination +
            ".",
    );
    meter(
      finished()
        ? "Four boroughs reunited"
        : (tiny ? "Small" : "Large") +
            "    Heart " +
            energy +
            "    " +
            ["Springs", "Families", "Keys"][stage()] +
            " " +
            (stage() === 2 ? state.cores : done().length) +
            " of " +
            (stage() === 2 ? 3 : 4),
    );
    info(
      finished()
        ? "One bell extends shelter. Free towns draw seals closer."
        : headingTo(q) + "    F to aim    Shift to dash",
    );
    track.hidden = finished() || !inRange();
    action(
      finished()
        ? "One shared bell"
        : !inRange()
          ? "Face target"
          : !correct()
            ? tiny
              ? "Grow"
              : "Shrink"
            : carrying
              ? stage() === 2
                ? "Break the seal"
                : "Deliver"
              : stage() === 0
                ? "Wind spring"
                : stage() === 1
                  ? "Board family"
                  : "Take key",
      serve,
    );
  };
  update(0);
  shot(
    "The Clockwork Republic",
    "Grandfather built four towns inside his watch. He gave each one a spring. At midnight somebody came to collect them.",
    axis,
    8,
    7,
  );
  film.rail = [V(-21, 24, -17), V(21, 19, 18), V(0, 3, 0)];
}
