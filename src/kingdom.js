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
  const s = (book.kingdom ??= {
    year: 0,
    province: 0,
    states: {},
    votes: [],
    history: [],
    best: 0,
  });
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
  const current = () => max(0, 3 - Math.floor(rivals() / 2) + min(3, b.loss));
  const imports = () =>
    [
      foodAid(),
      Math.floor(rivals() / 2),
      foodAid(),
      Math.floor(rivals() / 2),
    ].map((v, k) => v + (k === scarcity && b.caches.length === 3 ? 2 : 0));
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
  let soaked = 0,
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
  const cycle = tool("Next era", () => {
    slider.value = 333 * ((era + 1) % 4);
  });
  const recommend = tool("Find work", () => {
    advise();
    guide();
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
    if (b.hunt) {
      if (k === "KeyF") guide();
      return;
    }
    if (k === "KeyF") guide();
    if (k === "KeyQ" && open()) cycle.onclick();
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
  const speaker = ranger(true);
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
  const traders = seq(3, (j) => ranger(j === 0));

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
    "</p><p>Space faces the next site and sets the age. Hold W to walk there. Space again builds. Drag the clock or press Q to choose a different project. Use the local build button for a custom plan.</p><p>Each site holds one project. Every project gives two units. Matching the land adds one. Neighbors on the same bank and directly across the water supply bonuses. Grain boosts iron, iron boosts water, water boosts sails and sails boost grain.</p><p>Replacing a project costs a family its home. Crowded ferries lose strength faster in the current. Plan before rebuilding. Redraw only when out of land. " +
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
      npc.visible = b.lots.slice(i, i + 4).some((k) => k >= 0) && v > 0.64;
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
    const fields = b.lots.filter((k) => k === 0).length;
    grove.scale.y *= 0.65 + 0.17 * fields;
    if (b.orders)
      city.scale.y *= 0.23 + 0.075 * b.lots.filter((k) => k >= 0).length;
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
      breath = clamp(
        breath + dt * (danger ? -(0.45 + 0.12 * current()) : 0.48),
      );
      if (!breath) {
        const i = b.last ?? 0;
        p.x = coord[i][0];
        p.z = coord[i][1];
        breath = 1;
        tell("The current returned you to the last quay.");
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
    sealClock.visible = !!b.hunt && era === project;
    if (b.hunt) {
      sealClock.position.copy(q);
      sealClock.position.y += 1.56;
      sealClock.quaternion.copy(cam.quaternion);
      orbit.rotation.z = time * (1.5 + b.caches.length * 0.49);
      pulse = Math.atan2(sin(orbit.rotation.z), cos(orbit.rotation.z));
      hand.scale.setScalar(aligned() ? 0.21 : 0.14);
      marker.enabled = golden.visible = !here;
      alt.hidden =
        cycle.hidden =
        reset.hidden =
        recommend.hidden =
        preview.hidden =
        advance.hidden =
          true;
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
    cycle.hidden = !open() || ready;
    recommend.hidden = !open() || ready;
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
              ". Avoid orange currents."
            : ready
              ? "Return to Hearth in the Sun dynasty."
              : here
                ? "Found " +
                  works[project] +
                  " here or choose a different project."
                : "Press Space to face " +
                  places[target] +
                  ". Walk with W. Build with Space.",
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
