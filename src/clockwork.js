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
  const hands = [];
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
      const long = group(watch),
        short = group(watch);
      hands.push({ long, short, angle: a });
      box(long, ivory, 0, 0.51, 0.27, 0.066, 0.96, 0.06, true);
      box(short, ivory, 0.32, 0, 0.34, 0.67, 0.08, 0.06, true);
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
      // Stone hoods, lintels, copper rails and narrow leaded lights.
      const wy = h - n - 6;
      const trim = (dx, dy, depth, w, high, deep, c) =>
        braces.push([
          x + dx * cos(a) - depth * sin(a),
          wy + dy,
          z - dx * sin(a) - depth * cos(a),
          w,
          high,
          deep,
          c,
          0,
          a,
        ]);
      trim(0, -0.48, 1.46, 1.15, 0.105, 0.39, 0x987757);
      trim(0, 0.48, 1.41, 0.86, 0.09, 0.25, 0xc8a57d);
      trim(0, 0.12, 1.46, 0.44, 0.048, 0.05, 0x543529);
      trim(0, 0, 1.46, 0.034, 0.89, 0.05, 0x382622);
      if ((n + i) % 3 === 0) {
        trim(0, -0.12, 1.72, 1.28, 0.048, 0.07, gold);
        for (let j = -2; j <= 2; j++)
          trim(j * 0.29, -0.29, 1.72, 0.032, 0.39, 0.034, 0x907458);
      }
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
      const chimneyX = x + cos(angle) * 0.56,
        chimneyZ = z - sin(angle) * 0.56;
      rails.push(
        [chimneyX, h + 0.51, chimneyZ, 0.21, 1.08, 0.24, 0x804937, 0, angle],
        [chimneyX, h + 1.04, chimneyZ, 0.3, 0.12, 0.3, 0xd3af87, 0, angle],
      );
      for (let sign of [-1, 1])
        for (let k = 0.35; k < h - 0.31; k += 0.63) {
          const wx = x + sign * 0.8 * sin(angle),
            wz = z + sign * 0.8 * cos(angle);
          rails.push(
            [wx, k - 0.2, wz, 0.69, 0.065, 0.18, 0x654431, 0, angle],
            [wx, k, wz, 0.04, 0.38, 0.048, 0x4a3025, 0, angle],
          );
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
    // Brass veins share the hinge transform. Their inlays follow the camber.
    const inlay = [],
      enamel = [];
    for (let j = 0; j < 11; j++) {
      const a = (j - 5) * 0.135;
      const x = 1.06 + 0.88 * cos(a * 1.68),
        z = -0.24 + 0.48 * sin(a * 1.68) - 0.28 * (x - 1);
      const length = Math.hypot(x - 0.14, z + 0.05);
      inlay.push([
        sign * (0.14 + x) * 0.5,
        0.062,
        (z - 0.05) * 0.5,
        length,
        0.02,
        0.018,
        0x7f3924,
        0,
        -sign * Math.atan2(z + 0.05, x - 0.14),
      ]);
      enamel.push([
        sign * x,
        0.056,
        z,
        0.065,
        0.025,
        0.049,
        j % 2 ? 0xffdd81 : 0x172443,
      ]);
    }
    batch(wing, cube, inlay, false);
    batch(wing, round, enamel, false);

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
  // Stage 3 is the old vote. Never take the vote away from an older save.
  const towing = () => stage() === 4;
  const rail = (state.rail ??= { docked: [], breaks: 0 });
  const finished = () => stage() === 3;
  const done = () => (stage() === 0 ? state.lit : state.rescued);
  const first = () => cities.findIndex((_, i) => !done().includes(i));
  let choice = state.load ?? first();
  function locate() {
    if (towing())
      return goalPoint.copy(
        rail.hit ? docks[rail.pick].position : trams[rail.pick].root.position,
      );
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
    if (towing()) {
      if (rail.hit) {
        brake = !brake;
        boost = 0;
      }
      return;
    }
    if (finished()) return;
    tiny = !tiny;
    note(tiny ? 24 : 11);
  }
  function serve() {
    if (towing()) return hook();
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
      if (stage() === 2) {
        enterRail();
        return;
      }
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
    if (!finished()) return;
    state.legacy = legacy;
    save();
    requestFrontier(false);
    if (rail.docked.length === 4 && !book.citySaga.tramGrant) {
      book.citySaga.tramGrant = true;
      book.citySaga.coins += 6;
      save();
    }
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
    if (towing()) {
      if (rail.hit) return;
      do {
        rail.pick = (rail.pick + 1) % 4;
      } while (rail.docked.includes(rail.pick));
      save();
      face();
      return;
    }
    do {
      choice = (choice + 1) % 4;
    } while (done().includes(choice));
    face();
  });
  const burst = tool("Dash", () => {
    if (finished() || ready > 0 || (towing() && rail.hit && brake)) return;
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
  const oldRoute = tool("Midnight tram", enterRail);
  oldRoute.hidden = true;
  const track = tool("Face target", face);
  extraKey = (k) => {
    if (k === "KeyF") face();
    if (k === "KeyQ") resize();
    if (k === "KeyC") route.onclick();
    if (k === "ShiftLeft" || k === "ShiftRight") burst.onclick();
  };
  journal = () =>
    "<h3>Midnight tram</h3><p>The collector cut the cables. Catch each free carriage with Space. Tow it to the matching halo. A dash can snap a loaded cable. Tap Space to reel it close. Q lowers the landing gear and damps the swing. Stop the carriage inside the ring for one second. Each dock repairs part of your rig. Four arrivals fund six Night Post coins on the first vote.</p><p>" +
    rail.docked.map((i) => cities[i] + "    " + repairs[i]).join("<br>") +
    "</p>" +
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
  const repairs = [
    "Longer cable",
    "Stronger brake",
    "Faster winch",
    "Wider berths",
  ];
  const cabins = [
    "The bakery ovens are still hot.",
    "The orchestra kept playing in the dark.",
    "They stuffed the cracks with sheet music.",
    "There are seedlings in every seat.",
  ];
  const trams = [],
    docks = [];
  let cable,
    warning,
    brake = false,
    dockTime = 0,
    winch = 0;
  const pilotKeys = $("#keys").textContent;
  function railIntro() {
    shot(
      "Midnight tram",
      "The last key cut four carriages loose. Catch one with Space. Tow it to the matching ring. Use Q to brake. The bell keepers are aboard.",
      locate().clone(),
      6,
      6,
    );
  }
  function enterRail() {
    if (towing() || rail.docked.length === 4) return;
    state.stage = 4;
    setupRail();
    save();
    face();
    railIntro();
  }
  function setupRail() {
    $("#keys").textContent =
      "WASD   Fly    F   Aim    C   Select tram    Space   Hook or reel    Q   Brake    Shift   Risk a dash";
    rail.pick ??= 0;
    guard = 3;
    tiny = true;
    p.set(0, 10, 9);
    speed.setScalar(0);
    boost = 0;
    const district = group();
    cable = box(district, 0x8cf9ff, 0, 0, 0, 0.05, 0.05, 1, true);
    warning = box(district, 0xff613b, 0, 0, 0, 0.08, 0.08, 1, true);
    cable.visible = warning.visible = false;
    const struts = [],
      lights = [];
    for (let i = 0; i < 4; i++) {
      // An enamel funicular with timber ribs, illuminated clerestory and two pulley wheels.
      const car = group(district),
        body = [],
        panes = [],
        roof = [];
      for (const side of [-1, 1]) {
        body.push(
          [0, side * 0.65, 0, 1.62, 0.15, 3.46, gold],
          [side * 0.72, -0.35, 0, 0.09, 0.53, 3.14, colors[i]],
        );
        for (let j = -2; j <= 2; j++) {
          body.push([side * 0.74, 0.19, j * 0.76, 0.09, 0.93, 0.075, gold]);
          if (j < 2)
            panes.push([
              side * 0.72,
              0.24,
              j * 0.76 + 0.38,
              0.055,
              0.63,
              0.64,
              ivory,
            ]);
        }
        panes.push([0, 0.12, side * 1.52, 1.38, 0.86, 0.07, ivory]);
        body.push([0, -0.39, side * 1.55, 1.5, 0.48, 0.08, colors[i]]);
        const wheel = ring(car, 0, 0.97, side * 0.79, 0.34, ivory);
        wheel.rotation.y = PI / 2;
        body.push([0, 0.94, side * 0.79, 0.18, 0.64, 0.11, gold]);
        panes.push([0, -0.46, side * 1.67, 0.31, 0.18, 0.2, colors[i]]);
      }
      for (let j = -5; j <= 5; j++) {
        roof.push([
          j * 0.15,
          0.81 - 0.006 * j * j,
          0,
          0.155,
          0.13,
          3.51,
          j % 3 ? 0x1a4650 : gold,
        ]);
      }
      finishSurface(batch(car, cube, body), "bronze");
      batch(car, cube, panes, false, new T.MeshBasicMaterial());
      batch(car, cube, roof, false);
      const pos = car.position;
      const a = (i * PI) / 2;
      pos.set(14 * sin(a), 10, 14 * cos(a));
      const pier = group(district, -19 * sin(a), 10, -19 * cos(a));
      circle(pier, 3.1, 0, colors[i]);
      circle(pier, 3.22, -0.25, ivory);
      for (let j = 0; j < 16; j++) {
        const theta = (j * tau) / 16;
        const x = pier.position.x + 3.3 * sin(theta),
          z = pier.position.z + 3.3 * cos(theta);
        lights.push([x, 9.66, z, 0.14, 0.23, 0.14, colors[i]]);
        if (!(j % 4))
          struts.push(
            [x, 2.42, z, 0.19, 14, 0.19, gold],
            [x, 8.75, z, 0.39, 0.3, 0.39, gold],
          );
      }
      docks.push(pier);
      if (rail.docked.includes(i)) pos.copy(pier.position);
      if (rail.hit && rail.pick === i) pos.copy(p).add(V(0, 0, 2));
      trams.push({ root: car, vel: V() });
    }
    batch(district, cube, struts);
    batch(district, round, lights, false, new T.MeshBasicMaterial());
  }
  function hook() {
    if (film || !towing()) return;
    if (!rail.hit) {
      if (dist(locate()) > 4.6) return face();
      rail.hit = true;
      boost = 0;
      save();
      note(24);
      face();
      tell(cabins[rail.pick] + " Pull towards the ring.");
    } else if (winch <= 0) {
      winch = 1.7;
      note(19);
    }
  }
  const reach = () => (rail.docked.includes(0) ? 10 : 8);
  const slip = () => (rail.docked.includes(3) ? 3.75 : 3.1);
  function advanceRail(dt) {
    const idx = rail.pick;
    for (let i = 0; i < 4; i++) {
      const { root, vel } = trams[i];
      if (rail.docked.includes(i) || (rail.hit && i === idx)) continue;
      const a = (i * PI) / 2 + t * [0.27, -0.39, 0.48, -0.51][i];
      const radius = 14 + sin(t * 0.79 + i) * i * 1.9;
      root.position.set(
        radius * sin(a),
        10 + 0.41 * sin(t * 2 + i),
        radius * cos(a),
      );
      root.rotation.y = PI / 2 + a;
      root.rotation.z = 0.14 * sin(t * 2 + i);
    }
    cable.visible = warning.visible = false;
    if (!rail.hit) return;
    winch = max(0, winch - dt);
    const { root, vel } = trams[idx];
    const pos = root.position;
    const pull = V().subVectors(p, pos);
    const len = pull.length();
    if (len > reach()) {
      rail.hit = brake = false;
      dockTime = winch = 0;
      rail.breaks++;
      save();
      return tell(
        "Cable slipped. Reel in with Space before the line turns red.",
      );
    }
    const tight = winch > (rail.docked.includes(2) ? 0.45 : 1);
    const rest = tight ? 0.35 : brake ? 0.85 : 2;
    const drag = brake ? (rail.docked.includes(1) ? 10 : 7) : 2;
    vel.addScaledVector(
      pull,
      ((tight ? 36 : brake ? 17 : 7) * max(0, len - rest) * dt) /
        max(0.01, len),
    );
    // Bellwater crosswind and Briar's updraft buffet the suspended cabins.
    if (idx % 2 && !brake) vel.x += dt * 6 * sin(t * 1.85);
    vel.multiplyScalar(exp(-drag * dt));
    pos.addScaledVector(vel, dt);
    if (vel.length() > 0.4) root.rotation.y = Math.atan2(vel.x, vel.z);
    root.rotation.z = 0.24 * sin(3 * t) * min(1, vel.length() / 5);
    const line = len > reach() * 0.72 ? warning : cable;
    line.visible = true;
    line.position.copy(pos).lerp(p, 0.5);
    line.lookAt(p);
    line.scale.z = len;
    const dock = docks[idx];
    const stable = pos.distanceTo(dock.position) < slip() && vel.length() < 2;
    dockTime = stable ? dockTime + dt : 0;
    dock.scale.setScalar(slip() / 3.1 + 0.06 * sin(t * 4));
    if (dockTime < 1) return;
    pos.copy(dock.position);
    root.rotation.z = 0;
    rail.docked.push(idx);
    rail.hit = brake = false;
    dockTime = winch = 0;
    line.visible = false;
    if (rail.docked.length === 4) {
      state.stage = 3;
      $("#keys").textContent = pilotKeys;
      shot(
        "The last vote",
        "All four bell keepers arrived. The conductors pledge six coins to the Night Post. One bell for trade, or four independent workdays?",
        axis,
        6,
        5,
      );
    } else {
      rail.pick = cities.findIndex((_, i) => !rail.docked.includes(i));
      tell(cities[idx] + " arrived. " + repairs[idx] + " fitted.");
      face();
    }
    save();
    note(28);
  }
  function railHud(q) {
    const tram = trams[rail.pick].root;
    const close = dist(q) < 4.6;
    const inside = tram.position.distanceTo(q) < slip();
    route.hidden = !!rail.hit || rail.docked.length >= 3;
    route.textContent = "Next tram";
    swap.hidden = !rail.hit;
    swap.textContent = brake ? "Release brake" : "Brake";
    burst.hidden = brake;
    burst.textContent = ready > 0 ? "Dash in " + Math.ceil(ready) : "Dash";
    alternative.hidden = replay.hidden = true;
    track.hidden = !rail.hit;
    goal(
      !rail.hit
        ? "Catch the " +
            cities[rail.pick] +
            " tram. " +
            repairs[rail.pick] +
            " on arrival."
        : inside
          ? brake
            ? "Release movement for one second."
            : "Release movement and press Q to brake."
          : "Tow the tram to the ring. Space reels in the cable.",
    );
    meter(
      "Trams " +
        rail.docked.length +
        " of 4    " +
        (!rail.hit
          ? cities[rail.pick]
          : "Cable " +
            dist(tram.position).toFixed(1) +
            " of " +
            reach() +
            " m    " +
            (brake ? "Brake on" : "Brake off")),
    );
    info(
      dockTime > 0
        ? "Landing " + Math.floor(dockTime * 100) + "%"
        : headingTo(q) + "    F to aim",
    );
    action(
      !rail.hit
        ? close
          ? "Hook tram"
          : "Face tram"
        : winch > 0
          ? "Reeling"
          : "Reel in",
      hook,
    );
  }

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
    hand.visible = !finished() && !towing();
    seal.set(12 * cos(t * 0.45), 4.5, 12 * sin(t * 0.45));
    robber.visible = stage() === 2;
    robber.position.set(17 * sin(t * 0.34), 6.7, -14 * cos(t * 0.53));
    robber.rotation.z = t * 1.6;
    blade.rotation.x = t;
    spark.rotation.y = 0.013 * t;
  }
  animate();
  if (towing()) setupRail();
  face();
  update = (dt) => {
    for (const { long, short, angle } of hands) {
      long.rotation.z = angle - elapsed * 0.21;
      short.rotation.z = angle * 4 - elapsed * 0.0175;
    }
    t += dt;
    animate();
    boost = max(0, boost - dt);
    ready = max(0, ready - dt);
    guard = max(0, guard - dt);
    const move = inputs();
    const factor =
      boost > 0
        ? 26
        : towing() && rail.hit
          ? brake
            ? 3.5
            : 8
          : tiny
            ? 14
            : 10;
    speed.lerp(move.multiplyScalar(factor), 1 - exp(-dt * 8));
    p.addScaledVector(speed, dt);
    p.y = mix(p.y, towing() ? 10 : tiny ? 4.5 : 6.7, 1 - exp(-dt * 10));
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
      !towing() &&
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
    if (towing()) advanceRail(dt);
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
    oldRoute.hidden = !finished() || rail.docked.length === 4;
    if (towing()) return railHud(q);
    route.textContent = "Next town";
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
  if (towing()) return railIntro();
  if (finished())
    return shot(
      "The last vote",
      "One bell lets the towns trade safely. Four bells let each town set its own workday. Who should own the hours?",
      axis,
      6,
      5,
    );
  shot(
    "The Clockwork Republic",
    "Grandfather built four towns inside his watch. He gave each one a spring. At midnight somebody came to collect them.",
    axis,
    8,
    7,
  );
  film.rail = [V(-21, 24, -17), V(21, 19, 18), V(0, 3, 0)];
}
