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
  const lesson = learning;
  const rescue = book.origin?.choice === "Night watch";
  const post = book.origin?.choice === "Air mail";
  if (frontierRequested && !lesson) return gravityChoir(s, planets);
  if (directBoss && !lesson) {
    if (!s.hunt || s.hunt.ending)
      s.hunt = { round: 0, choices: [], failures: 0, seen: 0 };
    s.hunt.active = true;
  }
  if (s.hunt?.active) return leviathanHunt(s);
  if (!lesson && s.rain?.active) return reservoir(s);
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
      post
        ? "An envelope slips from a seam in your father’s rack. It holds the class list. Someone circled Mara’s name in pencil."
        : rescue
          ? "The coil picks up a voice from Ember. A girl asks when the photographs will arrive. Mara recognises her own voice from twelve winters ago."
          : "Mara opens a letter from the children on Ember. They sent it before their parents left. It arrived twelve winters late.",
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
  const cap = () =>
    2 + Number(post) + s.rig[1] + Number(aid(1)) + Number(s.choice[1] === 0);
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
  const crates = seq(9, (j) =>
    box(
      hold,
      0xd58e38,
      ((j % 5) - 2) * 0.25,
      0.34,
      0.24 + 0.31 * Math.floor(j / 5),
      0.22,
      0.23,
      0.29,
    ),
  );
  // The first rescue remains visible on the hull throughout the campaign.
  function addRack(parent) {
    for (const k of [-1, 1]) {
      box(parent, 0xd6a256, k * 0.63, 0.35, 0.42, 0.08, 0.34, 0.93);
      box(parent, 0xf9db74, 0, 0.32, 0.42 + k * 0.42, 1.26, 0.14, 0.07, true);
    }
  }
  function addCoil(parent) {
    for (let j = 0; j < 3; j++)
      ring(
        parent,
        0,
        0,
        -0.62 - 0.13 * j,
        0.65 - j * 0.06,
        j === 1 ? 0xffbd53 : 0x69efff,
      );
  }
  if (post) addRack(ship);
  if (rescue) addCoil(ship);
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
  const collectRadius = () => (aid(4) ? 4.6 : 3.4) + (rescue ? 1 : 0);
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
    if (lesson) return;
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
    const bonus =
      (s.rain?.trade || 0) +
      clean +
      f.salvage +
      (gold ? 150 : 0) +
      (s.choirGift === "Caravan" ? 12 : 0);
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
      s.hull +
        15 +
        (s.rain?.repair || 0) +
        (s.choirGift === "Jade" ? 20 : 0) +
        (s.choice[1] === 1 ? 15 : 0) +
        s.ports[s.port] * 4,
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
    if (lesson) return school.input();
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
    if (lesson && task() === "p") s.stock.push(0);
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
  const tint = new T.MeshBasicMaterial();
  rings.forEach((m) => (m.material = tint));
  const school = lesson ? firstLight() : null;
  if (school) return school.tick;
  const rainButton = voyageTool(
    s.rain ? "Resume reservoir" : "The Last Reservoir",
    () => {
      if (film || s.flight || s.council || s.rain?.ending) return;
      s.rain ??= {
        routes: [],
        next: 0,
        phase: "seek",
        failures: 0,
        time: 0,
        leg: 0,
      };
      s.rain.active = true;
      save();
      start(1);
    },
  );
  const choir = tool("The Gravity Choir", () => {
    if (!film && !s.flight && !s.council) requestFrontier(true);
  });
  const hunt = tool(
    s.hunt?.ending
      ? "Hunt again"
      : s.hunt
        ? "Hunt the next giant"
        : "Hunt the lantern eater",
    () => {
      if (s.flight || s.council || film) return;
      if (!s.hunt || s.hunt.ending)
        s.hunt = { round: 0, choices: [], failures: 0, seen: 0 };
      s.hunt.active = true;
      save();
      start(1);
    },
  );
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
    (s.rain
      ? "<h3>The Last Reservoir</h3><p>" +
        (s.rain.ending
          ? s.rain.ending +
            ". Every landing brings " +
            s.rain.trade +
            " extra credits and " +
            s.rain.repair +
            " extra hull."
          : s.rain.routes.length +
            " of six domes secured. Resume the reservoir at any dock.") +
        "</p>"
      : "") +
    (rescue
      ? "<h3>Night watch</h3><p>Mara’s field extends collection range by one metre.</p>"
      : post
        ? "<h3>Air mail</h3><p>Your father’s rack carries one extra crate.</p>"
        : "") +
    (s.choirGift
      ? "<h3>The Gravity Choir</h3><p>" +
        (s.choirGift === "Jade"
          ? "The orbital workshops restore 20 extra hull at each docking."
          : "The refugee convoy adds 12 credits to each delivery.") +
        "</p>"
      : "") +
    (s.hunt
      ? "<h3>Song of the giants</h3><p>" +
        s.hunt.choices.length +
        " of 4 creatures answered. " +
        (s.hunt.ending || "Choose Hunt at the dock to return.") +
        "</p>"
      : "") +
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
    rainButton.hidden = !ground || shop || !!s.rain?.ending;
    hunt.hidden = choir.hidden = !ground || shop;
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
    // Mara's tow cushions a learner against flying past the braking point.
    const top =
      lesson && slow
        ? min(maxSpeed, max(0, (d - 1.9) * 4.9))
        : assist && slow
          ? min(maxSpeed, 2.5 + d * 1.7)
          : maxSpeed;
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
          if (lesson) {
            velocity.set(0, 0, 0);
            return;
          }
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
  // Share the actual ship, steering, target acquisition and instruments with
  // the fleet. The flight plan stays in the independent practice save.
  function firstLight() {
    const origin = docks[0],
      wreck = V(4, 39, -58);
    const drifting = group();
    drifting.position.copy(wreck);
    const fragments = seq(3, (i) => {
      const slab = group(drifting);
      const ribs = [],
        bulbs = [];
      for (let j = 0; j < 16; j++) {
        let a = (j * tau) / 16;
        const y = 3.6 * sin(a),
          x = 3.6 * cos(a);
        ribs.push([x, y, 0, 1, 1.5, 5, j % 5 ? 0xa89e89 : 0x8f3336, 0, 0, a]);
        bulbs.push([x * 1.15, y * 1.15, 0, 0.12, 1.2, 0.31, 0xffad48, 0, 0, a]);
      }
      finishSurface(batch(slab, cube, ribs, false), "metal");
      batch(slab, cube, bulbs, false, new T.MeshBasicMaterial());
      return slab;
    });
    const cloud = [];
    const random = seeded(871);
    for (let i = 0; i < 120; i++) {
      let r = 0.03 + random(0.15);
      cloud.push([
        random(46) - 23,
        random(24) - 12,
        random(30) - 15,
        r,
        r,
        3 * r,
        i % 3 ? 0xf5c576 : 0xcbfaff,
        random(4),
        random(5),
      ]);
    }
    const letters = batch(
      drifting,
      cube,
      cloud,
      false,
      new T.MeshBasicMaterial(),
    );
    // Mara shadows the learner. Hold her to one side of the line of sight.
    const escort = craft[0];
    escort.position.copy(origin).add(V(-5, 0.5, -3));
    const wing = V().copy(escort.position);
    const coil = group(nav),
      rack = group(nav);
    addCoil(coil);
    addRack(rack);
    coil.scale.setScalar(1.9);
    rack.scale.setScalar(2.1);
    const attach = ring(ship, 0, 0, 0, 1, 0x75fdf4);
    let latch = -1;
    const choosing = () => s.flight?.n === 4 && !s.branch;
    const fork = [
      [
        "Night watch",
        "The rescue team needs a field coil. Fit it to collect from one metre farther away.",
        "Mara wraps the coil around the nose of your ship. Every rescue will have one more metre of reach.",
      ],
      [
        "Air mail",
        "Recover the mail rack to carry one more crate on every delivery.",
        "A carpenter screws the salvaged rack into place. You can carry one more crate on every trip.",
      ],
    ];
    const select = (i) => {
      if (!choosing() || film) return;
      s.branch = fork[i][0];
      const f = s.flight;
      f.plan += i ? "agp" : "dcp";
      const k = i ? -1 : 1;
      f.path.push([k * 23, 50, -55], [k * 40, 56, -22], [k * 34, 43, 9]);
      save();
      point();
      shot(s.branch, fork[i][1], wreck.clone(), 5, 8);
      film.rail = [
        pos.clone().add(V(-5 * k, 2, 4)),
        pos.clone().add(V(2 * k, 1, 5)),
        pos.clone(),
      ];
    };
    const buttons = fork.map(([name], i) => tool(name, () => select(i)));
    const resetBtn = tool("Last beacon", () => {
      if (s.flight && !choosing() && !film)
        recover("Back on course. Your cargo is safe.");
    });
    extraKey = (k) => {
      if (k === "KeyQ") select(0);
      if (k === "KeyF") select(1);
    };
    const input = () => {
      if (film || choosing()) return;
      if (!s.flight) {
        s.flight = {
          to: 0,
          plan: "gadp",
          n: 0,
          cup: true,
          seconds: 0,
          salvage: 0,
          depart: origin.toArray(),
          path: [
            [0, 19, -6],
            [-18, 30, -23],
            [3, 49, -36],
            [4, 41, -48],
          ],
        };
        point();
        save();
        note(14);
        shot(
          "A torn envelope",
          "Mara catches a scrap of paper in the airlock. She knows the handwriting.",
          wreck.clone(),
          6,
          12,
        );
        film.rail = [
          wreck.clone().add(V(-20, 7, 23)),
          wreck.clone().add(V(9, 2, 13)),
          wreck.clone(),
        ];
        film.secondLine =
          "“Your father flew this route before either of us could read.”";
        return;
      }
      if (task() !== "p" && !last()) return;
      if (
        pos.distanceTo(destination()) > collectRadius() ||
        velocity.length() > 5
      )
        return tell("Stop inside the ring first.");
      if (last()) {
        const item = fork.find((a) => a[0] === s.branch);
        finishLesson(
          "First Light",
          item[2] +
            " Your father’s letter holds one request. Deliver the school photographs to Ember.",
          s.branch,
        );
        return;
      }
      progress();
      velocity.set(0, 0, 0);
      latch = elapsed;
      if (choosing()) {
        shot(
          "The other half",
          "Mara holds the letter to the light. A child has drawn a ship on the back.",
          wreck.clone(),
          6,
          8,
        );
        film.rail = [
          pos.clone().add(V(-3, 1, 2)),
          pos.clone().add(V(1, 2, 5)),
          pos.clone(),
        ];
        film.secondLine = "One cradle remains. Two more signals are fading.";
      }
    };
    if (s.flight) pos.fromArray(s.flight.depart);
    point();
    $("#keys").textContent =
      "W   Thrust    A D   Bank    S   Brake    Space   Launch, collect or dock    Q F   Choose";
    journal = () =>
      "<h3>First Light</h3><p>Guide the ship through the rings. Hold W and lean into a blue ring with A or a pink ring with D. Stop inside orange to recover cargo. Press Space to latch it. Stop inside cyan to dock.</p><p>" +
      fork.map((a) => a[1]).join(" ") +
      "</p>";
    const chase = V();
    const tick = (dt) => {
      const t = elapsed;
      letters.rotation.y = t * 0.08;
      fragments.forEach((piece, i) => {
        piece.position.set(
          (i - 1) * 9,
          1.5 * sin(0.62 * t + i),
          cos(i * 2 + t * 0.2) * 2,
        );
        piece.rotation.set(
          0.21 * sin(t * 0.24 + i),
          PI * 0.5 + 0.32 * (i - 1),
          i * 0.5 + t * 0.13,
        );
      });
      target.copy(destination());
      if (s.flight && !choosing() && !film) dynamics(dt);
      target.copy(destination());
      animate(t, dt);
      const f = s.flight;
      const pick = choosing();
      buttons.forEach((el) => (el.hidden = !pick));
      resetBtn.hidden = !f || pick;
      const air = !!f && !pick;
      // Arc behind the ship as Mara sets each new heading. Keep the camera
      // outside the hull even when the homeward leg turns sharply.
      if (air) {
        const desired = cam.position.clone().sub(pos);
        if (!chase.lengthSq()) chase.copy(desired);
        chase.lerp(desired, 1 - exp(-dt * 8)).setLength(desired.length());
        cam.position.copy(pos).add(chase);
        cam.lookAt(
          pos
            .clone()
            .addScaledVector(dir, 1.3)
            .add(V(0, 0.9, 0)),
        );
        cam.rotateZ(ship.rotation.z * 0.23);
      } else chase.set(0, 0, 0);
      const age = t - latch;
      attach.visible = age < 0.85;
      attach.scale.setScalar(0.1 + 2.5 * (1 - clamp(age / 0.85)));
      attach.rotation.x = PI / 2;
      attach.position.y = 0.8 - age;
      wing.lerp(
        pos
          .clone()
          .addScaledVector(right, -4.9)
          .addScaledVector(dir, 2.2)
          .add(V(0, 0.9 + 0.4 * sin(1.2 * t), 0)),
        1 - exp(-dt * 2.6),
      );
      escort.position.copy(wing);
      escort.lookAt(target);
      coil.visible = air && f.n === 6 && s.branch === "Night watch";
      rack.visible = air && f.n === 6 && s.branch === "Air mail";
      coil.rotation.y = 0.8 * sin(t);
      rack.rotation.y = t * 0.6;
      rack.position.y = -0.65 + 0.3 * sin(t);
      if (coil.visible || rack.visible) {
        pod.visible = false;
        label(marker.el, coil.visible ? "Field coil" : "Mail rack");
      }
      const kind = task(),
        d = target.distanceTo(pos),
        near = d <= collectRadius();
      if (pick || !f) {
        marker.enabled = nav.visible = false;
        velocity.set(0, 0, 0);
        if (pick) {
          cam.position.copy(pos).add(V(6, 3, 9));
          cam.lookAt(wreck);
        } else {
          cam.position.copy(pos).add(V(4 * cos(t * 0.3), 2.5, 7));
          cam.lookAt(pos.clone().add(V(0, 1, -3)));
        }
      }
      const post = s.branch === "Air mail";
      const line = !f
        ? "The freighter carrying your father’s last letter just broke apart above Home."
        : pick
          ? "The coil extends your reach by one metre. The rack carries one extra crate. We have room for one."
          : [
              "I’ll steer. Give us thrust. My safety line will catch us if we drift.",
              "Those blue shutters open toward your left wing. Lean into them.",
              "Now right. See the writing on the hull? That was your father’s ship.",
              "The orange case holds the last bag of mail. Brake before we pull it aboard.",
              post
                ? "Take the inside line under the broken hull."
                : "Follow the distress signal to starboard.",
              post
                ? "I can see the rack spinning beside the last buoy."
                : "The coil is cold. Hold still while I find its frequency.",
              post
                ? "One last pickup. Your father built that rack by hand."
                : "Careful. That coil kept a whole convoy together in the dark.",
              "Home has the porch light on. Bring us in slow.",
            ][f.n];
      const hint = !f
        ? "Press Space to launch."
        : pick
          ? "Choose Q for Night watch or F for Air mail."
          : kind === "a"
            ? "Hold A and W to bank left."
            : kind === "d"
              ? "Hold D and W to bank right."
              : kind === "g"
                ? "Hold W through gold."
                : !near
                  ? "Hold W into the ring."
                  : velocity.length() > 5
                    ? "Hold S to brake."
                    : kind === "c"
                      ? "Hold S to scan."
                      : last()
                        ? "Press Space to dock."
                        : "Press Space to collect.";
      $("#chapter").textContent = "First Light";
      goal(
        !f
          ? "Answer the freighter’s distress call."
          : pick
            ? "Choose what to carry home."
            : [
                "Follow Mara to the freighter.",
                "Slip through the blue shutters.",
                "Clear the second shutter.",
                "Recover the last postbag.",
                post ? "Chase the drifting rack." : "Track the weak signal.",
                post ? "Reach the buoy." : "Scan the cold coil.",
                post ? "Secure the mail rack." : "Secure the field coil.",
                "Deliver the letter to Home.",
              ][f.n],
      );
      meter(
        "Cargo " +
          s.stock.length +
          " of 2" +
          (s.branch ? "    " + s.branch : ""),
      );
      info(
        air
          ? Math.ceil(d) +
              " m    " +
              velocity.length().toFixed(1) +
              " m per second"
          : pick
            ? "One empty cradle"
            : "Home harbor",
      );
      mentor("Mara", line, hint);
      action(
        !f
          ? "Launch"
          : pick
            ? ""
            : last()
              ? "Dock"
              : kind === "p"
                ? "Collect"
                : "",
        pick ? null : input,
      );
    };
    return { input, tick };
  }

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

