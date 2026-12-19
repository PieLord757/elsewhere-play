// Every province has a different harvest, shortage and seasonal crisis.
// 0 food, 1 iron, 2 water, 3 passage.
const crownProvinces = [
  [
    "Pear Reach",
    "Sia",
    0,
    3,
    "I delivered the king’s letters. I never once saw a letter come back.",
    "The royal barges take our last boats. Who gets the next crossing?",
    "Ferry families",
    "Carry the seal",
    "Our daughters draw a map. The palace sits outside it.",
    "The wax is still warm. The king has been here.",
  ],
  [
    "Copper Gate",
    "Tam",
    1,
    2,
    "Down in the mine we hear waves through the walls. There should be a desert above us.",
    "A seam breaks. Brine pours into the public wells.",
    "Seal the mine",
    "Sell its salt",
    "The water runs sweet. Salt crystals on the plug spell a name.",
    "My son buys back the well with a purse of salt.",
  ],
  [
    "Nine Wells",
    "Mei",
    2,
    0,
    "We found a census carved into every bucket. The same forty names, again and again.",
    "Frost burns the seed beds. The grain reserve has a royal lock.",
    "Open the granary",
    "Keep the tithe",
    "A child hands me the fortieth bucket. My name is on it.",
    "The clerk scratches my name into the next census.",
  ],
  [
    "Lantern Strait",
    "Oru",
    3,
    1,
    "The forty were ferrymen. My grandmother wore the crown for one night each winter.",
    "The ferry chain parts in a gale. Every link comes from Copper Gate.",
    "Free the pilots",
    "Chain the fleet",
    "Each pilot keeps a link. Together they can still make the crown.",
    "My grandmother lays her link beside the tiller.",
  ],
  [
    "Saffron Stair",
    "Ara",
    0,
    2,
    "A line of footprints leads out of the water and up the palace wall.",
    "A dam built a thousand years ago has just been sold. Downstream, gardens turn white.",
    "Dig a channel",
    "Raise the levy",
    "We follow the channel to a staircase of drowned names.",
    "The toll ledger calls the forty traitors.",
  ],
  [
    "The Red Kilns",
    "Ren",
    1,
    3,
    "The deed to this river is printed on the back of every brick.",
    "A fire breaks out at the quay. The last barge holds a printing press.",
    "Print the deed",
    "Save the press",
    "Two hundred copies fly over the walls. The city reads until dawn.",
    "One copy survives under my shirt. It bears your signature.",
  ],
  [
    "Moth Island",
    "Ami",
    3,
    0,
    "I have been waiting since you signed away the river. You look much younger.",
    "Night moths eat the royal orchards. A ship arrives with grain for a single island.",
    "Share the cargo",
    "Feed the capital",
    "All night small boats carry seed to the other islands.",
    "The palace sends back forty empty sacks.",
  ],
  [
    "The Hollow Throne",
    "Ise",
    2,
    1,
    "Lift the seat. The forty names are a timetable. The crown was meant to travel.",
    "The bell splits. Two crowds gather outside, each carrying half the chain.",
    "Seat the pilots",
    "Keep the throne",
    "Ise opens the windows. The throne is a boat.",
    "The clerk bows to you. His sleeve hides a new timetable.",
  ],
];
function kingdom(ground, lake, city, grove, ages) {
  book.basin = { drop: 0 };
  if (learning) return lastFerryLesson(ground, lake, ages);
  const legacyTrade =
    book.origin?.choice === "Pear orchards"
      ? 0
      : book.origin?.choice === "Pilot school"
        ? 3
        : -1;
  const s = (book.kingdom ??= {
    year: 0,
    province: 0,
    states: {},
    votes: [],
    history: [],
    best: 0,
  });
  function awaken() {
    s.serpent ??= { wins: 0, gifts: [], best: 0, level: 0 };
    s.serpent.active = true;
    save();
  }
  if (frontierRequested) return glassOrchard(s, ground, lake, ages);
  if (floodRequested) return floodline(s, lake);
  if (bellRequested) return bellTower(s, ages);
  if (directBoss) awaken();
  if (s.serpent?.active) return riverSerpent(s, lake, city, grove, ages);
  if (s.manifest?.active) return missingFleet(s, ground, lake, ages);
  if (!s.manifest?.ending)
    voyageTool(s.manifest ? "Resume the Forty" : "The Missing Forty", () => {
      if (film) return;
      s.manifest ??= { votes: [], home: [], party: [], losses: 0, aim: 0 };
      s.manifest.active = true;
      save();
      start(0);
    });
  const lanterns = s.manifest && memorialFleet(s.manifest, ground, lake);
  tool("The Glass Orchard", () => requestFrontier(true));
  tool(s.flood?.ending ? "Revisit the harbor" : "Rescue the harbor", () => {
    if (film) return;
    floodRequested = true;
    start(0);
  });
  tool("Climb the bell tower", () => {
    if (film) return;
    bellRequested = true;
    start(0);
  });
  tool("Confront the river dragon", () => {
    if (film) return;
    awaken();
    start(0);
  });
  const harborOutcome = s.flood?.ending || s.flood?.legacy;
  const id = s.province,
    realm = crownProvinces[id],
    root = id + s.year * 8;
  const b = (s.states[id] ??= {
    lots: Array(12).fill(-1),
    act: 0,
    orders: 0,
    shipment: 0,
    trade: [],
    caches: [],
    loss: 0,
  });
  const familyName = [
    "Reed",
    "Salt",
    "Amber",
    "Indigo",
    "Frost",
    "Rose",
    "Bronze",
    "Jade",
  ][s.year % 8];
  const crops = ["Grain", "Iron", "Water", "Sails"],
    works = ["Terrace", "Forge", "Cistern", "Harbor"],
    places = [
      "Hearth",
      "East gate",
      "Mallow",
      "High bank",
      "Crown bend",
      "Swan",
      "Tea quay",
      "Cliff",
      "Orchid",
      "Bell house",
      "South ford",
      "Last light",
    ];
  const colors = [0xffbb53, 0xff7061, 0x4edacc, 0x9abaff],
    random = seeded(root + 541);
  const phase = () =>
    b.act === 0
      ? "First charter"
      : b.act === 1
        ? "The reckoning"
        : b.act === 2
          ? "The crossing"
          : "The council";
  const native = seq(12, (i) => (i + root + s.year + Math.floor(i / 4)) % 4);
  const scarcity = (realm[3] + s.year) % 4;
  const rivals = () => s.votes.filter((x) => x === 2).length;
  const foodAid = () => Math.floor(s.votes.filter((x) => x === 1).length / 2);
  const current = () =>
    max(
      0,
      3 -
        Math.floor(rivals() / 2) +
        min(3, b.loss) -
        (s.serpent?.gifts.includes("Scales") ? 2 : 0),
    );
  const imports = () =>
    [
      foodAid(),
      Math.floor(rivals() / 2),
      foodAid(),
      Math.floor(rivals() / 2),
    ].map(
      (v, k) =>
        v +
        Number(k === legacyTrade) +
        missingImports(s.manifest, k, scarcity) +
        Number(s.bells?.gift === k) +
        Number(s.orchard?.legacy === k) +
        Number(harborOutcome === "Foundry" && k === 1) +
        Number(harborOutcome === "Gardens" && k === 2) +
        (k === scarcity && b.caches.length === 3 ? 2 : 0) +
        (s.serpent?.gifts.includes("Rain") && k === 2 ? 1 : 0),
    );
  const climateNames = ["Blight", "Broken chain", "Dry wells", "Closed port"];
  const coord = seq(12, (i) => {
    const z = 27 - Math.floor(i / 2) * 10 + random(2) - 1;
    const x = 7 * sin(z * 0.13) + (i % 2 ? 1 : -1) * (5.2 + random(2));
    return [x, z];
  });
  function distance(i) {
    return Math.hypot(p.x - coord[i][0], p.z - coord[i][1]);
  }
  function point(i) {
    let [x, z] = coord[i];
    return V(x, max(ground(x, z), lake.position.y) + 1.3, z);
  }
  const adjacency = seq(12, (i) =>
    [i ^ 1, i - 2, i + 2].filter((q) => q >= 0 && q < 12),
  );
  function demand() {
    if (!b.act)
      return seq(4, (i) =>
        i === realm[2] ? 5 : i === (realm[2] + 1) % 4 ? 3 : 0,
      );
    return seq(
      4,
      (i) =>
        4 + (i === scarcity ? 1 : 0) + (id > 1 ? 1 : 0) + (s.year > 0 ? 1 : 0),
    );
  }
  // Each site can draw one bonus unit from its paired upstream supply.
  // Keeping charters local lets changing one lot interrupt several routes.
  function yieldAt(i, list) {
    const k = list[i];
    return k < 0
      ? 0
      : 2 +
          Number(native[i] === k) +
          Number(adjacency[i].some((j) => list[j] === (k + 3) % 4)) -
          Number(b.act === 1 && scarcity === k);
  }
  function census(list = b.lots) {
    const counts = imports();
    list.forEach((k, i) => {
      if (k >= 0) counts[k] += yieldAt(i, list);
    });
    return counts;
  }
  const deficit = (list) => {
    const tally = census(list);
    return demand().map((v, k) => max(0, v - tally[k]));
  };
  const score = (list) => deficit(list).reduce((a, v) => a + v, 0);
  let near = -1,
    era = 1,
    target = 0,
    project = realm[2],
    from = -1,
    nextVote = 0,
    hot = 0;
  const open = () => b.act <= 1;
  let ready = score(b.lots) === 0;
  // Prefer unoccupied ground. If no single change helps, search two
  // exchanges, so a full map can be replanned without a restart.
  function advise() {
    if (!open()) return;
    ready = score(b.lots) === 0;
    if (ready) {
      target = 0;
      project = 1;
      return;
    }
    let best = -Infinity,
      loss = score(b.lots),
      missing = deficit(b.lots);
    const rank = (i, k, d) =>
      d * 200 +
      Number(b.lots[i] === -1) * 17 +
      Number(native[i] === k) * 6 -
      distance(i) * 0.5;
    for (let pass = 0; pass < 2 && best < 175; pass++) {
      for (let i = 0; i < 12; i++)
        for (let k = 0; k < 4; k++) {
          if (b.lots[i] === k || (!pass && !missing[k])) continue;
          const copy = b.lots.slice();
          copy[i] = k;
          let d = loss - score(copy);
          if (pass) {
            for (let j = 0; j < 12; j++)
              if (j !== i)
                for (let q = 0; q < 4; q++) {
                  copy[j] = q;
                  d = max(d, loss - score(copy));
                  copy[j] = b.lots[j];
                }
          }
          const value = rank(i, k, d);
          if (value > best) {
            best = value;
            target = i;
            project = k;
          }
        }
    }
  }
  const docks = seq(4, (i) => (root * 5 + [8, 3, 10, 1][i]) % 12);
  const letters = [
    [
      "Sia’s unsent post",
      "Father, I found the first postmark. It was cut into a pear tree.",
      "The ferrymen agreed to dissolve the court every spring.",
      "Here is the first reply I ever received. The river itself signed it.",
    ],
    [
      "Tam’s tally",
      "I scratched the waterline on the wall before closing up.",
      "This morning someone scratched a second line above mine.",
      "The miners built a secret staircase to a well. You can use it too.",
    ],
    [
      "Mei’s black book",
      "The fortieth pilot had no surname.",
      "Her family name was a village. The king struck it from the map.",
      "We etched the village back where everyone could find it. On the buckets.",
    ],
    [
      "Oru’s knot",
      "A knot is a message that can survive a flood.",
      "Read from the wet end. The chain is shorter than a winter.",
      "My grandmother left this link to anyone who could undo her knot.",
    ],
    [
      "Ara’s footsteps",
      "The first print had six toes. The second had four.",
      "No pilgrim climbed these steps. Children walked down together in pairs.",
      "They built a school under the bridge. The names belong to the first class.",
    ],
    [
      "Ren’s secret",
      "The press can print history in reverse.",
      "Hold the deed up to the light. The ink reads differently.",
      "Your name was never a signature. It was an address.",
    ],
    [
      "Ami’s lantern",
      "I trapped a moth in the lamp. It flew straight to the old ferry.",
      "One hundred silver wings followed.",
      "Every night the moths retrace the forty crossings. That is why they never leave.",
    ],
    [
      "Ise’s timetable",
      "A stranger placed my chair on the dock.",
      "At dawn my chair had become a throne. By noon it was a raft.",
      "We change the name of a thing to keep it. The river has no name.",
    ],
  ];
  const letter = letters[id];
  const stations = [(3 + root) % 12, (8 + root) % 12, (1 + root) % 12];
  function followLetter() {
    target = stations[b.caches.length];
    project = (root + b.caches.length + 2) % 4;
  }
  let pulse = 0;
  const aligned = () => Math.abs(pulse) < 0.26;
  function seal() {
    if (near !== target || era !== project) return guide();
    if (!aligned()) {
      tell("Wait for the hands to meet at the top.");
      return;
    }
    b.caches.push(target);
    const n = b.caches.length;
    const at = target;
    if (n === 3) {
      b.hunt = false;
      advise();
    } else followLetter();
    bank();
    speak(
      letter[0],
      letter[n] +
        (n === 3
          ? " Your town receives two extra units of " +
            crops[scarcity].toLowerCase() +
            "."
          : ""),
      at,
    );
  }
  const search = tool("Trace a letter", () => {
    if (b.act !== 1 || b.caches.length >= 3) return;
    b.hunt = !b.hunt;
    if (b.hunt) followLetter();
    else advise();
    bank();
    guide();
  });
  const loads = ["the petition", "the deed", "the pilots", "the broken crown"];
  function face(i = target) {
    let q = point(i);
    yaw = Math.atan2(p.x - q.x, p.z - q.z);
    pitch = clamp(Math.atan2(q.y - p.y, distance(i)), -0.43, 0.18);
  }
  function guide() {
    slider.value = 333 * project;
    face();
  }
  function bank() {
    b.last = near >= 0 ? near : b.last;
    save();
  }
  function speak(title, line, i = 0) {
    shot(title, line, point(i), 6.5, 4);
  }
  function plan(i, k) {
    if (!open() || i < 0 || era !== k || distance(i) > 4) return;
    if (b.lots[i] === k) return tell("This charter already stands.");
    let old = b.lots[i];
    b.lots[i] = k;
    b.orders++;
    if (old >= 0) b.loss++;
    from = i;
    hot = elapsed;
    advise();
    bank();
    tell(
      works[k] +
        " at " +
        places[i] +
        " supplies " +
        yieldAt(i, b.lots) +
        " " +
        crops[k].toLowerCase() +
        ".",
    );
    note(12 + 3 * k);
  }
  function council() {
    if (!ready || near !== 0 || era !== 1 || !open()) return;
    b.act++;
    if (b.act === 1) {
      advise();
      bank();
      speak(
        realm[1],
        realm[5] +
          " " +
          climateNames[scarcity] +
          " reduces " +
          crops[scarcity].toLowerCase() +
          " production at each site.",
      );
    } else {
      b.trade = b.lots.slice();
      b.shipment = 0;
      target = docks[0];
      project = 3;
      bank();
      speak(
        "The night crossing",
        "Collect the petition. Carry it between four harbors without letting the tide catch you. A blue quay is safe.",
        target,
      );
    }
  }
  let rescueUntil = 0,
    soaked = 0,
    breath = 1;
  function deliver() {
    if (b.act !== 2 || era !== 3 || distance(target) > 4) return;
    let k = b.shipment++;
    b.last = target;
    breath = 1;
    if (b.shipment === 4) {
      b.act = 3;
      target = 0;
      project = 1;
      bank();
      speak(
        "The last ferry",
        "All forty pilots have signed. Return to Hearth to decide who will hold the river.",
        0,
      );
    } else {
      target = docks[b.shipment];
      bank();
      guide();
      tell("You carry " + loads[k] + ". Follow the beacon.");
    }
  }
  function vote(right) {
    if (b.act !== 3 || near !== 0 || era !== 1) return;
    b.act = 4;
    b.choice = right ? 2 : 1;
    s.votes[id] = b.choice;
    s.history.push(realm[0] + "    " + realm[right ? 7 : 6]);
    if (s.history.length > 24) s.history.shift();
    const done = s.votes.filter(Boolean).length === 8;
    if (done) {
      const lettersRead = Object.values(s.states).filter(
        (state) => state.caches.length === 3,
      ).length;
      const displaced = Object.values(s.states).reduce(
        (sum, state) => sum + state.loss,
        0,
      );
      s.best = max(s.best, lettersRead);
      (s.chronicles ??= []).push(
        familyName +
          " dynasty    " +
          lettersRead +
          " letters read    " +
          displaced +
          " families displaced",
      );
      if (s.chronicles.length > 16) s.chronicles.shift();
      s.legacy =
        rivals() === 4
          ? "A crown in two hands"
          : rivals() > 4
            ? "The last sovereign"
            : "Forty winters";
    }
    nextVote = seq(8, (i) => i).find((i) => !s.votes[i]) ?? 8;
    bank();
    speak(
      done ? s.legacy : realm[1],
      realm[right ? 9 : 8] +
        (done
          ? rivals() === 4
            ? " Two keys turn together. The lock opens."
            : rivals() > 4
              ? " They give you the crown. No pilot stays for the ceremony."
              : " The pilots take the throne upriver. The palace becomes a school."
          : ""),
    );
  }
  function leave() {
    if (b.act !== 4) return;
    if (nextVote >= 8) {
      s.year++;
      s.states = {};
      s.votes = [];
      s.province = s.year % 8;
    } else s.province = nextVote;
    save();
    start(0);
  }
  function suggest() {
    if (b.hunt) return seal();
    if (b.act === 4) return leave();
    if (near !== target || era !== project) return guide();
    if (open()) return ready ? council() : plan(near, era);
    if (b.act === 2) return deliver();
    vote(false);
  }
  const preview = tool("", () => {
    if (open() && !ready && near >= 0) plan(near, era);
  });

  const alt = tool("", () => vote(true));
  const advance = tool("", () => {
    if (b.act !== 4 || nextVote === 8) return;
    do {
      nextVote = (nextVote + 1) % 8;
    } while (s.votes[nextVote]);
  });
  const reset = tool("Redraw charter", () => {
    if (!open() || ready || b.lots.includes(-1)) return;
    b.lots.fill(-1);
    b.loss += 12;
    advise();
    bank();
    tell("Charters withdrawn. All plots are available.");
  });
  extraKey = (k) => {
    if (k === "KeyQ") nextRiverEra();
    if (b.hunt) {
      if (k === "KeyF") guide();
      return;
    }
    if (k === "KeyF") guide();
    if (k === "KeyC") {
      if (b.act === 4) advance.onclick();
      else if (open() && !ready) {
        target = (target + 1) % 12;
        face();
      }
    }
  };
  if (b.last != null) {
    p.x = coord[b.last][0];
    p.z = coord[b.last][1];
  }
  if (open()) advise();
  else if (b.act === 2) {
    target = docks[b.shipment];
    project = 3;
    slider.value = 999;
  }
  if (b.act === 4) nextVote = seq(8, (i) => i).find((i) => !s.votes[i]) ?? 8;
  if (b.hunt) followLetter();
  if (!b.orders) face();
  const golden = gem(scene, 0, 0, 0);
  const marker = tag(golden, "", suggest, 1, 95);
  const towns = coord.map(([x, z], i) => {
    const place = group(scene, x, ground(x, z), z),
      land = group(place),
      signal = group(place, 0, 0.65, 0);
    const objects = seq(4, () => group(land));
    const wood = 0x603922,
      cream = 0xd5a960,
      pearl = 0xffdfbc;
    box(land, wood, 0, 0, 0, 3.4, 0.21, 3.4);
    const rotor = group(objects[1], 0, 2, 0.95),
      sail = objects[3];
    for (let j = 0; j < 3; j++) {
      const h = 0.35 + 0.27 * j;
      box(objects[0], 0x81432a, 0, h, -0.8 + j * 0.78, 2.7, h, 0.74);
      box(objects[0], 0xd6c55e, 0, h * 1.5, -0.8 + j * 0.78, 2.72, 0.2, 0.72);
    }
    mesh(objects[1], rod, 0xa05431, 0, 1.5, 0, 0.87, 3, 0.87);
    mesh(objects[1], cone, 0x26545d, 0, 3.51, 0, 1.3, 1.3, 1.3);
    for (let n = 0; n < 4; n++) {
      let t = (n * PI) / 2;
      box(
        rotor,
        cream,
        0.78 * sin(t),
        0.78 * cos(t),
        0,
        0.28,
        1.34,
        0.09,
      ).rotation.z = -t;
    }
    mesh(objects[2], rod, 0x407883, 0, 0.6, 0, 1.05, 1.2, 1.05);
    mesh(objects[2], rod, 0x80ece2, 0, 1.22, 0, 0.9, 0.1, 0.9, true);
    for (const sign of [-1, 1])
      box(objects[2], wood, sign, 1.29, 0, 0.12, 2.62, 0.13);
    mesh(objects[2], cone, 0xae4e39, 0, 2.92, 0, 1.6, 0.97, 1.6);
    mesh(sail, round, wood, 0, 0.38, 0, 1.4, 0.48, 0.8);
    box(sail, cream, 0, 1.53, 0, 0.087, 2.92, 0.087);
    mesh(
      sail,
      new T.CircleGeometry(1, 3),
      pearl,
      0.46,
      1.73,
      0,
      0.86,
      1.18,
      0.08,
    ).material.side = T.DoubleSide;
    const lamp = mesh(
      signal,
      round,
      colors[native[i]],
      0,
      0,
      0,
      0.23,
      0.43,
      0.23,
      true,
    );
    const label = tag(
      signal,
      places[i],
      () => {
        if (b.hunt || !open() || ready) return;
        target = i;
        project = era;
        face();
      },
      0.55,
      14,
    );
    return (v) => {
      const k = b.lots[i];
      const ht = max(ground(x, z), lake.position.y + 0.13);
      place.position.y = ht;
      label.enabled = i !== target && open() && !ready;
      const name = places[i] + "    " + (k < 0 ? crops[native[i]] : works[k]);
      if (label.el.textContent !== name) label.el.textContent = name;
      lamp.rotation.y = time;
      signal.position.y = k < 0 ? 0.59 : 3.75;
      objects.forEach((o, j) => (o.visible = k === j && v + 0.49 >= j));
      rotor.rotation.z = time * 1.6;
      sail.rotation.z = sin(i + time) * 0.071;
      land.visible = k >= 0;
      land.scale.y =
        from === i ? 0.04 + 0.96 * smooth(0, 0.87, elapsed - hot) : 1;
    };
  });
  // An astrolabe above the courier lights the window for reading a hidden letter.
  const sealClock = group();
  const orbit = group(sealClock);
  ring(sealClock, 0, 0, 0, 1.24, 0xf7b85e);
  const hand = mesh(
    orbit,
    round,
    0x65f8ff,
    0,
    1.22,
    0.04,
    0.14,
    0.14,
    0.14,
    true,
  );
  mesh(
    sealClock,
    cone,
    0xffedaf,
    0,
    1.34,
    0,
    0.18,
    0.48,
    0.18,
    true,
  ).rotation.z = PI;
  const ticks = [];
  for (let i = 0; i < 60; i++) {
    const a = (i * tau) / 60;
    ticks.push([
      sin(a),
      cos(a),
      0,
      0.023,
      i % 5 ? 0.06 : 0.2,
      0.043,
      0xffbc61,
      0,
      0,
      -a,
    ]);
  }
  batch(sealClock, cube, ticks, false, new T.MeshBasicMaterial());
  // Build a treasury spire for each alliance. Its crown shows the votes in real time.
  const treasury = group(scene, 0, 0, -29);
  const stone = [],
    trim = [],
    lamps = [];
  const tone = colors[realm[2]];
  for (let i = 0; i < 24; i++) {
    const a = (i * tau) / 24;
    for (let j = 0; j < 5; j++) {
      const h = j * 2.25,
        r = 3.4 - j * 0.51;
      const add = (arr, d, y, w, height, z, c) =>
        arr.push([d * sin(a), y, d * cos(a), w, height, z, c, 0, a]);
      add(stone, r, h, 0.94 - j * 0.1, 2.4, 0.44, 0x7b5040);
      add(trim, r + 0.14, h + 0.99, 1.19 - j * 0.12, 0.23, 0.88, 0xdb9760);
      add(trim, r + 0.14, h + 0.77, 1.1 - j * 0.12, 0.14, 0.62, 0x264656);
      if (i % 2 === 0) add(lamps, r + 0.245, h, 0.23, 1.15, 0.09, tone);
    }
  }
  batch(treasury, cube, stone, false);
  batch(treasury, cube, trim, false);
  batch(treasury, cube, lamps, false, new T.MeshBasicMaterial());
  mesh(treasury, cone, 0x2f6664, 0, 11.4, 0, 2.26, 3.3, 2.26);
  const crown = group(treasury, 0, 14.7, 0);
  for (let j = 0; j < 3; j++)
    ring(crown, 0, 0, 0, 2.48 + j * 0.15, tone).rotation.y = (j * PI) / 3;
  for (let j = 0; j < 8; j++)
    if (s.votes[j]) {
      const a = (j * tau) / 8;
      mesh(
        crown,
        round,
        s.votes[j] === 1 ? 0x5defff : 0xffb443,
        3.5 * cos(a),
        0,
        3.5 * sin(a),
        0.42,
        0.6,
        0.42,
        true,
      );
    }
  const speaker = riverPilot(id % 4);
  // Boats leave stocked harbors for the opposite bank, spreading light
  // across the channels the player has actually funded.
  const ferries = seq(3, (j) => {
    const ship = group();
    mesh(ship, round, 0x493328, 0, 0, 0, 0.62, 0.24, 1.62);
    box(ship, 0x885438, 0, 0.19, 0, 0.94, 0.15, 2.15);
    box(ship, 0x4b3934, 0, 1.11, 0, 0.09, 2.13, 0.09);
    for (const sign of [-1, 1]) {
      box(ship, 0x99513a, 0.49 * sign, 0.45, 0, 0.08, 0.42, 2);
      mesh(ship, round, tone, sign * 0.41, 0.85, -0.83, 0.15, 0.24, 0.15, true);
    }
    box(ship, tone, 0, 1.34, 0, 1.49, 1.03, 0.04);
    return ship;
  });
  const traders = seq(3, (j) => riverPilot(j + 1));
  const harborLegacy = harborMemorial(s.flood, ground, lake);

  const whirl = seq(4, (j) => {
    const disk = group();
    for (let m = 0; m < 3; m++) {
      let rim = ring(disk, 0, 0, 0, 1.4 + m * 0.97, m ? 0xff722a : 0xfad67c);
      rim.rotation.x = PI / 2;
    }
    return disk;
  });
  const road = seq(10, () =>
    mesh(scene, round, 0x89f2ff, 0, 0, 0, 0.1, 0.1, 0.1, true),
  );
  const nearText = () =>
    near < 0
      ? ""
      : places[near] +
        "    " +
        (b.lots[near] < 0 ? "Empty" : works[b.lots[near]]) +
        "    Rich in " +
        crops[native[near]];
  let report = "",
    lastSupply = "";
  function meterText() {
    const stamp = b.lots.join() + b.act + b.caches.length;
    if (stamp !== lastSupply) {
      lastSupply = stamp;
      const need = demand();
      report = census()
        .map((q, k) => (need[k] ? crops[k] + " " + q + " of " + need[k] : ""))
        .filter(Boolean)
        .join("    ");
    }
    return report;
  }
  journal = () =>
    (s.manifest
      ? "<h3>The Missing Forty</h3><p>" +
        (s.manifest.ending ||
          "Crews returned    " + s.manifest.votes.length + " of 8") +
        "</p><p>" +
        crops
          .map((c, k) => c + "    " + missingImports(s.manifest, k, scarcity))
          .join("    ") +
        "</p>"
      : "") +
    (s.orchard?.legacy != null
      ? "<h3>The Glass Orchard</h3><p>" +
        (s.orchard.legacy === 0
          ? "The harvest gives every province an extra grain."
          : "The living orchard gives every province an extra water.") +
        "</p>"
      : "") +
    "<h3>Floodline</h3><p>" +
    (harborOutcome
      ? harborOutcome === "Gardens"
        ? "The reed orchard supplies one water in each province."
        : "Ina’s foundry supplies one iron in each province."
      : "Rescue four pilots and decide which bank to protect.") +
    "</p>" +
    (legacyTrade < 0
      ? ""
      : "<h3>The last ferry</h3><p>" +
        book.origin.choice +
        " supplies one extra " +
        crops[legacyTrade].toLowerCase() +
        " in every province.</p>") +
    "<h3>The drowned mother</h3><p>Confront the river dragon to protect Hearth. Earn rain to supply one water in every province or scales to resist whirlpools.</p>" +
    (s.serpent?.wins
      ? "<p>Defenses won    " +
        s.serpent.wins +
        "    Gifts    " +
        s.serpent.gifts.join(", ") +
        "</p>"
      : "") +
    "<h3>" +
    familyName +
    " dynasty    " +
    realm[0] +
    "</h3><p>" +
    realm[1] +
    "    " +
    realm[4] +
    "</p><p>" +
    (b.act
      ? realm[5]
      : "Found a province. Meet both production targets and report to Hearth in the Sun dynasty.") +
    "</p><p>Space faces the next site and sets the age. Hold W to walk there. Space again builds. Select an era or press Q to choose a different project. Use the local build button for a custom plan.</p><p>Each site holds one project. Every project gives two units. Matching the land adds one. Neighbors on the same bank and directly across the water supply bonuses. Grain boosts iron, iron boosts water, water boosts sails and sails boost grain.</p><p>Replacing a project costs a family its home. Crowded ferries lose strength faster in the current. Plan before rebuilding. Redraw only when out of land. " +
    b.loss +
    " families displaced.</p><p>Every two public charters import grain and water. Every two royal charters import iron and sails and weaken whirlpools. The next province keeps these advantages.</p><p>" +
    meterText() +
    "</p>" +
    places
      .map(
        (name, i) =>
          "<p>" +
          name +
          "    " +
          crops[native[i]] +
          " soil    " +
          (b.lots[i] < 0
            ? "Empty"
            : works[b.lots[i]] + "    " + yieldAt(i, b.lots)) +
          "</p>",
      )
      .join("") +
    "<h3>" +
    letter[0] +
    "</h3><p>After the first council, trace the courier through three eras. Take the seal as the blue hand reaches the gold pointer. Complete the letter to gain two scarce supplies.</p>" +
    b.caches.map((i, k) => "<p>" + letter[k + 1] + "</p>").join("") +
    "<h3>Treaties</h3>" +
    s.history.map((t) => "<p>" + t + "</p>").join("") +
    (s.legacy ? "<p>" + s.legacy + "</p>" : "") +
    (s.chronicles || []).map((row) => "<p>" + row + "</p>").join("");
  $("#keys").textContent +=
    "    Space   Face or act    Q   Next era    C   Next site or province    F   Track";
  return (v) => {
    era = Math.round(v);
    near = coord.findIndex((_, i) => distance(i) < 4);

    treasury.position.y = max(ground(0, -29), lake.position.y) - 0.75;
    crown.rotation.y = time * 0.45;
    crown.rotation.z = 0.27 * sin(time * 0.47);
    ferries.forEach((ship, j) => {
      const i = j * 4;
      ship.visible = v > 2.78 && b.lots.slice(i, i + 4).includes(3);
      if (!ship.visible) return;
      const a = time * 0.47 + 1.9 * j;
      const [x, z] = coord[i],
        [xx, zz] = coord[i + 1];
      const u = 0.5 + 0.35 * sin(a);
      ship.position.set(
        mix(x, xx, u),
        lake.position.y + 0.24 + 0.1 * cos(5 * a),
        mix(z, zz, u) - 1.46,
      );
      ship.rotation.y = Math.atan2(x - xx, z - zz) + (cos(a) < 0 ? PI : 0);
      ship.rotation.z = 0.09 * sin(3 * a);
    });
    traders.forEach((npc, j) => {
      const i = j * 4;
      npc.visible =
        v > 0.64 && (i === 0 || b.lots.slice(i, i + 4).some((k) => k >= 0));
      if (!npc.visible) return;
      const a = time * (0.32 + j * 0.04) + j,
        u = 0.5 + 0.5 * sin(a);
      const [x, z] = coord[i],
        [xx, zz] = coord[i + 1];
      const dx = mix(x, xx, u),
        dz = mix(z, zz, u) + 1.96;
      npc.position.set(dx, max(ground(dx, dz), lake.position.y + 0.1), dz);
      npc.rotation.y = Math.atan2(x - xx, z - zz) + (cos(a) < 0 ? PI : 0);
      npc.tick(time + j, true);
    });
    search.hidden = b.act !== 1 || b.caches.length === 3;
    search.textContent = b.hunt ? "Resume charter" : "Trace a letter";
    // Only the new work rises. Keep occupied buildings at their authored
    // height so the market and the collision volumes stay aligned.
    harborLegacy?.(v);
    lanterns?.();
    towns.forEach((t) => t(v));
    const q = point(target);
    golden.position.copy(q);
    golden.position.y += 0.6 + 0.25 * sin(time * 2);
    golden.rotation.y = time;
    marker.enabled = golden.visible = b.act !== 4 && distance(target) > 3;
    marker.el.textContent = places[target];
    speaker.position.copy(point(0)).add(V(1.7, -1.25, 0));
    speaker.tick(time, false);
    speaker.wave(time, ready || b.act >= 3);
    let danger = false;
    whirl.forEach((o, j) => {
      o.visible = b.act === 2 && era === 3;
      if (!o.visible) return;
      const t = time * (0.32 + 0.02 * id) + j * 1.7;
      o.position.set(
        9 * sin(t),
        lake.position.y + 0.18,
        17 - j * 11 + 4 * cos(t * 1.3),
      );
      o.rotation.y = t;
      if (Math.hypot(p.x - o.position.x, p.z - o.position.z) < 3.4)
        danger = true;
    });
    const dt = clamp(elapsed - soaked, 0, 0.08);
    soaked = elapsed;
    if (b.act === 2 && era === 3) {
      // Let players jump a wave. The last quay gives a short safe start
      // after a rescue, even when a current is still crossing the dock.
      const exposed =
        danger &&
        elapsed >= rescueUntil &&
        near < 0 &&
        p.y - 2.25 < lake.position.y + 0.4;
      breath = clamp(breath + dt * (exposed ? -(0.4 + 0.1 * current()) : 0.48));
      if (!breath) {
        const i = b.last ?? 0;
        p.x = coord[i][0];
        p.z = coord[i][1];
        breath = 1;
        rescueUntil = elapsed + 5;
        tell("Back at the quay. Jump over the orange waves.");
      }
    }
    road.forEach((o, j) => {
      o.visible = b.act === 2 && era === 3;
      if (!o.visible) return;
      const u = (j + (time % 1)) / 10;
      o.position.set(
        mix(p.x, q.x, u),
        lake.position.y + 0.31 + 0.07 * sin(j + time),
        mix(p.z, q.z, u),
      );
    });
    const here = near === target && era === project;
    scene.userData.recommendedEra = b.act === 4 ? null : project;
    sealClock.visible = !!b.hunt && era === project;
    if (b.hunt) {
      sealClock.position.copy(q);
      sealClock.position.y += 1.56;
      sealClock.quaternion.copy(cam.quaternion);
      orbit.rotation.z = time * (1.5 + b.caches.length * 0.49);
      pulse = Math.atan2(sin(orbit.rotation.z), cos(orbit.rotation.z));
      hand.scale.setScalar(aligned() ? 0.21 : 0.14);
      marker.enabled = golden.visible = !here;
      alt.hidden = reset.hidden = preview.hidden = advance.hidden = true;
      $("#chapter").textContent = letter[0];
      action(
        !here
          ? "Track the letter"
          : aligned()
            ? "Seal now"
            : "Wait for the seal",
        suggest,
      );
      goal(
        here
          ? "Take the seal as blue touches gold."
          : "Find the courier at " +
              places[target] +
              " in " +
              ages[project] +
              ".",
      );
      meter(b.caches.length + " of 3 pages");
      info(headingTo(q) + "    " + ages[era]);
      return;
    }
    const atCouncil = b.act === 3 && here;
    const total = s.votes.filter(Boolean).length;
    const label =
      b.act === 4
        ? nextVote === 8
          ? "Found another dynasty"
          : "Travel to " + crownProvinces[nextVote][0]
        : !here
          ? era !== project
            ? "Visit " + ages[project]
            : "Face " + places[target]
          : b.act === 3
            ? realm[6]
            : b.act === 2
              ? "Take " + loads[b.shipment]
              : ready
                ? "Convene council"
                : "Build " + works[project];
    action(label, suggest);
    preview.hidden =
      !open() || ready || near < 0 || here || b.lots[near] === era;
    preview.textContent = "Build " + works[era] + " here";
    reset.hidden = !open() || ready || b.lots.includes(-1);
    alt.hidden = !atCouncil;
    alt.textContent = realm[7];
    advance.hidden = b.act !== 4 || nextVote === 8;
    $("#chapter").textContent = realm[0] + "    " + phase();
    goal(
      b.act === 4
        ? nextVote === 8
          ? s.legacy + ". All eight provinces have voted."
          : "Choose the next province. Your treaty changes its supplies."
        : b.act === 3
          ? realm[5]
          : b.act === 2
            ? "Carry " +
              loads[b.shipment] +
              " to " +
              places[target] +
              ". Jump over orange currents with G."
            : ready
              ? "Return to Hearth in the Sun dynasty."
              : here
                ? "Found " +
                  works[project] +
                  " here or choose a different project."
                : "Build a " +
                  works[project].toLowerCase() +
                  " at " +
                  places[target] +
                  " in " +
                  ages[project] +
                  ". Press F to track it.",
    );
    meter(
      b.act === 4
        ? total + " of 8 charters"
        : open()
          ? meterText()
          : b.act === 2
            ? "Strength " + Math.round(breath * 100) + "%"
            : realm[1],
    );
    info(
      b.act === 4
        ? s.history.at(-1)
        : headingTo(q) +
            "    " +
            ages[era] +
            "    " +
            (nearText() || places[target]),
    );
  };
}

