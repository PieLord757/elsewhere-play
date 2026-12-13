// The track and the coaches share an arc length parameter. The couplers
// stay together through the turns, even on the climb over West crag.
function lastExpress() {
  const route = new T.CatmullRomCurve3(
    [
      [0, 26, -29],
      [-75, 44, -73],
      [-151, 68, -175],
      [-20, 59, -213],
      [89, 62, -120],
      [164, 34, 4],
      [89, 52, 134],
      [-115, 45, 77],
    ].map((a) => V(...a)),
    true,
  );
  const length = route.getLength(),
    n = Math.ceil(length / 3);
  const rails = [];
  function pose(u) {
    const a = route.getPointAt(u),
      d = route.getTangentAt(u);
    return { a, yaw: Math.atan2(d.x, d.z), pitch: -Math.asin(d.y) };
  }
  for (let i = 0; i < n; i++) {
    const { a, yaw: y, pitch: x } = pose(i / n);
    for (const k of [-1, 1])
      rails.push([
        a.x + k * 1.2 * cos(y),
        a.y,
        a.z - k * 1.2 * sin(y),
        0.075,
        0.08,
        3.12,
        0xffcb77,
        x,
        y,
      ]);
    rails.push([a.x, a.y - 0.11, a.z, 3.1, 0.09, 0.13, 0x9f807e, x, y]);
  }
  batch(scene, cube, rails, false, new T.MeshBasicMaterial());
  const cars = Array.from({ length: 4 }, (_, i) => {
    const g = group(),
      paint = 0x175457,
      gilt = 0xc17e32;
    const hull = [
      [0, 1, 0, 3.6, 0.48, 11.3, 0x2d2523],
      [0, 1.4, 0, 3.68, 0.19, 11.2, gilt],
    ];
    const lamps = [];
    for (let k of [-1, 1]) {
      for (const z of [-4, -2.5, 2.5, 4])
        hull.push([k * 1.25, 0.52, z, 0.42, 1, 1, 0x212125]);
      if (i)
        for (let j = -4; j <= 4; j++) {
          lamps.push([k * 1.71, 3.2, j * 1.1, 0.08, 1.5, 0.88, 0xffdf98]);
          hull.push([k * 1.76, 3.2, j * 1.1, 0.1, 0.065, 0.9, gilt]);
        }
    }
    if (i)
      hull.push(
        [0, 2.99, 0, 3.4, 3, 10.4, paint],
        [0, 4.42, 0, 3.84, 0.19, 10.9, gilt],
        [0, 4.65, 0, 3.7, 0.3, 10.9, 0x262334],
        [0, 4.91, 0, 2.65, 0.22, 9.7, 0x262334],
      );
    else {
      hull.push(
        [0, 3.05, -3.4, 3.5, 3.5, 3.25, paint],
        [0, 4.99, -3.4, 3.9, 0.23, 3.9, gilt],
      );
      lamps.push([0, 3.58, -3.4, 3.57, 1.27, 2.7, 0xffb952]);
      mesh(g, rod, 0x353942, 0, 2.77, 1.7, 1.29, 7.3, 1.29).rotation.x = PI / 2;
      for (let z of [0, 2.5, 5.2]) ring(g, 0, 2.77, z, 1.31);
      mesh(g, rod, gilt, 0, 4.54, 3.8, 0.49, 1.55, 0.49);
      mesh(g, cone, 0x282538, 0, 5.15, 3.8, 0.89, 1.24, 0.89).rotation.x = PI;
      mesh(g, round, 0xfffdd4, 0, 2.8, 5.36, 0.56, 0.56, 0.21, true);
    }
    batch(g, cube, hull, false);
    batch(g, cube, lamps, false, new T.MeshBasicMaterial());
    return g;
  });
  const plume = Array.from({ length: 12 }, () => mesh(scene, round, 0xbbb8b1));
  let distance = 0;
  function run(dt, t) {
    distance += dt * 11;
    cars.forEach((g, i) => {
      const { a, yaw, pitch } = pose((1 + (distance - i * 11.6) / length) % 1);
      g.position.copy(a);
      g.rotation.set(pitch, yaw, 0.025 * sin(t * 1.7 + i), "YXZ");
    });
    plume.forEach((b, j) => {
      const f = (j / 12 + t * 0.45) % 1;
      b.position.copy(
        route.getPointAt((1 + (distance + 4 - 21 * f) / length) % 1),
      );
      b.position.y += 5.7 + 8 * f;
      b.position.x += 2 * f * sin(j);
      b.scale.setScalar(0.27 + 1.23 * sin(f * PI));
    });
  }
  run(0, 0);
  return { cars, run };
}