// Song of the giants takes place over the orbital docks. The pilot, resonance
// points and attack shadows all use the same plane. Perspective is cosmetic.
function leviathanHunt(s) {
  const b = s.hunt;
  const giants = [
    [
      "Mother of the shoal",
      "The gold windows on her back are the cabin lights of the missing fleet. Mara wants her brother out. The giant wants her calf.",
      0x155065,
      0x7dfff4,
      "Burn a beacon",
      "Carry the calf",
      "The little one follows your lamp. Mara’s brother answers from inside its belly.",
    ],
    [
      "The copper sail",
      "The rings on this one turn against its flight. Jun recognizes the old company chains. The links carry the names of striking miners.",
      0x9a371a,
      0xffae43,
      "Unbind the sail",
      "Keep its harness",
      "Jun stamps the names onto the hull. For the first time the miners have a memorial that moves.",
    ],
    [
      "The silent choir",
      "A thousand eggs drift in the wake. Their shells carry the same three notes, but one has gone quiet.",
      0x492777,
      0xee9aff,
      "Take the egg",
      "Wake the nest",
      "Three notes come back through the hull. The eggs begin to sing in different keys.",
    ],
    [
      "The lantern eater",
      "The lights go dark in every harbor. In the silence you hear Mara’s brother counting. He is keeping a space open for the last ship.",
      0x152c51,
      0xffdd82,
      "Open the passage",
      "Guard the shoal",
      "",
    ],
  ];
  const index = min(3, b.choices.length),
    [name, line, skin, glow] = giants[index];
  const anchor = V(14, 105, -24);
  const set = group();
  set.position.copy(anchor);
  const titan = group(set),
    face = group(titan);
  const headMat = new T.MeshStandardMaterial({
    color: skin,
    metalness: 0.58,
    roughness: 0.34,
  });
  const pearl = new T.MeshStandardMaterial({
    color: 0xfce5cb,
    metalness: 0.43,
    roughness: 0.32,
  });
  const fire = new T.MeshBasicMaterial({ color: C(glow).multiplyScalar(2.5) });
  const oval = new T.SphereGeometry(
    1,
    isSoftware ? 12 : 28,
    isSoftware ? 8 : 16,
  );
  const length = 18 + index * 3;
  // Paired segmented fans and swept lateral horns give each family a distinct silhouette.
  mesh(face, oval, headMat, 0, 0, 0, 6, 4.2, 8);
  mesh(face, oval, pearl, 0, -1.6, 1.1, 5.3, 2.92, 7.14);
  const jaw = group(face, 0, -2, -0.6);
  mesh(jaw, oval, 0x242137, 0, 0, 3, 5.5, 1.18, 6);
  mesh(jaw, oval, pearl, 0, -0.65, 3, 5.2, 1.15, 5.8);
  const eyes = [],
    fans = [];
  for (const side of [-1, 1]) {
    const eye = group(face, side * 4.16, 0.35, 5.48);
    eyes.push(eye);
    mesh(eye, oval, 0x081126, 0, 0, 0, 1.55, 1.18, 1.35);
    mesh(eye, oval, fire, side * 0.26, 0, 0.53, 1.22, 0.97, 1.1, true);
    mesh(eye, oval, 0x061532, side * 0.45, 0, 1.49, 0.28, 0.71, 0.22);
    mesh(eye, oval, 0xffffff, side * 0.59, 0.38, 1.63, 0.12, 0.14, 0.12, true);
    const ridges = [],
      spots = [];
    for (let j = 0; j < 25; j++) {
      const u = j / 25;
      const x = side * (2.95 + u * (index === 3 ? 13 : 6)),
        y = 2.7 + u * u * (5 + 2 * index);
      ridges.push([
        x,
        y,
        4 - 10 * u,
        1.13 - u,
        1.03 - u * 0.8,
        1.2 - u,
        0xffc16c,
        0.17,
        side * 0.15,
        -side * 0.44,
      ]);
      spots.push([
        side * (1.2 + 3.5 * u),
        2.6 - 0.91 * u,
        5.78 - 0.45 * u,
        0.09,
        0.095,
        0.16,
        glow,
      ]);
    }
    batch(face, round, ridges, false);
    batch(face, ball, spots, false, new T.MeshBasicMaterial());
    const strand = new T.CatmullRomCurve3([
      V(side * 4, -1, 5),
      V(side * 9, -2, 8),
      V(side * 15, -2, -1),
      V(side * 19, 2, -12),
      V(side * 26, 4, -39),
    ]);
    mesh(
      face,
      new T.TubeGeometry(strand, 50, 0.076, 5, false),
      fire,
      0,
      0,
      0,
      1,
      1,
      1,
      true,
    );
    for (let j = 0; j < 2 + index; j++) {
      const fan = group(titan, side * 4, -0.5, -5 - j * 5);
      const size = (index === 1 ? 28 : 19) - j * 2;
      const flukes = [],
        bright = [];
      for (let n = 0; n < 18; n++) {
        const u = n / 17,
          d = size * (0.34 + 0.63 * sin(0.48 + u * 2.3));
        const tilt = side * (0.13 + 0.45 * u);
        flukes.push([
          side * (d * 0.5),
          0.42 * cos(u * PI),
          -u * 5 - d * u * 0.18,
          d,
          0.31 + 0.19 * u,
          0.99,
          n % 5 === 0 ? 0xfaca91 : skin,
          0,
          tilt,
          0,
        ]);
        bright.push([
          side * d * cos(tilt) * 0.93,
          0.42 * cos(PI * u),
          -u * 5 - d * u * 0.18 - 0.43 * d * abs(sin(tilt)),
          0.28,
          0.21,
          0.31,
          glow,
        ]);
      }
      batch(fan, cube, flukes, false);
      batch(fan, round, bright, false, new T.MeshBasicMaterial());
      fans.push({ fan, side, j });
    }
  }
  const joints = seq(length, (i) => {
    const part = group(titan);
    const radius = 6.9 * (1 - i / length) ** 0.64;
    mesh(part, oval, headMat, 0, 0, 0, radius, 0.76 * radius, 3.9);
    const collar = ring(part, 0, 0, 0, radius * 1.02, glow);
    collar.scale.y = 0.75;
    const scales = [],
      runes = [];
    for (let j = 0; j < 16; j++) {
      const a = (j * tau) / 16,
        x = sin(a) * radius,
        y = cos(a) * radius * 0.76;
      scales.push([
        x * 0.97,
        y * 0.97,
        -0.46,
        radius * 0.29,
        radius * 0.127,
        2.77,
        (i + j) % 6 === 0 ? 0xc38336 : skin,
        0.18,
        0,
        -a,
      ]);
      if (i % 3 === 0)
        runes.push([x * 1.1, y * 1.1, 0.3, 0.21, 0.19, 0.55, glow, 0, 0, -a]);
    }
    batch(part, round, scales, false);
    if (runes.length)
      batch(part, cube, runes, false, new T.MeshBasicMaterial());
    if (i % 2 === 0)
      mesh(
        part,
        cone,
        0xe4af6e,
        0,
        radius * 0.86,
        -1,
        0.78,
        radius * 0.56,
        0.93,
      ).rotation.x = -0.48;
    return part;
  });
  const halo = group(titan, 0, 0, -7);
  for (let i = 0; i <= index; i++) {
    const rim = ring(halo, 0, 0, -i * 2.9, 10 + i * 2.2, glow);
    rim.rotation.y = 0.24 * i;
  }
  const rays = [];
  for (let j = 0; j < 72; j++) {
    const a = (j * tau) / 72,
      r = 10.55;
    rays.push([
      r * sin(a),
      r * cos(a),
      0,
      0.13,
      j % 6 ? 0.61 : 2,
      0.28,
      glow,
      0,
      0,
      -a,
    ]);
  }
  batch(halo, cube, rays, false, new T.MeshBasicMaterial());
  const pilot = group(set),
    skiff = group(pilot);
  skiff.rotation.y = PI / 2;
  skiff.scale.setScalar(0.5);
  ferryHull(skiff, 0x247285);
  const jets = [];
  for (const side of [-1, 1]) {
    mesh(pilot, rod, pearl, side * 0.64, 0, 0.38, 0.24, 1.26, 0.24).rotation.x =
      PI / 2;
    const jet = mesh(
      pilot,
      cone,
      fire,
      side * 0.64,
      0,
      1.6,
      0.193,
      1,
      0.193,
      true,
    );
    jet.rotation.x = PI / 2;
    jets.push(jet);
  }
  const companions = seq(index >= 2 ? 3 : 1, (i) => {
    const pod = group(set);
    mesh(pod, oval, headMat, 0, 0, 0, 1.42, 1.25, 3.1);
    for (const sign of [-1, 1]) {
      mesh(
        pod,
        oval,
        pearl,
        sign * 1.84,
        0,
        -0.55,
        2.4,
        0.15,
        0.64,
      ).rotation.y = sign * 0.55;
      mesh(pod, oval, fire, sign * 0.87, 0.31, 1.99, 0.25, 0.33, 0.38, true);
    }
    ring(pod, 0, 0, 0, 1.55, glow);
    return pod;
  });
  const point = group(set);
  const target = ring(point, 0, 0, 0, 1.21, 0xffcf52);
  const shimmer = ring(point, 0, 0, 0, 0.91, 0xfff6bd);
  seq(4, (j) => {
    const a = (tau * j) / 4;
    const tip = mesh(
      point,
      cone,
      0xffcf52,
      -sin(a) * 1.56,
      cos(a) * 1.56,
      0,
      0.18,
      0.4,
      0.18,
      true,
    );
    tip.rotation.z = a + PI;
    return tip;
  });
  const danger = group(set);
  const red = 0xff3e36;
  const floorGlow = new T.MeshBasicMaterial({
    color: red,
    transparent: true,
    opacity: 0.25,
    depthWrite: false,
    side: T.DoubleSide,
  });
  const hazard = mesh(
    danger,
    new T.CircleGeometry(1, 56),
    floorGlow,
    0,
    0,
    -0.19,
    1,
    1,
    1,
    true,
  );
  const edge = ring(danger, 0, 0, 0, 1, red);
  const wave = ring(danger, 0, 0, 0, 1, 0xffdfba);
  const sparks = group(set);
  const flakes = seq(840, () => []);
  const random = seeded(814 + index);
  for (let j = 0; j < flakes.length; j++) {
    const r = 17 + random(21),
      a = random(tau);
    flakes[j] = [
      sin(a) * r,
      cos(a) * r,
      -random(78),
      0.058,
      0.05,
      0.41 + random(2),
      glow,
    ];
  }
  batch(sparks, cube, flakes, false, new T.MeshBasicMaterial());
  const rope = mesh(set, rod, fire, 0, 0, 0, 0.024, 1, 0.024, true);
  const pulse = ring(set, 0, 0, 0, 1, glow);

  const targetLabel = tag(point, "Echo", () => act?.(), 1.7, 85);
  const current = giants[index];
  const airNotes = [
    "A red shadow bursts where you were. Leave its circle.",
    "Crosswind shifts your course. Climb above the bars and bank around pillars.",
    "Watch for the second strike after the first shadow.",
    "Dodge twice. Counter the inward pull while tuning.",
  ];

  let t = 0,
    waiting = 0,
    mode = "evade",
    stun = 0,
    cool = 0,
    hp,
    flash = 0,
    signal = 0,
    front = 0;
  const vel = V(),
    attack = V(),
    origin = V(),
    dest = V();
  const shell = () =>
    4 + s.rig[2] + Number(b.choices[0] === 1) + Number(b.choices[1] === 1);
  const radius = () =>
    1.7 + Number(b.choices[0] === 0) * 0.66 + Number(b.choices[2] === 1) * 0.45;
  const rounds = 4 + index * 2;
  const radiusX = () =>
    front === 1 ? 22 : front === 2 ? 2.9 : front === 3 ? 4.7 : 3.5;
  const radiusY = () =>
    front === 1 ? 2.8 : front === 2 ? 18 : front === 3 ? 4.7 : 3.5;
  let retaliation = false;
  function incoming(echo = false) {
    retaliation = echo;
    front =
      index === 0
        ? 0
        : index === 1
          ? 1 + (b.round % 2)
          : (index + b.round + Number(echo)) % 4;
    attack.copy(pilot.position);
    attack.z = 0;
    mode = "evade";
    waiting = 1.88 - index * 0.17 - (echo ? 0.13 : 0);
    signal = waiting;
  }
  function reset() {
    hp = shell();
    pilot.position.set(0, 0, 0);
    vel.set(0, 0, 0);
    cool = 0;
    stun = 0;
    if (b.round >= rounds) mode = "vote";
    else incoming();
  }
  reset();
  const choices = [
    tool(current[4], () => resolve(0)),
    tool(current[5], () => resolve(1)),
  ];
  tool("Return to harbor", () => {
    if (film) return;
    b.active = false;
    save();
    start(1);
  });
  function proceed() {
    if (film) return;
    if (b.ending) {
      b.active = false;
      save();
    }
    start(1);
  }
  function resolve(k) {
    if (mode !== "vote" || film) return;
    b.choices.push(k);
    b.round = 0;
    const first = (s.rescuedGiants ??= []);
    if (!first.includes(index)) {
      first.push(index);
      s.credits += 80 + index * 35;
    }
    mode = "story";
    const gains = [
      ["A wider gold field", "An extra shield"],
      ["A faster dodge", "An extra shield"],
      ["Faster engines", "A wider gold field"],
    ];
    if (index === 3) {
      b.active = false;
      b.ending = k ? "Wardens of the dark" : "An ocean of stars";
      s.huntEndings ??= [];
      if (!s.huntEndings.includes(b.ending)) s.huntEndings.push(b.ending);
    }
    let after = b.ending
      ? k
        ? "Mara leads a convoy out under cover of darkness. The young follow their mother into the Rift."
        : "The giant turns. Its wake becomes a bridge of light. The lost crews sail straight through the windows at Home."
      : current[6] + " " + gains[index][k] + " fitted.";
    if (b.ending)
      after +=
        b.choices[0] === 1
          ? " Your passenger leaves a blue scale in Mara’s chair."
          : " The beacon keeps burning, long after the last ship returns.";
    save();
    shot(b.ending || current[k + 4], after, titan.getWorldPosition(V()), 8, 9);
  }
  function response() {
    if (film) return;
    if (mode === "broken") {
      reset();
      return;
    }
    if (mode === "story") {
      proceed();
      return;
    }
    if (mode === "vote") return;
    if (mode === "evade") {
      if (cool > 0) return tell("Dash recharging.");
      const d = heading();
      if (d.lengthSq() < 0.01)
        return tell("Hold a direction and press Space to dash.");
      vel.copy(d).multiplyScalar(37);
      cool = b.choices[1] === 0 ? 0.62 : 1;
      stun = 0.16;
      note(7);
    } else if (mode === "tune") {
      if (pilot.position.distanceTo(point.position) > radius())
        return tell("Fly into the gold circle first.");
      // The beat makes the exchange physical. Each successful refrain earns a
      // permanent checkpoint. The next echo starts with a different strike.
      if (waiting > 0.92)
        return tell("Wait for the white ring to meet the gold.");
      b.round++;
      flash = 0.72;
      mode = "break";
      waiting = 1.15;
      note(10 + b.round);
      note(17 + b.round);
      save();
    }
  }
  function heading() {
    const x =
      Number(!!(keys.KeyD || keys.ArrowRight)) -
      Number(!!(keys.KeyA || keys.ArrowLeft)) +
      joy[0];
    const y =
      Number(!!(keys.KeyW || keys.ArrowUp)) -
      Number(!!(keys.KeyS || keys.ArrowDown)) -
      joy[1];
    return V(x, y, 0).clampLength(0, 1);
  }
  function hit() {
    hp--;
    flash = -0.55;
    note(-10, 0.5);
    if (hp <= 0) {
      b.failures++;
      mode = "broken";
      save();
      return;
    }
    waiting = 0.98;
    mode = "rest";
  }
  function beginSignal() {
    const a = b.round * 2.399 + index * 0.893;
    dest.set(7 * cos(a), 4.2 * sin(a), 0);
    waiting = 4.3 - index * 0.29;
    mode = "tune";
  }
  function control(dt) {
    t += dt;
    if (mode === "vote" || mode === "story" || mode === "broken") return;
    const d = heading();
    cool = max(0, cool - dt);
    stun = max(0, stun - dt);
    if (!stun) {
      d.multiplyScalar(10 + s.rig[0] * 0.45 + (b.choices[2] === 0 ? 3 : 0));
      // Crosswind turns with the copper sails. The final giant also
      // draws the pilot toward its exposed core during each refrain.
      if (index === 1 || index === 3) d.x += sin(t * 1.83) * 2.34;
      if (index === 3 && mode === "tune")
        d.addScaledVector(pilot.position, -0.33);
      vel.lerp(d, 1 - exp(-11 * dt));
    }
    pilot.position.addScaledVector(vel, dt);
    pilot.position.x = clamp(pilot.position.x, -10, 10);
    pilot.position.y = clamp(pilot.position.y, -5.55, 5.55);
    pilot.rotation.z = mix(
      pilot.rotation.z,
      clamp(-vel.x * 0.06, -1, 1),
      1 - exp(-12 * dt),
    );
    pilot.rotation.x = mix(
      pilot.rotation.x,
      clamp(vel.y * 0.031, -0.55, 0.55),
      1 - exp(-12 * dt),
    );
    waiting -= dt;
    flash *= exp(-dt * 4.2);
    if (mode === "evade" && waiting <= 0) {
      const dx = (pilot.position.x - attack.x) / radiusX();
      const dy = (pilot.position.y - attack.y) / radiusY();
      if (dx * dx + dy * dy < 1) hit();
      else if (
        index >= 2 &&
        !retaliation &&
        (index === 3 || b.round % 2 === 1)
      ) {
        mode = "relay";
        waiting = 0.5;
        note(3);
      } else beginSignal();
    } else if (mode === "relay" && waiting <= 0) {
      incoming(true);
    } else if (mode === "tune") {
      point.position.copy(dest);
      point.position.x += 1.04 * sin(t * 1.3);
      point.position.y += 0.82 * cos(t * 0.98);
      if (index === 3) point.position.x += 1.45 * cos(t * 2.1);
      if (waiting <= 0) hit();
    } else if (mode === "break" && waiting <= 0) {
      if (b.round >= rounds) {
        mode = "vote";
        save();
      } else incoming();
    } else if (mode === "rest" && waiting <= 0) incoming();
  }
  function render() {
    const winning = mode === "vote" || mode === "story";
    const closing = mode === "evade" ? clamp(1 - waiting / signal) : 0;
    bossPulse(name, 1 - min(b.round, rounds) / rounds, closing);
    titan.position.set(
      6.2 * sin(t * 0.43 + index * 0.72),
      3.5 + 2.7 * sin(t * 0.61),
      -24 - 7 * sin(0.46 * t + 0.43) - 6 * max(0, flash) + closing ** 4 * 5,
    );
    titan.rotation.set(
      0.17 * sin(0.49 * t),
      0.68 * sin(0.46 * t + 0.4),
      0.18 * cos(0.57 * t),
    );
    const swinging = 0.67 + index * 0.06;
    joints.forEach((part, j) => {
      const u = j / length;
      const a = t * 0.95 - u * 4.7;
      part.position.set(sin(a) * u * 27, cos(a) * u * 14, -4 - j * 4.6);
      part.rotation.set(0.34 * sin(a), 0.65 * cos(a), u * 0.55 * cos(a));
    });
    jaw.rotation.x = -0.055 - 0.05 * sin(t * 1.7) - 0.27 * closing;
    eyes.forEach(
      (m) => (m.scale.y = 1 - 0.93 * Math.pow(max(0, sin(t * 1.24)), 62)),
    );
    fans.forEach(({ fan, side, j }) => {
      fan.rotation.z =
        side * (0.46 * sin(t * swinging - j * 0.43) - 0.13 + 0.43 * closing);
      fan.rotation.x = 0.22 * sin(t * 0.8 - j * 0.34);
    });
    companions.forEach((small, i) => {
      const a = t * 0.49 + (i * tau) / companions.length;
      small.position.set(17 * sin(a), 5 + 6 * cos(a * 2.2), -19 + 9 * cos(a));
      small.rotation.set(0.31 * sin(a * 2), a + PI * 0.5, 0.4 * sin(a));
    });
    halo.rotation.z = t * 0.27;

    sparks.position.z = (t * 8) % 78;
    sparks.rotation.z = 0.15 * sin(t * 0.43);
    // Fade dust as it passes behind the pilot and wrap the point field.

    jets.forEach((jet) => {
      jet.scale.y = 0.76 + 0.14 * sin(20 * t) + vel.length() * 0.112;
      jet.position.z = 1 + jet.scale.y * 0.5;
    });
    targetLabel.enabled = point.visible = mode === "tune";
    point.scale.setScalar(radius() / 1.25);
    shimmer.scale.setScalar(0.9 + waiting * 0.58);
    shimmer.rotation.y = 0;
    point.rotation.z = t * 0.75;
    danger.visible = mode === "evade";
    danger.position.copy(attack);
    danger.scale.set(radiusX(), radiusY(), 1);
    wave.scale.setScalar(max(0.001, 1 - closing));
    floorGlow.opacity = 0.12 + 0.32 * closing;
    pulse.visible = mode === "break";
    pulse.position.copy(pilot.position);
    pulse.scale.setScalar(1 + 11 * max(0, 1 - waiting));
    rope.visible = mode === "break" || mode === "evade";
    const source = titan.position.clone().add(V(0, 0, 4));
    const q = mode === "evade" ? attack : pilot.position;
    origin.copy(source).sub(q);
    rope.position.copy(source).lerp(q, 0.5);
    rope.scale.set(
      mode === "evade" ? 0.035 : 0.14,
      origin.length(),
      mode === "evade" ? 0.035 : 0.14,
    );
    rope.quaternion.setFromUnitVectors(V(0, 1, 0), origin.normalize());
    p.copy(anchor).add(pilot.position);
    cam.up.set(0, 1, 0);
    cam.position
      .copy(anchor)
      .add(
        V(
          0.38 * pilot.position.x,
          1.7 + 0.23 * pilot.position.y,
          14 + 1.3 * flash + (winning ? 3 : 0),
        ),
      );
    cam.lookAt(
      anchor
        .clone()
        .add(V(0.45 * pilot.position.x, 0.8 + 0.25 * pilot.position.y, -8)),
    );
    cam.rotateZ(pilot.rotation.z * 0.095);
    scene.userData.airborne = true;
    const choiceText = [
      "Widen the signal or add a shield?",
      "Shorten dash recovery or add a shield?",
      "Tune engines or widen the signal?",
      "Light a way home or hide the herd?",
    ];
    const cues = [
      "Leave the red shadow.",
      "Climb or dive away from red.",
      "Bank left or right out of red.",
      "Dash clear of the red wave.",
    ];
    const close = point.position.distanceTo(pilot.position) <= radius();
    const ready = mode === "tune" && waiting <= 0.92;
    info(
      mode === "evade"
        ? cues[front] + "    " + waiting.toFixed(1) + " s"
        : mode === "tune"
          ? ready
            ? "Answer now"
            : "Answer in " + max(0, waiting - 0.92).toFixed(1) + " s"
          : winning
            ? "The giant is listening"
            : "Song of the giants",
    );
    meter(
      "Shield " +
        hp +
        "    Echoes " +
        min(b.round, rounds) +
        " of " +
        rounds +
        "    Giant " +
        (index + 1) +
        " of 4",
    );
    goal(
      mode === "vote"
        ? choiceText[index]
        : mode === "broken"
          ? "Signal lost. Retry from the last echo."
          : mode === "story"
            ? b.ending || "A second voice calls from the dark."
            : mode === "tune"
              ? close
                ? ready
                  ? "Press Space to return the song."
                  : "Stay in gold. Wait for the white ring."
                : "Follow the gold echo with WASD."
              : mode === "evade"
                ? retaliation
                  ? "Second strike. Dodge again."
                  : "WASD to dodge. Space to dash."
                : mode === "relay"
                  ? "Echo incoming. Change direction."
                  : mode === "break"
                    ? "The giant hears you."
                    : "Move before the next shadow.",
    );
    choices.forEach((el) => (el.hidden = mode !== "vote"));
    action(
      mode === "vote"
        ? ""
        : mode === "broken"
          ? "Retry"
          : mode === "story"
            ? b.ending
              ? "Return home"
              : "Next giant"
            : mode === "evade"
              ? cool > 0
                ? "Cooling"
                : "Dash"
              : mode === "tune"
                ? "Answer"
                : "",
      response,
    );
  }
  $("#keys").textContent =
    "W and S   Climb and dive    A and D   Bank    Space   Dash in red or answer in gold";
  $("#chapter").textContent = "Song of the giants";
  journal = () =>
    "<h3>" +
    name +
    "</h3><p>" +
    line +
    "</p><p>" +
    airNotes[index] +
    "</p><p>Move clear of red before the ring closes. Fly into gold and press Space during the last white pulse. A missed echo costs a shield. Hold a direction and press Space during red to dash. Return to harbor at any time. All completed echoes survive a retry.</p><p>" +
    b.round +
    " echoes. " +
    b.failures +
    " retries. Deflector and engine improvements from the shipyard also work here.</p>" +
    b.choices
      .map((k, i) => "<p>" + giants[i][0] + "    " + giants[i][4 + k] + "</p>")
      .join("") +
    "<p>" +
    (s.huntEndings || []).join("<br>") +
    "</p>";
  let once = true;
  return (dt) => {
    control(dt);
    render();
    if (once && !film && b.seen <= index) {
      once = false;
      b.seen = index + 1;
      save();
      shot(name, line, titan.getWorldPosition(V()), 7, 5);
      film.rail = [
        anchor.clone().add(V(-21, 4, -6)),
        anchor.clone().add(V(8, 1, -11)),
        titan.getWorldPosition(V()),
      ];
      direct(0);
    }
  };
}

