// Side stories share journal space with the campaign, but each uses its own world simulation.
function fieldNote(title, line) {
  const previous = journal;
  journal = () =>
    "<h3>" + title + "</h3><p>" + line() + "</p>" + (previous?.() || "");
}
function annulus(parent, radius, y, width, color) {
  const tube = new T.TorusGeometry(radius, width, 7, 120);
  const rim = mesh(parent, tube, color, 0, y, 0);
  rim.rotation.x = PI / 2;
  return rim;
}
function clockRail(rooms) {
  const gold = 0xdba253,
    wood = 0x512c38,
    slate = 0x202037;
  const line = [
    [
      0,
      "Read the timetable",
      "An extra stop is pencilled in. ‘Mara, age eight. Wait by the pump in Rain garden.’",
    ],
    [
      1,
      "Prime the pump",
      "Water rushes under the table. Across the glass, a wheel starts turning in Glass winter.",
    ],
    [
      2,
      "Turn the heater on",
      "A mitten thaws on the rail. The name inside it is mine. Find the engine in Ember city.",
    ],
    [
      3,
      "Start the engine",
      "Grandfather drove this train every winter. I used to think the noise was thunder. Go back to the observatory.",
    ],
    [
      0,
      "Ring the station bell",
      "He steps off with a paper bag. ‘Plums,’ he says. ‘You always ate the red ones first.’",
    ],
  ];
  let step = book.rail || 0;
  const trains = group();
  const rails = [],
    sleepers = [],
    arch = [],
    lit = [];
  for (let j = 0; j < 220; j++) {
    let a = (j * tau) / 220;
    sleepers.push([
      11 * sin(a),
      0.07,
      11 * cos(a),
      0.21,
      0.12,
      1.53,
      wood,
      0,
      a,
    ]);
  }
  batch(trains, cube, sleepers, false);
  for (let radius of [10.57, 11.43])
    rails.push(annulus(trains, radius, 0.18, 0.065, gold));
  // Each articulated car follows the tangent of its own section of the track.
  const cars = seq(5, (i) => {
    const mount = group(trains),
      a = group(mount, 0, 0.51, 11);
    box(a, wood, 0, 0.13, 0, 2.57, 0.29, 1.3);
    for (let s of [-1, 1]) {
      for (let x of [-0.83, 0.83]) {
        mesh(a, rod, slate, x, -0.015, 0.51 * s, 0.29, 0.11, 0.29).rotation.x =
          PI / 2;
        mesh(a, rod, gold, x, -0.015, 0.58 * s, 0.16, 0.05, 0.16).rotation.x =
          PI / 2;
      }
    }
    if (i === 0) {
      mesh(a, rod, 0x166164, 0.22, 0.8, 0, 0.5, 1.9, 0.5).rotation.z = PI / 2;
      mesh(a, rod, slate, 0.82, 1.42, 0, 0.17, 0.8, 0.17);
      mesh(a, rod, gold, 0.82, 1.84, 0, 0.24, 0.12, 0.24);
      box(a, 0x91362a, -0.78, 1, 0, 0.92, 1.48, 1.19);
      mesh(a, round, 0xffec9a, 1.21, 0.84, 0, 0.18, 0.18, 0.18, true);
    } else {
      box(a, 0x134a53, 0, 0.92, 0, 2.38, 1.4, 1.18);
      for (let s of [-1, 1])
        for (let x of [-0.81, -0.27, 0.27, 0.81])
          box(a, 0xffd485, x, 1.12, s * 0.6, 0.39, 0.56, 0.04, true);
    }
    box(a, gold, i ? 0 : -0.78, 1.76, 0, i ? 2.54 : 1.22, 0.13, 1.38);
    return mount;
  });
  const steam = seq(14, () =>
    mesh(
      trains,
      round,
      new T.MeshBasicMaterial({
        color: 0xffecd1,
        transparent: true,
        depthWrite: false,
      }),
    ),
  );
  const grand = ranger(true);
  rooms[0].add(grand);
  grand.position.set(-1.55, 0, 1.4);
  grand.rotation.y = PI;
  const bag = group(grand, 0.49, 0.69, -0.25);
  box(bag, 0xd69d55, 0, 0, 0, 0.38, 0.47, 0.28);
  for (let i = 0; i < 5; i++)
    mesh(
      bag,
      round,
      i % 2 ? 0x922744 : 0xb42b2d,
      0.119 * sin(i * 2.4),
      0.24 + 0.027 * i,
      0.07 * cos(i * 2.4),
      0.085,
    );
  mesh(grand, round, 0xc2b5a4, 0, 1.76, -0.208, 0.198, 0.17, 0.126);
  for (let s of [-1, 1]) {
    const rim = mesh(
      grand,
      new T.TorusGeometry(0.088, 0.012, 5, 16),
      0xb89d60,
      s * 0.11,
      1.97,
      -0.267,
    );
    rim.rotation.y = -s * 0.24;
  }
  for (let j = 0; j < 24; j++) {
    const a = (j * tau) / 24,
      x = 15.6 * sin(a),
      z = 15.6 * cos(a);
    for (let k = 0; k < 3; k++) {
      arch.push(
        [x, 2.2 + 4 * k, z, 0.41, 4.1, 0.41, slate, 0, a],
        [x, 4.1 + 4 * k, z, 0.74, 0.21, 0.74, gold, 0, a],
      );
      for (let l = 0; l < 9; l++) {
        const angle = ((j + l / 9) * tau) / 24;
        arch.push([
          15.6 * sin(angle),
          3.68 + 4 * k + 1.41 * sin((PI * l) / 9),
          15.6 * cos(angle),
          0.54,
          0.27,
          0.39,
          wood,
          0,
          angle,
          Math.atan(-cos((PI * l) / 9)),
        ]);
      }
    }
    lit.push([x, 6.9, z, 0.27, 1.6, 0.27, 0xffca72]);
  }
  batch(rooms[0], cube, arch);
  batch(rooms[0], rod, lit, false, new T.MeshBasicMaterial());
  const clock = group(rooms[0], 0, 7.3, -12.6);
  for (let i = 0; i < 4; i++)
    ring(clock, 0, 0, -i * 0.11, 3.72 + i * 0.15, 0xe7b675);
  const ticks = [];
  for (let i = 0; i < 60; i++) {
    let a = (tau * i) / 60;
    ticks.push([
      3.42 * sin(a),
      3.42 * cos(a),
      0,
      0.07,
      i % 5 ? 0.18 : 0.55,
      0.08,
      0xffda86,
      0,
      0,
      -a,
    ]);
  }
  batch(clock, cube, ticks, false, new T.MeshBasicMaterial());
  const hand = group(clock);
  box(hand, gold, 0, 1.4, 0.1, 0.12, 3.8, 0.12);
  for (let [i, room] of rooms.entries()) {
    const planks = [],
      studs = [];
    for (let j = 0; j < 120; j++) {
      let a = (j * tau) / 120;
      planks.push([
        7.6 * sin(a),
        0,
        7.6 * cos(a),
        0.38,
        0.055,
        4.55,
        [0x583a43, 0x836041, 0x6592a5, 0x623d3e, 0x514373][i],
        0,
        a,
      ]);
      studs.push([9.55 * sin(a), 0.06, 9.55 * cos(a), 0.06, 0.06, 0.06, gold]);
    }
    batch(room, cube, planks, false);
    batch(room, round, studs, false);
    for (let radius of [5.28, 9.91, 12.34])
      annulus(room, radius, 0.06, 0.05, gold);
  }
  // Suspended rain, snow and cinders follow the miniature's own climate.
  const weather = [1, 2, 3, 4].map((i) => {
    const geo = new T.BufferGeometry(),
      pts = [];
    for (let j = 0; j < 1350; j++) pts.push(r(-16, 16), r(0, 15), r(-16, 16));
    geo.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
    const particles = new T.Points(
      geo,
      new T.PointsMaterial({
        color: [0, 0x84ecff, 0xffffff, 0xff9933, 0xafd1ff][i],
        size: [0, 0.038, 0.082, 0.06, 0.04][i],
      }),
    );
    particles.material.transparent = true;
    glimmers(particles.material);
    rooms[i].add(particles);
    return geo.attributes.position;
  });
  const stands = rooms.map((room, i) => {
    let a = group(room, -4.25, 0, 0.25);
    mesh(a, rod, slate, 0, 0.61, 0, 0.61, 1.22, 0.61);
    annulus(a, 0.61, 1.2, 0.066, gold);
    if (i === 0) {
      box(a, wood, 0, 1.72, 0, 1.48, 0.98, 0.16);
      for (let j = 0; j < 5; j++)
        box(
          a,
          0xffda9d,
          -0.09,
          1.39 + j * 0.16,
          0.1,
          0.84 + 0.31 * sin(j * 7),
          0.048,
          0.032,
          true,
        );
    } else if (i === 1) {
      mesh(a, rod, 0x286055, 0, 1.65, 0, 0.24, 1, 0.24);
      box(a, gold, 0.24, 2.16, 0, 0.98, 0.08, 0.16).rotation.z = 0.22;
    } else if (i === 2) {
      mesh(a, cone, 0xb2e1fa, 0, 2, 0, 0.59, 1.88, 0.59);
    } else mesh(a, round, gold, 0, 1.72, 0, 0.4);
    return tag(
      a,
      "",
      () => {
        if (film || !line[step] || line[step][0] !== i) return;
        let [, title, msg] = line[step++];
        book.rail = step;
        save();
        grand.visible = step === 5;
        shot(
          title,
          msg,
          step === 5
            ? grand.position.clone().add(V(0, 1, 0))
            : a.position.clone().add(V(0, 1, 0)),
          6,
          2.4,
        );
      },
      1.17,
      18,
    );
  });
  const wheel = group(rooms[2], 0, 4, -9);
  for (let j = 0; j < 14; j++)
    box(wheel, gold, 0, 0, 0, 0.13, 6.3, 0.3).rotation.z = (j * PI) / 14;
  ring(wheel, 0, 0, 0, 3.18, 0x76efff);
  let angle = PI / 2,
    riding = false,
    lastRoom = 0;
  const whistle = tool("Ride the train", () => {
    note(19, 1.5);
    note(26, 1.6);
    riding = !riding;
    if (!riding) {
      p.set(0, 2.65, 6.2);
      yaw = pitch = 0;
    } else {
      pitch = -0.22;
      yaw = angle - 0.257;
      tell("Drag to look around. Walk to leave the train.");
    }
  });
  const center = tool("Face portals", () => {
    p.set(0, 2.65, 6.2);
    yaw = pitch = 0;
  });
  fieldNote("The plum train", () =>
    step === 5
      ? "Grandfather made it home with the plums. I can still ride his train."
      : line[step][1] +
        " in " +
        ["the observatory", "Rain garden", "Glass winter", "Ember city"][
          line[step][0]
        ] +
        ". Look left of the portals.",
  );
  return (dt, stage, anim) => {
    if (anim || stage !== lastRoom || inputs().lengthSq() > 0.001)
      riding = false;
    lastRoom = stage;
    whistle.hidden = step < 4 || !!anim;
    let label = riding ? "Leave train" : "Ride the train";
    if (whistle.textContent !== label) whistle.textContent = label;
    center.hidden =
      riding || !!anim || (p.distanceTo(V(0, 2.65, 6.2)) < 2 && abs(yaw) < 0.7);
    hand.rotation.z = -elapsed * 0.23;
    grand.visible = step === 5;
    grand.tick(elapsed, false);
    grand.wave(elapsed, true);
    if (step >= 2) wheel.rotation.z += dt * 0.63;
    wheel.position.y = step >= 3 ? 7 : 4;
    stands.forEach((a, i) => {
      a.enabled = !anim && i === stage && line[step]?.[0] === i;
      if (a.enabled && a.el.textContent !== line[step][1])
        a.el.textContent = line[step][1];
    });
    if (stage) {
      let attr = weather[stage - 1];
      for (let j = 0; j < attr.count; j++)
        attr.setY(
          j,
          (attr.getY(j) + 15 + dt * [0, -6, -1.4, 1.16, 0.4][stage]) % 15,
        );
      attr.needsUpdate = true;
    }
    if (step >= 4) angle += dt * 0.38;
    if (riding) {
      p.set(11 * sin(angle - 0.257), 3.24, 11 * cos(angle - 0.257));
      yaw += dt * 0.38;
    }
    cars.forEach((c, i) => (c.rotation.y = angle - i * 0.257));
    steam.forEach((a, j) => {
      a.visible = step >= 4;
      let f = (elapsed * 0.64 + j / 14) % 1,
        b = angle + 0.073 - f * 0.42;
      a.position.set(11 * sin(b), 2.38 + f * 3.78, 11 * cos(b));
      a.scale.setScalar(0.17 + 0.68 * f);
      a.material.opacity = 0.45 * (1 - f);
    });
    return riding;
  };
}