const nightPassengers = [
  [
    1,
    "Neri",
    "The postmaster tossed our letters into the gale. Mine has two thumbprints. One is smaller than a pea.",
    "My son will know me by the ink on my hand.",
    "A boy at the station presses his thumb to the envelope. He waits for the next train.",
  ],
  [
    2,
    "Sol",
    "I locked the school when I left. Listen. Those are swifts in the attic. Soak the roof before it falls.",
    "We open every window. Sol stays on the steps until the last bird leaves.",
    "The school bell rings inside an empty carriage. Sol stays to teach the birds.",
  ],
  [
    3,
    "Ona",
    "My girls planted these trees on my birthday. Stand still beneath each one. You'll hear them counting my years.",
    "I can hear my girls arguing over who gets to carry my bag.",
    "Three seeds ride in a paper cup. Ona will never see them bloom.",
  ],
  [
    4,
    "Tavi",
    "We marked our wedding night in stars. Can you play them back to me? Low, high, then the one between.",
    "She remembered our song. I heard her singing from the platform.",
    "A woman hums three notes on the platform. Nobody answers.",
  ],
  [
    6,
    "Renn",
    "I used to race Ivo through the pass. On the day of the flood he let me win. I wish I knew why.",
    "Ivo waited for you. I saw him turn back before the bridge gave way.",
    "A brass medal rolls under a seat. The ribbon still smells of the sea.",
  ],
  [
    7,
    "Kit",
    "I hid when the tide came up. Dad said to ring the bell when I saw his light. Will you help me?",
    "Dad has been rowing in circles for years. He can sleep now.",
    "The bell goes on ringing. Out at sea, a little boat changes course.",
  ],
];