// A separate camera keeps all three defenses readable while the player
// changes the actual valley era. Run progress belongs to this dynasty.
function riverSerpent(kingdomState, lake, city, grove, ages) {
  const data = kingdomState.serpent;
  const chapters = [
    [
      "The bronze alarm",
      "The river rose up with a face. Sia rings the warning bell. Protect the gates by returning each surge to its own century.",
    ],
    [
      "Lanterns in the surf",
      "Those are eggs among the waves. The flood has taken her nest. Steer the rescue lantern to catch them.",
    ],
    [
      "Two rivers",
      "The river splits. The first vision lies. Wait for the current to turn, then seal the true crossing.",
    ],
    [
      "What the river wants",
      "The eggs are safe. The mother offers the city a season of rain or a cloak of scales for every pilot.",
    ],
  ];
  const levels = ["Story", "Tempest", "Maelstrom"],
    lanes = ["Left", "Center", "Right"];
  const colors = [0xffbe56, 0xff7458, 0x98ff89, 0x46eaff];
  const gold = 0xf8c961,
    marine = 0x0e3957,
    ink = 0x091a33,
    teal = 0x168483,
    frost = 0xa8ffee;
  const base = group();
  const head = group(base);
  const mouth = group(head, 0, -1.04, 1);
  const sphere = new T.SphereGeometry(1, 22, 14);
  function oval(parent, c, x, y, z, w, h, d, glow = false) {
    return mesh(parent, sphere, c, x, y, z, w, h, d, glow);
  }
  oval(head, marine, 0, 0.05, 0, 3.12, 2.64, 3.27);
  oval(head, teal, 0, -0.12, 2.46, 2.15, 1.44, 2.77);
  oval(head, ink, 0, -1.02, 2.26, 1.98, 0.4, 2.77);
  oval(mouth, marine, 0, -0.58, 1.44, 2.12, 0.71, 2.7);
  oval(mouth, 0xff6471, 0, -0.06, 1.63, 1.86, 0.24, 2.48, true);
  const throat = oval(head, frost, 0, -1.2, 3.3, 1.11, 0.8, 0.74, true);
  const whiskers = [];
  for (const side of [-1, 1]) {
    oval(head, ink, side * 2.16, 0.57, 1.86, 0.93, 0.79, 0.87);
    oval(head, gold, side * 2.25, 0.54, 2.16, 0.86, 0.65, 0.79, true);
    oval(head, ink, side * 2.4, 0.54, 2.87, 0.16, 0.57, 0.14);
    oval(head, teal, side * 2.13, 1.34, 1.75, 1.64, 0.48, 0.79).rotation.z =
      side * 0.34;
    oval(head, ink, side * 0.94, 0.4, 4.57, 0.41, 0.25, 0.34);
    for (let j = 0; j < 6; j++) {
      const x = side * (1.81 - j * 0.26),
        z = 3.27 + 1.38 * sin(j * 0.29);
      mesh(
        head,
        cone,
        0xffe4b6,
        x,
        -1.13,
        z,
        0.22,
        j === 0 ? 1.42 : 0.77,
        0.22,
      ).rotation.x = PI;
      mesh(mouth, cone, 0xe1f9d4, x, -0.03, z - 1, 0.13, 0.62, 0.13);
    }
    const horn = group(head, side * 1.61, 1.61, -0.92);
    horn.rotation.z = -side * 0.53;
    horn.rotation.x = -0.58;
    mesh(horn, cone, gold, 0, 2.35, 0, 0.82, 6, 0.82);
    for (let j = 0; j < 4; j++) {
      mesh(
        horn,
        cone,
        gold,
        side * 0.74,
        j + 0.97,
        0,
        0.38,
        2.35,
        0.37,
      ).rotation.z = -side * 0.75;
      mesh(
        horn,
        rod,
        marine,
        0,
        j + 0.3,
        0,
        0.74 - j * 0.119,
        0.13,
        0.74 - j * 0.119,
      );
    }
    for (let j = 0; j < 7; j++) {
      const fin = mesh(
        head,
        cone,
        j % 2 ? teal : gold,
        side * 3.25,
        1.45 - j * 0.54,
        -1.1,
        0.85,
        4.3,
        0.35,
      );
      fin.rotation.set(-0.65, 0, side * (-0.7 - j * 0.23));
    }
    let stalk = group(head, side * 1.38, -0.26, 4.1);
    const links = [];
    for (let j = 0; j < 13; j++) {
      const r = 0.131 - j * 0.008;
      mesh(stalk, rod, frost, side * 0.49, 0, 0, r, 0.99, r, true).rotation.z =
        PI / 2;
      links.push(stalk);
      stalk = group(stalk, side * 0.96, 0, 0);
    }
    whiskers.push(links);
  }
  const scaleGem = gem(head, 0, 1.82, 2.4, frost);
  const bodySphere = new T.SphereGeometry(
    1,
    isSoftware ? 8 : 14,
    isSoftware ? 6 : 10,
  );
  const spine = seq(38, (i) => {
    const section = group(base);
    const ratio = 1 - 0.77 * (i / 38) ** 2;
    section.scale.setScalar(ratio);
    mesh(section, bodySphere, i % 2 ? marine : teal, 0, 0, 0, 2.32, 2.38, 3.15);
    mesh(section, bodySphere, 0xc6ad79, 0, -1.29, 0, 1.9, 1.23, 2.68);
    mesh(
      section,
      cone,
      i % 3 ? gold : frost,
      0,
      2.38,
      -0.25,
      0.75,
      2.55,
      0.63,
      i % 3 === 0,
    ).rotation.x = -0.7;
    for (const side of [-1, 1]) {
      mesh(
        section,
        cone,
        teal,
        side * 2.2,
        0.49,
        -0.85,
        0.4,
        2.2,
        0.67,
      ).rotation.z = -side * 1.26;
      mesh(
        section,
        round,
        frost,
        side * 2.22,
        0.25,
        0.74,
        0.16,
        0.21,
        0.47,
        true,
      );
    }
    return section;
  });
  const fringe = group(spine.at(-1));
  for (let j = -4; j <= 4; j++) {
    const fin = mesh(
      fringe,
      cone,
      j % 2 ? gold : teal,
      j * 1.13,
      0.32,
      -6,
      1.55,
      15,
      1.1,
    );
    fin.rotation.set(-PI * 0.5, 0, j * 0.21);
  }
  const halo = group(base);
  for (let j = 0; j < 3; j++) {
    const arc = ring(halo, 0, 0, 0, 6 + j * 0.64, j === 1 ? gold : frost);
    arc.rotation.x = j * 0.23;
  }
  const runes = [];
  for (let i = 0; i < 48; i++) {
    const a = (i * tau) / 48;
    runes.push([
      6.4 * sin(a),
      6.4 * cos(a),
      0,
      0.19,
      i % 3 ? 0.55 : 1.51,
      0.24,
      gold,
      0,
      0,
      -a,
    ]);
  }
  batch(halo, cube, runes, false, new T.MeshBasicMaterial());
  const beacon = group(base, 0, 10, 14);
  const pilot = ranger(true);
  beacon.add(pilot);
  pilot.rotation.y = PI;
  pilot.scale.setScalar(1.15);
  mesh(beacon, rod, marine, 0, -0.31, 0, 1.78, 0.53, 1.78);
  const shield = ring(beacon, 0, 1.65, 0, 2.31, frost);
  const pulse = ring(base, 0, 0, 0, 2.1, gold);
  const pads = seq(3, (i) => {
    const dock = group(base, (i - 1) * 7, 9.5, 14);
    mesh(dock, rod, ink, 0, -5, 0, 2.71, 10, 2.71);
    for (let j = 0; j < 4; j++)
      mesh(dock, rod, gold, 0, -j * 0.59, 0, 2.82, 0.17, 2.82);
    const light = ring(dock, 0, 0.45, 0, 2.7, gold);
    light.rotation.x = PI / 2;
    return light;
  });
  const charge = group(base);
  const shell = oval(charge, 0xffebaf, 0, 0, 0, 0.98, 1.39, 0.96, true);
  const fracture = group(base);
  for (let j = 0; j < 6; j++) {
    const angle = (tau * j) / 6;
    mesh(
      fracture,
      cone,
      0xff6b59,
      2.4 * sin(angle),
      2.4 * cos(angle),
      0,
      0.25,
      0.97,
      0.28,
      true,
    ).rotation.z = -angle;
  }
  const sparks = seq(4, (i) => {
    const spark = gem(charge, 0, 0, 0, colors[i]);
    spark.scale.setScalar(1.55);
    return spark;
  });
  const eggs = seq(3, (i) =>
    oval(base, 0xeaffff, (i - 1) * 2.48, 13, 5, 0.64, 0.91, 0.68, true),
  );
  const wake = seq(5, (i) => {
    const a = ring(base, 0, 0, 0, 3 + i, 0x8df7fb);
    a.rotation.x = PI / 2;
    return a;
  });
  const glints = seq(32, (i) =>
    mesh(base, ball, frost, 0, 0, 0, 0.09, 0.22, 0.09, true),
  );
  // Use the articulated nodes as a skeleton, drawing all horns, scales,
  // eyes, wearer and whiskers in shared batches regardless of pose.
  const buckets = new Map();
  for (const parent of [head, ...spine, pilot]) {
    parent.traverse((part) => {
      if (!part.isMesh || part.isInstancedMesh) return;
      const key = part.geometry.uuid + part.material.type;
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(part);
      part.visible = false;
    });
  }
  const assemblies = [...buckets.values()].map((parts) => {
    const first = parts[0],
      geo = first.geometry,
      mat = first.material.clone();
    mat.color.set(0xffffff);
    const instances = new T.InstancedMesh(geo, mat, parts.length);
    instances.frustumCulled = false;
    instances.instanceMatrix.setUsage(T.DynamicDrawUsage);
    parts.forEach((part, i) => instances.setColorAt(i, part.material.color));
    if (geo === cone) finishSurface(instances, "bronze");
    if (geo === rod) finishSurface(instances, "wood");
    scene.add(instances);
    return { parts, instances };
  });
  function updateScales() {
    base.updateMatrixWorld(true);
    for (const { parts, instances } of assemblies) {
      parts.forEach((part, i) => instances.setMatrixAt(i, part.matrixWorld));
      instances.instanceMatrix.needsUpdate = true;
    }
  }
  const light = new T.PointLight(0x56f0ff, 100, 32);
  head.add(light);
  light.position.set(0, 0, 5);
  let age = 1,
    clock = 0,
    previous = elapsed,
    flash = 0,
    scare = 0,
    progress = 0;
  let wave = 0,
    strength = 0,
    reversals = 0,
    aim = 1,
    running = false,
    loss = false,
    ended = false;
  let lane = 1,
    need = 0;
  let stage = data.stage || 0;
  const count = () => [3, 4, 5][stage] + data.level;
  const hearts = () => [5, 4, 3][data.level];
  const windowOpen = () =>
    progress >= [0.6, 0.72, 0.8][data.level] && progress <= 1;
  function draw() {
    const seed = wave + (data.wins * 3 + kingdomState.province);
    need = (seed * 3 + stage + data.level + 1) % 4;
    lane = stage === 0 ? 1 : (seed * 2 + stage) % 3;
    if (stage === 2 && progress < 0.47) {
      lane = (lane + 1) % 3;
      need = (need + 2) % 4;
    }
  }
  function tellStage() {
    shot(chapters[stage][0], chapters[stage][1], V(0, 15, -1), 6, 4);
  }
  function prepare() {
    wave = 0;
    progress = 0;
    aim = 1;
    draw();
    strength = hearts();
    reversals = 3 - data.level;
    running = false;
    loss = false;
  }
  prepare();
  function leave() {
    data.active = false;
    save();
    start(0);
  }
  function finish(name) {
    if (stage !== 3 || ended) return;
    if (!data.gifts.includes(name)) data.gifts.push(name);
    data.wins++;
    data.best = max(data.best, data.level + 1);
    data.stage = 0;
    save();
    ended = true;
    shot(
      "A new channel",
      name === "Rain"
        ? "She lifts her head. A storm crosses the dry hills. Your cisterns will receive an extra unit of water in every province."
        : "A line of blue scales appears on each hull. Crossing a current now costs less strength.",
      head.position.clone(),
      7,
    );
  }
  const aligned = () =>
    aim === lane &&
    age === need &&
    abs(beacon.position.x - (lane - 1) * 7) < 0.8;
  function resolve(success) {
    if (success) {
      if (progress >= 0.85 && progress <= 0.94 && strength < hearts()) {
        strength++;
        tell("Perfect seal. A damaged gate rises.");
      }
      flash = 1;
      note(24);
      wave++;
      if (wave >= count()) {
        stage++;
        data.stage = stage;
        save();
        prepare();
        tellStage();
        return;
      }
    } else {
      strength--;
      scare = 1;
      note(-7);
      if (!strength) {
        loss = true;
        running = false;
        tell("Hearth fell. Retry this chapter to restore the city.");
        return;
      }
    }
    progress = 0;
    draw();
  }
  function use() {
    if (film) return;
    if (ended) return leave();
    if (stage === 3) return finish("Rain");
    if (!running) {
      prepare();
      running = true;
      return;
    }
    if (stage === 2 && progress < 0.47)
      return tell("Let the first vision pass.");
    if (!windowOpen()) return tell("Wait for the two rings to meet.");
    if (!aligned())
      return tell("Line up with the marked gate and match the era.");
    resolve(true);
  }
  function cycle() {
    if (stage < 3) nextRiverEra();
  }
  function move(n) {
    if (stage > 0 && stage < 3) aim = clamp(aim + n, 0, 2);
  }
  function rewind() {
    if (!running || reversals <= 0) return;
    progress = max(stage === 2 && progress >= 0.47 ? 0.48 : 0, progress - 0.4);
    reversals--;
    draw();
    note(7);
  }
  const left = tool("Left", () => move(-1)),
    right = tool("Right", () => move(1)),
    again = tool("Rewind", rewind);
  const level = tool("", () => {
    if (running || stage === 3) return;
    data.level = (data.level + 1) % 3;
    save();
    prepare();
  });
  const scales = tool("Protect the boats", () => finish("Scales"));
  const retry = tool("Replay dragon", () => {
    stage = data.stage = 0;
    ended = false;
    save();
    prepare();
  });
  tool("Return to charter", leave);
  extraKey = (k) => {
    if (k === "KeyQ") cycle();
    if (k === "KeyC") rewind();
    if (k === "KeyA" || k === "ArrowLeft") move(-1);
    if (k === "KeyD" || k === "ArrowRight") move(1);
  };
  $("#keys").textContent =
    "Q   Next era    A and D   Change lane    Space   Start or seal    C   Rewind an approaching wave";
  journal = () =>
    "<h3>The drowned mother</h3><p>" +
    chapters[stage][1] +
    "</p><p>Press Q to cycle through time or select an era. Move with A or D. When the rings meet, press Space. Each miss costs one gate. Seal with 6 to 15 percent remaining to repair a gate. C rewinds the wave. The last chapter changes targets halfway through. Wait for the second vision.</p><p>Every chapter saves separately. Leaving or reloading restarts the current chapter. Both gifts carry over between provinces.</p><p>Wins    " +
    data.wins +
    "    Best    " +
    (levels[data.best - 1] || "Unranked") +
    "    Gifts    " +
    data.gifts.join(", ") +
    "</p>";
  return (v) => {
    const dt = clamp(elapsed - previous, 0, 0.085);
    previous = elapsed;
    clock += dt;
    age = Math.round(v);
    if (running) {
      progress += dt / ([6.7, 5.2, 4][data.level] - (stage === 1 ? 0.65 : 0));
      if (progress > 1) resolve(false);
    }
    draw();
    flash = max(0, flash - dt * 1.7);
    scare = max(0, scare - dt * 1.85);

    const surge = running ? progress : 0,
      calm = stage === 3;
    const x = sin(clock * 0.75) * (calm ? 3 : 7);
    const y = (calm ? 13.5 : 18) + 1.28 * sin(clock * 1.35) + flash * 2;
    head.position.set(x, y, -7 + 5 * surge + sin(clock * 0.91) * 2);
    head.rotation.set(0.17 + 0.09 * cos(clock), -0.084 * x, 0.11 * sin(clock));
    mouth.rotation.x = 0.17 + 0.47 * surge + 0.08 * sin(clock * 3);
    throat.scale.setScalar(0.56 + surge * 0.71);
    scaleGem.rotation.y = clock * 1.2;
    whiskers.forEach((chain, i) =>
      chain.forEach((node, j) => {
        node.rotation.z =
          (i ? 1 : -1) * (0.18 * sin(clock * 2 - 0.33 * j) - 0.05);
        node.rotation.y = 0.24 * sin(clock + j * 0.37);
      }),
    );
    halo.position.copy(head.position);
    halo.position.z -= 3.8;
    halo.rotation.z = clock * 0.34;
    let last = head.position;
    spine.forEach((seg, i) => {
      const t = (i + 1) / 38;
      const a = t * 6.18 + clock * 0.45;
      seg.position.set(
        x * (1 - t) + sin(a) * 23 * t,
        y * (1 - t) + 3 * t + sin(t * 11 - clock * 1.6) * 6 * t,
        -7 - 18 * t - 17 * t * cos(a) + surge * 5 * (1 - t),
      );
      // The tail covers more ground per joint than the neck. Stretch
      // each scale along its tangent to avoid gaps while the beast turns.
      seg.scale.z = max(seg.scale.x, seg.position.distanceTo(last) * 0.27);
      seg.lookAt(last);
      last = seg.position;
    });
    eggs.forEach((e, i) => {
      e.visible = stage >= 2 || (stage === 1 && i < wave);
      e.position.y = 9 + sin(clock + i) * 0.7;
      e.position.z = 4;
    });
    wake.forEach((a, i) => {
      const u = (clock * 0.44 + i * 0.2) % 1;
      a.position.set(last.x, lake.position.y + 0.16 + 0.17 * u, last.z);
      a.scale.setScalar(0.48 + u * 1.9);
    });
    p.set(0, 15.5, 25);
    cam.position.set(
      (aim - 1) * 1.26 + 0.11 * scare * sin(clock * 60),
      15.8 + 0.16 * scare * cos(clock * 71),
      26 + flash * 1.46,
    );
    cam.lookAt(V(0, 13.8, 0));
    const targetX = (lane - 1) * 7;
    beacon.position.x = mix(
      beacon.position.x,
      (aim - 1) * 7,
      1 - exp(-14 * dt),
    );
    pilot.tick(clock, abs(beacon.position.x - (aim - 1) * 7) > 0.15);
    pilot.wave(clock, flash > 0.2);
    shield.visible = !calm;
    charge.visible = running;
    charge.position
      .copy(head.position)
      .add(V(0, -1, 4))
      .lerp(V(targetX, 11.8, 14), surge);
    sparks.forEach((spark, i) => {
      spark.visible = i === need;
      spark.rotation.z = clock * 1.5;
    });
    shell.visible = stage === 1;
    fracture.visible = running && stage === 2 && progress < 0.47;
    fracture.position.copy(charge.position);
    fracture.rotation.z = clock * 3;
    const open = windowOpen() && running;
    pulse.position.set(targetX, 11.65, 14);
    pulse.scale.setScalar(open ? 1.1 : 1.3 + 1.3 * (1 - surge));
    pulse.visible = !calm;
    pads.forEach((o, i) => {
      o.visible = !calm && i === lane;
    });
    glints.forEach((o, i) => {
      const a = (tau * i) / 32,
        u = (clock + i * 0.27) % 1;
      o.position.set(
        targetX + sin(a) * (1 + flash * 5),
        10 + u * (4 + flash * 9),
        14 + cos(a) * (1 + flash * 5),
      );
      o.visible = running || flash > 0;
    });
    updateScales();
    left.hidden = right.hidden = stage === 0 || calm;
    level.hidden = running || calm;
    level.textContent = "Difficulty    " + levels[data.level];
    again.hidden = !running || !reversals;
    scales.hidden = !calm || ended;
    retry.hidden = !ended;
    slider.hidden = calm;
    scene.userData.defending = true;
    if (!calm)
      bossPulse(
        "The drowned mother",
        1 - (stage + wave / count()) / 3,
        running ? progress : 0,
      );
    const correct = aligned();
    const falseImage = stage === 2 && progress < 0.47;
    $("#chapter").textContent = chapters[stage][0];
    goal(
      ended
        ? "Gift secured. Return to Hearth or try a harder current."
        : calm
          ? "Choose rain for every province or scales for your pilots."
          : loss
            ? "The levee broke. Retry this chapter."
            : !running
              ? chapters[stage][1]
              : falseImage
                ? "Wait for the true crossing. The first image lies."
                : (stage ? "A or D to " + lanes[lane] + ". " : "") +
                  "Q to " +
                  ages[need] +
                  ". Press Space when the rings meet.",
    );
    info(
      calm
        ? "Victories    " + data.wins
        : lanes[aim] +
            "    " +
            ages[age] +
            "    " +
            (running
              ? Math.ceil((1 - progress) * 100) + "% to impact"
              : levels[data.level]),
    );
    meter(
      calm
        ? data.gifts.join("    ")
        : "Gates " +
            strength +
            "    Seals " +
            wave +
            " of " +
            count() +
            "    Rewinds " +
            reversals,
    );
    action(
      ended
        ? "Return to charter"
        : calm
          ? "Call rain"
          : !running
            ? loss
              ? "Retry chapter"
              : "Begin crossing"
            : open && correct
              ? "Seal now"
              : falseImage
                ? "Watch the current"
                : !correct
                  ? "Align the gate"
                  : "Wait for gold",
      use,
    );
  };
}