// Sails are bowed cloth, with a narrow pennant on the leech.
function lugger(parent, color) {
  let boat = group(parent);
  for (let s of [-1, 1]) {
    mesh(boat, round, 0x613a2c, s * 0.49, 0.24, 0, 0.34, 0.38, 2.13);
    box(boat, 0xde984d, s * 0.68, 0.46, 0, 0.08, 0.09, 3.05);
  }
  box(boat, 0x9d6835, 0, 0.28, 0, 1.28, 0.18, 3.29);
  mesh(boat, rod, 0x47333a, 0, 2.04, 0, 0.056, 4, 0.056);
  const cloth = new T.PlaneGeometry(1, 1, 8, 10),
    v = cloth.attributes.position;
  for (let i = 0; i < v.count; i++) {
    let u = v.getX(i) + 0.5,
      f = v.getY(i) + 0.5;
    v.setXYZ(
      i,
      (u - 0.5) * (2.64 - 1.96 * f),
      0.86 + 2.83 * f,
      0.06 - 0.62 * sin(u * PI) * sin(f * PI),
    );
  }
  cloth.computeVertexNormals();
  mesh(boat, cloth, new T.MeshStandardMaterial({ side: T.DoubleSide, color }));
  box(boat, 0xff5937, 0.38, 3.97, 0, 0.82, 0.18, 0.03);
  mesh(boat, round, 0xffde7a, 0, 0.72, -1.42, 0.13, 0.21, 0.13, true);
  return boat;
}
function waterworks(ground, lake) {
  const wheel = group(scene, 5, 2.8, 20),
    x = 8,
    z = 21,
    bank = ground(x, z);
  const timber = 0x632f29;
  for (let s of [-1, 1]) {
    let a = annulus(wheel, 3.1, 0, 0.145, timber);
    a.rotation.set(0, PI / 2, 0);
    a.position.x = s * 0.78;
    box(scene, timber, 5 + s * 1.04, 1, 20, 0.29, 5, 0.32);
  }
  for (let j = 0; j < 20; j++) {
    let a = group(wheel);
    a.rotation.x = (tau * j) / 20;
    box(a, 0xbd753b, 0, 3.12, 0, 1.93, 0.17, 0.82);
    box(a, timber, 0, 1.57, 0, 0.18, 3.21, 0.16);
  }
  mesh(wheel, rod, 0x8e5642, 0, 0, 0, 0.24, 3.25, 0.24).rotation.z = PI / 2;
  const shack = group(scene, x + 2, bank, z);
  wheel.traverse((o) => {
    if (o.isMesh) finishSurface(o, "wood", 1, 2);
  });
  for (let k = 0; k < 16; k++)
    box(shack, k % 2 ? 0x956045 : 0x744632, 0, 0.3 * k - 1, 0, 4.5, 0.28, 3);
  for (let side of [-1, 1]) {
    box(shack, 0x284551, side * 1.29, 4, 0, 3.14, 0.2, 4.13).rotation.z =
      -side * 0.48;
    for (let i = 0; i < 3; i++)
      box(
        shack,
        0xffce75,
        side * 1.25,
        0.94 + i * 0.45,
        1.53,
        0.92,
        0.34,
        0.09,
        true,
      );
  }
  box(shack, timber, 0, 1, 1.6, 1, 2.36, 0.14);
  shack.traverse((o) => {
    if (o.isMesh) finishSurface(o, o.position.y === 4 ? "slate" : "wood", 2, 1);
  });
  if (!isSoftware) {
    const bands = [],
      pins = [],
      trim = [],
      shingles = [];
    for (let side of [-1, 1]) {
      for (let i = 0; i < 20; i++) {
        const a = (tau * i) / 20;
        bands.push([
          side * 0.694,
          3.218 * cos(a),
          3.218 * sin(a),
          0.124,
          0.049,
          0.92,
          0x44332e,
          a,
        ]);
        for (let u of [-0.068, 0.068])
          pins.push([
            side * 0.694,
            3.256 * cos(a + u),
            3.256 * sin(a + u),
            0.042,
            0.045,
            0.042,
            0xd8aa63,
          ]);
      }
      trim.push([side * 2.15, 1.28, 1.5, 0.19, 4.53, 0.24, 0x402728]);
      for (let i = 0; i < 7; i++)
        shingles.push([
          side * (0.21 + 0.37 * i),
          4.67 - 0.196 * i,
          0,
          0.61,
          0.08,
          4.18,
          0x36434c,
          0,
          0,
          -side * 0.38,
        ]);
      for (let i = -2; i <= 2; i++)
        trim.push([
          side * 1.25 + 0.236 * i,
          1.41,
          1.61,
          0.052,
          1.55,
          0.13,
          0x442322,
        ]);
      for (let h of [0.62, 2.16])
        trim.push([side * 1.25, h, 1.61, 1.27, 0.13, 0.22, 0xb57c43]);
    }
    for (let k = -3; k <= 3; k++)
      trim.push([
        k * 0.149,
        1,
        1.69,
        0.138,
        2.33,
        0.066,
        k % 2 ? 0x815138 : 0x613826,
      ]);
    finishSurface(batch(wheel, cube, bands), "metal");
    finishSurface(batch(wheel, ball, pins, false), "bronze");
    finishSurface(batch(shack, cube, trim), "wood");
    finishSurface(batch(shack, cube, shingles), "slate", 1, 4);
  }
  const nara = ranger(true);
  nara.position.set(7.1, ground(7.1, 24), 24);
  const fleet = seq(5, (i) =>
    lugger(scene, [0xf07136, 0xf8d891, 0x27b7bb, 0xfd815a, 0x32688e][i]),
  );
  let era = 1;
  const start = tag(
    nara,
    "Meet Nara",
    () => {
      if (!book.sluice) {
        book.sluice = "asked";
        save();
      }
      shot(
        "Nara, the miller",
        "I counted five roofs under the flood. My children sleep in one of them. Where should I cut the spillway? Look in the Dune sea.",
        nara.position.clone(),
        6,
        3,
      );
    },
    2.7,
    20,
  );
  const gates = [-1, 1].map((s, i) => {
    const stake = group(scene, 5 + s * 4, ground(5 + s * 4, 19), 19);
    box(stake, timber, 0, 1, 0, 0.16, 2, 0.16);
    box(stake, 0xf4b659, s * 0.4, 1.77, 0, 0.87, 0.49, 0.1, true);
    return tag(
      stake,
      i ? "Flood the fields" : "Flood the square",
      () => {
        if (era || book.sluice !== "asked") return;
        book.sluice = i ? "fields" : "square";
        save();
        shot(
          "The first cut",
          i
            ? "She breaks the bank with a spade. The city keeps its school. Her family loses its harvest. Move time to the Inland sea."
            : "She puts the spade in my hands. At dawn we turn the market into a harbour. Move time to the Inland sea.",
          stake.position.clone(),
          5,
          3,
        );
      },
      2.6,
      29,
    );
  });
  let turn = 0;
  const survivor = tag(
    fleet[0],
    "Read the sail",
    () => {
      book.sail = true;
      save();
      shot(
        "Five roofs",
        book.sluice === "square"
          ? "The children drew windows on their sails. Five boats head for the floating market."
          : "The teacher sewed five names into the sail. Every child made it to school.",
        fleet[0].position.clone(),
        5,
        4,
      );
    },
    4.55,
    70,
  );
  fieldNote("Five roofs", () =>
    book.sail
      ? "I found the five names on the sail."
      : !book.sluice
        ? "Look for the miller on the right as you leave the hill in the Sun dynasty."
        : book.sluice === "asked"
          ? "Go to the Dune sea. Select which bank to cut by the wheel."
          : "Look for the orange sail in the Inland sea. You flooded the " +
            book.sluice +
            ".",
  );
  return (dt, v) => {
    era = Math.round(v);
    let cut = ["fields", "square"].includes(book.sluice);
    start.enabled = nara.visible = era === 1 && !cut;
    nara.tick(elapsed, false);
    nara.wave(elapsed, true);
    nara.rotation.y = Math.atan2(nara.position.x - p.x, nara.position.z - p.z);
    gates.forEach(
      (g) => (g.enabled = g.obj.visible = era === 0 && book.sluice === "asked"),
    );
    wheel.rotation.x += dt * (cut ? 1.85 : 0.24) * smooth(0.35, 1, v);
    wheel.visible = era !== 0;
    shack.visible = era === 1;
    turn += dt * 0.18;
    fleet.forEach((a, i) => {
      a.visible = cut && era === 3;
      let u = turn + i * 1.25;
      a.position.set(
        (book.sluice === "square" ? 0 : 11) + 9 * sin(u),
        lake.position.y + 0.13 * sin(2 * u),
        5 + 11 * cos(u),
      );
      a.rotation.y = u - PI / 2;
      a.rotation.z = 0.067 * sin(u * 4);
    });
    survivor.enabled = fleet[0].visible && !book.sail;
  };
}