function sevenNights(pos, brother, face) {
  const train = lastExpress(),
    car = train.cars[1],
    gate = pos(5);
  const tickets = (book.tickets ??= {});
  const nights = () => 7 - Object.values(tickets).reduce((a, b) => a + b, 0);
  const crew = () => Object.values(tickets).filter((x) => x === 2).length;

  book.step ??= 0;
  let selectedIsland = nightPassengers.findIndex((_, j) => !tickets[j]),
    choice = "",
    clock = 0,
    still = 0,
    remaining = 0;
  const active = () => book.passenger != null;
  const aboard = () => active() && book.step === 3;
  const done = () => !!book.fate;
  const people = nightPassengers.map(([k, name, line], i) => {
    const host = ranger(true),
      at = pos(k);
    host.position.copy(at);
    const lamp = group(scene, at.x, at.y + 5, at.z);
    mesh(lamp, round, 0xffc652, 0, 0, 0, 0.58, 1, 0.58, true);
    ring(lamp, 0, 0, 0, 1.55);
    const lanterns = [];
    for (let j = 0; j < 60; j++) {
      const a = j * 2.4,
        d = 12 + sin(j * 8) * 7;
      lanterns.push([
        d * cos(a),
        j * 0.83,
        d * sin(a),
        0.25,
        0.52,
        0.25,
        j % 2 ? 0xffcf83 : 0xffa145,
      ]);
    }
    const vigil = batch(lamp, cube, lanterns, false, new T.MeshBasicMaterial());
    const call = tag(
      host,
      "Hear " + name,
      () => {
        if (film || !call.enabled || p.distanceTo(at) > 14) return;
        book.passenger = i;
        book.step = 0;
        save();
        shot(name, line, at.clone().add(V(0, 1.7, 0)), 7, 5);
      },
      3,
      26,
    );
    return { at, lamp, vigil, host, call, name };
  });
  const targets = [0, 1, 2].map((j) => {
    const g = group();
    g.name = "night" + j;
    const halo = ring(g, 0, 0, 0, 4);
    const spark = mesh(g, round, 0xffe28c, 0, 0, 0, 0.6, 0.9, 0.6, true);
    const letter = box(g, 0xfffae5, 0, 0, 0, 2.8, 1.5, 0.13, true);
    const mark = tag(g, "", () => hit(j), 4.5, 62);
    return { g, halo, spark, letter, mark };
  });
  // The same flock sits above the school until Sol's roof is doused,
  // then takes a wider orbit around the chimneys for the rest of this save.
  const swifts = Array.from({ length: 7 }, () => {
    const g = group();
    const wings = [-1, 1].map((sign) =>
      mesh(g, round, 0xffeeba, 0.54 * sign, 0, 0, 0.65, 0.06, 0.21, true),
    );
    mesh(g, round, 0x383041, 0, 0, 0, 0.15, 0.17, 0.48);
    return { g, wings };
  });
  const blaze = group();
  const tongues = Array.from({ length: 10 }, (_, i) =>
    mesh(
      blaze,
      cone,
      i % 2 ? 0xffb532 : 0xf66432,
      cos(i * 2.4) * 2,
      0,
      sin(i * 2.4) * 2,
      1,
      4,
      1,
      true,
    ),
  );
  const signal = group();
  for (let j = 0; j < 3; j++) ring(signal, 0, 0, 0, 2 + j * 0.95, 0x79edff);
  const seat = tag(
    car,
    "Catch the express",
    () => {
      if (!film && seat.enabled && aboard() && p.distanceTo(car.position) < 22)
        choice = "train";
    },
    6,
    75,
  );
  const meet = tag(
    brother,
    "Talk to Ivo",
    () => {
      if (film || !meet.enabled || p.distanceTo(gate) > 16) return;
      choice = "gate";
      shot(
        "Ivo",
        crew() >= 2
          ? "The others learned the line. If we share the watch, I can come home on weekends."
          : nights() >= 2
            ? "I've been setting two places at the table for ten years. Can we go now?"
            : "The tide took my seat. Please don't give up yours too.",
        gate.clone().add(V(0, 2, 0)),
        6,
        4,
      );
    },
    3,
    32,
  );
  function issue(cost) {
    if (film || choice !== "train" || cost > nights()) return;
    const i = book.passenger;
    tickets[i] = cost;
    choice = "";
    delete book.passenger;
    book.step = 0;
    selectedIsland = people.findIndex((_, j) => !tickets[j]);
    save();
    shot(
      people[i].name,
      nightPassengers[i][cost === 2 ? 3 : 4],
      car.position,
      6,
      10,
    );
  }
  const outcomes = {
    home: "Ivo falls asleep before the first bend. I cut his bread into strips, the way he used to cut mine.",
    stay: "We hang our coats beside the gate. The next time someone calls from the water, two of us answer.",
    alone:
      "The light in Ivo's kitchen gets smaller. I keep watching long after I can see it.",
    relay:
      "The passengers pass a brass key from hand to hand. Every seventh night, Ivo and I come back to drive.",
  };
  function end(fate) {
    if (
      film ||
      choice !== "gate" ||
      (fate === "relay" && crew() < 2) ||
      (fate === "home" && nights() < 2)
    )
      return;
    choice = "";
    book.fate = fate;
    save();
    shot("Last stop", outcomes[fate], gate.clone().add(V(0, 2, 0)), 8, 13);
  }
  const buttons = [
    tool("Give a seat (2 nights)", () => issue(2)),
    tool("Send memory (1 night)", () => issue(1)),
    tool("Go together (2 nights)", () => end("home")),
    tool("Share the watch", () => end("relay")),
    tool("Stay with Ivo", () => end("stay")),
    tool("Go alone", () => end("alone")),
    tool("Keep exploring", () => (choice = "")),
    tool("Next call", () => {
      for (let j = 0; j < 7; j++) {
        selectedIsland = (selectedIsland + 1) % 7;
        if (!tickets[selectedIsland]) break;
      }
      face(selectedIsland === 6 ? gate : people[selectedIsland].at);
    }),
    tool("Leave task", () => {
      selectedIsland = book.passenger;
      delete book.passenger;
      book.step = 0;
      remaining = still = 0;
      save();
      tell("No nights spent");
    }),
  ];
  let dawn;
  journal = () =>
    "<h3>Seven Nights</h3><p>Help a spirit and fly close to the train. A seat takes two nights. A memory takes one and leaves its owner behind. Keep two nights for Ivo or recruit two passengers to share his watch. Visit him at the northern gate to end the journey.</p><p>Face call tracks a target. Spread wings, then hold W. Shift gives a burst of speed. Drag to steer. Time spent exploring costs nothing.</p>" +
    nightPassengers
      .map(
        ([k, name, line, full, half], i) =>
          "<h3>" +
          name +
          " at " +
          shores[k][4] +
          "</h3><p>" +
          (tickets[i] === 2
            ? full
            : tickets[i]
              ? half
              : book.passenger === i
                ? line
                : "Waiting") +
          "</p>",
      )
      .join("") +
    (done()
      ? "<h3>Last stop</h3><p>" +
        outcomes[book.fate] +
        "</p>" +
        (dawn?.log() || "")
      : "");
  const routes = [
    null,
    [
      [169, 3, -62],
      [105, 46, -74],
      [97, 42, -54],
    ],
    [
      [-158, 15, 34],
      [-136, 14, 56],
      [-118, 15, 28],
    ],
    [
      [48, 26, 145],
      [81, 56, 110],
      [105, 38, 160],
    ],
    [
      [-142, 57, -169],
      [-80, 39, -135],
      [-22, 40, -176],
    ],
    [
      [162, 24, 18],
      [203, 22, 26],
      [181, 28, 58],
    ],
  ];
  function hit(j) {
    const i = book.passenger;
    if (
      film ||
      !active() ||
      aboard() ||
      !targets[j].g.visible ||
      p.distanceTo(targets[j].g.position) > 7
    )
      return;
    if (i === 3 && j !== book.step) {
      book.step = 0;
      save();
      tell("Start again. Low, high, middle.");
      return;
    }
    if (j !== book.step) return;
    if (i === 5 && sin(clock * 3) < 0.24) {
      tell("Wait for the blue flash");
      return;
    }
    still = 0;
    if (i === 4 && !j) remaining = 13;
    book.step++;
    if (aboard()) remaining = 0;
    save();
    note([15, 27, 21][j]);
    if (aboard()) tell("Fly to the express");
  }
  // Keep the locomotive and the passengers moving during camera shots.
  function motion(dt) {
    clock += dt;
    train.run(dt, clock);
    const freed = !!tickets[1] || (book.passenger === 1 && aboard());
    blaze.visible = !freed;
    const roof = book.passenger === 1 && book.step === 2 ? 2 : 1;
    blaze.position.set(...routes[1][roof]);
    tongues.forEach((flame, j) => (flame.scale.y = 5 + 2 * sin(j + clock * 8)));
    swifts.forEach(({ g, wings }, j) => {
      const a = j * 0.8 + clock * (freed ? 0.31 : 0.51),
        radius = freed ? 38 + j : 6;
      g.position.set(
        105 + radius * sin(a),
        50 + 4 * sin(2 * a + j) + (freed ? 9 : 0),
        -74 + radius * cos(a),
      );
      g.rotation.y = a + PI / 2;
      wings.forEach(
        (wing, k) =>
          (wing.rotation.z = (k ? 1 : -1) * 0.66 * sin(clock * 16 + j)),
      );
    });
    people.forEach(({ at, lamp, host, vigil }, j) => {
      let boarded = tickets[j] === 2;
      lamp.visible = !done() || !!tickets[j];
      lamp.rotation.y = clock * 0.29;
      lamp.position.y = at.y + 5 + sin(clock + j) * 0.5;
      vigil.visible = !!tickets[j];
      if (boarded)
        host.position.copy(
          train.cars[1 + Math.floor(j / 2)].localToWorld(
            V(0, 4.99, j % 2 ? 2 : -2),
          ),
        );
      else if (aboard() && j === book.passenger) {
        host.position
          .copy(p)
          .add(
            V(2.6, 0.8 + 0.4 * sin(clock * 2), 1.5).applyAxisAngle(
              V(0, 1, 0),
              yaw,
            ),
          );
      } else host.position.copy(at);
      host.tick(clock, false);
      host.wave(clock, boarded || j === book.passenger);
      host.rotation.y = Math.atan2(
        host.position.x - p.x,
        host.position.z - p.z,
      );
    });
    dawn?.animate(dt, clock);
    brother.tick(clock, false);
    brother.wave(clock, true);
    if (book.fate === "home" || book.fate === "relay")
      brother.position.copy(train.cars[0].localToWorld(V(0, 5.1, -3)));
  }
  let lastShot = 0;
  skyMotion = () => {
    if (film) motion(clamp(film.t - lastShot, 0, 0.08));
    lastShot = film?.t || 0;
  };
  if (active()) {
    p.copy(people[book.passenger].at);
    if (book.passenger === 4 && book.step < 3) book.step = 0;
  }
  function tick(dt, riding, fly, change) {
    lastShot = 0;
    if (riding) choice = "";
    if (!choice) motion(dt);
    sky.material.uniforms.night.value =
      done() && book.fate !== "alone" ? 0.08 : 0.45 + (7 - nights()) * 0.045;
    sun.intensity = done() ? 3.2 : 2.2;
    const i = book.passenger;
    if (remaining > 0 && (remaining -= dt) <= 0) {
      book.step = 0;
      save();
      tell("Time ran out. Try the first arch again.");
    }
    let near = null;
    people.forEach(({ call, at }, j) => {
      call.enabled =
        !done() &&
        !active() &&
        !choice &&
        !riding &&
        !tickets[j] &&
        nights() > 0 &&
        p.distanceTo(at) < 14;
      if (call.enabled) near = call;
    });
    if (tickets[selectedIsland]) selectedIsland = 6;
    const routeHome =
      selectedIsland === 6 || selectedIsland < 0 || !nights() || done();
    let objective = routeHome ? gate : people[selectedIsland].at;
    let task = routeHome
      ? "Find Ivo at the northern gate"
      : "Find " +
        people[selectedIsland].name +
        " at " +
        shores[nightPassengers[selectedIsland][0]][4];
    let step = book.step;
    signal.visible = false;
    targets.forEach(({ g, letter, spark, halo, mark }, j) => {
      mark.enabled = false;
      g.visible = active() && step < 3 && (i === 3 ? j >= step : j === step);
      if (!g.visible) return;
      letter.visible = i === 0;
      spark.visible = i !== 0 && i !== 4;
      let a = clock * 0.42 + j * 2;
      if (i === 0)
        g.position
          .copy(people[i].at)
          .add(V(cos(a) * 27, 9 + 6 * j + sin(a * 2) * 3, sin(a) * 27));
      else g.position.set(...routes[i][j]);
      if (i === 5) {
        signal.visible = sin(clock * 3) >= 0.24;
        signal.position.copy(g.position);
        signal.lookAt(cam.position);
      }
      halo.scale.setScalar(i === 2 ? 1 - still * 0.3 : 1 + 0.08 * sin(a * 6));
      letter.rotation.z = 0.4 * sin(clock * 3);
      g.lookAt(cam.position);
      let close = !riding && p.distanceTo(g.position) < 7;
      if (j === step) objective = g.position;
      if (i === 3 || i === 5) {
        mark.el.textContent =
          i === 5 ? "Ring bell" : ["Low note", "High note", "Middle note"][j];
        mark.enabled = close;
        if (close) near = mark;
      } else if (i === 2) {
        still = close && inputs().lengthSq() < 0.01 ? still + dt : 0;
        if (still >= 2) hit(j);
      } else if (close) hit(j);
    });
    if (active()) {
      task =
        [
          "Catch the letters circling the mill",
          step === 0
            ? "Skim the sea to scoop water"
            : "Fly through the burning roof lights",
          "Stay still in each circle for two seconds",
          "Play the stars in order. Low, high, middle.",
          remaining > 0
            ? "Race through the arches. " + Math.ceil(remaining) + " seconds"
            : "Cross the first arch to start the race",
          "Ring each bell on the blue flash",
        ][i] +
        "    " +
        book.step +
        " of 3";
    }
    seat.enabled =
      aboard() && !choice && !riding && p.distanceTo(car.position) < 22;
    if (aboard()) {
      objective = car.position;
      task =
        "Intercept the train with " + people[i].name + ". Hold Shift to surge.";
      if (seat.enabled) near = seat;
    }
    meet.enabled =
      !done() && !active() && !choice && !riding && p.distanceTo(gate) < 16;
    if (meet.enabled) near = meet;
    if (!active() && !done() && !choice && !routeHome)
      task += ". Press F to track.";
    if (done()) task = outcomes[book.fate];
    if (choice === "gate")
      task = "Ivo needs two nights or two passengers to relieve him.";
    if (choice === "train")
      task = "A memory travels alone. " + people[i].name + " would stay here.";
    const trainStop = choice === "train",
      atGate = choice === "gate";
    [
      trainStop && nights() >= 2,
      trainStop,
      atGate && nights() >= 2,
      atGate && crew() >= 2,
      atGate,
      atGate,
      !!choice,
      !done() && !choice && !active() && nights() > 0 && !riding,
      !choice && active() && !riding,
    ].forEach((v, k) => (buttons[k].hidden = !v));
    if (done()) {
      dawn ??= eighthMorning(crew(), face);
      return dawn.play(dt, riding, fly, change);
    }
    info("Seven Nights    " + crew() + " aboard");
    goal(riding ? "Jump off to fly to the next call" : task);
    meter(
      (done()
        ? ""
        : nights() +
          (nights() === 1 ? " night left    " : " nights left    ")) +
        (choice || done() ? "" : headingTo(objective)),
    );
    action(
      choice
        ? ""
        : near
          ? near.el.textContent
          : riding
            ? "Jump off"
            : fly
              ? "Fold wings"
              : "Spread wings",
      choice ? null : near ? near.fn : change,
    );
    return objective;
  }
  return { tick, choosing: () => !!choice || dawn?.choosing() };
}

