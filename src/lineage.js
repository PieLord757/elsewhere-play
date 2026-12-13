// Each row is the next bend in the river. Merchants cannot cross a barren bend.
const seedBends = [
  ["Hearth", -3, 25, 23],
  ["Rill", -6, 13, 46],
  ["Salt Ford", 4, 5, 32],
  ["The Narrows", -6, -5, 51],
  ["Heron", 5, -16, 37],
  ["Headwater", -6, -27, 68],
];
const seedWorks = ["", "Mill", "Shipyard", "Bell tower"];
function seedHistory(seeds, plans, rung) {
  const rows = seeds.map((seed, i) => ({
    seed,
    work: 0,
    people: 0,
    rescued: 0,
    first: i,
    last: i,
  }));
  for (let i = 0; i < rows.length; ) {
    if (!seeds[i]) {
      i++;
      continue;
    }
    let first = i;
    while (seeds[i]) i++;
    const stock = seeds.slice(first, i);
    const fruit = stock.filter((s) => s === 1).length;
    const cedar = stock.length - fruit;
    const trade = fruit && cedar;
    const jobs = trade ? plans.slice(first, i) : [];
    const mills = jobs.filter((t) => t === 1).length;
    const yards = jobs.filter((t) => t === 2).length;
    const bell = jobs.indexOf(3);
    // Each mill supplies two towns. Upstream settlements get the surplus.
    // Each yard launches two convoys. The warning travels out from the tower.
    let berths = rung && bell >= 0 ? yards * 120 : 0;
    for (let j = first; j < i; j++) {
      const people = trade
        ? seedBends[j][3] + (i - j <= mills * 2 ? 18 : 0)
        : 0;
      Object.assign(rows[j], {
        first,
        last: i - 1,
        work: jobs[j - first] || 0,
        people,
        warned: rung && bell >= 0,
        supplies: mills * 3 >= stock.length,
        tower: bell >= 0,
        distance: abs(j - first - bell),
        fleet: yards > 0,
      });
    }
    for (const row of rows
      .slice(first, i)
      .sort((a, b) => a.distance - b.distance)) {
      row.rescued = min(berths, row.people);
      berths -= row.rescued;
    }
  }
  return rows;
}