function spacePort(planets, loc, go) {
  const blue = 0x242e4b;
  const ship = group();
  if (!isSoftware) ferryHull(ship, blue);
  else {
    mesh(ship, rod, 0xe8d6bf, 0, 0, 0, 0.62, 3.12, 0.62).rotation.z = PI / 2;
    for (let s of [-1, 1]) {
      mesh(ship, round, blue, s * 1.48, 0, 0, 0.64, 0.61, 0.61);
      for (let i = 0; i < 6; i++)
        box(ship, 0x285189, 0, 0.07, s * (0.97 + i * 0.5), 2.6, 0.14, 0.46);
      box(ship, 0xa5dcff, 0, 0.19, s * 2.12, 0.08, 0.09, 3.1, true);
    }
  }
  const lamp = mesh(ship, round, 0xff7e42, 0, 0.73, 0, 0.2, 0.2, 0.2, true);
  const tether = new T.Line(
    new T.BufferGeometry().setFromPoints([V(), V()]),
    new T.LineBasicMaterial({ color: 0xffbb61 }),
  );
  tether.frustumCulled = false;
  scene.add(tether);
  const fittings = [];
  let ports = planets.map((a, i) => {
    const base = group(a),
      radius = loc[i][3];
    base.position.set(0, radius, 0);
    const homeDock = i === 0 && !isSoftware && typeof window !== "undefined";
    let walls = [],
      lights = [];
    for (let j = 0; j < 26; j++) {
      let u = j * 2.4,
        d = 3.6 + 2.72 * sin(j * 2.6) ** 2,
        x = d * cos(u),
        z = d * sin(u);
      if (homeDock && z < 0) continue;
      if ((z > 1 && abs(x) < 2) || (z < 0 && abs(x) < 2)) continue;
      let h = 1.16 + 0.8 * sin(j * 7);
      walls.push(
        [x, h * 0.5 - 1, z, 1.41, h + 2, 1.19, 0xb2acaa, 0, -u],
        [x, h, z, 1.52, 0.19, 1.37, blue, 0, -u],
      );
      lights.push([
        x,
        h - 0.35,
        z,
        1.44,
        0.075,
        1.22,
        j % 3 ? 0x9cd7e6 : 0xffd599,
        0,
        -u,
      ]);
    }
    portTrim(base, walls);
    if (isSoftware) dress(batch(base, cube, walls), 2, 1, 1, 0.045);
    else {
      finishSurface(batch(base, cube, walls), "metal", 1, 2);
      fittings[i] = group(base);
      portDetails(fittings[i], walls);
      if (homeDock) buildTransferDock(fittings[i]);
    }
    batch(base, cube, lights, false, new T.MeshBasicMaterial());
    const mast = group(base, 3, 0.2, -2);
    mesh(mast, rod, blue, 0, 1.62, 0, 0.1, 5, 0.1);
    let dish = group(mast, 0, 4, 0);
    mesh(
      dish,
      new T.SphereGeometry(1.42, 20, 10, 0, tau, 1.9, 1.24),
      new T.MeshStandardMaterial({ color: 0xf0eee1, side: T.DoubleSide }),
    ).rotation.x = -0.84;
    mesh(dish, round, 0xff8763, 0, 0.5, -0.54, 0.15, 0.15, 0.15, true);
    return dish;
  });
  let here = 0,
    flying = false,
    phase = book.pilot || 0,
    angle = -0.46;
  const prompt = tool("Hail the shuttle", () => {
    if (flying || film) return;
    if (!phase) {
      phase = book.pilot = 1;
      save();
      shot(
        "Pilot Aru",
        "My daughter is on Jade. If I try to land, the cabin splits. Catch my line as I pass overhead.",
        ship.position.clone(),
        5,
        2,
      );
      return;
    }
    if (phase === 1) {
      if (ship.position.distanceTo(p) > 13)
        return tell("Wait until the shuttle is within 13 metres.");
      phase = book.pilot = 2;
      save();
      tell("Line caught. Fall to Jade.");
    } else if (phase === 2 && here !== 2) return go(2);
    else if (phase === 3 && here !== 0) return go(0);
    else if (phase === 2 && here === 2) {
      phase = book.pilot = 3;
      save();
      shot(
        "Aru",
        "She knows that scratch on the hull. She put it there with her first bicycle. Take us home.",
        ship.position.clone(),
        5,
        2,
      );
    } else if (phase === 3 && here === 0) {
      phase = book.pilot = 4;
      save();
      shot(
        "Landing lights",
        "Every apartment goes dark. A moment later, a little row of bicycle lamps flickers along the runway.",
        planets[0].position.clone().add(V(0, 14, 0)),
        6,
        3,
      );
    }
  });
  const beacon = seq(16, (i) =>
    mesh(
      planets[0],
      round,
      0xffd374,
      i % 2 ? 1 : -1,
      12.12,
      3 - Math.floor(i / 2) * 0.68,
      0.075,
      0.075,
      0.075,
      true,
    ),
  );
  fieldNote(
    "Aru’s last run",
    () =>
      [
        "Hail the passing shuttle.",
        "Stand near the north colony. Catch the shuttle within 13 metres.",
        "Take the shuttle to Jade. Open the airlock.",
        "Return to Home and release the tow.",
        "Two bicycles lean against the old hangar.",
      ][phase],
  );
  return (dt, index, flight) => {
    here = index;
    flying = !!flight;
    ports.forEach((a, i) => {
      a.rotation.y = elapsed * 0.69 + i;
      if (fittings[i])
        fittings[i].visible =
          cam.position.distanceToSquared(planets[i].position) < 34 ** 2;
    });
    angle += dt * 0.52;
    const pos = planets[here].position,
      radius = loc[here][3] + 4;
    if (phase < 2) {
      ship.position
        .copy(pos)
        .add(V(radius * sin(angle), radius * cos(angle), -2.3));
      ship.rotation.z = -angle;
    } else if (phase < 4) {
      let spot = p.clone().add(V(3, 1.2, -6).applyQuaternion(cam.quaternion));
      ship.position.lerp(spot, 1 - exp(-dt * 4));
      ship.quaternion.slerp(cam.quaternion, 1 - exp(-dt * 3));
    } else {
      ship.position.set(0, 0.81, 23.6);
      ship.rotation.set(0, 0, 0);
    }
    tether.visible = phase === 2 || phase === 3;
    if (tether.visible) {
      let hand = p
        .clone()
        .add(V(0.37, -0.42, -0.72).applyQuaternion(cam.quaternion));
      let end = tether.geometry.attributes.position;
      end.setXYZ(0, hand.x, hand.y, hand.z);
      end.setXYZ(1, ship.position.x, ship.position.y, ship.position.z);
      end.needsUpdate = true;
    }
    lamp.visible = sin(elapsed * 8) > 0;
    beacon.forEach(
      (b, i) => (b.visible = phase === 4 && sin(i * 0.6 - elapsed * 3) > -0.6),
    );
    prompt.hidden = flying || phase === 4;
    const label = [
      "Hail the shuttle",
      "Catch line   " + Math.round(ship.position.distanceTo(p)) + " m",
      here === 2 ? "Open airlock" : "Tow to Jade",
      here === 0 ? "Release tow" : "Return home",
    ][phase];
    if (label && prompt.textContent !== label) prompt.textContent = label;
  };
}

