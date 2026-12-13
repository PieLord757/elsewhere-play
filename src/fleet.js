// The Lantern Fleet. Navigation, the economy and the physical cargo share
// a single manifest. Each beacon is a durable checkpoint, even on a failed run.
function fleetSaga(planets, loc) {
  const s = (book.fleetSaga ??= {
    port: 0,
    stage: 0,
    choice: [],
    credits: 35,
    hull: 100,
    rig: [0, 0, 0],
    ports: Array(10).fill(0),
    routes: 0,
    stock: [],
    sales: 0,
    ships: [],
    best: {},
    selected: 0,
  });
  const names = loc
    .map((q) => q[5])
    .concat([
      "The Orchard",
      "Sundial",
      "Long Pier",
      "The Rift",
      "Lantern Rock",
    ]);
  const docks = loc
    .map(([x, y, z, r]) => V(x, y + r + 10, z))
    .concat([
      V(74, 26, -59),
      V(-85, 12, -26),
      V(-46, 44, 74),
      V(22, 52, -119),
      V(101, 15, 39),
    ]);
  const goods = [
    "porcelain",
    "copper",
    "spores",
    "ice",
    "silk",
    "pears",
    "glass",
    "wool",
    "amber",
    "oil",
  ];
  const crew = ["Mara", "Jun", "Bea", "Nilo", "Tala", "Ren"];
  const perks = [
    "Recovery after impact",
    "Extra cargo cradle",
    "Boost cooling",
    "Magnetic brakes",
    "Wide collection field",
    "Higher export prices",
  ];
  // Flight plans use different instruments. Each of the two council decisions
  // determines a lasting benefit and changes the final dispatch.
  const arcs = [
    [
      "Red envelopes",
      "Mara opens a letter from the children on Ember. They sent it before their parents left. It arrived twelve winters late.",
      [
        [1, "Deliver the school photographs", "gg"],
        [6, "Find the missing postbags", "gpp"],
        [4, "Carry the unclaimed mail to Rose", "ggvg"],
        [0, "Bring Mara and the registry home", "gpgp"],
      ],
      ["Publish the routes", "Everyone learns the beacons. Small ports grow."],
      [
        "Buy a mail ship",
        "Mara hires a pilot. Every arrival now pays a dividend.",
      ],
    ],
    [
      "The orchard strike",
      "Jun’s crew has eaten nothing but bruised pears for a month. The refrigerated ships leave empty.",
      [
        [5, "Follow the pickers out to the orchard", "gsgg"],
        [3, "Cool the fruit before landing", "vcvc"],
        [2, "Lift the striking families to Jade", "ppvgp"],
        [5, "Race the empty freighters back", "sgsgs"],
      ],
      ["Build a public cold store", "Your cargo hold gets an extra berth."],
      ["Pay the strikers", "The ports double their repair grants."],
    ],
    [
      "The false dawn",
      "Bea spots the second sun first. Someone is moving an entire city under the cover of a solar flare.",
      [
        [8, "Chart the false sun", "sgcsc"],
        [7, "Recover the city surveyors", "ppsgp"],
        [1, "Interweave the two warning nets", "vcvcp"],
        [6, "Rebuild the solar clock", "pcvcs"],
      ],
      ["Turn the light outward", "Heat vents empty twice as quickly."],
      ["Move the city", "The Sundial families settle Lantern Rock."],
    ],
    [
      "Inheritance",
      "Nilo left the navy to build a bridge of little ships. Its first passengers have no papers.",
      [
        [9, "Outrun the harbor lights", "gsgsgs"],
        [4, "Collect the drifters", "pspgpp"],
        [0, "Hide the fleet in the shadow of Home", "vvcvc"],
        [7, "Tow the engine sections into place", "pggpcp"],
      ],
      ["Fund the bridge", "A rescue tug prevents losses on a wreck."],
      ["Give each pilot a share", "Launch two cooperative freighters."],
    ],
    [
      "Soundings",
      "Tala swears she hears a nursery rhyme in the static. Every verse is a coordinate farther out.",
      [
        [3, "Sound the frost wells", "cpcpcp"],
        [8, "Race the echo to the Rift", "ssgvss"],
        [6, "Bring the damaged recorders back", "pvpvcv"],
        [2, "Tune the choir over Jade", "cgscgs"],
      ],
      ["Broadcast the song", "Every port receives building plans."],
      ["Keep the coordinates private", "Rare salvage fetches an extra bounty."],
    ],
    [
      "The last crossing",
      "Ren finds the origin of the recording. Your own ship transmitted it from a harbor that does not yet exist.",
      [
        [7, "Mark the harbor with lanterns", "cgspvgc"],
        [5, "Take the seed bank across", "vcppcvc"],
        [9, "Find the last of the missing crews", "pspsppg"],
        [0, "Fly the old mail route one last time", "gspscvsg"],
      ],
      [
        "Give the fleet to the islands",
        "The map hangs in every school. No family waits twelve winters for a letter again.",
      ],
      [
        "Leave for the outer dark",
        "Mara hands you the first envelope. It bears a stamp from a star no one has named.",
      ],
    ],
  ];
  const campaign = arcs.length * 4;
  s.cups ??= {};
  const constellations = [
    [
      "The Floodlights",
      "Home’s dockworkers burn their last lamp oil to light the circuit.",
    ],
    ["The Cinder Cup", "A garland of hot glass sails beside your engines."],
    [
      "The Rain Cup",
      "The old gardeners invite a child from each dome to name a star.",
    ],
    [
      "The Ice Ribbon",
      "Warm air spills across the ice. The children bring out their paper boats.",
    ],
    ["The Silk Race", "Threads from every ship hang above the customs house."],
    [
      "The Summer Run",
      "Jun brings out the winter pears. The smallest one has your name on it.",
    ],
    [
      "The Second Sunrise",
      "Nobody trusts the old clock. Tonight every ship sounds its horn together.",
    ],
    [
      "The Bridge Cup",
      "The arrivals board has no room left. They write your name on the ceiling.",
    ],
    [
      "The Black Mile",
      "The first lights in the dark turn out to be the lanterns of your rivals.",
    ],
    [
      "The Long Night",
      "For one quiet minute, every lamp in the harbor blinks in time with your engines.",
    ],
  ];
  function awards() {
    return Object.keys(s.cups).filter((k) => s.cups[k].gold).length;
  }
  function course(to) {
    const from = s.port,
      prng = seeded(4022 + 100 * from + to);
    const count = 7 + ((from * 4 + to * 7) % 7);
    let plan = "";
    for (let j = 0; j < count; j++)
      plan += j % 4 === 3 ? "v" : prng() > 0.5 ? "a" : "d";
    return { to, title: constellations[to][0], plan, cup: true };
  }

  const aid = (i) => s.stage >= 4 * (i + 1);
  const cap = () => 2 + s.rig[1] + Number(aid(1)) + Number(s.choice[1] === 0);
  const arc = () => arcs[min(arcs.length - 1, Math.floor(s.stage / 4))];
  const market = (port, good) =>
    good === port
      ? 10
      : 19 +
        ((port * 19 + good * 7 + Math.floor(s.routes / 3) * 3) % 29) +
        (aid(5) ? 9 : 0);
  const getJob = () => {
    if (s.cup) return course((s.port + (s.selected || 1)) % 10);

    if (!s.selected && s.stage < campaign) {
      const [to, title, plan] = arc()[2][s.stage % 4];
      if (to !== s.port) return { to, title, plan, story: true };
      return {
        to: (to + 5) % 10,
        title: "Collect the next dispatch",
        plan: "gpg",
      };
    }
    const i = s.selected || 1;
    const to = (s.port + i) % 10;
    const plans = [
      "ppgg",
      "scscs",
      "vvcc",
      "gccpg",
      "pgpgp",
      "sgssg",
      "ggvvgg",
      "gpvp",
      "cpscpsc",
    ];
    const titles = [
      "Rescue workers",
      "Race the signal",
      "Run coolant",
      "Calibrate the lens",
      "Salvage cargo",
      "Express freight",
      "Carry medicine",
      "Recover a pilot",
      "Inspect the chain",
    ];
    return { to, title: titles[i - 1], plan: plans[i - 1] };
  };
  const pos = V().copy(docks[s.port]),
    velocity = V(),
    target = V(),
    dir = V(),
    right = V(),
    up = V(0, 1, 0);
  let assist = true,
    heat = 0,
    stalled = false,
    invuln = 0,
    scan = 0,
    selectedRig = 0,
    shop = false;
  tags.forEach((t) => (t.enabled = false));
  const palette = [
    0xfbc568, 0xff7f40, 0x8ef7d6, 0xb4e2ff, 0xf791c7, 0xacf067, 0xffeab8,
    0xaea2ff, 0xc5bcf8, 0x66e8ff,
  ];
  const ports = docks.map((point, i) => {
    const base = group();
    base.position.copy(point);
    base.rotation.y = i * 0.81;
    const struts = [],
      lights = [],
      habs = [];
    for (let j = 0; j < 36; j++) {
      const a = (tau * j) / 36;
      const append = (list, r, y, w, h, d, c) =>
        list.push([r * sin(a), y, r * cos(a), w, h, d, c, 0, a]);
      append(struts, 5, -3, 1, 0.45, 1.25, 0x45556b);
      append(lights, 4.29, -2.8, 0.66, 0.08, 0.13, palette[i]);
      if (j % 6 === 0) {
        append(struts, 4, -4, 0.43, 2.4, 0.49, 0xc48a43);
        append(habs, 5, -5, 1.8, 2, 2.1, 0xd9d5c8);
        for (let k = 0; k < 4; k++)
          append(lights, 6.08, -5.6 + 0.38 * k, 1.27, 0.09, 0.08, palette[i]);
      }
    }
    finishSurface(batch(base, cube, struts, false), "metal");
    batch(base, cube, lights, false, new T.MeshBasicMaterial());
    finishSurface(batch(base, cube, habs, false), "metal");
    const halo = ring(base, 0, -2.6, 0, 4, i === 9 ? palette[i] : 0xffdf98);
    halo.rotation.x = PI / 2;
    const roof = group(base);
    const panels = [];
    for (let j = 0; j < 4; j++)
      for (let k = 0; k < 6; k++) {
        const a = (tau * j) / 4;
        panels.push([
          (6 + k) * cos(a),
          -4,
          (6 + k) * sin(a),
          0.87,
          0.14,
          2.6,
          k % 2 ? 0x38679f : 0x263c65,
          0.27,
          -a,
        ]);
      }
    batch(roof, cube, panels, false);
    const mast = group(base, 0, -5, 0);
    mesh(mast, rod, 0xbb9656, 0, 0, 0, 1.8, 6, 1.8);
    for (let y = 0; y < 3; y++)
      ring(mast, 0, y, 0, 2.12, palette[i]).rotation.x = PI / 2;
    return { base, roof, mast };
  });
  const player = group(),
    ship = group(player),
    hold = group(ship);
  const shell = group(ship);
  shell.rotation.y = PI / 2;
  shell.scale.setScalar(0.68);
  ferryHull(shell, 0x194465);
  const vanes = [],
    engines = [];
  const tailPoints = [[], []];
  const trails = [0, 1].map(() => {
    const geometry = new T.BufferGeometry();
    geometry.setAttribute(
      "position",
      new T.BufferAttribute(new Float32Array(30 * 6), 3),
    );
    geometry.setAttribute(
      "color",
      new T.BufferAttribute(new Float32Array(30 * 6), 3),
    );
    const index = [];
    for (let j = 0; j < 29; j++)
      index.push(2 * j, 2 * j + 1, 2 * j + 2, 2 * j + 1, 2 * j + 3, 2 * j + 2);
    geometry.setIndex(index);
    const strip = new T.Mesh(
      geometry,
      new T.MeshBasicMaterial({
        vertexColors: true,
        side: T.DoubleSide,
        blending: T.AdditiveBlending,
        transparent: true,
        depthWrite: false,
      }),
    );
    strip.frustumCulled = false;
    scene.add(strip);
    return strip;
  });
  for (const k of [-1, 1]) {
    const fin = group(ship, 0.22 * k, 0, 0.13);
    vanes.push(fin);
    const ribs = [],
      fins = [];
    for (let j = 0; j < 12; j++) {
      const u = j / 12;
      ribs.push([
        k * (0.12 + 1.55 * u),
        0,
        0.75 * u,
        0.164,
        0.1,
        0.28 + 0.95 * (1 - u),
        j % 4 ? 0xf4eee0 : 0xba4725,
        0,
        -k * 0.24,
        0,
      ]);
      fins.push([
        k * (0.12 + 1.55 * u),
        -0.07,
        0.14 + u * 0.76,
        0.12,
        0.04,
        0.26,
        0x2cdfff,
      ]);
    }
    finishSurface(batch(fin, cube, ribs, false), "metal");
    batch(fin, cube, fins, false, new T.MeshBasicMaterial());
    mesh(fin, rod, 0x3a3944, 0.64 * k, 0.08, 0.3, 0.21, 1.42, 0.21).rotation.x =
      PI / 2;
    ring(fin, 0.64 * k, 0.08, 1.01, 0.206, 0x77f7ff);
    const plume = mesh(
      fin,
      cone,
      0x66eeff,
      0.64 * k,
      0.08,
      1.06,
      0.145,
      0.5,
      0.145,
      true,
    );
    plume.rotation.x = PI / 2;
    engines.push(plume);
    box(fin, 0xfc7946, 0.6 * k, 0.25, 0.72, 0.1, 0.49, 0.46).rotation.z =
      -0.46 * k;
  }
  const crates = seq(8, (j) =>
    box(
      hold,
      0xd58e38,
      ((j % 4) - 1.5) * 0.25,
      0.34,
      0.24 + 0.31 * Math.floor(j / 4),
      0.22,
      0.23,
      0.29,
    ),
  );
  const nav = group(),
    rings = seq(3, (j) => ring(nav, 0, 0, 0, 3 + j * 0.13));
  const spool = group(nav);
  for (let j = 0; j < 8; j++) {
    const a = (tau * j) / 8;
    box(
      spool,
      0xffda73,
      3.28 * cos(a),
      3.28 * sin(a),
      0,
      0.49,
      0.13,
      0.27,
      true,
    ).rotation.z = a;
  }
  const pod = group(nav);
  box(pod, 0xd87539, 0, 0, 0, 1.5, 1.5, 1.5);
  for (const h of [-0.42, 0.42])
    box(pod, 0xffffbc, 0, h, 0, 1.61, 0.19, 1.61, true);
  const pulse = ring(nav, 0, 0, 0, 2.75, 0xff3321);
  const marker = tag(nav, "Flight path", interact, 3, 300);
  const craft = seq(5, (i) => {
    const carrier = group();
    const model = group(carrier);
    model.rotation.y = PI / 2;
    model.scale.setScalar(0.68);
    ferryHull(model, palette[i]);
    return carrier;
  });
  const selected = () => s.flight ?? getJob();
  const last = () => s.flight && s.flight.n === s.flight.plan.length;
  const task = () =>
    s.flight ? (last() ? "dock" : s.flight.plan[s.flight.n]) : "berth";
  const collectRadius = () => (aid(4) ? 4.6 : 3.4);
  const price = () =>
    26 + selected().plan.length * 8 + 5 * s.ports[selected().to];
  const cargoIncome = () =>
    s.stock.reduce((n, j) => n + market(selected().to, j), 0);

  function destination() {
    const f = selected();
    if (!s.flight || last()) return docks[f.to];
    const q = V().fromArray(f.path[f.n]);
    if (task() === "p") {
      q.y += sin(elapsed * 0.77) * 1.9;
      q.x += 2 * cos(elapsed * 0.64);
    }
    return q;
  }
  function point() {
    const v = destination().clone().sub(pos);
    if (v.lengthSq() < 1.3) return;
    v.normalize();
    yaw = Math.atan2(-v.x, -v.z);
    pitch = Math.asin(clamp(v.y, -1, 1));
  }
  function recover(text) {
    if (!s.flight) return;
    pos.fromArray(s.flight.depart);
    velocity.set(0, 0, 0);
    heat = 0;
    stalled = false;
    invuln = 2;
    assist = true;
    scan = 0;
    point();
    tell(text);
    save();
  }
  function damage(amt) {
    if (invuln > 0) return;
    s.hull -= amt;
    invuln = 1.5;
    if (aid(0)) s.hull += 3;
    if (s.hull <= 0) {
      s.hull = 62;
      if (s.choice[3] !== 0) {
        s.stock.pop();
        s.credits = max(0, s.credits - 14);
      }
      recover("Tug recovered your ship at the last beacon.");
    } else tell("Hull strain    " + s.hull + " remaining");
  }
  function launch() {
    const job = getJob();
    const origin = docks[s.port],
      end = docks[job.to];
    const random = seeded(
      400 + job.to * 131 + (job.cup ? s.port * 17 : s.routes * 7),
    );
    const side = end.clone().sub(origin).cross(up).normalize();
    const lane = job.plan.split("").map((t, i) => {
      const u = (i + 1) / (job.plan.length + 1);
      const point = origin.clone().lerp(end, u);
      point.y += sin(u * PI) * (25 + random(22));
      point.addScaledVector(side, (i % 2 ? -1 : 1) * (6 + random(13)));
      if (job.cup) {
        const a = tau * u;
        point.addScaledVector(side, 34 * sin(a * 2) + 10 * sin(a * 3));
        point.y += 13 * sin(a * 3);
      }
      // Move checkpoints above the hard sphere, even on a route crossing Jade.
      for (let j = 0; j < 5; j++) {
        const body = planets[j].position;
        const d = Math.hypot(point.x - body.x, point.z - body.z);
        if (d < loc[j][3] + 9) point.y = max(point.y, docks[j].y);
      }
      return point.toArray();
    });
    let previous = origin,
      distance = 0;
    for (const q of [...lane, end.toArray()]) {
      const point = V().fromArray(q);
      distance += point.distanceTo(previous);
      previous = point;
    }
    shop = false;
    s.flight = {
      ...job,
      par: Math.ceil(distance / 17 + lane.length * 0.3),
      faults: 0,
      path: lane,
      n: 0,
      departure: s.port,
      depart: origin.toArray(),
      seconds: 0,
      salvage: 0,
    };
    pos.copy(origin);
    assist = true;
    point();
    save();
    note(14);
    if (job.story && s.stage % 4 === 0)
      shot(arc()[0], arc()[1], pos.clone().add(V(0, 0, -1)), 6, 4);
  }
  function choose(k) {
    if (!s.council) return;
    const [title, line] = arcs[s.choice.length][k + 3];
    if (k === 0) {
      if (!s.choice.length || s.choice.length === 4)
        s.ports = s.ports.map((x) => min(4, x + 1));
    } else {
      if (!s.choice.length || s.choice.length === 3)
        for (let n = 0; n < (s.choice.length ? 2 : 1); n++)
          s.ships.push(s.port);
      if (s.choice.length === 2) s.ports[9] = 4;
    }
    s.choice.push(k);
    s.council = false;
    save();
    const resolved = s.stage === campaign;
    shot(
      title,
      line +
        (resolved
          ? " Your ships now answer to ten harbors. Every trade lane remains open."
          : ""),
      pos.clone(),
      7,
      5,
    );
  }
  function dock() {
    const f = s.flight;
    const key = s.port + "." + f.to;
    const wage = price(),
      sale = cargoIncome();
    const dividends = s.ships.reduce((n, i) => n + 4 + s.ports[i] * 2, 0);
    const clean = f.seconds < 10 * f.plan.length ? 18 : 0;
    const gold = f.cup && !f.faults && f.seconds <= f.par;
    const bonus = clean + f.salvage + (gold ? 150 : 0);
    const payment = wage + sale + dividends + bonus;
    if (f.cup) {
      const previous = s.cups[key];
      s.cups[key] = {
        time: min(previous?.time ?? Infinity, f.seconds),
        gold: gold || !!previous?.gold,
      };
      s.cup = false;
    }
    s.best[key] = min(s.best[key] || Infinity, f.seconds);
    s.routes++;
    s.sales += sale;
    s.credits += payment;
    s.stock = [];
    s.port = f.to;
    pos.copy(docks[s.port]);
    velocity.set(0, 0, 0);
    heat = 0;
    stalled = false;
    s.hull = min(
      100,
      s.hull + 15 + (s.choice[1] === 1 ? 15 : 0) + s.ports[s.port] * 4,
    );
    if (f.story) {
      s.stage++;
      s.council = s.stage % 4 === 0;
    }
    s.selected = s.stage >= campaign ? 1 : 0;
    s.receipt =
      names[s.port] +
      " paid " +
      wage +
      " for transport, " +
      sale +
      " for cargo, " +
      dividends +
      " in dividends and " +
      bonus +
      " in bonuses.";
    delete s.flight;
    point();
    save();
    if (f.cup) {
      const [title, line] = constellations[s.port];
      const complete = gold && awards() === 90;
      const status =
        f.seconds.toFixed(1) +
        " seconds. " +
        f.faults +
        " missed signals. Gold needs a clean run in " +
        f.par +
        " seconds.";
      shot(
        complete ? "All skies open" : title,
        complete
          ? "Mara returns your first envelope. In the space for a return address the children drew all ten worlds."
          : gold
            ? line + " Gold. 150 credits and a place on the wall."
            : status,
        pos.clone(),
        7,
        4,
      );
    } else if (s.council) {
      const i = s.choice.length;
      shot(
        crew[i] + " joins the crew",
        perks[i] + ". " + arcs[i][3][1] + " Or choose another future.",
        pos.clone(),
        6,
        4,
      );
    } else tell(names[s.port] + "    Earned " + payment + " credits");
  }
  function interact() {
    if (film || s.council) return;
    if (!s.flight) return launch();
    const d = pos.distanceTo(destination());
    if (d > collectRadius()) {
      assist = true;
      point();
      return tell("Course locked. Hold W to thrust.");
    }
    if (velocity.length() > 5) return tell("Release W. Hold S to brake.");
    if (last()) return dock();
    if (task() === "p") return progress();
    if (task() === "c") tell("Hold still inside the lens.");
  }
  function progress() {
    const f = s.flight;
    if (task() === "p") f.salvage += s.choice[4] === 1 ? 28 : 11;
    f.n++;
    f.depart = pos.toArray();
    scan = 0;
    if (assist) point();
    note(10 + f.n);
    save();
  }
  function cycle() {
    if (s.flight || s.council) return;
    s.selected = (s.selected + 1) % 10;
    if ((s.cup || s.stage >= campaign) && !s.selected) s.selected = 1;
    point();
    save();
  }
  function helm() {
    if (!s.flight) return cycle();
    assist = !assist;
    if (assist) point();
    tell(
      assist
        ? "Guidance on"
        : "Free flight. Drag to steer. F restores guidance.",
    );
  }
  function purchase(cost, run) {
    if (s.flight || s.council) return;
    if (cost > s.credits)
      return tell("Need " + (cost - s.credits) + " more credits.");
    s.credits -= cost;
    run();
    save();
    note(16);
  }
  function buy() {
    if (s.stock.length < cap()) purchase(10, () => s.stock.push(s.port));
  }
  const modules = ["Thrusters", "Cargo rack", "Deflector"];
  function build() {
    const level = s.rig[selectedRig];
    if (level < 4) purchase((level + 1) * 68, () => s.rig[selectedRig]++);
  }
  const shopToggle = tool("Shipyard", () => {
    shop = !shop;
  });
  const cupToggle = tool("Race", () => {
    s.cup = !s.cup;
    if (s.cup && !s.selected) s.selected = 1;
    point();
    save();
  });
  const contracts = tool("Next contract", cycle);
  const story = tool("Story", () => {
    if (!s.flight && s.stage < campaign) {
      s.selected = 0;
      s.cup = false;
      point();
      save();
    }
  });
  const load = tool("Buy", buy);
  const type = tool("Choose upgrade", () => {
    selectedRig = (selectedRig + 1) % 3;
  });
  const upgrade = tool("Install", build);
  const buildPort = tool("Build", () => {
    if (s.ports[s.port] < 4)
      purchase(110 * (1 + s.ports[s.port]), () => s.ports[s.port]++);
  });
  const hire = tool("Hire", () => {
    if (s.ports[s.port] && !s.ships.includes(s.port))
      purchase(180, () => s.ships.push(s.port));
  });
  const vote = [0, 1].map((i) => tool("", () => choose(i)));
  const free = tool("Free flight", helm),
    reset = tool("Last beacon", () => recover("Back at the last beacon."));
  extraKey = (k) => {
    if (k === "KeyF") helm();
    if (k === "KeyQ") cycle();
    if (k === "KeyB" && !s.flight) buy();
  };
  $("#keys").textContent =
    "Space   Launch or dock    W   Thrust    A D   Strafe    S   Brake    Shift   Boost    F   Toggle guidance    Q   Next contract    B   Buy cargo";
  journal = () =>
    "<h3>Captain’s log</h3><p>" +
    s.stage +
    " of " +
    campaign +
    " dispatches. " +
    s.routes +
    " deliveries. " +
    s.sales +
    " credits earned on exports. " +
    s.ships.length +
    " freighters.</p>" +
    "<p>Launch with Space. Hold W to follow guidance. Use S to stop within " +
    collectRadius() +
    " m of docks and orange pods. Press Space below 5 m per second. Hold Shift through red gates and release W inside blue lenses. Cool down in green rings. F unlocks mouse steering.</p>" +
    "<p>The hold adds mass. Buy local goods for 10 each. All cargo sells on arrival. Improve a port to increase its fees and repairs. Hire a captain there for dividends on all future arrivals. Fast crossings earn 18 extra. Lost ships recover at the last beacon.</p>" +
    "<p>" +
    (s.receipt || "Mara waits at the mail dock.") +
    "</p><h3>Shipyard</h3><p>" +
    modules.map((v, j) => v + " " + s.rig[j]).join(", ") +
    "</p>" +
    (s.council
      ? "<h3>The vote</h3><p>" +
        arcs[s.choice.length]
          .slice(3)
          .map(([n, t]) => n + ". " + t)
          .join("<br>") +
        "</p>"
      : "") +
    "<h3>Crew</h3>" +
    crew
      .map((name, i) =>
        aid(i)
          ? "<p>" +
            name +
            "    " +
            perks[i] +
            ". " +
            (s.choice[i] != null ? arcs[i][s.choice[i] + 3][0] : "") +
            "</p>"
          : "",
      )
      .join("") +
    "<h3>Crosswind Cup</h3><p>" +
    awards() +
    " gold crossings in 90 directions. Choose Crosswind Cup and select a rival port with Next contract. Every pair has a fixed course. Hold W and bank A or D through the indicated side. Streaks of four perfect signals refill the engine. Gold requires a clean run under par. Unload the hold for better handling.</p>" +
    names
      .map((n, i) => {
        const medal = s.cups[s.port + "." + i];
        return medal
          ? "<p>" +
              n +
              "    " +
              medal.time.toFixed(1) +
              " seconds    " +
              (medal.gold ? "Gold" : "Finished") +
              "</p>"
          : "";
      })
      .join("") +
    "<h3>Exchange</h3><p>Each offer is for " +
    goods[s.port] +
    ".</p>" +
    names
      .map(
        (n, i) =>
          "<p>" +
          n +
          "    Level " +
          s.ports[i] +
          "    " +
          market(i, s.port) +
          " credits" +
          (s.best[s.port + "." + i]
            ? "    Personal best " + s.best[s.port + "." + i].toFixed(1) + " s"
            : "") +
          "</p>",
      )
      .join("");
  function label(el, v) {
    if (el.textContent !== v) el.textContent = v;
  }
  function refresh() {
    const ground = !s.flight && !s.council;
    const job = selected();
    shopToggle.hidden = !ground;
    label(shopToggle, shop ? "Contracts" : "Shipyard");
    contracts.hidden = !ground || shop;
    type.hidden = !ground || !shop;
    cupToggle.hidden = !ground || shop;
    label(cupToggle, s.cup ? "Courier work" : "Crosswind Cup");
    story.hidden = !ground || shop || !s.selected || s.stage >= campaign;
    upgrade.hidden = !ground || !shop || s.rig[selectedRig] >= 4;
    label(upgrade, "Install " + 68 * (1 + s.rig[selectedRig]));
    label(type, modules[selectedRig] + " " + s.rig[selectedRig]);
    buildPort.hidden = !ground || !shop || s.ports[s.port] >= 4;
    label(buildPort, "Expand port " + 110 * (1 + s.ports[s.port]));
    hire.hidden =
      !ground || !shop || !s.ports[s.port] || s.ships.includes(s.port);
    label(hire, "Hire ship 180");
    load.hidden = !ground || shop || s.stock.length >= cap();
    label(load, "Load " + goods[s.port] + " 10");
    vote.forEach((el, i) => {
      el.hidden = !s.council;
      if (s.council) label(el, arcs[s.choice.length][i + 3][0]);
    });
    free.hidden = reset.hidden = !s.flight;
    label(free, assist ? "Free flight" : "Follow route");
    if (s.council) {
      goal(crew[s.choice.length] + " requests a vote. J shows both outcomes.");
      meter(names[s.port] + "    " + s.credits + " credits");
      info("Dispatches    " + s.stage + " of " + campaign);
      action("", null);
      return;
    }
    if (ground) {
      goal(
        shop
          ? "Raise port income or fit new parts. Tap the part name to cycle."
          : job.cup
            ? job.title +
              ". Bank with A and D through " +
              job.plan.length +
              " signals."
            : job.title +
              ". " +
              names[job.to] +
              " pays " +
              price() +
              " credits.",
      );
      meter(
        names[s.port] +
          "    " +
          s.credits +
          " credits    Hold " +
          s.stock.length +
          " of " +
          cap(),
      );
      if (job.cup)
        info(
          names[s.port] +
            " to " +
            names[job.to] +
            "    " +
            awards() +
            " gold crossings",
        );
      else
        info(
          (job.story ? "Dispatch " + (s.stage + 1) : "Charter") +
            "    Sell " +
            goods[s.port] +
            " for " +
            market(job.to, s.port) +
            " each",
        );
      action("Launch", interact);
      return;
    }
    const kind = task(),
      d = pos.distanceTo(target),
      near = d <= collectRadius(),
      speed = velocity.length();
    const hints = {
      a: "Hold A and W through the left bank.",
      d: "Hold D and W through the right bank.",
      dock: "Dock at " + names[job.to] + ".",
      p: "Collect the orange pod.",
      g: "Fly through gold.",
      s: "Boost through red at 16 m per second.",
      v: "Vent engine heat in the green ring.",
      c: "Stop in blue to scan.",
    };
    const stop = ["dock", "p", "c"].includes(kind);
    const instruction = !assist
      ? "F restores guidance."
      : near && stop
        ? speed > 5
          ? "Hold S to brake."
          : kind === "c"
            ? "Scanning " + Math.floor(100 * scan) + "%"
            : "Press Space."
        : kind === "s"
          ? "Hold W and Shift."
          : stop && d < 11
            ? "Brake with S inside."
            : "Hold W to fly.";
    goal(hints[kind] + " " + instruction);
    if (job.cup && kind !== "dock")
      info(
        job.seconds.toFixed(1) +
          " s    Par " +
          job.par +
          " s    Faults " +
          job.faults,
      );
    else
      info(
        names[job.to] +
          "    " +
          Math.ceil(d) +
          " m    " +
          speed.toFixed(1) +
          " m per second",
      );
    meter(
      "Hull " +
        s.hull +
        "    " +
        (stalled ? "Cooling" : "Heat " + Math.round(heat) + "%") +
        "    Beacon " +
        min(job.n + 1, job.plan.length) +
        " of " +
        job.plan.length,
    );
    action(
      kind === "dock" ? "Dock" : kind === "p" ? "Collect" : "Face beacon",
      interact,
    );
  }
  function dynamics(dt) {
    const f = s.flight;
    f.seconds += dt;
    invuln = max(0, invuln - dt);
    const thrust = !!(keys.KeyW || keys.ArrowUp || joy[1] < -0.2);
    const brake = !!(keys.KeyS || keys.ArrowDown || joy[1] > 0.2);
    const boost =
      thrust && !brake && !stalled && (keys.ShiftLeft || keys.ShiftRight);

    const vent = (s.choice[2] === 0 ? 2 : 1) * (aid(2) ? 1.5 : 1);
    heat = clamp(heat + dt * (boost ? 26 : -vent * (brake ? 39 : 18)), 0, 100);
    if (heat >= 100) stalled = true;
    else if (heat < 26) stalled = false;
    if (assist) point();
    dir.set(-sin(yaw) * cos(pitch), sin(pitch), -cos(yaw) * cos(pitch));
    right.set(cos(yaw), 0, -sin(yaw));
    const side = clamp(
      +!!(keys.KeyD || keys.ArrowRight) -
        +!!(keys.KeyA || keys.ArrowLeft) +
        joy[0],
      -1,
      1,
    );
    const d = pos.distanceTo(target),
      slow = ["dock", "p", "c"].includes(task());
    const maxSpeed = (boost ? 28 : stalled ? 8 : 14) + s.rig[0] * 1.7;
    const top = assist && slow ? min(maxSpeed, 2.5 + d * 1.7) : maxSpeed;
    const bankTest = task() === "a" || task() === "d";
    const drift = dir
      .clone()
      .multiplyScalar(thrust ? top : 0)
      .addScaledVector(right, side * (bankTest && assist ? 4 : 11));
    const response = brake
      ? aid(3)
        ? 16
        : 10
      : assist
        ? d < 6
          ? 10
          : 4.5
        : 1.2;
    velocity.lerp(
      brake ? V() : drift,
      1 - exp((-dt * response) / (1 + 0.08 * s.stock.length)),
    );
    for (let j = 0; j < 5; j++) {
      const pull = planets[j].position.clone().sub(pos);
      velocity.addScaledVector(
        pull.normalize(),
        (dt * (assist ? 180 : 760)) /
          max(4, planets[j].position.distanceToSquared(pos)),
      );
    }
    pos.addScaledVector(velocity, dt);
    for (let j = 0; j < 5; j++) {
      const body = planets[j].position;
      const away = pos.clone().sub(body);
      const radius = loc[j][3] + 2;
      if (away.length() < radius) {
        away.normalize();
        pos.copy(body).addScaledVector(away, radius);
        if (velocity.dot(away) < -5) damage(20 - 3 * s.rig[2]);
        velocity.reflect(away).multiplyScalar(0.38);
        // The magnetic tow guides the hull around the limb instead of
        // allowing a dead stop when the next signal is behind a planet.
        if (assist) {
          pos.y += dt * 10;
          velocity.y = 9;
        }
      }
    }
    if (pos.length() > 195) {
      recover("Navigation boundary. Returned to last beacon.");
      return;
    }
    const within = pos.distanceTo(target) <= collectRadius();
    const speed = velocity.length();
    if (within) {
      if (bankTest) {
        if ((task() === "a" && side < -0.1) || (task() === "d" && side > 0.1)) {
          f.run = (f.run || 0) + 1;
          if (f.run % 4 === 0) heat = 0;
        } else {
          f.run = 0;
          f.faults++;
          heat = min(100, heat + 34);
          tell("Bank missed. Added engine heat.");
        }
        progress();
      } else if (task() === "g") progress();
      else if (task() === "s") {
        if (speed >= 16) progress();
        else if (invuln <= 0) {
          damage(12);
          recover("Red gate needs boost. Hold Shift with W.");
        }
      } else if (task() === "v") {
        heat = 0;
        stalled = false;
        s.hull = min(100, s.hull + 5);
        progress();
      } else if (task() === "c" && speed < 5) {
        scan += dt;
        if (scan >= 1) {
          scan = 0;
          progress();
        }
      }
    } else scan = 0;
  }
  function animate(t, dt) {
    if (assist) point();
    dir.set(-sin(yaw) * cos(pitch), sin(pitch), -cos(yaw) * cos(pitch));
    right.set(cos(yaw), 0, -sin(yaw));
    p.copy(pos);
    player.position.copy(pos);
    player.rotation.set(pitch, yaw, 0, "YXZ");
    const bank = clamp(
      -velocity.dot(right) * (s.flight?.cup ? 0.135 : 0.045),
      -0.75,
      0.75,
    );
    ship.rotation.z = mix(ship.rotation.z, bank, 1 - exp(-6 * dt));
    ship.position.y = 0.05 * sin(t * 3);
    crates.forEach((o, i) => (o.visible = i < s.stock.length));
    vanes.forEach((m, i) => {
      m.rotation.z = (i ? 1 : -1) * (s.flight ? 0.13 : 0.84);
      const v = engines[i];
      const history = tailPoints[i],
        strip = trails[i];
      const end = v.getWorldPosition(V());
      if (!s.flight || velocity.length() < 3 || history[0]?.distanceTo(end) > 4)
        history.length = 0;
      history.unshift(end);
      if (history.length > 30) history.pop();
      strip.visible = history.length > 2;
      if (strip.visible) {
        const { position, color } = strip.geometry.attributes;
        for (let j = 0; j < history.length; j++) {
          const u = 1 - j / history.length,
            q = history[j],
            r = 0.08 * u;
          const l = u * u * min(1, velocity.length() / 22);
          position.setXYZ(2 * j, q.x - right.x * r, q.y, q.z - right.z * r);
          position.setXYZ(2 * j + 1, q.x + right.x * r, q.y, q.z + right.z * r);
          for (let k = 0; k < 2; k++)
            color.setXYZ(2 * j + k, 0.13 * l, 1.82 * l, 3.2 * l);
        }
        strip.geometry.setDrawRange(0, 6 * (history.length - 1));
        position.needsUpdate = color.needsUpdate = true;
      }
      v.scale.y = 0.22 + 0.08 * sin(t * 40) + 0.087 * velocity.length();
      v.position.z = 1.06 + v.scale.y * 0.5;
    });
    ports.forEach(({ base, roof, mast }, i) => {
      roof.rotation.y = t * 0.093 + i;
      mast.scale.y = 1 + s.ports[i] * 0.29;
      roof.scale.setScalar(0.52 + s.ports[i] * 0.15);
    });
    craft.forEach((a, i) => {
      const from = docks[i],
        to = docks[i + 5];
      a.visible = i === 0 || i < s.ships.length;
      if (!a.visible) return;
      const u = (t * (0.041 + i * 0.003) + i * 0.16) % 1;
      a.position
        .copy(from)
        .lerp(to, u)
        .add(V(6, 5 + 20 * sin(PI * u), -4));
      a.lookAt(to);
    });
    marker.enabled = nav.visible = !!s.flight;
    if (s.flight) {
      nav.position.copy(target);
      nav.lookAt(pos);
      spool.rotation.z = t * 0.75;
      pulse.visible = task() === "s";
      pulse.scale.setScalar(0.66 + 0.35 * cos(4 * t));
      const color = {
        a: 0x80c9ff,
        d: 0xff27a5,
        g: 0xffc946,
        s: 0xff3512,
        p: 0xff9050,
        c: 0x3eadff,
        dock: 0x28e2ee,
        v: 0x33ff85,
      }[task()];
      rings.forEach((r, j) => {
        r.material.color.set(color);
        r.position.z = 0.11 * j;
      });
      pod.visible = task() === "p";
      pod.rotation.y = t;
      pod.rotation.x = t * 0.4;
      label(
        marker.el,
        last()
          ? names[s.flight.to]
          : {
              a: "Bank left",
              d: "Bank right",
              p: "Rescue",
              c: "Scan",
              s: "Boost",
              g: "Gate",
              v: "Vent",
            }[task()],
      );
    }
    const follow = 7.7 + 0.047 * velocity.length();
    const aimUp = right.clone().cross(dir);
    cam.position
      .copy(pos)
      .addScaledVector(dir, -follow)
      .addScaledVector(aimUp, 2.3);
    cam.up.copy(aimUp);
    cam.lookAt(
      pos.clone().addScaledVector(dir, 7).addScaledVector(aimUp, 0.35),
    );
    cam.rotateZ(ship.rotation.z * 0.23);
    scene.userData.airborne = !!s.flight;
  }
  // Each ring owns a material. Updating its color must never recolor
  // windows, planet landmarks or the dock behind it.
  const tint = new T.MeshBasicMaterial();
  rings.forEach((m) => (m.material = tint));
  if (s.flight) pos.fromArray(s.flight.depart);
  point();
  return (dt) => {
    target.copy(destination());
    if (s.flight) dynamics(dt);
    target.copy(destination());
    animate(elapsed, dt);
    refresh();
  };
}