// Beyond the timetable, the tides still carry in the living.
function eighthMorning(crew, face) {
  const log = (book.dawn ??= { rescued: [], lit: false });
  const alone = book.fate === "alone",
    relay = book.fate === "relay";
  const reply = {
    alone:
      "My hand is on the train door when I see three flares. I jump. This time Ivo cannot catch me.",
    relay:
      "The passengers return the key. They found three boats where the causeway used to be.",
    stay: "On our first watch together Ivo hears a baby crying on the water. Three boats are missing.",
    home: "Halfway home Ivo notices three fresh footprints in the empty compartment. We take the first boat back.",
  }[book.fate];
  const lamp = group(scene, 22, 0, -113),
    quay = V(22, 2, -100);
  const brass = 0xa76632,
    wood = 0x523b30,
    ivory = 0xeedcc5;
  const planks = [],
    lamps = [];
  for (let j = 0; j < 8; j++) {
    const w = 5.6 - j * 0.34;
    mesh(
      lamp,
      rod,
      j === 2 || j === 5 ? 0xb73f31 : ivory,
      0,
      2 + 4 * j,
      0,
      w,
      4.1,
      w,
    );
    mesh(lamp, rod, brass, 0, 4 + 4 * j, 0, w + 0.14, 0.22, w + 0.14);
    for (let k = 0; k < 4; k++) {
      const a = (k * PI) / 2 + j * 0.5;
      lamps.push([
        w * sin(a),
        j * 4 + 2,
        w * cos(a),
        0.84,
        1.5,
        0.32,
        0xffce75,
        0,
        a,
      ]);
    }
  }
  for (let y of [32, 38]) mesh(lamp, rod, wood, 0, y, 0, 4.8, 0.6, 4.8);
  mesh(lamp, cone, 0x225458, 0, 40, 0, 5.2, 4.1, 5.2);
  mesh(lamp, rod, brass, 0, 42, 0, 0.13, 6, 0.13);
  for (let i = 0; i < 16; i++) {
    const a = (i * PI) / 8;
    planks.push([3.38 * sin(a), 35, 3.38 * cos(a), 0.16, 6, 0.16, brass]);
  }
  for (let i = -16; i <= 16; i++) {
    planks.push([i * 0.6, 1, 10, 0.56, 0.42, 6, wood]);
    if (i % 4 === 0)
      for (let k of [7, 13]) {
        planks.push([i * 0.6, 0, k, 0.4, 5, 0.4, brass]);
        lamps.push([i * 0.6, 2.6, k, 0.36, 0.68, 0.36, 0xffde95]);
      }
  }
  batch(lamp, cube, planks, false);
  batch(lamp, cube, lamps, false, new T.MeshBasicMaterial());
  const lens = group(lamp, 0, 35, 0);
  mesh(lens, round, 0xfff3ae, 0, 0, 0, 2, 2.9, 2, true);
  mesh(lens, rod, 0xffd16b, 0, 0, 0, 1.2, 4, 1.2, true);
  const beam = mesh(
    lens,
    cone,
    new T.MeshBasicMaterial({
      color: 0xffe5a4,
      transparent: true,
      opacity: 0.105,
      depthWrite: false,
    }),
    0,
    -15,
    68,
    12,
    140,
    12,
  );
  beam.rotation.x = -PI / 2 + 0.22;
  const beacon = group(scene, ...quay.toArray());
  ring(beacon, 0, 0, 0, 12).rotation.x = PI / 2;
  let selected = 0,
    tow = null,
    tension = 0;
  const capacity = 22 + crew * 2 + (relay ? 6 : alone ? 0 : 3);
  // The pier rises through the surf during the final shot. Reopening
  // the game restores the finished structure without replaying the lift.
  const station = group(scene, -4, -25, -123),
    posts = [],
    tiles = [],
    glass = [];
  station.name = "Last platform";
  const teal = 0x306166;
  for (let i = -3; i <= 3; i++) {
    const x = i * 6;
    for (let side of [-1, 1]) {
      posts.push(
        [x, 4, side * 4, 0.45, 8, 0.45, wood],
        [x, 1, side * 4, 0.82, 2, 0.82, brass],
        [x, 7.4, side * 4, 1.3, 0.46, 0.85, brass],
      );
      glass.push([x, 6.1, side * 3, 0.55, 1.24, 0.55, 0xffd595]);
      tiles.push(
        [x, 9, side * 2.8, 6.1, 0.44, 6.8, teal, side * 0.42],
        [x, 7.7, side * 5.85, 6.11, 0.46, 0.38, brass],
      );
      if (i !== 3)
        for (let j = 0; j < 9; j++) {
          const a = (PI * (j + 0.5)) / 9;
          posts.push([
            x + 3 + 3 * cos(a),
            4.35 + 3 * sin(a),
            side * 4,
            1.18,
            0.3,
            0.38,
            brass,
            0,
            0,
            a - PI / 2,
          ]);
        }
    }
    posts.push(
      [x, 7.19, 0, 0.44, 0.44, 10, wood],
      [x, 0, 0, 6, 0.44, 11, ivory],
      [x, -3, 0, 5.8, 6, 10, wood],
    );
  }
  batch(station, cube, [...posts, ...tiles], false);
  batch(station, cube, glass, false, new T.MeshBasicMaterial());
  const arch = ring(station, 0, 10, 5, 3.5);
  const current = group(scene, 22, 0, -113);
  const embers = [];
  for (let j = 0; j < 380; j++) {
    const t = j / 380;
    const r = 10 + 74 * t,
      a = t * 7 * PI;
    embers.push([
      r * cos(a),
      4 + 64 * t + sin(a * 8) * 1.6,
      r * sin(a),
      0.34,
      0.8,
      0.34,
      j % 2 ? 0xffdb7e : 0xff955c,
    ]);
  }
  batch(current, cube, embers, false, new T.MeshBasicMaterial());
  let lift = log.end ? 1 : 0;
  const towed = group();
  const segments = Array.from({ length: 12 }, () =>
    box(towed, 0xffe995, 0, 0, 0, 0.09, 0.09, 1, true),
  );
  const ropeColor = new T.MeshBasicMaterial({ color: 0xffe995 });
  segments.forEach((part) => (part.material = ropeColor));
  const hulls = [
    [
      "Mara",
      104,
      -170,
      "Mara places a wet bundle in my arms. A sleeping boy grips my finger.",
    ],
    [
      "The bell diver",
      -93,
      -170,
      "He brings up the ship’s bell. A wedding date and two names are scratched into the rim.",
    ],
    [
      "The cartographer",
      38,
      62,
      "Her map ends at a station beneath the waves. Our lighthouse stands on the roof.",
    ],
  ].map(([name, x, z, story], id) => {
    const boat = group(scene, x, 1, z),
      base = boat.position.clone();
    mesh(boat, round, 0x8d452a, 0, 0, 0, 2, 0.9, 4);
    box(boat, 0xeeb667, 0, 0.63, 0, 2.7, 0.24, 5.3);
    for (let k of [-1, 1])
      box(boat, 0x1f5459, 1.42 * k, 0.82, 0, 0.22, 0.46, 5.4);
    mesh(boat, rod, wood, 0, 2.63, 2, 0.08, 4, 0.08);
    const flare = mesh(boat, round, 0xffb955, 0, 5, 2, 0.45, 0.8, 0.45, true);
    const person = ranger(id === 1);
    const mark = tag(
      boat,
      "Tether " + name,
      () => {
        if (!mark.enabled || film || tow || p.distanceTo(boat.position) > 12)
          return;
        tow = item;
        selected = id;
        tension = 0;
        face(quay);
        note(14);
      },
      6,
      80,
    );
    const item = {
      name,
      boat,
      base,
      id,
      person,
      flare,
      mark,
      story,
      arrive: log.rescued.includes(id) ? 5 : 0,
    };
    return item;
  });
  const choose = () => {
    for (let j = 0; j < 3; j++) {
      if (!log.rescued.includes(selected)) break;
      selected = (selected + 1) % 3;
    }
  };
  choose();
  const cycle = tool("Next flare", () => {
    selected = (selected + 1) % 3;
    choose();
    face(hulls[selected].boat.position);
  });
  const drop = tool("Release rope", () => {
    tow = null;
  });
  function finish(key) {
    if (!decision || log.end) return;
    log.end = key;
    decision = false;
    lift = 0;
    save();
    shot(
      "First light",
      epilogues[key],
      key === "bell" ? V(-4, 8, -123) : V(22, 32, -113),
      9,
      key === "bell" ? 10 : 18,
    );
  }
  const epilogues = {
    bell: "The bell calls the drowned station up from the sand. Each morning a ferry arrives with breakfast and letters from home.",
    flame: alone
      ? "Ivo signals from the gate. For seven nights I flash an apology. On the eighth he flashes back."
      : "We retire the timetable. Now the lamp stays lit until every window on the coast answers.",
  };
  let decision = false;
  const bell = tool("Ring the recovered bell", () => finish("bell")),
    light = tool("Keep the light", () => finish("flame"));
  const dock = tag(
    beacon,
    "Light the tower",
    () => {
      if (!dock.enabled || film || p.distanceTo(quay) > 16) return;
      if (!log.lit) {
        log.lit = true;
        save();
        shot(
          "The Eighth Morning",
          reply,
          lamp.position.clone().add(V(0, 28, 0)),
          7,
          15,
        );
      } else decision = true;
    },
    4,
    55,
  );
  const vortex = group();
  for (let j = 0; j < 13; j++) {
    const a = j * 2.4;
    const b = box(
      vortex,
      0x68c3d9,
      (4 + j * 0.53) * sin(a),
      0.34,
      (4 + j * 0.53) * cos(a),
      4,
      0.12,
      0.32,
      true,
    );
    b.rotation.y = a;
  }
  function animate(dt, t) {
    station.visible = log.end === "bell";
    current.visible = log.end === "flame";
    if (log.end) {
      lift = min(1, lift + dt * 0.19);
      station.position.y = mix(-20, 1.6, smooth(0, 1, lift));
      arch.rotation.y = t * 0.55;
      current.rotation.y = t * 0.28;
      current.scale.setScalar(0.04 + 0.96 * smooth(0, 1, lift));
    }
    lens.visible = log.lit;
    lens.rotation.y = t * 0.62;
    vortex.rotation.y = t * 2;
    for (const a of hulls) {
      const { boat, person, id, flare } = a;
      const landed = log.rescued.includes(id);
      const phase = t + id * 2;
      if (landed) {
        a.arrive = min(5, a.arrive + dt);
        boat.position.set(15 + 7 * id, 1, -96);
        boat.rotation.y = 0;
        const step = clamp(a.arrive / 4);
        person.position.set(
          15 + 7 * id,
          1.75 - 0.54 * step + 1.2 * sin(PI * min(step * 2, 1)),
          -96 - 7 * step,
        );
      } else {
        if (tow !== a)
          boat.position.lerp(
            a.base
              .clone()
              .add(V(4 * sin(phase * 0.4), 0, 5 * cos(phase * 0.52))),
            1 - exp(-dt * 0.28),
          );
        person.position.copy(boat.position).add(V(0, 0.74, 0));
      }
      person.tick(t + id, landed && a.arrive < 4);
      person.wave(t + id, !!log.lit && (!landed || a.arrive >= 4));
      person.rotation.y =
        landed && a.arrive < 4
          ? 0
          : Math.atan2(person.position.x - p.x, person.position.z - p.z);
      person.rotation.z = landed ? 0 : 0.13 * sin(phase * 2);
      boat.rotation.z = 0.11 * sin(phase * 2);
      boat.position.y = 1 + 0.37 * sin(phase * 2.6);
      flare.visible = log.lit && !landed;
      flare.scale.y = 1.5 + sin(phase * 3);
    }
  }
  function play(dt, riding, fly, change) {
    if ($("#chapter").textContent !== "The Eighth Morning")
      $("#chapter").textContent = "The Eighth Morning";
    sky.material.uniforms.night.value =
      log.end === "bell"
        ? 0.15
        : log.end === "flame"
          ? 0.78
          : 0.66 - log.rescued.length * 0.12;
    const count = log.rescued.length;
    const atDock = !log.lit || count === 3;
    if (riding) {
      tow = null;
      decision = false;
    }
    let near = null;
    dock.enabled =
      atDock && !decision && !log.end && !riding && p.distanceTo(quay) < 16;
    if (log.lit && dock.el.textContent !== "Decide the watch")
      dock.el.textContent = "Decide the watch";
    if (dock.enabled) near = dock;
    for (const a of hulls) {
      a.mark.enabled =
        !atDock &&
        !riding &&
        !tow &&
        !log.rescued.includes(a.id) &&
        p.distanceTo(a.boat.position) < 12;
      if (a.mark.enabled) near = a.mark;
    }
    vortex.visible = !!tow && tow.id !== 0;
    if (tow) {
      const b = tow.boat.position;
      const dir = p.clone().sub(b);
      dir.y = 0;
      const d = dir.length();
      dir.normalize();
      const drift = tow.id === 1 ? 1.4 : tow.id === 2 ? 3.4 : 0;
      vortex.position.lerpVectors(tow.base, quay, 0.53);
      vortex.position.x += 11 * sin(elapsed * 1.2);
      vortex.position.y = 0.3;
      const eddy = vortex.visible && vortex.position.distanceTo(b) < 11;
      b.addScaledVector(
        dir,
        min(eddy ? 6 : 20 + crew, max(0, d - 5) * 2.9) * dt,
      );
      b.x += dt * drift * sin(elapsed);
      tow.boat.rotation.y = Math.atan2(dir.x, dir.z);
      tension = b.distanceTo(p) / capacity;
      if (tension > 1) {
        tow = null;
        tell("Rope slipped. Stay low and avoid surging.");
      } else if (b.distanceTo(quay) < 15) {
        log.rescued.push(tow.id);
        shot(tow.name, tow.story, quay, 6, 9);
        tow = null;
        choose();
        save();
      } else {
        const end = p.clone().add(V(0, 1, 0));
        segments.forEach((s, i) => {
          s.position.lerpVectors(b, end, (i + 0.5) / segments.length);
          s.scale.z = b.distanceTo(end) / segments.length + 0.04;
          s.lookAt(end);
        });
      }
    }
    towed.visible = !!tow;
    if (tow) ropeColor.color.setHex(tension > 0.68 ? 0xff642c : 0xffe995);
    vortex.visible = !!tow && tow.id !== 0;
    cycle.hidden = atDock || !!tow || riding;
    drop.hidden = !tow;
    bell.hidden = light.hidden = !decision;
    const target = atDock || tow ? quay : hulls[selected].boat.position;
    info("Boats ashore    " + log.rescued.length + " of 3");
    meter(
      log.end || decision
        ? ""
        : headingTo(target) +
            (tow ? "    Rope " + Math.round(tension * 100) + "%" : ""),
    );
    goal(
      log.end
        ? epilogues[log.end]
        : decision
          ? "Choose what calls the next boat."
          : !log.lit
            ? "A light went out. Fly to the lighthouse pier."
            : count === 3
              ? "Return to the pier to decide the watch."
              : tow
                ? tension > 0.68
                  ? "Release W. Give the rope some slack."
                  : "Tow to the pier. Stay low. Slow down over blue currents."
                : "Fly low to " +
                  hulls[selected].name.replace(/^The /, "the ") +
                  ". Press F to track.",
    );
    action(
      decision
        ? ""
        : near
          ? near.el.textContent
          : riding
            ? "Jump off"
            : fly
              ? "Fold wings"
              : "Spread wings",
      decision ? null : near ? near.fn : change,
    );
    return target;
  }
  animate(0, elapsed);
  return {
    animate,
    play,
    choosing: () => decision,
    log: () =>
      "<h3>The Eighth Morning</h3><p>" +
      reply +
      "</p><p>Press F to track a flare. Approach within 12 metres and use Space to tether the boat. Tow low or fold your wings to walk on the sea. Extra crew strengthen the rope. It slips past " +
      capacity +
      " metres. Completed rescues persist.</p>" +
      log.rescued.map((i) => "<p>" + hulls[i].story + "</p>").join("") +
      (log.end ? "<p>" + epilogues[log.end] + "</p>" : ""),
  };
}