// The Last Reservoir. Pilots work in a shared orbital frame. The responding
// tanker follows a damped spring and must itself reach the berth.
function reservoir(fleet) {
  const r = fleet.rain;
  // One capacitor. A catch displaces the shield, and a burn cannot turn.
  r.sail ??= 0;
  r.charged ??= false;
  r.burn ??= 0;
  r.catches ??= 0;
  r.sold ??= 0;
  const heading = V().fromArray(r.heading || [0, 0, 0]);
  const people = [
    [
      "Silo Nine",
      "Our divers slept in the cisterns when the walls got too hot.",
      "They can sleep in their houses again.",
      "They teach the youngest navigators to swim.",
    ],
    [
      "Poppy Mill",
      "I let the grain spoil to save the poppies. The infirmary needed them.",
      "The mill grinds flour again.",
      "A nursery takes root on the hospital roof.",
    ],
    [
      "The Conservatory",
      "We used the piano strings to mend the pump.",
      "Mara hums along with the pipework.",
      "The pianist plays her first concert on the engine bells.",
    ],
    [
      "Grey Library",
      "Someone checked out every map the day the rationing started.",
      "The readers carry them back rolled in oilskin.",
      "The library lends out routes to ships with nowhere to go.",
    ],
    [
      "First Pool",
      "My daughter was born here. It was already dry.",
      "She dives from the highest step.",
      "Her mother signs up to pilot a rain barge.",
    ],
    [
      "Tower School",
      "I kept the children drawing rivers. I had to use the same blue pencil for all of them.",
      "Blue lines run down the glass. Everyone goes quiet.",
      "The whole class gets a window on the rain deck.",
    ],
  ];
  const hub = group(scene, 0, 163, -66),
    gold = 0xffc56a,
    ice = 0x7dffff;
  const pos = V(),
    vel = V(),
    cargo = V(),
    drift = V(),
    target = V(),
    relative = V(),
    delta = V(),
    wish = V(),
    temp = V();
  const populated = () => r.routes.filter((v) => v.barge).length;
  const wells = () => r.routes.length - populated();
  const finale = () => r.routes.length === 6;
  const path = () => (populated() > 3 ? 1 : populated() === 3 ? 2 : 0);
  const endings = ["The river below", "A moving country", "The rain road"];
  const lead = () => people[r.next];
  const available = (i) => !r.routes.some((v) => v.id === i);
  const names = ["the cistern", "the convoy"];
  const wild = seeded(482);
  const rotor = group(hub, 0, -11, 0);
  const ribs = [],
    lights = [],
    glass = [];
  for (let i = 0; i < 144; i++) {
    const a = (i * tau) / 144;
    for (const radius of [31, 93, 138]) {
      ribs.push([
        radius * sin(a),
        -5,
        radius * cos(a),
        radius * 0.045,
        3,
        6,
        0x997361,
        0,
        a,
      ]);
      lights.push([
        radius * sin(a),
        -3.35,
        radius * cos(a),
        radius * 0.038,
        0.12,
        0.48,
        i % 6 ? ice : gold,
        0,
        a,
      ]);
      if (i % 3 === 0) {
        const height = wild(3, 8);
        glass.push([
          radius * sin(a),
          -4 + height * 0.5,
          radius * cos(a),
          2,
          height,
          2.5,
          0x375465,
          0,
          a,
        ]);
        lights.push([
          radius * sin(a),
          -3.94 + height,
          radius * cos(a),
          2.1,
          0.12,
          2.6,
          gold,
          0,
          a,
        ]);
      }
    }
    if (i % 12 === 0)
      ribs.push([65 * sin(a), -6, 65 * cos(a), 3, 4, 148, 0x345562, 0, a]);
  }
  finishSurface(batch(rotor, cube, ribs, false), "metal", 2, 1);
  batch(rotor, cube, lights, false, new T.MeshBasicMaterial());
  batch(rotor, cube, glass, false);
  const torus = (g, radius, color, y) => {
    const o = ring(g, 0, y, 0, radius, color);
    o.rotation.x = PI / 2;
    return o;
  };
  const dome = new T.SphereGeometry(1, 20, 12);
  const clear = new T.MeshStandardMaterial({
    color: ice,
    transparent: true,
    opacity: 0.31,
    roughness: 0.16,
    depthWrite: false,
  });
  const cities = people.map((row, i) => {
    const g = group(hub);
    finishSurface(
      mesh(g, rod, 0x61798a, 0, -1.8, 0, 5.8, 1.5, 5.8),
      "metal",
      3,
      1,
    );
    mesh(g, dome, clear, 0, -1, 0, 5.6, 5.2, 5.6);
    const blocks = [],
      lit = [];
    for (let j = 0; j < 23; j++) {
      const u = 2.4 * j,
        d = Math.sqrt(j) * 0.92,
        h = wild(1, 3.3) * (1.2 - d * 0.12);
      blocks.push([
        d * cos(u),
        h * 0.5 - 1,
        d * sin(u),
        0.84,
        h,
        0.88,
        0xb39268,
        0,
        u,
      ]);
      lit.push([
        d * cos(u),
        h - 1,
        d * sin(u),
        0.88,
        0.1,
        0.92,
        i % 2 ? gold : ice,
        0,
        u,
      ]);
    }
    batch(g, cube, blocks, false);
    batch(g, cube, lit, false, new T.MeshBasicMaterial());
    for (let k = 0; k < 4; k++)
      ring(g, 0, -1, 0, 5.65, 0x718a95).rotation.y = (k * PI) / 4;
    torus(g, 5.9, gold, -1.1);
    return g;
  });
  const tanker = group(hub),
    pilot = group(hub),
    barge = group(hub),
    base = group(hub);
  ferryHull(pilot, 0x158b92);
  pilot.rotation.y = PI / 2;
  pilot.scale.setScalar(1.5);
  for (let i = -1; i <= 1; i++) {
    const vessel = group(barge, 0, -1, i * 4);
    ferryHull(vessel, 0xf5b74c);
    vessel.scale.setScalar(2);
    mesh(tanker, rod, 0x85beca, i * 1.6, 0, 0, 0.8, 4, 0.8).rotation.x = PI / 2;
    for (let z of [-1.5, 1.5]) ring(tanker, i * 1.6, 0, z, 0.84, ice);
  }
  const cable = box(hub, ice, 0, 0, 0, 0.13, 0.13, 1, true);
  const dockRing = torus(hub, 7, gold, 0),
    wave = torus(hub, 1, 0xff5138, 0);
  const field = mesh(
    pilot,
    dome,
    new T.MeshBasicMaterial({
      color: ice,
      wireframe: true,
      transparent: true,
      opacity: 0.34,
    }),
    0,
    0,
    0,
    2.6,
  );
  // Folding photovoltaic vanes flank the ship. Draw each wing as one batch.
  const panels = [];
  for (let i = 0; i < 5; i++) {
    const span = 1.95 - i * 0.24;
    panels.push([0, 0, 0.5 + i, span, 0.07, 0.97, 0xe9a336]);
    for (let j = -1; j <= 1; j++)
      panels.push([span * j * 0.31, 0.05, 0.5 + i, span * 0.29, 0.025, 0.9, 0x3676a1]);
  }
  const vanes = [-1, 1].map((sign) => {
    const wing = group(pilot, 0, 0.1, sign * 0.6);
    if (sign < 0) wing.rotation.y = PI;
    batch(wing, cube, panels, false, new T.MeshBasicMaterial());
    return wing;
  });
  const thrust = mesh(pilot, dome, gold, -2, 0, 0, 1, 0.4, 0.4, true);
  const pulse = torus(hub, 1, gold, 1);
  let spread = 0, flare = 0;
  const spark = torus(hub, 4, ice, 0);
  const clock = group(base, 0, -4, 0);
  for (let k = 0; k < 5; k++)
    torus(clock, 7 - k * 0.8, k % 2 ? ice : gold, -k * 0.7);
  const well = mesh(clock, dome, clear, 0, -1.5, 0, 7, 2.2, 7);
  const beacon = group(hub);
  const mark = tag(beacon, "", press, 3, 160);
  const reservoirs = seq(6, (i) =>
    mesh(
      base,
      dome,
      0x7cffff,
      8 * cos((i * tau) / 6),
      -2,
      8 * sin((i * tau) / 6),
      1,
      1,
      1,
      true,
    ),
  );
  const buoys = seq(4, (i) => torus(hub, 6, ice, 0));
  let guard = 0,
    cool = 0,
    front = 0,
    health = 3,
    contact = false,
    assist = true,
    t = 0,
    flash = 0;
  const loaded = () => r.phase === "haul" || r.phase === "run";
  function orbit(i, time, out) {
    const a =
      (i * tau) / 6 + time * [0.03, -0.037, 0.044, -0.05, 0.06, -0.068][i];
    const radius = 78 + 8 * i + sin(time * 0.15 + i) * 9;
    return out.set(radius * sin(a), 0, radius * cos(a));
  }
  function locate() {
    const a = r.time * 0.09;
    barge.position.set(43 * sin(a), 0, 43 * cos(a));
    barge.rotation.y = a;
    cities.forEach((g, i) => {
      g.visible = available(i);
      orbit(i, r.time, g.position);
      g.rotation.y = r.time * 0.23 + i;
    });
    reservoirs.forEach((b, i) => (b.visible = i < wells()));
    buoys.forEach((b, i) => {
      b.visible = finale() && i >= r.leg;
      const phi = i * 1.8 + path() * 0.94 + (path() === 1 ? 0.028 * r.time : 0);
      const d =
        i === 3
          ? 0
          : 72 + i * 13 + (path() === 2 ? 16 * sin(r.time * 0.23 + i) : 0);
      b.position.set(d * sin(phi), 0, d * cos(phi));
    });
    if (finale()) target.copy(buoys[r.leg].position);
    else if (r.phase === "haul")
      target.copy(r.barge ? barge.position : base.position);
    else target.copy(cities[r.next].position);
  }
  function checkpoint() {
    r.heading = heading.toArray();
    r.pos = pos.toArray();
    r.vel = vel.toArray();
    r.water = cargo.toArray();
    r.drift = drift.toArray();
    r.health = health;
    r.front = front;
    r.guard = guard;
    r.cool = cool;
    save();
  }
  function reset() {
    health = 3;
    front = guard = cool = r.sail = r.burn = 0;
    r.charged = false;
    if (finale() && r.leg) pos.copy(buoys[r.leg - 1].position);
    else if (loaded() && !finale()) pos.copy(cities[r.next].position);
    else pos.set(0, 0, 10);
    cargo.copy(pos).z += 4;
    vel.setScalar(0);
    drift.setScalar(0);
    checkpoint();
  }
  locate();
  if (r.pos) {
    pos.fromArray(r.pos);
    vel.fromArray(r.vel);
    cargo.fromArray(r.water);
    drift.fromArray(r.drift);
    health = r.health;
    front = r.front;
    guard = r.guard;
    cool = r.cool;
  } else reset();
  function cycle() {
    if (film || r.phase !== "seek") return;
    do r.next = (r.next + 1) % 6;
    while (!available(r.next));
    locate();
    checkpoint();
  }
  function dispatch(k) {
    if (film || r.phase !== "vote") return;
    r.barge = k;
    r.phase = "haul";
    cargo.copy(pos).z += 4;
    drift.copy(vel);
    front = 0;
    locate();
    checkpoint();
  }
  function defend() {
    if (film || cool > 0 || r.phase === "vote") return;
    guard = 1.85;
    cool = 4.2;
    note(23);
  }
  function deploy() {
    if (film || r.phase === "vote" || cool || r.charged) return;
    r.sail = 0.55;
    cool = 4.2;
    note(18);
  }
  function launch() {
    if (film || r.phase === "vote" || !r.charged) return;
    if (assist) heading.copy(target).sub(pos);
    else heading.copy(vel);
    if (heading.length() < 0.1) {
      tell("Start moving to aim the burn.");
      return;
    }
    heading.normalize();
    r.burn = 1.2;
    r.charged = false;
    note(36);
  }
  function settle() {
    if (r.charged) {
      r.sold++;
      fleet.credits += 10;
      tell("The dock bought your solar cell for 10 credits.");
    }
    r.charged = false;
    r.burn = r.sail = 0;
  }
  function leave() {
    if (film) return;
    r.active = false;
    checkpoint();
    start(1);
  }
  const land = tool("Feed the cistern", () => dispatch(0)),
    air = tool("Supply convoy", () => dispatch(1));
  const next = tool("Next dome", cycle),
    screen = tool("Shield", defend);
  const sail = tool("Open sail", deploy);
  const burn = tool("Burn cell", launch);
  const exit = tool("Return to port", leave);
  const fly = tool("Manual flight", () => (assist = !assist));
  extraKey = (k) => {
    if (k === "KeyB") deploy();
    if (k === "KeyG") launch();
    if (k === "KeyC") cycle();
    if (k === "KeyQ") defend();
    if (k === "KeyF") fly.onclick();
  };
  function press() {
    if (film || !contact || r.phase === "vote") return;
    contact = false;
    settle();
    if (r.phase === "seek") {
      r.phase = "vote";
      vel.setScalar(0);
      checkpoint();
      shot(
        lead()[0],
        lead()[1] + " Where should our water go?",
        cities[r.next].getWorldPosition(V()),
        6,
        8,
      );
    } else if (r.phase === "haul") {
      const story = lead();
      r.routes.push({ id: r.next, barge: r.barge });
      fleet.credits += 20;
      health = 3;
      front = 0;
      if (finale()) {
        r.phase = "run";
        shot(
          endings[path()],
          [
            "The cistern is full. Carry the last valve to three intake locks and back to the well.",
            "The fleet is leaving. Follow its rotating course to send the last tank home.",
            "The pumps cycle between the convoy and the ground. Follow the shifting links to the well.",
          ][path()],
          base.getWorldPosition(V()),
          8,
          20,
        );
      } else {
        r.next = cities.findIndex((_, i) => available(i));
        r.phase = "seek";
        shot(
          story[0],
          story[2 + r.barge],
          hub.localToWorld(target.clone()),
          5,
          6,
        );
      }
      locate();
      checkpoint();
    } else if (r.phase === "run") {
      if (++r.leg === 4) {
        r.ending = endings[path()];
        r.active = false;
        r.phase = "done";
        r.trade = populated() * 3;
        r.repair = wells() * 3;
        if (path() === 2) {
          r.trade += 3;
          r.repair += 3;
        }
        save();
        start(1);
        shot(
          r.ending,
          [
            "Rain falls on the school roof for the first time in a generation.",
            "A small cloud now follows every ship home.",
            "The convoy and the ground sign a treaty. Neither can sell the rain.",
          ][path()] +
            " Every docking brings " +
            r.trade +
            " extra credits and repairs " +
            r.repair +
            " more hull.",
          p.clone(),
          8,
          6,
        );
        return;
      }
      health = 3;
      front = 0;
      locate();
      checkpoint();
      note(32);
    }
  }
  $("#keys").textContent =
    "W   Pursue    S   Brake    A D   Slide    Q   Shield    B   Sail    G   Burn    C   Select dome    F   Manual thrust    Space   Transfer";
  journal = () =>
    "<h3>The Last Reservoir</h3><p>Chase a dome with W. Guidance slows you as you close. For manual flight, toggle F and use WASD. Brake near your destination. Your tanker has to enter the berth too. Use Q before the red wave touches you. Three hits reset the current leg. Restored cisterns increase the strength of the tow. Convoys increase speed. Each delivery pays 20 credits. Each cistern repairs three more hull per future landing. Each convoy adds three credits. An even split grants an extra three of both.</p>" +
    "<h3>Solar sailing</h3><p>Open the sail with B in the last half second before impact. The sail and shield share a charger. Open early and you risk a hull hit. Dock with a charged cell to sell it for 10 credits, or press G for a straight burn. Guidance aims at the berth. In manual flight, aim with your velocity. Brake with S to cut the burn. The tanker will swing wide.</p><p>Fronts caught " +
    r.catches + "    Solar income " + r.sold * 10 + " credits</p>" +
    r.routes
      .map(
        (v) =>
          "<p>" + people[v.id][0] + "    " + people[v.id][2 + v.barge] + "</p>",
      )
      .join("");
  const dist = () =>
    loaded()
      ? max(pos.distanceTo(target), cargo.distanceTo(target))
      : pos.distanceTo(target);
  const radius = () => (loaded() ? 8 : 6);
  const period = () => (finale() ? 6 : 8);
  const waveDistance = () => front * 28;
  let intro = !r.seen;
  function move(dt) {
    const prev = pos.length() - waveDistance();
    guard = max(0, guard - dt);
    cool = max(0, cool - dt);
    flash = max(0, flash - dt);
    front += dt;
    r.time += dt;
    locate();
    const dx = Number(!!keys.KeyD) - Number(!!keys.KeyA) + joy[0],
      dz = Number(!!keys.KeyW) - Number(!!keys.KeyS) - joy[1];
    const rate = loaded() ? 12 + populated() : 17;
    delta.copy(target).sub(pos);
    if (assist) {
      wish
        .copy(delta)
        .multiplyScalar(1.45)
        .clampLength(0, rate)
        .multiplyScalar(max(0, dz));
      if (r.phase === "seek" && dz > 0)
        wish.addScaledVector(
          orbit(r.next, r.time + 0.01, temp).sub(target),
          100,
        );
      wish.x += dx * rate;
    } else wish.set(dx, 0, -dz).clampLength(0, 1).multiplyScalar(rate);
    if (r.burn > 0) {
      if (dz < -0.1) r.burn = 0;
      else {
        wish.addScaledVector(heading, 28 * Math.min(1, r.burn * 3));
        r.burn = max(0, r.burn - dt);
      }
    }
    vel.lerp(wish, 1 - exp(-dt * (loaded() ? 2.3 : 3.8)));
    pos.addScaledVector(vel, dt).clampLength(0, 155);
    if (loaded()) {
      delta.copy(pos).sub(cargo);
      drift
        .addScaledVector(delta, (9 + wells() * 2) * dt)
        .multiplyScalar(exp(-dt * 4));
      cargo.addScaledVector(drift, dt);
    }
    const impact = prev > 0 && pos.length() <= waveDistance();
    if (impact && r.sail > 0) {
      r.charged = true;
      r.catches++;
      r.sail = 0;
      flare = 0.6;
      note(34);
      tell("Solar cell charged. Dock for 10 credits or burn with G.");
    } else if (impact && !guard) {
      flash = 0.55;
      if (--health <= 0) {
        r.failures++;
        reset();
        tell("Rescue tug returned you to the last berth.");
        return;
      }
      vel.addScaledVector(temp.copy(pos).normalize(), 13);
      note(0);
    }
    r.sail = max(0, r.sail - dt);
    if (front >= period()) front = 0;
  }
  return (dt) => {
    t += dt;
    const vote = r.phase === "vote";
    if (!vote && !film) {
      const parts = max(1, Math.ceil(dt * 60));
      for (let j = 0; j < parts; j++) move(dt / parts);
    }
    if (vote) {
      pos.copy(target);
      vel.setScalar(0);
    }
    contact = !vote && dist() < radius() && vel.length() < 10;
    // Project relative radial motion for the sail cue. The actual hit uses
    // the swept crossing above, even on a curved approach.
    const closing = 28 - pos.dot(vel) / max(0.001, pos.length());
    const eta = (pos.length() - waveDistance()) / max(1, closing);
    const urgent = eta >= 0 && eta < 1.25 && !guard && !cool;
    rotor.rotation.y = t * 0.032;
    pilot.position.copy(pos);
    pilot.position.y = 1.2;
    if (vel.length() > 0.1) pilot.rotation.y = Math.atan2(-vel.z, vel.x);
    pilot.rotation.z = sin(t * 3) * 0.06 + flash;
    field.visible = guard > 0;
    spread += ((r.sail ? 1 : r.charged ? 0.36 : 0) - spread) * (1 - exp(-dt * 18));
    for (const wing of vanes) {
      wing.visible = spread > 0.02;
      wing.scale.z = max(0.01, spread);
      wing.rotation.x = -0.82 * (1 - spread) + 0.08 * sin(t * 13);
    }
    thrust.visible = r.burn > 0;
    thrust.scale.x = 2.7 + 0.35 * sin(t * 40);
    thrust.position.x = -1.9 - thrust.scale.x;
    flare = max(0, flare - dt);
    // The gold sight contracts to the fixed cyan ring at the sail cue.
    const sight = urgent && !r.charged && eta >= 0.5;
    pulse.visible = flare > 0 || sight;
    pulse.position.copy(pos).y = 1;
    pulse.scale.setScalar(sight ? 4 + (eta - 0.5) * 17 : 2 + (0.6 - flare) * 24);
    well.rotation.y = t;
    tanker.visible = cable.visible = loaded();
    if (loaded()) {
      tanker.position.copy(cargo);
      cable.position.copy(pos).lerp(cargo, 0.5);
      cable.scale.z = pos.distanceTo(cargo);
      cable.lookAt(tanker.getWorldPosition(temp));
    }
    wave.scale.setScalar(max(0.01, waveDistance()));
    wave.visible = front < 5.7;
    dockRing.position.copy(target);
    spark.position.copy(pos);
    mark.enabled = !vote;
    beacon.position.copy(target);
    const name = finale()
      ? r.leg === 3
        ? "Mother well"
        : "Lock " + (r.leg + 1)
      : loaded()
        ? names[r.barge]
        : lead()[0];
    mark.el.textContent = name;
    pilot.getWorldPosition(p);
    cam.up.set(0, 1, 0);
    const focus = p.clone().lerp(hub.localToWorld(target.clone()), 0.32);
    const zoom = 20 + pos.distanceTo(target) * 0.65;
    cam.position.copy(focus).add(V(0, zoom, 0.56 * zoom));
    cam.lookAt(focus);
    scene.userData.airborne = true;
    air.hidden = land.hidden = !vote;
    next.hidden = r.phase !== "seek" || r.routes.length === 5;
    screen.hidden = fly.hidden = vote;
    sail.hidden = vote || r.charged || cool > 0;
    burn.hidden = vote || !r.charged;
    fly.textContent = assist ? "Manual flight" : "Guide flight";
    screen.textContent = guard
      ? "Protected"
      : cool
        ? "Charging " + Math.ceil(cool)
        : "Shield";
    action(
      vote ? "" : contact ? (loaded() ? "Transfer" : "Link dome") : "",
      press,
    );
    goal(
      vote
        ? "Cisterns strengthen the tow. Convoys increase speed."
        : urgent
          ? r.charged
            ? "Shield now with Q"
            : eta <= 0.5
              ? "Shield now with Q or catch with B"
              : "Shield now with Q or press B when the rings meet"
          : r.sail > 0 ? "Sail open"
          : r.burn > 0 ? "Burn active. Brake with S."
          : contact
            ? "Press Space to link with " + name
            : assist
              ? "Hold W to reach " +
                name +
                ". Press Q before the red wave arrives."
              : "Steer with WASD to " + name,
    );
    meter(
      vote
        ? lead()[1]
        : "Hull " +
            health +
            "    " +
            Math.ceil(dist()) +
            " m    " +
            (r.charged ? "G to burn or dock for 10 credits    " : "") +
            (guard
              ? "Shield active"
              : eta >= 0
                ? "Front in " + eta.toFixed(1) + " s"
                : "Front passed"),
    );
    info(
      "Cisterns " +
        wells() +
        "    Convoys " +
        populated() +
        "    " +
        (finale()
          ? "Locks " + r.leg + " of 4"
          : "Domes " + r.routes.length + " of 6"),
    );
    if (intro && !film) {
      intro = false;
      r.seen = true;
      checkpoint();
      shot(
        "The Last Reservoir",
        "Six communities drift beyond the rain pumps. Bring their water back to the ground or send it after the fleet. Shield with Q or catch the red wave with B in the last half second.",
        cities[r.next].getWorldPosition(V()),
        7,
        15,
      );
    }
  };
}
