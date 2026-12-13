// The prison travels on a closed circuit. Any order of rescues is valid.
// Bank the carriage phase and party at safe moments, never while spotted.
function glassConvoy(floor, spawn, arch, flies, seen, shifting) {
  const state = (book.convoy ??= {
    rescued: [],
    phase: 0,
    alarms: 0,
    refuge: "",
    done: false,
  });
  const freed = state.rescued;
  let clock = state.phase,
    alarm = 0,
    cover = 0,
    cooldown = 0,
    halt = 0;
  let form = 0,
    height = 0,
    preferWild = false,
    chased = false;
  const ground = (x, z) => V(x, floor(x, z), z);
  const near = (v) => Math.hypot(v.x - p.x, v.z - p.z);
  const names = ["Pip", "Ada", "Tern"];
  const lines = [
    "Pip spits out a brass key. “The driver paid us to sing. He never mentioned the cages.”",
    "“You hear that?” Ada presses her ear to the glass. The engine beats in time with her heart.",
    "Tern hands you the driver’s register. Every child has a price. Every signature belongs to the village council.",
  ];
  const bronze = 0xac753a,
    dark = 0x302639,
    mint = 0x74ffdd;
  const glass = new T.MeshStandardMaterial({
    color: 0x83dbea,
    transparent: true,
    opacity: 0.29,
    roughness: 0.12,
    depthWrite: false,
  });
  const beam = new T.MeshBasicMaterial({
    color: 0xff5522,
    transparent: true,
    opacity: 0.22,
    depthWrite: false,
    blending: T.AdditiveBlending,
  });
  const houses = [ground(-155, -54), ground(154, -109)];
  const home = () =>
    houses[state.refuge ? +(state.refuge === "wild") : +preferWild];
  const camps = houses.map((v, i) => {
    let base = group(scene, v.x, v.y, v.z);
    for (let side of [-1, 1]) {
      mesh(base, rod, dark, side * 4, 2, 0, 0.52, 8, 0.52);
      box(base, bronze, side * 4, 5, 0, 1, 0.55, 1);
      gem(base, side * 4, 6.5, 0, i ? mint : 0xffcc88);
      box(base, i ? 0x097972 : 0x8c392f, side * 3, 3.6, 0, 1.4, 2.8, 0.09);
    }
    box(base, dark, 0, 5.6, 0, 11, 0.55, 0.6);
    return tag(base, i ? "Wild pass" : "Village court", () => call(), 7, 380);
  });
  const train = names.map((name, i) => {
    let car = group(),
      cage = group(car),
      wheels = [];
    box(car, dark, 0, 0.94, 0, 3.4, 0.49, 5.8);
    for (let y of [1.23, 4.35]) box(car, bronze, 0, y, 0, 3.2, 0.2, 5.3);
    for (let side of [-1, 1]) {
      for (let z of [-2.4, 0, 2.4])
        box(cage, bronze, 1.44 * side, 2.8, z, 0.15, 3.1, 0.15);
      for (let z of [-1.8, 1.8]) {
        mesh(car, rod, dark, side * 1.68, 0.84, z, 0.86, 0.4, 0.86).rotation.z =
          PI / 2;
        let wheel = group(car, side * 1.91, 0.84, z);
        ring(wheel, 0, 0, 0, 0.61, 0xf6c385).rotation.y = PI / 2;
        box(wheel, bronze, 0, 0, 0, 0.08, 1.32, 0.12);
        box(wheel, bronze, 0, 0, 0, 0.08, 0.12, 1.32);
        wheels.push(wheel);
      }
    }
    box(cage, glass, 0, 2.8, 0, 2.84, 3, 4.8);
    let lamp = group(car, 0, 5, 0);
    gem(lamp, 0, 0, 0, 0xff673d);
    const search = mesh(
      lamp,
      new T.ConeGeometry(8, 28, 16, 1, true),
      beam,
      0,
      -2,
      -13.85,
    );
    search.rotation.x = 1.43;
    const passenger = creature([4, 1, 7][i]);
    scene.add(passenger);
    const label = tag(car, name, () => call(i), 6.2, 175);
    return { car, cage, lamp, passenger, label, wheels };
  });
  // Give every local animal a home in the playable valley.
  fauna.forEach((_, i) =>
    spawn(12 + i, 165 * sin(i * 2.4), -66 + 142 * cos(i * 2.4)),
  );
  spawn(5, -8, -9);
  const checkpoint = () => (state.refuge ? home() : ground(0, 3));
  p.copy(checkpoint());
  function offerGuide() {
    const v = home();
    spawn(state.refuge === "wild" ? 5 : 3, v.x + 5, v.z - 4);
  }
  if (state.refuge) offerGuide();
  const route = (a) => ground(96 * sin(a), -80 + 60 * cos(a));
  function position() {
    train.forEach(({ car, lamp, cage, label, passenger, wheels }, i) => {
      wheels.forEach((w) => (w.rotation.x = clock * 92));
      const a = clock - i * 0.235;
      car.position.copy(route(a));
      car.rotation.y = Math.atan2(96 * cos(a), -60 * sin(a));
      lamp.rotation.y = 1.7 * sin(3 * a + elapsed * 1.3 + i * 2);
      let caught = !freed.includes(i);
      lamp.visible = !halt && !state.done;
      cage.visible = caught;
      label.enabled =
        caught || (i === 0 && state.refuge === "wild" && !state.done);
      if (!caught && label.enabled) label.el.textContent = "Lead engine";
      if (caught) passenger.position.copy(car.position).add(V(0, 1.38, 0));
    });
  }
  position();
  train.forEach(({ passenger }, i) => {
    if (freed.includes(i)) passenger.position.copy(p).add(V(i * 2 - 2, 0, 3));
  });
  const courier = creature(10);
  scene.add(courier);
  const courierTag = tag(courier, "Driver’s raven", () => call(), 1.6, 320);
  // Gaze uses bell tags for interactions that cannot transfer bodies.
  for (const marker of [...camps, courierTag, ...train.map((t) => t.label)]) {
    marker.el.classList.add("bell");
  }
  let foundry;
  const target = () => {
    if (foundry) return foundry.target();
    if (state.done) return home();
    if (state.refuge)
      return state.refuge === "wild" ? train[0].car.position : courier.position;
    if (freed.length === 3) return home();
    return train
      .filter((_, i) => !freed.includes(i))
      .map((t) => t.car.position)
      .sort((a, b) => near(a) - near(b))[0];
  };
  function face() {
    let v = target();
    yaw = Math.atan2(p.x - v.x, p.z - v.z);
    pitch =
      foundry && flies(form)
        ? clamp(
            Math.asin(
              clamp(
                (v.y - floor(v.x, v.z) - height) / Math.max(1, near(v)),
                -1,
                1,
              ),
            ) - 0.12,
            -1.15,
            0.99,
          )
        : -0.13;
  }
  function bank(title, line, v) {
    state.phase = clock;
    save();
    shot(title, line, v.clone().add(V(0, 2, 0)), 6, 10);
  }
  const branch = tool("Choose wild pass", () => {
    if (shifting() || film) return;
    preferWild = !preferWild;
    face();
  });
  const open = tool("Release", () => call());
  if (open.dataset) open.dataset.key = "C";
  function talent(id) {
    const f = family(id);
    return !id
      ? "Forge orders"
      : f === 5
        ? "Stop convoy"
        : f === 7
          ? "Scatter guards"
          : flies(id)
            ? "Cloud veil"
            : "Hide in brush";
  }
  function skill(id) {
    if (foundry) return foundry.skill();
    if (state.done) return true;
    if (cooldown > 0)
      return tell("Recover for " + Math.ceil(cooldown) + " seconds");
    let f = family(id);
    if (f === 5 || f === 7 || !id) {
      if (Math.min(...train.map((t) => near(t.car.position))) > 34)
        return tell("Get within 34 m of a carriage");
      halt = f === 5 ? 9 : f === 7 ? 6 : 4;
      if (f === 7) alarm = 0;
      tell("Convoy stopped for " + halt + " seconds");
    } else {
      cover = flies(id) ? 4 : 7;
      tell("Hidden from the lamps");
    }
    cooldown = 12;
    return true;
  }
  function call(index) {
    if (shifting() || film) return;
    if (foundry) return foundry.call();
    if (state.done) return;
    const v = target(),
      f = family(form);
    if (freed.length < 3) {
      let i = index ?? train.findIndex((t) => t.car.position === v);
      if (freed.includes(i)) return;
      const car = train[i].car.position;
      if (near(car) > (flies(form) ? 15 : f === 5 ? 7 : 9) || height > 16)
        return tell("Move closer to " + names[i] + " and stay low.");
      if (!form && !halt) return tell("Use Space to forge orders first.");
      freed.push(i);
      if (f === 5 && !halt) alarm = 0.72;
      else if (flies(form)) alarm = 0.48;
      else if (![1, 4, 11].includes(f)) alarm = 0.32;
      cover = 3;
      bank(names[i] + " is free", lines[i], car);
    } else if (!state.refuge) {
      if (near(v) > 12 || height > 12)
        return tell("Reach the selected gate first.");
      if (train.some((t) => t.passenger.position.distanceTo(v) > 23))
        return tell("Wait for the children under the gate.");
      state.refuge = preferWild ? "wild" : "court";
      clock = 0;
      halt = cooldown = alarm = 0;
      offerGuide();
      position();
      if (!preferWild) courier.position.copy(ground(-112, -3));
      bank(
        preferWild ? "No more engines" : "The last witness",
        preferWild
          ? "“The engine knows our song,” Ada says. “It’ll find us anywhere.” Break its heart before the guards return."
          : "The council calls the register a forgery. Pip points up. The driver’s raven still carries the original contract.",
        v,
      );
    } else {
      let wild = state.refuge === "wild";
      if (wild && (!halt || near(v) > 10 || height > 9))
        return tell("Stop the lead carriage with Space. Get within 10 m.");
      if (!wild && (!flies(form) || p.distanceTo(v) > 15))
        return tell("Fly within 15 m of the raven.");
      state.done = true;
      alarm = 0;
      bank(
        wild ? "A quiet heart" : "Under oath",
        wild
          ? "Ada misses a beat. For the first time the engine doesn’t answer. The children lead a trail of families into the pass."
          : "Pip reads the contract aloud. One by one the councillors stand and give their names. Tern writes them down.",
        v,
      );
    }
    position();
    face();
  }
  journal = () =>
    "<h3>The Glass Convoy</h3><p>Click wildlife to change bodies. H returns you to human form. F faces your target. Use C near each moving cage in any order.</p>" +
    "<p>Foxes, lynxes and hares open locks silently. Birds reach roof locks from 15 m away. Stay below 16 m. Fly by looking up or down while moving.</p>" +
    "<p>Space hides small animals. Bears halt the train for nine seconds. Wolves clear the alarm. Humans must forge orders first. Use these powers within 34 m.</p>" +
    "<p>Red lamps send everyone back to camp if the alarm fills. Rescued children stay free. Walk them to court to expose the council or to the pass to disappear.</p>" +
    "<p>Alarms triggered " +
    state.alarms +
    "</p>" +
    freed.map((i) => "<p>" + lines[i] + "</p>").join("") +
    (state.done
      ? "<p>" +
        (state.refuge === "wild"
          ? "The engine is silent."
          : "The council stands trial.") +
        "</p>"
      : "") +
    (foundry?.log() || "") +
    album("Field guide", wildlife.slice(1), (i) => seen.has(i + 1));
  function tick(dt, id, transfer, pulse, alt) {
    form = id;
    height = alt;
    cover = max(0, cover - dt);
    cooldown = max(0, cooldown - dt);
    halt = max(0, halt - dt);
    if (!halt && !state.done) clock += dt * (0.048 + freed.length * 0.009);
    position();
    const court = state.refuge === "court";
    courier.visible = courierTag.enabled = court && !state.done;
    if (courier.visible) {
      let x = -112 + 57 * sin(2 * clock),
        z = -55 + 52 * cos(2 * clock);
      courier.position.copy(ground(x, z));
      courier.position.y += 10 + 3 * sin(4 * clock);
      courier.rotation.y = 2 * clock - PI / 2;
      courier.tick(elapsed, true);
    }
    let exposed = false;
    train.forEach(({ car, lamp, passenger }, i) => {
      const loose = freed.includes(i);
      if (state.foundry?.choice) return;
      let moving = false;
      if (loose) {
        const dest = state.refuge ? home() : p;
        const q = passenger.position;
        const dx = dest.x + 3 * (i - 1) - q.x,
          dz = dest.z + 3 - q.z;
        let d = Math.hypot(dx, dz);
        if (d > 1.1) {
          let step = min(1, (dt * (d > 32 ? 16 : 9)) / d);
          q.x += dx * step;
          q.z += dz * step;
          passenger.rotation.y = Math.atan2(-dx, -dz);
          moving = true;
        }
        q.y = floor(q.x, q.z);
      }
      passenger.tick(elapsed + i, moving);
      let a = lamp.rotation.y + car.rotation.y;
      let dx = p.x - car.position.x,
        dz = p.z - car.position.z;
      const ahead = -dx * sin(a) - dz * cos(a);
      if (
        ahead > 0 &&
        ahead < 28 &&
        abs(dx * cos(a) - dz * sin(a)) < ahead * 0.3 + 1
      )
        exposed = true;
    });
    if (!transfer && !state.done) {
      chased = exposed && !cover && !halt && height < 7;
      alarm = clamp(alarm + dt * (chased ? 0.58 : -0.12));
      if (alarm >= 1) {
        state.alarms++;
        p.copy(checkpoint());
        cover = 5;
        alarm = 0;
        face();
        bank(
          "The lamps caught you",
          "Pip’s whistle draws the guards away. Everyone you freed is safe.",
          p,
        );
      }
    }
    if (state.done) {
      const start = !foundry;
      if (start) foundry = buildFoundry();
      foundry.tick(dt, transfer);
      if (start) face();
      arch.visible = false;
      arch.position.copy(foundry.target());
      return;
    }
    const v = target();
    arch.visible = false;
    arch.position.copy(v);
    camps.forEach(
      (c, i) =>
        (c.enabled = freed.length === 3 && !state.refuge && i === +preferWild),
    );
    branch.hidden = freed.length < 3 || !!state.refuge;
    branch.textContent = preferWild
      ? "Choose village court"
      : "Choose wild pass";
    open.hidden = state.done;
    open.textContent = state.refuge
      ? court
        ? "Take contract"
        : "Break engine"
      : freed.length < 3
        ? "Release"
        : "Shelter children";
    btn.hidden = state.done;
    btn.textContent =
      talent(form) + (cooldown ? "  " + Math.ceil(cooldown) + "s" : "");
    $("#chapter").textContent = "The Glass Convoy";
    meter(wildlife[form]);
    goal(
      state.refuge
        ? court
          ? "Catch the raven in flight. Take the contract."
          : "Stop the lead carriage. Break the engine."
        : freed.length === 3
          ? preferWild
            ? "Lead the children to the wild pass."
            : "Lead the children to the village court."
          : !form
            ? "Click an animal or forge orders. Release the children with C."
            : "Approach a carriage. Use C to open it. Avoid red lamps.",
    );
    info(
      headingTo(v) +
        "    " +
        freed.length +
        " of 3 safe    " +
        (halt
          ? "Stopped " + Math.ceil(halt) + "s"
          : cover
            ? "Hidden " + Math.ceil(cover) + "s"
            : "Alarm " + Math.round(100 * alarm) + "%"),
    );
  }
  // The stolen voices have escaped into the landscape. Rescue progress is
  // persistent, but the player never has to reload into a timed challenge.
  function buildFoundry() {
    const wild = state.refuge === "wild",
      mirror = wild ? 1 : -1;
    const story = (state.foundry ??= {
      started: false,
      voices: [],
      gate: 0,
      notes: 0,
      choice: "",
    });
    const captured = story.voices;
    const center = ground(108 * mirror, -203);
    const tower = group(scene, center.x, center.y, center.z);
    const green = 0x236359,
      rope = 0xf7c16a;
    const frame = group(tower, 0, 13, 0);
    for (let i = 0; i < 6; i++) {
      const a = (i * PI) / 3;
      const pillar = group(tower, 5 * sin(a), 0, 5 * cos(a));
      pillar.rotation.y = a;
      mesh(pillar, rod, dark, 0, 7, 0, 0.52, 21, 0.52);
      for (const y of [1, 2, 14, 16])
        mesh(pillar, rod, bronze, 0, y, 0, 0.74, 0.42, 0.74);
      box(pillar, green, 0, 12, 0, 2.4, 4, 0.12);
      mesh(pillar, round, rope, 0, 11, 0.2, 0.46, 0.69, 0.35, true);
      box(pillar, bronze, 0, 15, -1, 6.5, 0.5, 0.83);
    }
    for (let j = 0; j < 3; j++) {
      const r = 9 - 2 * j,
        y = 17 + j * 3;
      mesh(tower, new T.ConeGeometry(r, 5, 6), green, 0, y + 2, 0);
      mesh(
        tower,
        new T.CylinderGeometry(r, r + 0.36, 0.35, 6),
        bronze,
        0,
        y - 0.45,
        0,
      );
    }
    mesh(tower, rod, bronze, 0, 27, 0, 0.22, 7, 0.22);
    const crown = gem(tower, 0, 31, 0, mint);
    const profile = [
      [0.04, 0],
      [1.3, -0.3],
      [1.94, -1],
      [2.4, -4],
      [3, -5],
      [3.35, -5.3],
      [3.3, -5.6],
      [2.75, -5.4],
      [2, -4],
      [1.4, -1.2],
      [0.04, -0.55],
    ];
    mesh(
      frame,
      new T.LatheGeometry(
        profile.map(([x, y]) => new T.Vector2(x, y)),
        32,
      ),
      new T.MeshStandardMaterial({
        color: 0xc68542,
        roughness: 0.39,
        metalness: 0.4,
        side: T.DoubleSide,
      }),
    );
    for (const [y, r] of [
      [-1, 2],
      [-3.7, 2.38],
      [-5.35, 3.38],
    ])
      ring(frame, 0, y, 0, r, rope).rotation.x = PI / 2;
    mesh(frame, rod, dark, 0, -4, 0, 0.28, 5, 0.28);
    mesh(frame, round, bronze, 0, -6.3, 0, 0.76);
    const ripples = [0, 1, 2].map((i) => {
      const echo = ring(tower, 0, 8, 0, 1, i === 1 ? mint : rope);
      echo.rotation.x = PI / 2;
      return echo;
    });
    const wave = ring(tower, 0, 2, 0, 1, mint);
    wave.rotation.x = PI / 2;
    const warden = journeyRanger();
    warden.scale.setScalar(0.84);
    const rune = gem(warden, 0, 2.9, 0, mint);
    rune.scale.setScalar(0.35);
    let beat = 0,
      last = -10,
      alternate = false;
    const paths = [
      [68, -92, 20, 15],
      [149, -132, 31, 17],
      [57, -175, 24, 27],
    ];
    // Two ribbons move in the same prevailing wind. Bending increases
    // with distance from the fastening and carries crests towards the tails.
    const silk = new T.MeshStandardMaterial({
      color: 0xbc3828,
      side: T.DoubleSide,
      roughness: 0.72,
    });
    const flags = [-1, 1].map((side) => {
      const cloth = new T.PlaneGeometry(1, 1, 28, 4);
      const flag = mesh(tower, cloth, silk, side * 4.25, 16, 2.5);
      flag.frustumCulled = false;
      const { position: points, uv } = cloth.attributes;
      return (t) => {
        for (let i = 0; i < points.count; i++) {
          const u = uv.getX(i),
            v = uv.getY(i) - 0.5;
          const wave = sin(9 * u - 4.6 * t + side * 0.65);
          points.setXYZ(
            i,
            13 * u - 1.1 * u * u * (1 + wave * 0.55),
            2 * v * (1 - 0.72 * u) -
              2.1 * u * u +
              u * (0.7 * wave + 0.41 * sin(5 * u - 3 * t)),
            u * (1.54 * wave + 0.19 * v * sin(8 * t + 16 * u) + 2.5 * side),
          );
        }
        points.needsUpdate = true;
        cloth.computeVertexNormals();
      };
    });
    const voices = paths.map(([x, z, rx, rz], i) => {
      const a = creature([4, 7, 2][i]);
      const spark = gem(a, 0, i ? 2.6 : 4, 0, mint);
      const name = names[i] + "’s voice";
      const marker = mark(a, name, 3);
      return {
        a,
        marker,
        spark,
        step(t) {
          const phase = t * (wild ? 0.23 : 0.31) + i * 2;
          a.position.copy(
            ground(mirror * (x + rx * sin(phase)), z + rz * cos(phase)),
          );
          a.rotation.y = Math.atan2(-mirror * rx * cos(phase), rz * sin(phase));
          a.tick(t + i, true);
          spark.rotation.y = t;
        },
      };
    });
    const flight = [
      [33, -96, 12],
      [3, -160, 21],
      [60, -240, 27],
      [108, -203, 32],
    ];
    // The court hands over the upper gate key. The wild animals help on foot.
    if (!wild) flight.splice(2, 1);
    const hoops = flight.map(([x, z, h], i) => {
      const base = ground(mirror * x, z);
      const a = group(scene, base.x, base.y + h, base.z);
      const next = flight[i + 1];
      a.rotation.y = next
        ? Math.atan2(mirror * (next[0] - x), next[1] - z)
        : 0.6;
      ring(a, 0, 0, 0, 8, mint);
      ring(a, 0, 0, 0, 8.4, rope);
      for (let j = 0; j < 8; j++)
        mesh(
          a,
          ball,
          rope,
          8 * sin((j * PI) / 4),
          8 * cos((j * PI) / 4),
          0,
          0.45,
          0.45,
          0.45,
          true,
        );
      return { a, marker: mark(a, "Wind seal " + (i + 1), 0) };
    });
    const keeper = mark(warden, "The bell keeper", 3);
    function mark(a, label, dy) {
      const m = tag(a, label, () => call(), dy, 500);
      m.el.classList.add("bell");
      return m;
    }
    const phase = () =>
      !story.started
        ? 0
        : captured.length < 3
          ? 1
          : story.gate < hoops.length
            ? 2
            : story.notes < 3
              ? 3
              : story.choice
                ? 5
                : 4;
    let helper;
    const needed = () =>
      [
        false,
        ![1, 4, 7, 11].includes(family(form)),
        !flies(form),
        family(form) !== 5,
        false,
        false,
      ][phase()];
    const target = () => {
      if (needed() && helper) {
        const visible = tags
          .filter((a) => a.enabled && a.el.textContent === wildlife[helper.id])
          .sort((a, b) => near(a.obj.position) - near(b.obj.position))[0];
        return visible?.obj.position || helper.anchor;
      }
      if (phase() === 1)
        return voices
          .filter((v, i) => !captured.includes(i))
          .sort((a, b) => near(a.a.position) - near(b.a.position))[0].a
          .position;
      return phase() === 2 ? hoops[story.gate].a.position : warden.position;
    };
    function supply() {
      const origin =
        phase() === 2 && story.gate ? hoops[story.gate - 1].a.position : p;
      const id = [0, 1, 3, 5, 0, 0][phase()];
      if (!id) return;
      const anchor =
        phase() === 3
          ? ground(center.x + 3, center.z + 7)
          : ground(origin.x + 3, origin.z - 4);
      helper = { id, anchor };
      spawn(id, anchor.x, anchor.z);
    }
    if (story.started) {
      p.copy(story.gate ? hoops[story.gate - 1].a.position : center);
      p.y = floor(p.x, p.z);
      supply();
    }
    const ready = () => Math.abs(sin(beat)) < 0.56 && beat - last > 1.5;
    function interact() {
      if (phase() === 2)
        return tell(
          "Inhabit a bird and fly through the seal. Press F to line up.",
        );
      if (phase() === 1) {
        if (![1, 4, 7, 11].includes(family(form)))
          return tell("Borrow a fox, hare, wolf or lynx.");
        const v = target();
        if (near(v) > 10) return tell("Catch a glowing animal within 10 m.");
        const i = voices.findIndex((o) => o.a.position === v);
        captured.push(i);
        bank(
          names[i] + " remembers",
          [
            "“That whistle belongs to your sister. She taught us to call for help.”",
            "“I was the first to give up my voice. They promised the others could leave.”",
            "“There’s another list inside the bell. The names of everyone who paid for our voices.”",
          ][i],
          v,
        );
        if (phase() === 2) supply();
        face();
        return;
      }
      if (near(warden.position) > 14 || height > 12)
        return tell("Come down beside the bell keeper.");
      if (!story.started) {
        story.started = true;
        bank(
          "The stolen choir",
          wild
            ? "Breaking the engine scattered three voices. Our foxes have slowed them down. Catch them before they forget their names."
            : "The council surrendered a key to the upper seal. First, find the three voices they turned into animals.",
          center,
        );
        supply();
        voices.forEach((v) => v.step(elapsed));
        face();
      } else if (phase() === 3) {
        if (family(form) !== 5) return tell("Borrow the bear at the tower.");
        if (!ready())
          return tell("Wait for the bell to swing through the middle.");
        last = beat;
        story.notes++;
        note(9 + story.notes * 3);
        if (story.notes === 3)
          bank(
            "A fourth voice",
            "Your sister is singing under the bell. Give the children back their voices or let her take the last verse.",
            center,
          );
        else save();
      } else if (phase() === 4) {
        story.choice = alternate ? "sister" : "choir";
        tick(0, false);
        bank(
          alternate ? "Four notes" : "Three names",
          alternate
            ? "Your sister sings your name. Pip, Ada and Tern keep their animal bodies. They take turns carrying her echoes across the pass."
            : "Three children walk out of the tower. Pip squeezes your hand. Your sister’s whistle is quiet at last.",
          center,
        );
      }
    }
    branch.onclick = () => {
      if (phase() === 4 && !film) alternate = !alternate;
    };
    const children = [];
    function tick(dt, transfer) {
      const step = phase();
      beat += dt * 1.82;
      crown.rotation.y = elapsed;
      for (const flutter of flags) flutter(elapsed);
      frame.rotation.z = 0.45 * sin(beat);
      ripples.forEach((echo, i) => {
        const age = beat - last - i * 0.33;
        echo.visible = age >= 0 && age < 1.9;
        if (echo.visible) {
          echo.position.y = 8 - age * 3;
          echo.scale.setScalar(2.5 + age * 15);
        }
      });
      wave.visible = step === 3;
      wave.scale.setScalar(ready() ? 9 : 3 + 4 * Math.abs(sin(beat)));
      warden.position.copy(
        ground(
          center.x + sin(elapsed * 0.57) * 3,
          center.z + 7 + cos(elapsed * 0.57) * 2,
        ),
      );
      warden.rotation.y = Math.atan2(
        -3 * cos(elapsed * 0.57),
        2 * sin(elapsed * 0.57),
      );
      warden.tick(elapsed, true);
      rune.rotation.y = elapsed;
      keeper.enabled = step !== 1 && step !== 2 && step !== 5;
      voices.forEach(({ a, marker, step: run }, i) => {
        marker.enabled = a.visible = step === 1 && !captured.includes(i);
        if (a.visible) run(elapsed);
      });
      hoops.forEach(({ a, marker }, i) => {
        marker.enabled = a.visible = step === 2 && story.gate === i;
        a.rotation.z = elapsed * 0.42;
      });
      if (step === 5) {
        for (let i = 0; i < 3; i++) {
          const human = story.choice === "choir";
          const child = (children[i] ??= human
            ? journeyRanger()
            : train[i].passenger);
          train[i].passenger.visible = !human;
          if (human) child.scale.setScalar(0.63 + i * 0.06);
          let a = elapsed * 0.8 + (i * 2 * PI) / 3,
            r = human ? 6 : 11;
          child.position.copy(
            ground(center.x + r * sin(a), center.z + r * cos(a)),
          );
          child.rotation.y = a - PI / 2;
          child.tick(elapsed + i, true);
        }
      }
      const v = target();
      if (
        !transfer &&
        !film &&
        step === 2 &&
        flies(form) &&
        p.distanceTo(v) < 8
      ) {
        story.gate++;
        note(9 + story.gate * 3);
        if (phase() === 3) {
          supply();
          bank(
            "The great bell",
            "Ada’s voice is inside the bronze. Land by the keeper. A bear can strike the bell as it swings past the middle.",
            center,
          );
        } else save();
        face();
        return;
      }
      branch.hidden = step !== 4;
      branch.textContent = alternate ? "Choose children" : "Choose sister";
      open.hidden = needed() || step === 2 || step === 3 || step === 5;
      open.textContent = [
        "Speak",
        "Catch voice",
        "",
        "Strike bell",
        alternate ? "Call sister" : "Free children",
        "",
      ][step];
      btn.hidden = needed() || (step !== 2 && step !== 3);
      btn.textContent =
        step === 3 ? "Strike bell" : family(form) === 3 ? "Climb" : "Wingbeat";
      $("#chapter").textContent = "The stolen choir";
      meter(wildlife[form]);
      goal(
        flies(form) && height > 12 && [0, 3].includes(step)
          ? "Press H to land beside the bell keeper."
          : needed() && helper
            ? "Press F to find " +
              (helper.id === 3 ? "an " : "a ") +
              wildlife[helper.id].toLowerCase() +
              ". Click to inhabit it."
            : [
                "Meet the bell keeper beyond the pass.",
                "Chase glowing animals and press C.",
                "Fly through the wind seal. Press F to aim.",
                "Press Space when the bell is centered.",
                "Choose whose voice to return. Press C to confirm.",
                story.choice === "choir"
                  ? "The children are human again."
                  : "The animals carry your sister’s song.",
              ][step],
      );
      info(
        headingTo(v) +
          "    " +
          [
            "",
            captured.length + " of 3 voices",
            story.gate +
              " of " +
              hoops.length +
              " seals    " +
              Math.round(v.y - p.y) +
              " m vertically",
            story.notes + " of 3 notes    " + (ready() ? "Strike now" : "Wait"),
            "",
            "",
          ][step],
      );
    }
    return {
      tick,
      target,
      call: interact,
      skill() {
        if (phase() === 3) {
          interact();
          return false;
        }
        return true;
      },
      log: () =>
        "<h3>The stolen choir</h3><p>Meet the keeper. Chase three voices as a fox. Switch to an eagle near the last voice. F aligns your flight. Fly forward through the seals, then press H to land. Strike three notes as a bear when the ring expands.</p><p>" +
        (wild
          ? "The pack slows the voices."
          : "The court key opens one seal.") +
        "</p><p>Voices recovered    " +
        captured.map((i) => names[i]).join(", ") +
        "</p><p>Wind seals    " +
        story.gate +
        " of " +
        hoops.length +
        "</p><p>Notes    " +
        story.notes +
        " of 3</p>" +
        (story.choice
          ? story.choice === "choir"
            ? "<p>Pip, Ada and Tern have their bodies back. Your sister’s voice remains in the tower.</p>"
            : "<p>The pack remembers your sister’s last song. She walks with you now.</p>"
          : ""),
    };
  }
  tick(0, 0, false, 0, 0);
  face();
  return { call, skill, tick, face };
}