// A single voyage through the time periods of the actual valley.
// Store milestones only. The era, buildings and passengers follow from them.
function lastFerryLesson(ground, lake, ages) {
  const l = (book.ferryLesson ??= { beat: 0 });
  const west = () => l.choice === "Pear orchards";
  const home = () => (west() ? [-7, -8] : [7, -8]);
  const docks = [
    [0, 24],
    [-4, 15],
    [11, 8],
    [2, 1],
    [-2, -3],
  ];
  const site = (i = l.beat) => docks[i] ?? home();
  const era = () => [1, 1, 2, 3, 3, 3, 1, 1][l.beat];
  const place = () =>
    ["Sia", "Smithy", "Spring", "Ferry", "Fork", l.choice, l.choice, l.choice][
      l.beat
    ];
  const distance = () => Math.hypot(p.x - site()[0], p.z - site()[1]);
  const height = (x, z) => max(ground(x, z), lake.position.y);
  function beacon() {
    const [x, z] = site();
    return V(x, height(x, z) + 1.35, z);
  }
  function face() {
    let q = beacon();
    yaw = Math.atan2(p.x - q.x, p.z - q.z);
    pitch = clamp(Math.atan2(q.y - p.y, distance()), -0.48, 0.12);
  }
  if (l.beat) [p.x, p.z] = site(l.beat - 1);
  slider.value = 333 * era();
  pitch = -0.15;
  yaw = 0;
  const gemLight = gem(scene, 0, 0, 0),
    mark = tag(gemLight, "Sia", guide, 1, 85);
  const lead = ranger(),
    captain = ranger(true);
  const forge = group(scene, -4, ground(-4, 15), 15);
  const cistern = group(scene, 11, ground(11, 8), 8);
  const mill = group(forge, 0, 1.55, 1.06);
  const boat = group(),
    lamp = group(boat, 0, 2.8, 0);
  const school = group();
  const roots = seq(5, (j) =>
    group(school, 2.8 * cos((tau * j) / 5), 0, 2.8 * sin((tau * j) / 5)),
  );
  const sparks = seq(40, (i) =>
    mesh(
      scene,
      round,
      i % 2 ? 0xffdb74 : 0xa7fcff,
      0,
      0,
      0,
      0.065,
      0.105,
      0.065,
      true,
    ),
  );
  mesh(forge, rod, 0x914432, 0, 1.55, 0, 1.04, 3.1, 1.04);
  mesh(forge, cone, 0x29526c, 0, 3.6, 0, 1.42, 1.65, 1.42);
  for (let i = 0; i < 6; i++) {
    const arm = group(mill);
    arm.rotation.z = (i * PI) / 3;
    box(arm, 0xffda82, 0, 0.78, 0, 0.23, 1.47, 0.12);
  }
  mesh(cistern, rod, 0x63efe8, 0, 1, 0, 1.4, 0.2, 1.4, true);
  for (let i = 0; i < 16; i++) {
    const a = (i * tau) / 16;
    box(
      cistern,
      0xb76d48,
      1.55 * sin(a),
      0.55,
      1.55 * cos(a),
      0.58,
      1.1,
      0.38,
    ).rotation.y = a;
    if (i % 4 === 0)
      mesh(
        cistern,
        rod,
        0x735535,
        1.55 * sin(a),
        2,
        1.55 * cos(a),
        0.1,
        2.3,
        0.1,
      );
  }
  mesh(cistern, cone, 0x235a50, 0, 3.6, 0, 2.15, 1.2, 2.15);
  mesh(boat, round, 0x66382b, 0, 0, 0, 1.15, 0.52, 2.82);
  box(boat, 0xc68a4c, 0, 0.34, 0, 1.74, 0.18, 3.82);
  box(boat, 0x674630, 0, 1.74, 0, 0.084, 3.28, 0.084);
  for (const d of [-1, 1]) {
    box(boat, 0x723e25, 0.93 * d, 0.6, 0, 0.14, 0.54, 3.84);
    box(boat, 0xf3aa58, 0.93 * d, 0.89, 0, 0.18, 0.068, 3.92);
    mesh(boat, round, 0xffbf51, 0.84 * d, 0.98, 1.7, 0.13, 0.21, 0.13, true);
  }
  mesh(lamp, round, 0xffdb68, 0, 0, 0, 0.35, 0.45, 0.35, true);
  ring(lamp, 0, 0, 0, 0.63, 0xfcb846);
  boat.add(captain);
  captain.position.set(0, 0.42, 1.14);
  captain.rotation.y = PI;
  let grown = false,
    changed = -9,
    actual = 1;
  function plant() {
    if (grown) return;
    grown = true;
    const [x, z] = home();
    school.position.set(x, ground(x, z), z);
    roots.forEach((tree, j) => {
      mesh(tree, rod, 0x654425, 0, 1.4, 0, 0.165, 2.84, 0.165);
      if (west()) {
        mesh(tree, round, 0x819540, 0, 3, 0, 1.58, 1.86, 1.58);
        for (let k = 0; k < 6; k++)
          mesh(
            tree,
            round,
            0xffbb38,
            1.38 * sin(k),
            2.69 + 0.32 * cos(k * 3),
            1.38 * cos(k),
            0.18,
            0.22,
            0.18,
          );
      } else {
        box(tree, 0xac432c, 0.7, 2, 0, 1.44, 1.37, 0.06);
        tree.rotation.y = (-tau * j) / 5;
      }
    });
    if (!west()) {
      mesh(school, cone, 0x2e5d73, 0, 3.8, 0, 4, 2.16, 4);
      mesh(school, rod, 0xd4996a, 0, 0.16, 0, 3.44, 0.38, 3.44);
    }
  }
  function guide() {
    slider.value = 333 * era();
    face();
  }
  function next(choice) {
    if (film) return;
    if (distance() > 3.75 || era() !== actual) {
      guide();
      return;
    }
    if (l.beat === 7) {
      finishLesson(
        "The Last Ferry",
        west()
          ? "The forty plant a pear grove. The first charter grants one grain per province."
          : "The forty teach the crossing. The first charter grants one sail per province.",
        l.choice,
      );
      return;
    }
    if (l.beat === 4) l.choice = choice;
    l.beat++;
    changed = elapsed;
    save();
    note(12 + l.beat);
    face();
    if (l.beat === 1) {
      const q = lead.position.clone().add(V(0, 1.38, 0));
      shot(
        "The passenger list",
        "My brother signed last. I know because he still writes his name backwards.",
        q,
        7,
        3,
      );
      film.rail = [q.clone().add(V(4, 2, 6)), q.clone().add(V(1, 0.4, 3)), q];
      film.secondLine =
        "The ferry lost its bell. Cast another while the smithy still stands.";
    }
    if (l.beat === 4) {
      const q = boat.position.clone().add(V(0, 1.4, 0));
      shot(
        "Forty lights",
        "They were sailing through the years. Every light here belongs to a pilot.",
        q,
        7,
        4,
      );
      film.rail = [q.clone().add(V(6, 4, 7)), q.clone().add(V(3, 1, 4)), q];
      film.secondLine =
        "Give them a place to land. Their children will remember the shore you choose.";
    }
    if (l.beat === 7) {
      // The film pauses updates. Stage the destination before the camera cut.
      plant();
      changed = elapsed - 2;
      school.scale.y = 1;
      shot(
        l.choice,
        west()
          ? "My brother carved his name backwards in the bark. His children planted a tree for every pilot."
          : "There is my brother, teaching the children. He draws his maps backwards too.",
        school.position.clone().add(V(0, 1.6, 0)),
        6,
        6,
      );
    }
  }
  const other = tool("Pilot school", () => next("Pilot school"));
  extraKey = (k) => {
    if (k === "KeyQ") nextRiverEra();
    if (k === "KeyF") guide();
    if (k === "KeyC" && !other.hidden) other.onclick();
  };
  const lines = [
    "I put forty people on that boat. Only their names came back.",
    "A forge gives iron in the Sun dynasty. Today we need just enough for a bell.",
    "The bell needs cold spring water. Build a cistern in Wildwood.",
    "Do you hear it? Follow that sound into the Inland sea.",
    "West, they plant orchards. East, they teach sailing. Only your first voyage sets the charter.",
    "Take the bell ashore. Give the pilots a sound to steer by.",
    "Turn back to the Sun dynasty. Find out if they made it.",
    "My brother has been here all along. Will you carry his charter to Pear Reach?",
  ];
  const labels = [
    "Speak to Sia",
    "Build Forge",
    "Build Cistern",
    "Board ferry",
    "Pear orchards",
    "Ring the bell",
    "Meet the pilots",
    "Enter Pear Reach",
  ];
  journal = () =>
    "<h3>The Last Ferry</h3><p>" +
    lines.slice(0, l.beat + 1).join("</p><p>") +
    "</p><p>Space sets the age and faces your destination. Hold W to walk. Use Q to visit the next era. Every era has its own project.</p>";
  return (v) => {
    actual = Math.round(v);
    const k = l.beat,
      q = beacon(),
      near = distance() <= 3.75,
      right = era() === actual;
    const growth = smooth(0, 1.3, elapsed - changed);
    forge.visible = k >= 2;
    forge.scale.y = k === 2 ? growth : 1;
    mill.rotation.z = time;
    cistern.visible = k >= 3;
    cistern.scale.y = k === 3 ? growth : 1;
    if (k >= 7) plant();
    school.scale.y = growth;
    const [hx, hz] = home();
    const u = k >= 6 ? 1 : k === 5 ? growth : 0;
    boat.visible = v > 2.5;
    boat.position.set(
      mix(2, hx * 0.72, u),
      lake.position.y + 0.12 + 0.11 * sin(time * 2),
      mix(1, hz + 2, u),
    );
    boat.rotation.z = 0.053 * sin(time * 1.42);
    lamp.rotation.y = time;
    captain.tick(time, false);
    captain.wave(time, true);
    const [x, z] = k < 5 ? docks[0] : home();
    lead.position.set(x + 1.45, height(x + 1.45, z), z);
    lead.rotation.y = Math.atan2(x + 1.45 - p.x, z - p.z);
    lead.tick(time, false);
    lead.wave(time, !near);
    sparks.forEach((m, i) => {
      m.visible = k >= 3;
      if (!m.visible) return;
      const a = i * 2.4 + time * 0.42,
        r = 2 + 0.92 * cos(i + time);
      m.position.set(
        boat.position.x + r * cos(a),
        boat.position.y + 1.45 + 0.86 * sin(time * 2 + i) + i * 0.042,
        boat.position.z + 1.7 * r * sin(a),
      );
    });
    gemLight.position.copy(q);
    gemLight.rotation.y = time;
    mark.enabled = gemLight.visible = !near;
    mark.el.textContent = place();
    other.hidden = k !== 4 || !near || !right;
    $("#chapter").textContent = "The Last Ferry";
    meter(k + 1 + " of 8");
    info(ages[actual] + "    " + headingTo(q));
    const verb = !right
      ? "Visit " + ages[era()]
      : !near
        ? "Face " + place()
        : labels[k];
    action(verb, () => next("Pear orchards"));
    goal(
      !right
        ? "Travel to " + ages[era()] + "."
        : !near
          ? "Reach " + place() + "."
          : k === 4
            ? "Choose a future for the pilots."
            : labels[k],
    );
    mentor(
      "Sia",
      lines[k],
      !right
        ? "Use Q to change eras or Space to set the clock."
        : !near
          ? "Press Space to face the light. Hold W to walk."
          : k === 4
            ? "Space for one extra grain. C for one extra sail."
            : "Press Space to continue.",
    );
  };
}

