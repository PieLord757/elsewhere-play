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
  const target = () => {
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
    pitch = -0.13;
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
    if (shifting() || film || state.done) return;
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
      state.done
        ? court
          ? "The council stands trial. Explore freely."
          : "The children are safe. Explore freely."
        : state.refuge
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
  tick(0, 0, false, 0, 0);
  face();
  return { call, skill, tick, face };
}