function lineage(ground, lake, city, grove, ages) {
  book.basin = { drop: 0 }; // clockDistrict reads the flood offset before the first frame.
  const s = (book.seed ||= {
    seeds: Array(6).fill(0),
    plans: Array(6).fill(0),
    heard: [],
    endings: [],
    rung: false,
  });
  const letters = [
    "The miller’s ledger lists flour for six towns. The palace paid for one.",
    "A child’s drawing shows a bell on the hill. Below it, ferries wait without oars.",
    "Nara hid a note in the clapper. ‘I rang until my hands bled. The king had cut the rope.’",
  ];
  let rows,
    era = 1,
    near = -1,
    route,
    people,
    saved,
    signal = -100;
  function revise() {
    rows = seedHistory(s.seeds, s.plans, s.rung);
    people = rows.reduce((sum, r) => sum + r.people, 0);
    saved = rows.reduce((sum, r) => sum + r.rescued, 0);
  }
  revise();
  const dist = (i) => Math.hypot(p.x - seedBends[i][1], p.z - seedBends[i][2]);
  const point = (i) => {
    const [, x, z] = seedBends[i];
    return V(x, max(lake.position.y, ground(x, z)) + 1.3, z);
  };
  function face(i) {
    const a = point(i);
    yaw = Math.atan2(p.x - a.x, p.z - a.z);
    pitch = clamp(Math.atan2(a.y - p.y, dist(i)), -0.48, 0.16);
  }
  function trace() {
    slider.value = route.age * 333;
    face(route.i);
  }
  function direct(i, age, text, use) {
    return { i, age, text, use };
  }
  // Select a viable intervention even if the player changed the upstream order.
  function hint() {
    if (!s.watch)
      return direct(
        0,
        1,
        "Find Nara’s broken watch at Hearth.",
        "Read the watch",
      );
    if (!s.seeds[0])
      return direct(0, 0, "Bury a pear in the dunes at Hearth.", "Plant pear");
    let end = rows[0].last;
    if (!rows[0].people) {
      if (end === 5)
        return direct(
          1,
          0,
          "Replace the Rill tree with the missing crop.",
          s.seeds[0] === 1 ? "Plant cedar" : "Plant pear",
        );
      return direct(
        end + 1,
        0,
        "Grow " +
          (s.seeds[0] === 1 ? "cedar" : "pears") +
          " at " +
          seedBends[end + 1][0] +
          " to start trade.",
        s.seeds[0] === 1 ? "Plant cedar" : "Plant pear",
      );
    }
    const towns = rows.slice(0, end + 1);
    for (const t of [1, 2, 3]) {
      if (towns.some((r) => r.work === t)) continue;
      let i = towns.findIndex((r) => !r.work && (r.seed === t || t === 3));
      if (i === -1)
        i = towns.findIndex(
          (r, j) =>
            (t === 3 || r.seed === t) &&
            towns.some((o, k) => j !== k && o.work === r.work),
        );
      if (i < 0 && end < 5)
        return direct(
          end + 1,
          0,
          "Extend trade to " + seedBends[end + 1][0] + ".",
          t === 2 ? "Plant cedar" : "Plant pear",
        );
      if (i < 0) {
        i = towns.findIndex((r) => r.seed === t);
        return direct(
          i,
          1,
          "Rebuild " +
            seedBends[i][0] +
            " for " +
            seedWorks[t].toLowerCase() +
            " work.",
          "Build " + seedWorks[t].toLowerCase(),
        );
      }
      return direct(
        i,
        1,
        "Build a " +
          seedWorks[t].toLowerCase() +
          " at " +
          seedBends[i][0] +
          ".",
        "Build " + seedWorks[t].toLowerCase(),
      );
    }
    const b = towns.findIndex((r) => r.work === 3);
    if (!s.rung)
      return direct(
        b,
        2,
        "Ring the warning before the flood.",
        "Sound the bell",
      );
    return direct(
      0,
      3,
      "Meet Nara at Hearth. Choose who takes the last ferry.",
      "Rescue Nara",
    );
  }
  function chapter(i, title, line) {
    shot(title, line, point(i), 5.8);
  }
  function record(i) {
    s.last = i;
    s.age = era;
    revise();
    route = hint();
    save();
    note(26);
  }
  function edit(i, kind) {
    if (era > 1 || !s.watch) return;
    let was = people;
    if (!era) {
      if (s.seeds[i] === kind) return;
      s.seeds[i] = kind;
      s.plans[i] = 0;
    } else {
      if (!rows[i].people || (kind && kind !== 3 && kind !== rows[i].seed))
        return;
      s.plans[i] = kind;
    }
    s.rung = false;
    record(i);
    if (era && kind && !s.heard.includes(kind)) {
      s.heard.push(kind);
      save();
      chapter(i, seedWorks[kind], letters[kind - 1]);
    } else if (was > people)
      tell(
        was -
          people +
          " names vanish from the census. Restore trade to bring them back.",
      );
    else if (!was && people)
      chapter(
        i,
        "The first crossing",
        "Pear growers feed the carpenters. The carpenters build a crossing. Visit the Sun dynasty to put them to work.",
      );
    else
      tell(
        kind
          ? era
            ? seedWorks[kind] + " built."
            : (kind === 1 ? "Pear" : "Cedar") + " planted."
          : "The old future dissolves.",
      );
  }
  function ending(nara) {
    if (!s.rung || era !== 3 || near !== 0) return;
    const total = nara ? saved : min(people, saved + 60);
    const perfect =
      nara &&
      saved === people &&
      rows.every((r) => r.people && r.supplies && r.warned);
    const title = perfect
      ? "A city under sail"
      : nara
        ? "The last bell keeper"
        : "A name on the prow";
    s.fate = { title, total, people, nara };
    if (!s.endings.includes(title)) s.endings.push(title);
    record(0);
    chapter(
      0,
      title,
      perfect
        ? "All six towns arrive together. Nara melts the king’s seal into a school bell."
        : nara
          ? "Nara climbs aboard. She takes the old census. " +
            (people - total) +
            " people are missing. She asks if you can change the river again."
          : "You send the last boat for the families. Nara keeps ringing until the water covers the bell. They name the new harbor after her.",
    );
  }
  function use() {
    if (s.fate) {
      delete s.fate;
      s.rung = false;
      record(0);
      slider.value = 0;
      tell(
        "Explore north of Salt Ford. Build two mills and enough ships for all six towns.",
      );
      return;
    }
    const { i, age } = route;
    if (near !== i || era !== age) return trace();
    if (!s.watch) {
      s.watch = true;
      record(i);
      chapter(
        i,
        "Eleven minutes",
        "The watch runs backwards. A voice spills from the case. ‘They blamed me for the flood. Plant the pear before the city grows.’",
      );
    } else if (era === 0) edit(i, route.use === "Plant pear" ? 1 : 2);
    else if (era === 1)
      edit(
        i,
        seedWorks.findIndex((w) => route.use === "Build " + w.toLowerCase()),
      );
    else if (era === 2) {
      s.rung = true;
      signal = time;
      record(i);
      tell(
        saved +
          " berths filled for " +
          people +
          " people. Each shipyard carries 120.",
      );
    } else ending(true);
  }

  const options = [0, 1, 2, 3].map((k) =>
    tool("", () => {
      if (k === 0 && era === 3) return ending(false);
      if (near >= 0) edit(near, k);
    }),
  );
  action("Find Hearth", use);
  const marker = gem(scene, 0, 0, 0);
  const mark = tag(marker, "", use, 1.1, 17);
  const sites = seedBends.map(([name, x, z], i) => {
    const y = max(-0.55, ground(x, z)),
      site = group(scene, x, y, z);
    const rand = seeded(839 + i);
    // A ring of stones marks the vanished settlement, even before planting.
    const stones = [];
    for (let j = 0; j < 26; j++) {
      const a = (tau * j) / 26,
        dx = 1.86 * sin(a),
        dz = 1.86 * cos(a);
      const h = j % 4 === 0 ? 0.65 : 0.18;
      stones.push([
        dx,
        ground(x + dx, z + dz) - y + h * 0.43,
        dz,
        0.38,
        h,
        0.23,
        j % 4 === 0 ? 0xb67a37 : 0xd3ac73,
        0,
        a,
      ]);
    }
    batch(site, cube, stones, false);
    const plots = [null, group(site), group(site)];
    for (const k of [1, 2]) {
      const trunks = [],
        crowns = [],
        fruit = [];
      for (let j = 0; j < 11; j++) {
        let a = rand(tau),
          d = 1.9 + rand(2.1),
          dx = d * sin(a),
          dz = d * cos(a);
        const h = 1.4 + rand(2),
          base = ground(x + dx, z + dz) - y - 0.12;
        trunks.push([
          dx,
          base + h * 0.5,
          dz,
          0.075 * h,
          h,
          0.075 * h,
          0x583c28,
        ]);
        for (let level = 0; level < 5; level++) {
          let w = k === 1 ? 0.46 * h : h * (0.54 - 0.085 * level);
          const xx = dx + (k === 1 ? sin(level * 2.4) * 0.65 : 0),
            zz = dz + (k === 1 ? cos(level * 2.4) * 0.65 : 0);
          const yy = base + h * (0.83 + level * (k === 1 ? 0.072 : 0.28));
          crowns.push([
            xx,
            yy,
            zz,
            w,
            k === 1 ? w * 0.8 : h * 0.93,
            w,
            k === 1
              ? [0x8b9d35, 0xb6bb49, 0x657528][level % 3]
              : [0x15392c, 0x26573d, 0x477447][level % 3],
          ]);
          if (k === 1)
            fruit.push([xx, yy - w * 0.74, zz, 0.1, 0.15, 0.1, 0xffad32]);
        }
      }
      batch(plots[k], rod, trunks);
      batch(plots[k], k === 1 ? round : cone, crowns, false);
      if (fruit.length) batch(plots[k], ball, fruit, false);
    }
    const raft = group(site),
      houses = [],
      roofs = [];
    const wood = 0x764b2e;
    for (let j = 0; j < 14; j++)
      houses.push([
        j * 0.27 - 1.75,
        0.04,
        0,
        0.25,
        0.15,
        2.6,
        j % 2 ? wood : 0x9a693c,
      ]);
    for (const side of [-1, 1]) {
      houses.push(
        [side * 1.16, 0.64, -0.28, 0.97, 1.1, 1.18, 0xe6b87f],
        [side * 1.16, 0.68, 0.325, 0.39, 0.62, 0.06, wood],
      );
      roofs.push([
        side * 1.16,
        1.59,
        -0.28,
        0.97,
        0.86,
        0.98,
        0x9c3926,
        0,
        PI / 4,
      ]);
    }
    batch(raft, cube, houses);
    batch(raft, new T.ConeGeometry(1, 1, 4), roofs);
    const works = [null, group(raft), group(raft), group(raft)];
    const rotor = group(works[1], 0, 2.95, 0.74);
    mesh(works[1], rod, 0xf4d28b, 0, 1.5, 0, 0.53, 3, 0.53);
    for (let j = 0; j < 4; j++) {
      const a = (j * PI) / 2;
      box(
        rotor,
        0xffe6ad,
        0.84 * sin(a),
        0.84 * cos(a),
        0,
        0.33,
        1.41,
        0.08,
      ).rotation.z = -a;
    }
    const boat = group(works[2], 0, 0, 1.5);
    mesh(boat, round, wood, 0, 0.3, 0, 1.7, 0.45, 0.6);
    box(boat, wood, 0, 1.54, 0, 0.06, 2.85, 0.06);
    mesh(
      boat,
      new T.CircleGeometry(1, 3),
      0xff994a,
      0.45,
      1.84,
      0,
      0.72,
      1.24,
      0.1,
    ).material.side = T.DoubleSide;
    for (const a of [-1, 1]) box(works[3], wood, 0.55 * a, 2, 0, 0.12, 4, 0.16);
    mesh(works[3], cone, 0x144d54, 0, 4.53, 0, 1.14, 1.17, 1.14);
    const bell = mesh(works[3], cone, 0xeac47c, 0, 3.14, 0, 0.52, 1.37, 0.52);
    const light = mesh(raft, round, 0xffcc44, 0, 3, 0, 0.37, 0.37, 0.37, true);
    const routeWalker = group();
    if (i) {
      mesh(routeWalker, rod, 0x8a3430, 0, 0.58, 0, 0.23, 0.86, 0.23);
      mesh(routeWalker, round, 0xd58f63, 0, 1.14, 0, 0.19);
      mesh(routeWalker, cone, 0xedd080, 0, 1.4, 0, 0.42, 0.26, 0.42);
      box(routeWalker, wood, 0, 0.87, -0.28, 0.42, 0.52, 0.27);
    }
    const pin = group(site);
    const label = tag(pin, name, () => face(i), 1.5, 11);
    let growth = 0;
    return (v, r) => {
      growth = mix(growth, r.seed ? 1 : 0, 0.16);
      for (let k of [1, 2]) {
        plots[k].visible = r.seed === k;
        plots[k].scale.setScalar(
          max(0.01, growth * (0.17 + 0.83 * smooth(0.01, 1.96, v))),
        );
      }
      raft.visible = !!r.people && v > 0.04;
      const flood = smooth(2, 3, v);
      raft.scale.y = max(
        0.001,
        smooth(0, 0.89, v) *
          (1 - flood * (1 - r.rescued / (r.people || 1)) * 0.86),
      );
      raft.position.y = r.rescued
        ? max(0.1, lake.position.y - y + 0.17 + 0.12 * sin(i + time * 2))
        : 0.1;
      raft.rotation.z = r.rescued ? flood * 0.06 * sin(time + i) : flood * 0.51;
      for (let k = 1; k <= 3; k++) works[k].visible = k === r.work;
      rotor.rotation.z = time;
      bell.rotation.z = s.rung ? 0.48 * sin(5 * time) : 0;
      light.visible = r.warned && v > 1.5 && time - signal > r.distance * 0.52;
      light.position.y = 4.9 + 0.23 * sin(time * 4 - i);
      pin.position.y = max(0, lake.position.y - y);
      label.enabled = i !== route.i && (!era || !!r.seed);
      const line =
        name +
        "    " +
        (!era
          ? ["Fallow", "Pear", "Cedar"][r.seed]
          : era === 3
            ? r.rescued + " aboard"
            : r.people
              ? seedWorks[r.work] || "Village"
              : "Isolated");
      if (label.el.textContent !== line) label.el.textContent = line;
      routeWalker.visible = !!(
        i &&
        r.people &&
        r.first < i &&
        v > 0.6 &&
        v < 2.55
      );
      if (routeWalker.visible) {
        const [, ax, az] = seedBends[i - 1],
          u = 0.5 + 0.5 * sin(time * 0.37 + i);
        const tx = mix(x, ax, u),
          tz = mix(z, az, u);
        routeWalker.position.set(
          tx,
          max(ground(tx, tz), lake.position.y) + 0.05 * abs(sin(time * 9)),
          tz,
        );
        routeWalker.rotation.y =
          Math.atan2(ax - x, az - z) + (cos(time * 0.37 + i) < 0 ? PI : 0);
      }
    };
  });
  route = hint();
  if (s.last !== undefined) {
    const [, x, z] = seedBends[s.last];
    p.set(x, 0, z + 3);
    slider.value = s.age * 333;
  }
  face(route.i);
  pitch = -0.23;
  journal = () =>
    "<h3>The First Seed</h3><p>" +
    (s.fate ? s.fate.title : route.text + " Visit " + ages[route.age] + ".") +
    "</p>" +
    "<p>Walk north from Hearth. Use the time slider or press Space to face your next task and set the clock. Stand near a town to change its history.</p>" +
    "<p>In the dunes, plant a chain of trees beside the stone rings. A gap stops trade. Each chain needs both pears and cedar to found towns. Changing a seed removes its workshop.</p>" +
    "<p>In the Sun dynasty, mills on pear lots feed two more towns each. Each cedar yard launches 120 seats. Build a bell on either lot. In Wildwood the bell calls the nearest families first. Any edit resets the warning.</p>" +
    rows
      .map(
        (r, i) =>
          "<p>" +
          seedBends[i][0] +
          "    " +
          ["Empty", "Pear", "Cedar"][r.seed] +
          "    " +
          (seedWorks[r.work] || "") +
          "    " +
          r.people +
          " residents    " +
          r.rescued +
          " aboard</p>",
      )
      .join("") +
    "<h3>The inquiry</h3>" +
    s.heard.map((k) => "<p>" + letters[k - 1] + "</p>").join("") +
    "<p>Save all six towns with two mills, enough seats and Nara to found a floating capital.</p><p>Histories witnessed    " +
    s.endings.length +
    " of 3</p>" +
    s.endings.join("<br>");
  return (v) => {
    era = Math.round(v);
    near = rows.findIndex((_, i) => dist(i) < 4.6);
    if (s.watch) {
      city.scale.y *= 0.09 + (0.91 * rows.filter((r) => r.people).length) / 6;
      grove.scale.y *= 0.19 + (0.81 * rows.filter((r) => r.seed).length) / 6;
    }
    sites.forEach((render, i) => render(v, rows[i]));
    const { i, age, text } = route;
    mark.enabled = !s.fate;
    marker.visible = mark.enabled && dist(i) > 1.55;
    marker.position.copy(point(i));
    marker.position.y += 0.24 * sin(2 * time);
    marker.rotation.y = time;
    const ready = near === i && era === age;
    const primary = s.fate
      ? "Rewrite history"
      : ready
        ? route.use
        : age === era
          ? "Face " + seedBends[i][0]
          : "Visit " + ages[age];
    if (btn.textContent !== primary) btn.textContent = primary;
    if (mark.el.textContent !== primary) mark.el.textContent = primary;
    const r = rows[near];
    options.forEach((b, k) => {
      let label = "";
      if (!s.fate && r && s.watch) {
        if (!era && k !== r.seed && k < 3)
          label = ["Uproot", "Plant pear", "Plant cedar"][k];
        if (
          era === 1 &&
          r.people &&
          r.work !== k &&
          (k === 0 || k === 3 || r.seed === k)
        )
          label = k ? "Build " + seedWorks[k].toLowerCase() : "Dismantle";
        if (era === 3 && near === 0 && s.rung && !k)
          label = "Send 60 more seats";
      }
      b.hidden = !label || primary === label;
      if (b.textContent !== label) b.textContent = label;
    });
    goal(s.fate ? s.fate.title : text);
    meter(
      ages[era] +
        "    " +
        (s.fate ? s.fate.total : saved) +
        " of " +
        people +
        " aboard",
    );
    info(
      s.fate
        ? s.fate.nara
          ? "Nara lives"
          : "Nara stayed behind"
        : seedBends[i][0] + "    " + Math.round(dist(i)) + " m    " + ages[age],
    );
  };
}
