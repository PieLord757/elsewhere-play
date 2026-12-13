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
    (done() ? "<h3>Last stop</h3><p>" + outcomes[book.fate] + "</p>" : "");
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
  return { tick, choosing: () => !!choice };
}