// Each crew chooses a trade independently of the province charter. Two commitments
// keep a workshop open even when the crown changes hands.
function missingImports(s, k, scarcity) {
  if (!s) return 0;
  const bonus =
    s.ending === "The two harbors"
      ? scarcity
      : s.ending === "A town without a king"
        ? 0
        : s.ending === "The open river"
          ? 3
          : -1;
  return (
    Number(k === bonus) +
    Math.floor(
      s.votes.filter((right, i) => (i + Number(right)) % 4 === k).length / 2,
    )
  );
}
function memorialFleet(s, ground, lake) {
  if (!s.votes.length) return;
  const lamps = s.votes.map((right, i) => {
    const g = group(scene, right ? 17 : -17, 0, 22 - 6 * i);
    const light = right ? 0x66f3ff : 0xffc962;
    const pieces = [],
      glass = [];
    for (let j = 0; j < 5; j++) {
      const y = 1 + j * 0.7;
      pieces.push([0, y - 0.31, 0, 1, 0.09, 1, 0x845339]);
      glass.push([0, y, 0, 0.66, 0.52, 0.66, light]);
    }
    for (let a of [-1, 1])
      for (let b of [-1, 1])
        pieces.push([0.36 * a, 2, 0.36 * b, 0.07, 4, 0.07, 0x743518]);
    finishSurface(batch(g, cube, pieces, false), "wood");
    batch(g, cube, glass, false, new T.MeshBasicMaterial());
    mesh(g, cone, 0x30505b, 0, 4.2, 0, 0.91, 0.72, 0.91);
    return g;
  });
  return () =>
    lamps.forEach(
      ({ position: v }) => (v.y = max(lake.position.y, ground(v.x, v.z))),
    );
}
function missingFleet(kingdom, ground, lake, ages) {
  const s = kingdom.manifest;
  const chapters = [
    [
      "The empty oars",
      "Sia cut the towline before the soldiers could follow. Her five rowers woke in four different centuries.",
      "Plant Sia’s seeds",
      "Reforge her chain",
      "Our first orchard grows over the prison gate.",
      "A blacksmith makes five keys. All five fit.",
    ],
    [
      "The lock maker",
      "Tam's last key still turns in the floodgate. His son has lived alone on the other side for sixty years.",
      "Open the cells",
      "Fill the wells",
      "The cells hold forty wet coats. The names in their collars are ours.",
      "The ink runs out of the ledger. A second list appears.",
    ],
    [
      "Children of salt",
      "Mei wrote the names on the inside of each bucket. She knew the king would burn the census.",
      "Keep the buckets",
      "Carry the list",
      "Every household draws its own name out of the well.",
      "Pilots pass the names downstream in waxed envelopes.",
    ],
    [
      "The false dawn",
      "Oru saw a lantern rise before sunrise. The king signalled his own ferry to turn back.",
      "Light the channel",
      "Feed the pilots",
      "No ship follows the royal lantern again.",
      "The crews can afford to strike. No ship takes the king across.",
    ],
    [
      "The dry orchard",
      "Ara trapped a year of rain in an apricot stone. The king wants her to put it back.",
      "Break the stone",
      "Build a press",
      "Seven hundred blossoms open at once.",
      "We stamp a map into every coin. The king can no longer hide the channel.",
    ],
    [
      "The copper diver",
      "An apprentice heard a voice inside a bell. The lost crew were hammering from below.",
      "Break the bell",
      "Raise the lock",
      "Forty little bells ring whenever an empty boat lands.",
      "Fresh water takes the shape of the street before it sank.",
    ],
    [
      "The paper court",
      "A judge sent his daughters upstream with the confession folded into the lining of a sail.",
      "Drown the seal",
      "Raise the sail",
      "No one can sign another sentence in the king’s name.",
      "Every boat in the harbor wears a copy of the confession.",
    ],
    [
      "The forty first name",
      "The captain signed the drowning order to save her daughter. It is your name at the bottom of the page.",
      "Keep the boats",
      "Give up the crown",
      "She teaches you to tie the rescue knot with one hand.",
      "Your mother plants her seal and waits for a tree.",
    ],
  ];
  const roster = [
    "Iri Fen Jun Pol Kai",
    "Tam Sol Ada Nio Rui",
    "Mei Tor Ines Ali Nim",
    "Oru Va Ben Isa Noor",
    "Ara Avi Teo Lin Koa",
    "Nil Una Po Rao Mera",
    "Fia Ren Paz Kit Jo",
    "Ami Iva Sen Lio Ma",
  ];
  const roles = ["Tender", "Diver", "Warden", "Singer", "Pilot"];
  const skills = [
    "Restores two hearts",
    "Widens rescues",
    "Repels a strike",
    "Quickens the chime",
    "Adds a berth",
  ];
  const crops = ["Grain", "Iron", "Water", "Sails"];
  const tint = [0xffba62, 0xf47653, 0x5cffd7, 0x8db9ff];
  const dock = V(),
    lamp = gem(scene, 0, 0, 0),
    bell = group(),
    skiff = rescueSkiff();
  const people = seq(5, (i) => riverPilot(i));
  const cones = seq(5, (i) => gem(scene, 0, 0, 0, tint[i % 4]));
  const shadows = seq(3, (i) => {
    const body = group();
    const shell = mesh(
      body,
      new T.OctahedronGeometry(1),
      0x302536,
      0,
      0,
      0,
      0.9,
      1.6,
      0.9,
    );
    const eye = mesh(body, round, 0xff330a, 0, 0, 0, 0.96, 0.35, 0.96, true);
    const wave = ring(body, 0, -1.3, 0, 1.9, 0xff693f);
    wave.rotation.x = PI / 2;
    return { body, shell, eye, wave, delay: i * 2 + 1 };
  });
  for (let i = 0; i < 3; i++)
    ring(bell, 0, 0, 0, 1 + i * 0.15, 0x99ffff).rotation.x = PI / 2;
  const lights = memorialFleet(s, ground, lake);
  let sites,
    crew,
    chapter,
    names,
    required,
    era,
    cool = 0,
    health = 4,
    flash = 0,
    ward = false;
  const floor = (x, z) => max(ground(x, z), lake.position.y - 0.28);
  const distance = (v) => Math.hypot(p.x - v.x, p.z - v.z);
  const held = (i) => s.party.includes(i);
  const has = (i) => held(i) || s.home.includes(i);
  const count = () => s.votes.length * 5 + s.home.length;
  // Each crew gets one turn of the water clock. A berth won while time
  // stands still survives expiry, but the next trip uses normal capacity.
  const stopped = () => s.still > 0;
  const full = () => s.party.length >= (has(4) ? 3 : 2) + Number(stopped());
  const voting = () => s.home.length === 5;
  const target = () => (s.aim === 5 ? dock : sites[s.aim]);
  const age = () => required[s.aim];
  const reach = () => (has(1) ? 6 : 4.6);
  const aligned = () => stopped() || era === age();
  const near = () => distance(target()) <= reach() && aligned();
  const dial = group();
  dial.name = "The borrowed hour";
  const ticks = seq(60, (i) => {
    const angle = tau * i / 60;
    return [1.72 * sin(angle), 1.72 * cos(angle), 0, 0.036,
      i % 5 ? 0.12 : 0.32, 0.08, i % 5 ? 0xe7b567 : 0xfff7dc, 0, 0, -angle];
  });
  batch(dial, cube, ticks, false, new T.MeshBasicMaterial());
  ring(dial, 0, 0, 0, 1.94, 0xffc578);
  ring(dial, 0, 0, 0, 1.47, 0xffe2ad);
  const hand = group(dial);
  box(hand, 0x9bfff8, 0, 0.56, 0, 0.064, 1.71, 0.064, true);
  const frost = ring(scene, 0, 0, 0, 1, 0x8bfff5);
  frost.rotation.x = PI / 2;
  const seals = shadows.map(({body}) => {
    const seal = ring(body, 0, 0, 0, 1.76, 0x7ef4ff);
    seal.rotation.x = PI / 2;
    return seal;
  });
  function borrow(recall) {
    if (film || voting() || s.hour || !s.party.length) return;
    if (recall) {
      s.hour = "Return";
      flash = 0.62;
      bell.position.copy(dock);
      bell.position.y += 1.5;
      p.x = dock.x;
      p.z = dock.z;
      slider.value = 333 * required[5];
      s.aim = 5;
      for (const w of shadows) {
        w.delay = 3;
        w.body.visible = false;
      }
      tell("The river runs backward. Land your crew with Space.");
    } else {
      s.hour = "Stillness";
      s.still = 8;
      if (s.aim === 5 && s.home.length + s.party.length < 5) autoAim();
      tell("All eras overlap for eight seconds. One extra seat is open.");
    }
    note(recall ? 12 : 32);
    checkpoint();
  }
  function face() {
    const t = target();
    yaw = Math.atan2(p.x - t.x, p.z - t.z);
    pitch = -0.1;
    pendingX = pendingY = 0;
  }
  function cycle() {
    if (film || voting() || full()) return;
    do s.aim = (s.aim + 1) % 6;
    while (has(s.aim) || (s.aim === 5 && !s.party.length));
    face();
    save();
  }
  function autoAim() {
    s.aim = 5;
    if (!full()) {
      let best = Infinity;
      sites.forEach((q, i) => {
        if (!has(i) && distance(q) < best) {
          best = distance(q);
          s.aim = i;
        }
      });
    }
    face();
    save();
  }
  function prepare() {
    crew = s.votes.length;
    chapter = chapters[crew];
    names = roster[crew].split(" ");
    const a = crew * 1.7;
    sites = seq(5, (i) =>
      V(21 * sin(a + (i * tau) / 5), 0, 21 * cos(a + (i * tau) / 5)),
    );
    dock.set(13 * sin(a + 0.6), 0, 13 * cos(a + 0.6));
    required = seq(
      6,
      (i) => (i + crew + (s.votes.filter(Boolean).length % 2)) % 4,
    );
    if (crew === 0) required[0] = 1;
    if (voting()) s.aim = 5;
    if (!s.pos) {
      p.x = dock.x;
      p.z = dock.z;
      slider.value = 333 * required[5];
    } else {
      p.x = s.pos[0];
      p.z = s.pos[1];
      slider.value = s.pos[2];
    }
    health = s.health ?? 4;
    ward = held(2) && !s.spent;
    face();
    if (!s.met) {
      s.met = true;
      save();
      shot(chapter[0], chapter[1], V(dock.x, 4, dock.z), 7, 8);
    }
  }
  function checkpoint() {
    s.pos = [p.x, p.z, +slider.value];
    s.health = health;
    save();
  }
  function leave() {
    s.active = false;
    checkpoint();
    start(0);
  }
  function choose(right) {
    if (!voting() || film) return;
    const line = chapter[right ? 5 : 4];
    s.votes.push(right);
    (s.hours ??= [])[crew] = s.hour || "Unspent";
    s.hour = null;
    s.still = 0;
    s.home = [];
    s.party = [];
    s.pos = null;
    s.spent = false;
    s.health = 4;
    s.aim = 0;
    s.met = false;
    if (s.votes.length === 8) {
      const n = s.votes.filter(Boolean).length;
      s.ending =
        n === 4
          ? "The two harbors"
          : n > 4
            ? "The open river"
            : "A town without a king";
      s.active = false;
    }
    save();
    start(0);
    skip();
    shot(
      s.ending || chapter[right ? 3 : 2],
      line +
        (s.ending
          ? " Forty people light their windows tonight."
          : " " + chapters[crew + 1][1]),
      V(0, 3, 0),
      9,
      6,
    );
  }
  function pulse() {
    if (cool > 0 || film) return;
    cool = has(3) ? 1.55 : 2.4;
    flash = 0.62;
    bell.position.copy(p);
    bell.position.y -= 1.25;
    for (const w of shadows) if (distance(w.body.position) < 9) w.delay = 3;
    note(29);
  }
  function use() {
    if (film) return;
    if (voting()) return choose(false);
    if (!near()) return pulse();
    if (s.aim === 5) {
      s.home.push(...s.party);
      s.party = [];
      health = 4;
      tell("Crew ashore. " + count() + " of 40 safe.");
    } else {
      const i = s.aim;
      s.party.push(i);
      if (i === 0) health = min(4, health + 2);
      if (i === 2) {
        ward = true;
        s.spent = false;
      }
      tell(!s.hour && !s.home.length && s.party.length === 1
        ? names[i] + " brings one hour. Stop time or rewind to the dock."
        : names[i] + "    " + skills[i]);
    }
    note(17);
    autoAim();
    checkpoint();
  }
  prepare();
  const change = tool("Next survivor", cycle);
  const dockNow = tool("Head home", () => {
    if (!film && s.party.length) {
      s.aim = 5;
      face();
      checkpoint();
    }
  });
  const freeze = tool("T   Stop time", () => borrow(false));
  const recall = tool("H   Recall crew", () => borrow(true));
  const other = tool(chapter[3], () => choose(true));
  tool("Return to charter", () => {
    if (!film) leave();
  });
  extraKey = (k) => {
    if (k === "KeyF") face();
    if (k === "KeyC") cycle();
    if (k === "KeyT") borrow(false);
    if (k === "KeyH") borrow(true);
    if (k === "KeyQ") nextRiverEra();
    if (k === "KeyE") pulse();
  };
  $("#keys").textContent =
    "WASD   Walk    Shift   Run    F   Face    C   Next survivor    Q   Change era    Space   Rescue or ring    E   Chime";
  journal = () =>
    "<h3>The Missing Forty</h3><p>" +
    chapter[1] +
    "</p><p>Walk within five metres and match the gold era. Press Space to rescue or land. Press C to choose who joins you. Carry two people or recruit the pilot for a third seat. Ring the chime with E when red shadows close in. Each landing heals you. A lost party returns to its original era.</p>" +
    "<h3>The borrowed hour</h3><p>Each crew carries one hour in a bottle. Rescue someone first. Press T to freeze shadows, reach across all eras and open an extra seat for eight seconds. Keep anyone you pick up before the clock restarts. Or press H to take everyone following you straight back to the dock. Press Space to land.</p><p>" +
    (s.hour ? "Hour spent on " + s.hour.toLowerCase() : "One hour remains") +
    "</p>" +
    names
      .map(
        (n, i) =>
          "<p>" +
          n +
          "    " +
          roles[i] +
          "    " +
          (s.home.includes(i)
            ? "Home"
            : held(i)
              ? "Following"
              : ages[required[i]]) +
          "    " +
          skills[i] +
          "</p>",
      )
      .join("") +
    "<p>Each pair of matching promises adds one supply to every River Crown province.</p>" +
    s.votes.map((r, i) => {
      const memory = s.hours?.[i];
      return "<p>" + chapters[i][r ? 5 : 4] + (memory ? "    " + memory : "") + "</p>";
    }).join("") +
    "<p>Most gold promises bring one extra grain. Most blue promises bring one extra sail. A tie delivers the supply threatened by each local crisis.</p><p>Blue promises    " +
    s.votes.filter(Boolean).length +
    "    Gold promises    " +
    s.votes.filter((v) => !v).length +
    "</p><p>Lost passages    " +
    s.losses +
    "</p>";
  return (v, a, dt) => {
    era = Math.round(v);
    lights?.();
    dock.y = floor(dock.x, dock.z);
    if (stopped()) {
      s.still = max(0, s.still - dt);
      if (!stopped()) {
        if (full()) {
          s.aim = 5;
          face();
        }
        checkpoint();
        tell("Time moves again. Watch for shadows.");
      }
    }
    dial.visible = !s.hour || stopped();
    dial.position.copy(dock);
    dial.position.y += 5.4;
    dial.rotation.y = Math.atan2(p.x - dock.x, p.z - dock.z);
    hand.rotation.z = stopped() ? tau * s.still / 8 : -time * 0.6;
    frost.visible = stopped() || (s.hour === "Return" && s.party.length > 0);
    if (frost.visible) {
      frost.position.copy(dock);
      if (stopped()) frost.position.set(p.x, floor(p.x,p.z), p.z);
      frost.position.y += 0.38 + 0.2 * sin(time * 6);
      frost.scale.setScalar(stopped() ? 2 + 6 * s.still / 8 : reach());
    }
    skiff.position.copy(dock);
    skiff.position.y += 0.26 + 0.08 * sin(time * 2);
    skiff.rotation.z = 0.08 * sin(time);
    sites.forEach((q, i) => {
      q.y = floor(q.x, q.z);
      const actor = people[i],
        j = s.party.indexOf(i);
      actor.visible = !s.home.includes(i) && (j >= 0 || stopped() || era === required[i]);
      if (j >= 0) {
        const side = (j - 1) * 0.95;
        actor.position.set(
          p.x + sin(yaw) * 2 + cos(yaw) * side,
          0,
          p.z + cos(yaw) * 2 - sin(yaw) * side,
        );
        actor.position.y = floor(actor.position.x, actor.position.z);
        actor.rotation.y = yaw;
      } else {
        actor.position.copy(q);
        actor.rotation.y = Math.atan2(q.x - p.x, q.z - p.z);
      }
      if (actor.visible) {
        actor.tick(time, j >= 0);
        actor.wave(time, j < 0);
      }
      cones[i].visible = !has(i) && s.aim !== i;
      cones[i].position.copy(q);
      cones[i].position.y += 2.7;
      cones[i].scale.setScalar(0.48);
    });
    const q = target();
    lamp.position.copy(q);
    lamp.position.y += 3.1 + 0.15 * sin(time * 4);
    lamp.rotation.y = time;
    cool = max(0, cool - dt);
    flash = max(0, flash - dt);
    bell.visible = flash > 0;
    bell.scale.setScalar(1 + 8 * (1 - flash / 0.62));
    shadows.forEach((w, i) => {
      seals[i].visible = stopped();
      if (stopped() && s.party.length) {
        if (w.body.visible)
          w.body.position.y = floor(w.body.position.x, w.body.position.z) + 1.4;
        return;
      }
      const enemy = w.body;
      if (!s.party.length || i > Math.floor(crew / 3)) {
        enemy.visible = false;
        w.delay = 1.2 + i;
        return;
      }
      if (w.delay > 0) {
        w.delay -= dt;
        enemy.visible = false;
        if (w.delay <= 0)
          enemy.position.set(
            p.x + 10 * sin(time + i),
            p.y,
            p.z + 10 * cos(time + i),
          );
        return;
      }
      enemy.visible = true;
      const gap = distance(enemy.position),
        u = min(
          1,
          (dt * (2.75 + crew * 0.24 + s.party.length * 0.4)) / max(0.01, gap),
        );
      enemy.position.x = mix(enemy.position.x, p.x, u);
      enemy.position.z = mix(enemy.position.z, p.z, u);
      enemy.position.y =
        floor(enemy.position.x, enemy.position.z) +
        1.4 +
        0.24 * sin(5 * time + i);
      w.shell.rotation.y = time * 2;
      w.wave.scale.setScalar(0.8 + 0.18 * sin(time * 7));
      if (gap < 1.75 && !film) {
        w.delay = 3;
        if (ward) {
          ward = false;
          s.spent = true;
          checkpoint();
          return tell("The warden breaks the shadow.");
        }
        if (--health > 0) {
          checkpoint();
          return tell("Ring with E when a shadow approaches.");
        }
        s.party = [];
        s.losses++;
        health = 4;
        p.x = dock.x;
        p.z = dock.z;
        slider.value = required[5] * 333;
        autoAim();
        checkpoint();
        tell("The crew scattered. Everyone ashore is safe.");
      }
    });
    const threat = shadows.some(
      (w) => w.body.visible && distance(w.body.position) < 8,
    );
    freeze.hidden = recall.hidden = !!s.hour || !s.party.length;
    change.hidden = full() || voting();
    other.hidden = !voting();
    dockNow.hidden = !s.party.length || s.aim === 5;
    other.textContent = chapter[3] + "    Blue    " + crops[(crew + 1) % 4];
    scene.userData.recommendedEra = voting() || stopped() ? null : age();
    $("#chapter").textContent = chapter[0] + "    Crew " + (crew + 1) + " of 8";
    action(
      voting()
        ? chapter[2] + "    Gold    " + crops[crew % 4]
        : near()
          ? s.aim === 5
            ? "Land crew"
            : "Rescue " + names[s.aim]
          : cool > 0
            ? "Chime cooling"
            : "Ring chime",
      use,
    );
    goal(
      voting()
        ? "Gold favors grain. Blue favors sails. A tie relieves each province’s shortage."
        : threat && !stopped()
          ? "A shadow is closing. Press E to drive it off."
          : (s.aim === 5
              ? "Lead the crew home"
              : "Find " + names[s.aim] + ". " + skills[s.aim]) +
            ". " +
            (!aligned()
              ? "Change to " + ages[age()] + " with Q."
              : "Press F to face the beacon."),
    );
    meter(
      count() +
        " of 40 safe    " +
        s.party.length +
        " following    " +
        health +
        " hearts",
    );
    info(
      voting()
        ? chapter[1]
        : headingTo(q) +
            "    " +
            (stopped() ? "All eras    " + s.still.toFixed(1) + " s" : ages[age()]) +
            "    " +
            (cool > 0 ? cool.toFixed(1) + " s" : "Chime ready"),
    );
  };
}