function lostCub(floor) {
  const point = (x, z) => V(x, floor(x, z), z);
  const home = point(-39, -46),
    start = point(-6, -5);
  const pup = creature(1),
    adult = creature(1);
  pup.scale.multiplyScalar(0.52);
  adult.position.copy(home);
  const den = group(scene, ...home.toArray());
  const stones = [],
    moss = [],
    caps = [];
  for (let i = 0; i < 70; i++) {
    let u = (PI * (i % 14)) / 13,
      k = Math.floor(i / 14);
    stones.push([
      3 * cos(u),
      3.4 * sin(u) - 0.4,
      -k,
      1.03,
      0.89,
      0.87,
      0x4a4149,
      u,
      k,
      0.1,
    ]);
    if (i % 14 > 1 && i % 14 < 12)
      moss.push([
        3.1 * cos(u),
        3.72 * sin(u),
        -k,
        0.94,
        0.68,
        0.84,
        0x69904b,
        u,
        k,
      ]);
  }
  for (let i = 0; i < 180; i++) {
    let a = i * 2.4,
      l = 3.6 + 2 * sin(i * 3.87),
      x = l * cos(a),
      z = l * sin(a) + 2;
    caps.push([
      x,
      floor(home.x + x, home.z + z) - home.y + 0.19,
      z,
      0.19,
      0.12,
      0.19,
      i % 2 ? 0xff7832 : 0xffe39c,
    ]);
  }
  batch(den, ball, stones);
  batch(den, round, moss);
  batch(den, round, caps, false, new T.MeshBasicMaterial());
  const fireflies = mote(85, 0xffd77d, 0.08);
  fireflies.position.copy(home);
  fireflies.scale.setScalar(0.085);
  const trail = seq(50, (i) => {
    let f = i / 50,
      x = mix(start.x, home.x, f) + sin(f * tau) * 5,
      z = mix(start.z, home.z, f);
    return mesh(
      scene,
      round,
      0x94ffec,
      x,
      floor(x, z) + 0.35,
      z,
      0.081,
      0.092,
      0.18,
      true,
    );
  });
  let state = book.cub || 0,
    shape = 0;
  pup.position.copy(state === 2 ? home : state === 1 ? p : start);
  const call = tag(
    pup,
    "Call the cub",
    () => {
      if (film || state !== 0) return;
      if (state === 0 && shape !== 1) {
        tell("The cub shies away. Inhabit a fox and call again.");
        return;
      }
      state = book.cub = 1;
      save();
      note(32, 1);
      note(39, 1);
      shot(
        "A borrowed voice",
        "My sister taught this cub our breakfast whistle. He answers twice. Lead him along the green tracks as a fox.",
        pup.position.clone(),
        6,
        2,
      );
    },
    1.66,
    21,
  );
  call.el.classList.add("bell");
  const guide = tool("Face den", () => {
    if (!state) {
      yaw = Math.atan2(p.x - pup.position.x, p.z - pup.position.z);
      pitch = -0.19;
      call.fn();
      return;
    }
    yaw = Math.atan2(p.x - home.x, p.z - home.z);
    pitch = -0.18;
  });
  const ribbon = tag(
    adult,
    "Untie the ribbon",
    () => {
      if (state !== 1 || film || pup.position.distanceTo(home) > 8) return;
      state = book.cub = 2;
      save();
      shot(
        "The lining",
        "Inside the ribbon is a hand drawn map of every house we ever lived in. The last house has four paws.",
        home.clone(),
        6,
        3,
      );
    },
    2.4,
    17,
  );
  ribbon.el.classList.add("bell");
  fieldNote(
    "Breakfast whistle",
    () =>
      [
        "A cub waits west of Ribbon grass. Call it as a fox.",
        "Stay in fox form to lead the cub. Follow the green tracks to the den and check the mother’s ribbon.",
        "Two foxes sleep at the den. My sister marked this place as home.",
      ][state],
  );
  return (dt, form, transfer) => {
    shape = form;
    const t = elapsed;
    call.enabled = !transfer && state === 0;
    guide.hidden =
      !!transfer ||
      state === 2 ||
      (state === 0 && (form !== 1 || p.distanceTo(pup.position) > 19));
    const cue = state === 0 ? "Whistle" : "Face den";
    if (guide.textContent !== cue) guide.textContent = cue;
    ribbon.enabled =
      state === 1 && !transfer && pup.position.distanceTo(home) < 8;
    trail.forEach((a, i) => {
      a.visible = state === 1;
      a.scale.y = 0.12 + 0.09 * sin(t * 4 - i * 0.72);
    });
    fireflies.rotation.y = t * 0.22;
    let target =
      state === 2
        ? home.clone().add(V(1.6 * cos(t), 0, 1.6 * sin(t)))
        : state === 1
          ? p
          : start;
    let d = pup.position.distanceTo(target),
      walk =
        d > (state === 2 ? 0.2 : 1.8) &&
        (state === 2 || (form === 1 && !transfer));
    if (walk) pup.position.lerp(target, min(1, (dt * 13) / max(d, 0.01)));
    pup.position.y = floor(pup.position.x, pup.position.z);
    pup.rotation.y = Math.atan2(
      pup.position.x - target.x,
      pup.position.z - target.z,
    );
    adult.rotation.y = Math.atan2(home.x - p.x, home.z - p.z);
    adult.tick(t, false);
    pup.tick(t, walk);
  };
}

// An optional ferry can follow the channel or be steered freely. Passengers
// only board in shallow water. Leaving the tiller never traps the player.
function harborWatch() {
  const port = V(-8, 0, -58),
    dock = group(scene, port.x, 0, port.z);
  const planks = [],
    posts = [];
  for (let i = 0; i < 26; i++) {
    let h = max(0.72, coastGround(-8, -58 + i) + 0.18);
    planks.push([0, h, i, 3.12, 0.2, 0.94, i % 2 ? 0xac7344 : 0x955f3b]);
    if (i % 3 === 0)
      for (let s of [-1, 1])
        posts.push([s * 1.51, h / 2, i, 0.145, h + 2, 0.145, 0x503536]);
  }
  batch(dock, cube, planks);
  batch(dock, rod, posts);
  for (let s of [-1, 1])
    mesh(dock, round, 0xffb943, s * 1.5, 2.2, 0, 0.26, 0.46, 0.26, true);
  const ferry = lugger(scene, 0xee5f38);
  ferry.scale.setScalar(2.15);
  ferry.position.set(-4, 0, -59);
  const coastPath = new T.CatmullRomCurve3(
    [
      [-4, -59],
      [10, -67],
      [17, -98],
      [0, -132],
      [-25, -162],
      [-32, -187],
    ].map(([x, z]) => V(x, 0.32, z)),
  );
  const passenger = ranger(true);
  let aboard = false,
    cruise = false,
    phase = book.ferry || 0,
    progress = 0,
    velocity = 0,
    angle = 0;
  const berth = coastPath.getPointAt(1);
  const keeper = ranger();
  keeper.position.copy(berth).add(V(3, 0.38, -4));
  keeper.rotation.y = PI;
  const landing = group(scene, berth.x, 0, berth.z);
  for (let i = 0; i < 14; i++)
    box(landing, 0x99582f, 3, 0.54, -i, 3.6, 0.21, 0.92);
  for (let i = 0; i < 5; i++)
    mesh(landing, rod, 0x573331, 4.59, 0.28, -i * 3, 0.17, 3, 0.17);
  if (phase === 2) {
    ferry.position.copy(berth);
    progress = 1;
  }
  const buoy = group(scene, berth.x, 0, berth.z);
  mesh(buoy, rod, 0x943231, 0, 1, 0, 0.45, 3, 0.45);
  mesh(buoy, round, 0xffeb8b, 0, 2.8, 0, 0.46, 0.5, 0.46, true);
  const board = tag(
    ferry,
    "Take the ferry",
    () => {
      if (aboard || film || !board.enabled) return;
      aboard = true;
      velocity = 0;
      cruise = false;
      if (!phase) {
        cam.position.copy(ferry.position).add(V(8, 6, 12));
        cam.lookAt(ferry.position.clone().add(V(0, 2, 0)));
        phase = book.ferry = 1;
        save();
        shot(
          "The empty seat",
          "The ferryman’s daughter has been waiting since the tide turned. Take her to the yellow buoy south of the gate.",
          ferry.position.clone(),
          6,
          5,
        );
      }
      yaw = angle;
      pitch = -0.32;
    },
    8,
    100,
  );
  const wake = seq(24, () =>
    mesh(scene, round, 0xb4e9e4, 0, 0, 0, 0.1, 0.03, 0.12, true),
  );
  const steer = tool("Follow channel", () => {
    if (!aboard) return;
    cruise = !cruise;
    if (cruise) {
      let best = Infinity;
      for (let i = 0; i <= 100; i++) {
        let d = ferry.position.distanceTo(coastPath.getPointAt(i / 100));
        if (d < best) {
          best = d;
          progress = i / 100;
        }
      }
    }
  });
  function disembark() {
    aboard = cruise = false;
    p.copy(ferry.position);
    p.x += 2.7;
    p.y = 1;
  }
  fieldNote("The empty seat", () =>
    phase === 2
      ? "The ferryman and his daughter are together. The boat is yours."
      : "Look for the red sail off the ferry landing. Steer with A and D. Use W to sail and S to reverse. Follow channel can steer for you. Press Space to leave.",
  );
  return (dt, blocked) => {
    keeper.tick(elapsed, false);
    keeper.wave(elapsed, phase === 2 || p.distanceTo(berth) < 30);
    if (blocked) aboard = false;
    board.enabled = !blocked && !aboard && ferry.position.distanceTo(p) < 93;
    steer.hidden = !aboard;
    const modeLabel = cruise ? "Take helm" : "Follow channel";
    if (steer.textContent !== modeLabel) steer.textContent = modeLabel;
    passenger.position
      .copy(phase === 2 ? berth : ferry.position)
      .add(
        phase === 2
          ? V(2, 0.37, 0)
          : V(0, 0.86, 2.12).applyAxisAngle(V(0, 1, 0), angle),
      );
    passenger.tick(elapsed, false);
    passenger.wave(elapsed, !aboard);
    ferry.rotation.z = 0.054 * sin(elapsed * 1.7);
    ferry.position.y = 0.22 + 0.15 * sin(elapsed * 1.6);
    buoy.position.y = 0.2 * cos(elapsed * 2);
    wake.forEach((a, i) => {
      a.visible = aboard && (cruise || abs(velocity) > 1);
      if (!a.visible) return;
      let f = (elapsed * 0.69 + (i >> 1) / 12) % 1;
      a.position
        .set((i % 2 ? 1 : -1) * (1.2 + f * 2.3), 0.14, 1.5 + f * 9)
        .applyAxisAngle(V(0, 1, 0), angle);
      a.position.x += ferry.position.x;
      a.position.z += ferry.position.z;
      a.scale.set(0.27 * (1 - f), 0.048, 0.42);
    });
    if (!aboard) return false;
    const drive = inputs().applyAxisAngle(V(0, 1, 0), -yaw);
    if (drive.lengthSq() > 0.04) cruise = false;
    if (cruise) {
      const destination = coastPath.getPointAt(progress);
      const delta = destination.sub(ferry.position);
      delta.y = 0;
      if (delta.length() < 2) progress = clamp(progress + dt * 0.085);
      if (delta.length() > 0.01) {
        angle +=
          Math.atan2(
            sin(Math.atan2(-delta.x, -delta.z) - angle),
            cos(Math.atan2(-delta.x, -delta.z) - angle),
          ) *
          (1 - exp(-dt * 5));
        ferry.position.addScaledVector(
          delta,
          min(1, (dt * 17) / delta.length()),
        );
      }
    } else {
      angle -= drive.x * dt * 1.45;
      velocity = mix(velocity, -drive.z * 16, 1 - exp(-dt * 3));
      let x = ferry.position.x - dt * velocity * sin(angle),
        z = ferry.position.z - dt * velocity * cos(angle);
      if (abs(x) < 270 && abs(z) < 270 && coastGround(x, z) < 0.2)
        ferry.position.set(x, ferry.position.y, z);
      else velocity = 0;
    }
    ferry.rotation.y = angle;
    p.copy(ferry.position).add(V(0, 1, 0));
    yaw += Math.atan2(sin(angle - yaw), cos(angle - yaw)) * (1 - exp(-dt * 5));
    let back = V(sin(yaw), 0.54, cos(yaw));
    cam.position.copy(p).addScaledVector(back, 17);
    cam.lookAt(p.clone().add(V(0, 2, 0)));
    if (phase === 1 && p.distanceTo(berth) < 5) {
      phase = book.ferry = 2;
      save();
      cruise = false;
      passenger.position.copy(berth).add(V(2, 0.37, 0));
      passenger.rotation.y = 0;
      shot(
        "The yellow buoy",
        "She pulls a rope from the water. The bell rings far above us. From the gate her father rings back.",
        berth,
        6,
        5,
      );
    }
    goal(phase === 2 ? "The boat is yours." : "Sail to the yellow buoy.");
    info(
      cruise
        ? "Following the channel"
        : "ontouchstart" in document
          ? "Use the stick to steer"
          : "W to sail    A and D to steer",
    );
    meter(phase === 2 ? "The open sea" : headingTo(berth));
    action("Leave ferry", disembark);
    return true;
  };
}
