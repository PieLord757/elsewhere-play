// One keeper, one construction trade and one tradition per island.
// Each flight has a score written in six motifs. Later verses combine them.
// G gold, D drift, S surge, B chime, F fragile, R rolling shutters.
function tideSaga(pos, brother, face) {
  if (learning) return paperFleet(pos, brother, face);
  if (frontierRequested) return seaOfNames(pos, brother, face);
  const mailGift = book.letters?.bond;
  const letters = tool("The Sea of Names", () => requestFrontier(true));
  const paperGift = book.origin?.choice;

  const cast = [
    [
      1,
      "Neri",
      "Orchard",
      0xffcb66,
      "The mill turns backwards. Every turn gives me another minute with my mother.",
      [
        [
          "The first seed",
          "GGG",
          "Follow the grain upwind. The gulls have taken our last harvest.",
        ],
        [
          "A borrowed spring",
          "DGFDG",
          "My mother put her wedding band on a swallow. Catch the flock gently.",
        ],
        [
          "Husk dolls",
          "BGSSDFB",
          "I made a doll for every child here. Ring the mill bells and wake them.",
        ],
        [
          "A year in a day",
          "SRDFBGFDR",
          "Mother wrote a date inside the ring. It is tomorrow. I have to let her go.",
        ],
      ],
      "Plant the ring",
      "Keep her minute",
      "A sapling bends above the names of every child.",
      "Neri wears the ring. The mill turns once a year.",
    ],
    [
      2,
      "Ash",
      "Kiln",
      0xff8360,
      "When the village burned I saved the pottery. I should have gone back for the potter.",
      [
        [
          "A hot trail",
          "GSGS",
          "Outrun the sparks. Find the clay he used before the fire.",
        ],
        [
          "The blue furnace",
          "SGRSG",
          "His glaze still burns blue. Race the shutters before the fire gets away.",
        ],
        [
          "Bone china",
          "FDFFRBF",
          "Hold the cups steady. Each holds one day of his life.",
        ],
        [
          "The potter",
          "BSDBSRFBS",
          "He survived. He sent the whole village a cup. There is no cup for me.",
        ],
      ],
      "Make him a cup",
      "Return the clay",
      "Two handprints cool on the same handle.",
      "The kiln belongs to no one. The children use it to bake bread.",
    ],
    [
      3,
      "Lale",
      "Garden",
      0xe7abff,
      "The bees know the way to the living. Do they know the way back?",
      [
        ["Honey map", "DGDG", "Track the blue bees into the mist."],
        [
          "The lavender thief",
          "RDSDD",
          "The hive has split. Follow the new queen.",
        ],
        [
          "Wax cylinders",
          "BDFBDBF",
          "You can hear my father on the wax if you sing the old bee song.",
        ],
        [
          "Swarm season",
          "FDRDSBDDF",
          "The queen found a way through. She can take our message or bring the lost home.",
        ],
      ],
      "Send the song",
      "Call them back",
      "A child hums along on the far bank.",
      "The first return flight carries a beekeeper with my eyes.",
    ],
    [
      4,
      "Uma",
      "Library",
      0x9ce7ff,
      "I charted the stars so the boats could come home. Then I watched a star fall into the bay.",
      [
        [
          "A broken compass",
          "GBGB",
          "Play the notes of the compass. North should answer.",
        ],
        [
          "The counterfeit sky",
          "DBRSB",
          "Someone moved the constellations. Only the bells are true.",
        ],
        [
          "The seventh moon",
          "SSDRBBS",
          "A false moon is leading the boats onto the shoals.",
        ],
        [
          "Light keeper",
          "RBGDSRBBF",
          "A star is a lamp held by someone on the other side. I know who held ours.",
        ],
      ],
      "Extinguish it",
      "Take the watch",
      "The boats steer by one another now.",
      "Uma lights the first star that belongs to this shore.",
    ],
    [
      6,
      "Toma",
      "Forge",
      0x94ffe8,
      "I built the sky railway. I can name every person it left behind.",
      [
        [
          "Old iron",
          "GRGR",
          "Fly between the closing bars to collect the missing rivets.",
        ],
        [
          "The night shift",
          "SRFRS",
          "One crew is still on the mountain. Their shift began before you were born.",
        ],
        [
          "Ghost bridge",
          "RBDSRDF",
          "Break the signal chain and the crew can finally clock out.",
        ],
        [
          "The last spike",
          "BRRSFSDBR",
          "The builders want me to pull up the tracks. The passengers are still coming.",
        ],
      ],
      "Build a bridge",
      "Mend the line",
      "The mountain has a footpath now. The first walker is a child.",
      "The railway opens without a timetable. The builders choose their hours.",
    ],
    [
      7,
      "Sen",
      "Infirmary",
      0xffefcb,
      "I promised your brother I would tell you the truth. I did not promise when.",
      [
        [
          "Empty beds",
          "FGFG",
          "Carry the fever lamps to the empty ward without shaking them.",
        ],
        [
          "Two pulses",
          "BDFBF",
          "Listen to those heartbeats. You used to sleep beside the louder one.",
        ],
        [
          "A second skin",
          "FBRFDSF",
          "Your brother gave his crossing to you. You came back wearing his shadow.",
        ],
        [
          "The donor",
          "RFSDBFRBS",
          "He lives in the voices you brought back. I can give him a name or a body.",
        ],
      ],
      "Give him a name",
      "Give him a body",
      "Every child in the ward calls the coast guard Ivo.",
      "A young man sits up and asks why no one has opened the window.",
    ],
    [
      5,
      "Ivo",
      "Union",
      0xffbd54,
      "Six lights came on when I closed my eyes. Was that you?",
      [
        [
          "Crossing day",
          "GSDRFBDSFRBS",
          "Fly through the memories of everyone we saved. We get one chance to choose a shore.",
        ],
      ],
      "Go home together",
      "Stay as keepers",
      "Ivo runs up the stairs two at a time. I recognize him before I see his face.",
      "At dawn we trade places. Ivo lights the lanterns and I bring the boats in.",
    ],
  ];
  const state = (book.tides ??= {
    chapters: [0, 0, 0, 0, 0, 0, 0],
    choices: [],
    buildings: [0, 0, 0, 0, 0, 0],
    selected: 0,
    amber: 0,
    flights: 0,
    close: 0,
    best: {},
    rank: 0,
    at: 0,
  });
  const home = pos(0),
    rand = seeded(77140);
  const polarities = () =>
    state.choices.slice(0, 6).filter((n) => n === 0).length;
  const ranks = [
    "Mail flight",
    "Night crossing",
    "Storm patrol",
    "Eclipse run",
  ];
  const reports = [
    [
      "The first post",
      "A child at the mill has sent a letter to every survivor of the fire. Do not let the rain wash out the ink.",
    ],
    [
      "A kiln at sea",
      "Hot tiles for Lale’s winter hive. If they cool, the first frost will take the queen.",
    ],
    [
      "The bee atlas",
      "The hive drew a map of a constellation in the wax. Deliver it before the stars move.",
    ],
    [
      "Track inspection",
      "A signal above West Crag is pointing the wrong way. Take Uma’s lens to the engineers.",
    ],
    [
      "Ward nine",
      "The railway workers built a cradle for the clinic. Ride the headwind to Sen.",
    ],
    [
      "The crossing",
      "Sen has written down every name Ivo forgot. Meet him at the northern gate.",
    ],
    [
      "Fresh bread",
      "Ivo wants to taste the bread from the mill. He says it was the last thing he remembers.",
    ],
  ];
  state.seals ??= Array(7).fill(0);
  state.chain ??= 0;
  const complete = () =>
    state.choices.slice(0, 6).filter((n) => n != null).length;
  const canVisit = (i) => i < 6 || complete() === 6;
  const sanctuary = group(scene);
  const keepers = cast.map(([island, name, trade, color], i) => {
    const at = pos(island),
      host = i === 6 ? brother : ranger(true);
    host.position.copy(at);
    const lamp = group(scene, at.x, at.y + 5, at.z);
    const gem = mesh(lamp, round, color, 0, 0, 0, 0.43, 1, 0.43, true);
    for (let n = 0; n < 2; n++)
      ring(lamp, 0, 0, 0, 1.3 + n * 0.35, color).rotation.y = n * 1.57;
    const mark = tag(host, name, () => talk(i), 3, 75);
    const buildings = [];
    if (i < 6) {
      const a = ((i + 1) * tau) / 7;
      const x = sin(a) * 22,
        z = -cos(a) * 22;
      const base = group(sanctuary, x, coastGround(x, z), z);
      base.rotation.y = -a;
      const walls = [],
        tiles = [],
        lamps = [];
      for (let level = 0; level < 3; level++) {
        const block = group(base, 0, level * 4, 0),
          s = 1 - level * 0.13;
        block.scale.set(s, 1, s);
        buildings.push(block);
        walls.length = tiles.length = lamps.length = 0;
        for (const side of [-1, 1]) {
          for (const j of [-1, 1]) {
            walls.push([2.2 * side, 2, 2.2 * j, 0.32, 4, 0.32, 0x792f20]);
            lamps.push([2.2 * side, 2.6, 2.55 * j, 0.47, 1, 0.42, color]);
          }
          for (let n = 0; n < 10; n++) {
            tiles.push([
              0,
              4 + n * 0.09,
              side * (3 - n * 0.3),
              6.7 - n * 0.1,
              0.21,
              0.4,
              n % 3 ? 0x133951 : 0x396275,
              side * 0.29,
            ]);
            walls.push([
              (n - 4.5) * 0.48,
              0.57,
              side * 2.15,
              0.07,
              1.28,
              0.1,
              0xb2844a,
            ]);
          }
        }
        walls.push(
          [0, 0.1, 0, 5.6, 0.32, 5.6, 0xa96738],
          [0, 1.4, 0, 3.3, 2.6, 3.3, 0x73462a],
        );
        for (let n = 0; n < 11; n++)
          lamps.push([(n - 5) * 0.26, 2.2, 1.7, 0.17, 1, 0.14, color]);
        batch(block, cube, walls);
        batch(block, cube, tiles, false);
        batch(block, cube, lamps, false, new T.MeshBasicMaterial());
      }
    }
    return { host, at, lamp, gem, mark, buildings };
  });
  let clock = 0,
    choice = null,
    riding = false,
    flying = false,
    change,
    near = false;
  let objective = keepers[state.selected].at;
  const gate = group(),
    hoop = ring(gate, 0, 0, 0, 8);
  // The faint outline previews the line after this turn. A stream of
  // moving beads reveals its direction even when flying against the sky.
  const preview = group();
  const hint = ring(preview, 0, 0, 0, 6.9);
  hint.material = new T.MeshBasicMaterial({
    color: 0xffd588,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
  });
  const ribbon = batch(
    scene,
    round,
    seq(26, () => [0, 0, 0, 0.16, 0.16, 0.16, 0xffdd8b]),
    false,
    new T.MeshBasicMaterial({ color: C(0xffeaa7).multiplyScalar(3) }),
  );
  ribbon.frustumCulled = false;
  const guideVec = V();

  const spokes = group(gate),
    bars = [],
    bits = [];
  for (let j = 0; j < 60; j++) {
    const a = (j * tau) / 60;
    bits.push([
      sin(a) * 8.6,
      cos(a) * 8.6,
      0,
      0.72,
      j % 5 ? 0.42 : 1.6,
      0.52,
      j % 5 ? 0x814829 : 0xffda7d,
      0,
      0,
      -a,
    ]);
  }
  batch(spokes, cube, bits, false);
  const shutters = group(gate);
  for (let j = 0; j < 2; j++) {
    const bar = box(shutters, 0xff5733, 0, 0, 0, 15, 0.36, 0.48, true);
    bars.push(bar);
  }
  const chime = mesh(gate, cone, 0xffc656, 0, 0, 0, 1.2, 2.3, 1.2, true);
  const laneLight = ring(gate, 0, 0, 0, 6.35, 0xffe3a2);
  const wake = group(),
    dust = [];
  for (let j = 0; j < 120; j++) {
    const a = j * 2.4,
      s = rand(0.31) + 0.08,
      d = rand(4) + 1;
    dust.push([d * cos(a), d * sin(a), rand(6) - 3, s, s * 2, s, 0xffdc75, a]);
  }
  batch(wake, cube, dust, false, new T.MeshBasicMaterial());
  const companion = group();
  const wings = [-1, 1].map((side) =>
    mesh(companion, round, 0xffdd73, side * 0.92, 0, 0, 1.1, 0.1, 0.43, true),
  );
  mesh(companion, round, 0x3c2244, 0, 0, 0, 0.38, 0.32, 0.87);
  const guide = tag(gate, "Passage", () => face(objective), 10, 95);
  const names = {
    G: "Gold",
    D: "Swallow",
    B: "Chime",
    R: "Shutters",
    F: "Glass",
    S: "Surge",
  };
  const colors = {
    G: 0xffd677,
    D: 0x72edff,
    B: 0xf7f590,
    R: 0xfe7354,
    F: 0xbc9eff,
    S: 0x42ffd0,
  };
  const rules = {
    G: "Fly through the gold ring",
    D: "Catch the moving blue ring",
    S: "Hold Shift and W through green",
    B: "Press C nearby when the bell glows",
    R: "Cross when the shutters open",
    F: "Glide through violet without Shift",
  };
  const flight = () => state.run;
  const town = () => cast[state.selected];
  const verse = () => town()[5][state.chapters[state.selected]];
  const busy = () =>
    windward.live()
      ? windward.waiting()
      : strait.active()
        ? strait.waiting()
        : !!choice;
  const center = V(),
    prior = V(),
    crossing = V();
  let point,
    signal,
    repair = 0,
    spark = 0;
  function makePath(index, score, seed) {
    const coords = seeded(seed),
      [island] = cast[index],
      origin = pos(island);
    const start = coords(tau),
      radius = island === 5 ? 31 : 55;
    return [...score].map((kind, n) => {
      const a = start + n * 1.45 + coords(0.5),
        r = radius + coords(24);
      let x = clamp(origin.x + r * cos(a), -257, 257),
        z = clamp(origin.z + r * sin(a), -257, 257);
      // Keep flights clear of the railway supports. High tracks cross above them.
      if (x > 10 && x < 40) x = x > 25 ? 44 : 5;
      const y = max(
        coastGround(x, z) + 16,
        53 + coords(18) + sin(n * 1.75) * 11,
      );
      return { kind, x, y, z, phase: coords(tau) };
    });
  }
  function select(i) {
    if (!canVisit(i) || riding || film || flight()) return;
    state.selected = i;
    objective = keepers[i].at;
    save();
    face(objective);
  }
  function next() {
    if (riding || flight() || film) return;
    const last = state.selected;
    let i = (last + 1) % (canVisit(6) ? 7 : 6);
    select(i);
    tell(town()[1] + " at " + shores[town()[0]][4]);
  }
  function begin() {
    const i = state.selected,
      v = verse(),
      repeat = !v;
    const seed =
      1049 +
      i * 171 +
      state.chapters[i] * 607 +
      (repeat ? state.flights * 97 : 0);
    const choose = seeded(seed);
    const score = v
      ? v[1]
      : seq(8 + state.rank * 2, () => "DSFRBG"[Math.floor(choose(6))]).join("");
    const title = v ? v[0] : reports[i][0] + "    " + ranks[state.rank];
    state.run = {
      seed,
      title,
      path: makePath(i, score, seed),
      leg: 0,
      cover:
        Number(state.wind?.end === "Refuge") +
        Number(paperGift === "Harbor watch") +
        Number(mailGift === "Watch"),
      combo: 0,
      misses: 0,
      bonus: 0,
      time: 0,
      repeat,
    };
    if (repeat) {
      const run = state.run;
      run.partner = (i + 1) % 7;
      run.grade = state.rank;
      // Supply runs use the destination island's local wind and flight pattern.
      const tail = makePath(run.partner, score, seed + 112);
      run.path = run.path
        .slice(0, score.length / 2)
        .concat(tail.slice(score.length / 2));
      run.path.splice(Math.floor(score.length / 2), 0, {
        kind: "B",
        x: tail[0].x,
        y: 87,
        z: tail[0].z,
        phase: 0,
      });
      run.target = score.length * 5 + 22 + polarities() * 2;
      run.cover += complete() - polarities();
    }
    state.at = town()[0];
    save();
    choice = null;
    setPoint();
    face(objective);
    shot(
      title,
      v ? v[2] : reports[i][1],
      keepers[i].at.clone().add(V(0, 4, 0)),
      6,
      6,
    );
  }
  function arrive() {
    const i = state.selected,
      run = flight(),
      best = state.best[run.title];
    let reward =
      3 +
      (paperGift === "Sky post" ? 2 : 0) +
      (mailGift === "Post" ? 2 : 0) +
      (state.wind?.end === "Voyage" ? 3 : 0) +
      min(3, state.strait.embers) +
      run.bonus +
      state.buildings[1] +
      (run.misses === 0 ? 2 : 0) +
      (run.repeat ? state.rank * 2 : 0);
    const seconds = Math.round(run.time * 10) / 10;
    if (!best || seconds < best) state.best[run.title] = seconds;
    let seal = false;
    if (run.repeat) {
      seal = seconds <= run.target && run.misses === 0;
      if (seal) {
        state.seals[i] |= 1 << run.grade;
        state.chain++;
        reward += 4 + min(9, state.chain);
      } else state.chain = 0;
    }

    state.amber += reward;
    state.flights++;
    if (!run.repeat) state.chapters[i]++;
    state.at = cast[run.partner ?? i][0];
    if (run.repeat && canVisit(run.partner)) state.selected = run.partner;
    delete state.run;
    setPoint();
    save();
    if (!run.repeat && !verse()) {
      choice = "ending";
      save();
      return;
    }
    shot(
      run.title,
      seconds +
        " seconds. Earned " +
        reward +
        " amber. " +
        (run.repeat
          ? seal
            ? "Clean delivery. Your dispatch seal is in the journal."
            : "Deliver without damage in " + run.target + " seconds for a seal."
          : verse()[2]),
      keepers[run.partner ?? i].at.clone().add(V(0, 2, 0)),
      6,
    );
  }
  function talk(i) {
    if (
      film ||
      choice ||
      riding ||
      (flight()?.partner ?? state.selected) !== i ||
      p.distanceTo(keepers[i].at) > 15
    )
      return;
    if (flight()) {
      if (flight().leg === flight().path.length) arrive();
      return;
    }
    if (!verse() && state.choices[i] == null) {
      choice = "ending";
      return;
    }
    if (!state.chapters[i] && !state.met?.includes(i)) {
      (state.met ??= []).push(i);
      save();
      shot(town()[1], town()[4], keepers[i].at.clone().add(V(0, 1.8, 0)), 5);
      return;
    }
    begin();
  }
  function decide(side) {
    if (choice !== "ending" || film) return;
    const i = state.selected,
      keeper = town();
    state.choices[i] = side;
    choice = null;
    if (i === 6) state.ending = side === 0 ? "home" : "keepers";
    let line = keeper[8 + side];
    if (i === 6) {
      const voices = state.choices.slice(0, 6).filter((v) => v === 1).length;
      line +=
        " " +
        (voices >= 4
          ? "The families you called back sing us ashore."
          : "A chorus answers from the far bank.");
    }
    if (i !== 6)
      select(
        complete() === 6
          ? 6
          : state.chapters.findIndex((v, n) => v < 4 && n !== 6),
      );
    save();
    shot(keeper[6 + side], line, keepers[i].at.clone().add(V(0, 3, 0)), 7);
  }
  function setPoint() {
    const run = flight();
    point = run?.path[run.leg];
    const next = run?.path[run.leg + 1];
    preview.visible = ribbon.visible = !!next;
    if (!point) {
      objective = keepers[run?.partner ?? state.selected].at;
      return;
    }
    center.set(point.x, point.y, point.z);
    gate.name = "tidePassage";
    gate.position.copy(center);
    const previous = run.path[run.leg - 1] || keepers[state.selected].at;
    gate.lookAt(previous.x, previous.y, previous.z);
    // Give steering assist the actual moving center every frame.
    objective = gate.position;
    hoop.material.color.copy(C(colors[point.kind])).multiplyScalar(2.2);
    if (next) {
      preview.position.set(next.x, next.y, next.z);
      preview.lookAt(center);
      hint.material.color.set(colors[next.kind]);
    }
    guide.el.textContent = names[point.kind];
  }
  hoop.material = hoop.material.clone();
  const upgrades = [
    "Wider gates",
    "Extra amber",
    "Slower swallows",
    "Longer chimes",
    "Safer shutters",
    "Stronger glass",
  ];
  let plan = 0;
  const cost = () => [4, 9, 16][state.buildings[plan]];
  function build() {
    if (!cost() || film || riding || choice || flight()) return;
    if (state.amber < cost()) return tell("Fly a route to earn more amber.");
    state.amber -= cost();
    state.buildings[plan]++;
    save();
    note(24);
    const house = keepers[plan].buildings[state.buildings[plan] - 1];
    house.visible = true;
    tell(cast[plan][2] + "    " + upgrades[plan]);
    if (p.distanceTo(home) < 60)
      shot(cast[plan][2], upgrades[plan], house.getWorldPosition(V()), 4);
  }
  function damage(text) {
    const run = flight();
    if (!run || repair > 0) return;
    if (run.cover > 0) {
      run.cover--;
      repair = 0.6;
      tell("A keeper protected the cargo.");
      save();
      return;
    }
    run.misses++;
    run.combo = 0;
    repair = 1.2;
    tell(text);
    note(-12);
    if (run.misses % 3 === 0) {
      run.leg = max(0, run.leg - 1);
      setPoint();
      tell("A thread broke. Recover the last light.");
    }
    save();
  }
  function pass(distance) {
    const run = flight();
    if (!run || !point) return;
    const graze = distance > 5.1 * gate.scale.x && point.kind !== "B";
    if (graze) {
      state.close++;
      run.bonus += 2;
    }
    run.combo++;
    if (run.combo % 4 === 0) run.bonus++;
    wake.position.copy(objective);
    spark = 1;
    note(5 + run.combo * 2);
    run.leg++;
    tell(
      graze
        ? "Wingtip pass    Two amber"
        : run.leg === run.path.length
          ? "Bring the light to " + cast[run.partner ?? state.selected][1]
          : "Chain    " + run.combo,
    );
    repair = 0;
    setPoint();
    save();
  }
  function sound() {
    if (!point || point.kind !== "B" || !near || film || riding || !flying)
      return;
    if (signal) pass(0);
    else damage("Wait for the white pulse.");
  }
  const chimeButton = tool("Chime", sound);
  const dial = tool("Next keeper", next);
  const retry = tool("Leave flight", () => {
    if (!flight() || film || choice) return;
    choice = "retreat";
  });
  const retryYes = tool("Leave this route", () => {
    if (choice !== "retreat") return;
    delete state.run;
    choice = null;
    setPoint();
    save();
    face(objective);
  });
  const no = tool("Keep flying", () => {
    if (choice === "retreat") choice = null;
  });
  const rank = tool("Choose difficulty", () => {
    state.rank = (state.rank + 1) % 4;
    save();
  });
  const trades = tool("Sanctuary", () => {
    plan = (plan + 1) % 6;
  });
  const pay = tool("Build", build);
  const yes = tool("First", () => decide(0));
  const other = tool("Second", () => decide(1));
  const old = extraKey;
  extraKey = (k) => {
    if (windward.live() && k === "KeyQ") return windward.trace();
    if (windward.live() && k === "KeyC") return windward.cycle();
    if (k === "KeyC") strait.active() ? strait.sing() : sound();
    else old?.(k);
  };
  $("#keys").textContent += "    C   Chime when the bell is white";
  journal = () => {
    let s =
      "<h3>The Lantern Union</h3><p>Choose a keeper. Press Space to open your wings, F to track, W to fly. Talk nearby with Space. Fly a clean line for two bonus amber. Skim a rim for two more. After three errors, recover the last light. Return to the keeper after each route.</p><p>Green needs Shift. Violet breaks under a surge. Catch blue lights on the move. Wait outside red shutters until they open. Hover by a bell and press C in the white pulse.</p><p>Choose a sanctuary trade and spend amber between flights. Your upgrades rise on the landing island. Four flights per keeper unlock a final decision. Revisit each for fresh scored routes. Your last choice opens a path to Ivo. Follow the bright ring first. A faint ring shows the turn after it.</p>";
    if (mailGift)
      s +=
        "<h3>The Sea of Names</h3><p>" +
        (mailGift === "Watch"
          ? "Ivo shields one mistake each flight."
          : "Ivo adds two amber per delivery.") +
        "</p>";
    if (paperGift === "Harbor watch")
      s +=
        "<h3>The Paper Fleet</h3><p>Mara guards the coast. Her boat absorbs the first mistake on each flight.</p>";
    if (paperGift === "Sky post")
      s +=
        "<h3>The Paper Fleet</h3><p>Mara runs the sky post. Each delivery earns two extra amber.</p>";
    cast.forEach(([island, name, trade, , line, story], i) => {
      const n = state.chapters[i],
        side = state.choices[i];
      s +=
        "<h3>" +
        name +
        "    " +
        n +
        " of " +
        story.length +
        "</h3><p>" +
        shores[island][4] +
        ". " +
        (side != null
          ? cast[i][8 + side]
          : !canVisit(i)
            ? "Waiting for the six lights."
            : story[n]?.[2] || "A decision awaits.") +
        "</p>";
      if (i < 6)
        s +=
          "<p>" +
          trade +
          "    " +
          state.buildings[i] +
          " of 3    " +
          upgrades[i] +
          "</p>";
    });
    s +=
      "<h3>Dispatch seals</h3><p>Revisit a keeper after their story to carry cargo to another island. Choose a difficulty before launch. For a seal, deliver on time with no damage. A clean streak earns more amber. The first answer for each keeper adds two seconds to the route. The second absorbs one hit.</p>";
    cast.forEach((k, i) => {
      if (state.choices[i] != null)
        s +=
          "<p>" +
          reports[i][0] +
          "    " +
          (ranks.filter((_, r) => state.seals[i] & (1 << r)).join(", ") ||
            "No seals") +
          "</p>";
    });
    return (
      s +
      windward.log() +
      strait.log() +
      "<h3>Flight book</h3><p>" +
      state.flights +
      " deliveries. " +
      state.close +
      " wingtip passes. " +
      state.amber +
      " amber.</p>" +
      Object.entries(state.best)
        .map(([key, value]) => "<p>" + key + "    " + value + " s</p>")
        .join("")
    );
  };
  const footprint = V(),
    nearest = V();
  const followers = seq(14, (j) => {
    const body = group();
    mesh(body, round, 0xffc773, 0, 0, 0, 0.23, 0.41, 0.23, true);
    mesh(body, cone, 0x7d493c, 0, 0.4, 0, 0.34, 0.2, 0.34);
    return body;
  });
  function motion(dt) {
    clock += dt;
    repair = max(0, repair - dt);
    spark = max(0, spark - dt * 1.6);
    wake.visible = spark > 0;
    wake.scale.setScalar(0.2 + (1 - spark) * 3.6);
    wake.rotation.y = 4 * spark;
    const run = flight(),
      i = state.selected;
    keepers.forEach(({ host, lamp, gem, mark, at, buildings }, k) => {
      host.rotation.y = Math.atan2(at.x - p.x, at.z - p.z);
      host.tick(clock + k, false);
      host.wave(clock + k, k === (run?.partner ?? i) && !point);
      buildings.forEach((b, j) => (b.visible = j < state.buildings[k]));
      lamp.visible = k === (run?.partner ?? i) && !point;
      lamp.rotation.y = clock;
      gem.position.y = 0.65 * sin(clock * 2);
      mark.enabled =
        !choice &&
        !riding &&
        k === (run?.partner ?? i) &&
        !point &&
        at.distanceTo(p) < 15;
    });
    gate.visible = guide.enabled = !!point;
    companion.visible = !!run;
    companion.position
      .copy(p)
      .add(V(sin(clock * 1.4) * 2, 3 + 0.6 * sin(3 * clock), 1.8 * cos(clock)));
    wings.forEach(
      (wing, n) => (wing.rotation.z = (n ? 1 : -1) * sin(clock * 9) * 0.65),
    );
    followers.forEach((lantern, j) => {
      lantern.visible = j < complete() * 2 + (state.ending ? 2 : 0);
      if (lantern.visible) {
        const a = j * 2.4 + clock * 0.21;
        lantern.position.set(
          home.x + sin(a) * 18,
          home.y + 8 + j * 1.2 + sin(clock + j),
          home.z + cos(a) * 18,
        );
      }
    });
    if (!point) return;
    const { kind, phase } = point;
    const u = clock + phase;
    gate.position.copy(center);
    if (kind === "D") {
      const v = u * (0.73 - 0.1 * state.buildings[2]);
      gate.position.x += sin(v) * 10;
      gate.position.y += cos(2 * v) * 3;
    }
    if (ribbon.visible) {
      const raw = ribbon.instanceMatrix.array;
      for (let j = 0; j < 26; j++) {
        const t = ((j / 26 + clock * 0.15) % 1) * 0.79 + 0.1;
        guideVec.lerpVectors(gate.position, preview.position, t);
        raw[j * 16 + 12] = guideVec.x;
        raw[j * 16 + 13] =
          guideVec.y + sin(t * PI) * (3 + sin(j * 2.4 + clock * 4));
        raw[j * 16 + 14] = guideVec.z;
      }
      ribbon.instanceMatrix.needsUpdate = true;
    }
    spokes.rotation.z = u * 0.39;
    chime.visible = kind === "B";
    shutters.visible = kind === "R";
    const opening = 0.5 + 0.5 * sin(u * 2.8);
    signal =
      kind === "R"
        ? opening > 0.49 - 0.07 * state.buildings[4]
        : opening > 0.58 - 0.08 * state.buildings[3];
    bars.forEach(
      (b, q) => (b.position.y = (q ? 1 : -1) * (0.22 + 6.8 * opening)),
    );
    chime.rotation.z = 0.53 * cos(u * 2.8);
    laneLight.visible = !["B", "R"].includes(kind) || signal;
    laneLight.scale.setScalar(1 + 0.07 * sin(clock * 4));
    gate.scale.setScalar(1 + state.buildings[0] * 0.07);
  }
  const regularTools = [
    chimeButton,
    dial,
    retry,
    retryYes,
    no,
    rank,
    trades,
    pay,
    yes,
    other,
  ];
  const strait = mourningStrait(state, face, () => {
    setPoint();
    face(objective);
  });
  function hideRoute() {
    regularTools.forEach((b) => (b.hidden = true));
    for (const k of keepers) {
      k.lamp.visible = false;
      k.mark.enabled = false;
    }
    gate.visible =
      guide.enabled =
      companion.visible =
      preview.visible =
      ribbon.visible =
        false;
  }
  const windward = windArchive(state, face, () => face(objective));
  if (state.at) p.copy(pos(state.at));
  if (windward.live()) windward.restore();
  if (!verse() && state.choices[state.selected] == null && !flight())
    choice = "ending";
  setPoint();
  prior.copy(p);
  let filmTime = 0;
  skyMotion = () => {
    if (film) {
      const dt = clamp(film.t - filmTime, 0, 0.08);
      motion(dt);
      if (strait.active()) {
        hideRoute();
        strait.animate(dt);
      }
      filmTime = film.t;
    }
  };
  let autoLaunch = directBoss && !strait.active();
  function tick(dt, ride, fly, changeWings) {
    letters.hidden = !!flight() || strait.active() || !!choice;
    if (autoLaunch) {
      autoLaunch = false;
      if (!fly && !ride) {
        changeWings();
        fly = true;
      }
    }
    riding = ride;
    flying = fly;
    change = changeWings;
    filmTime = 0;
    motion(dt);
    windward.show(!ride && !choice && !flight() && !strait.active());
    if (windward.live()) {
      hideRoute();
      letters.hidden = strait.start.hidden = true;
      prior.copy(p);
      return windward.tick(dt, ride, fly, changeWings);
    }
    if (strait.active()) {
      hideRoute();
      prior.copy(p);
      return strait.tick(dt, ride, fly, changeWings);
    }
    preview.visible = ribbon.visible = !!flight()?.path[flight().leg + 1];
    const run = flight(),
      i = state.selected;
    const dim =
      state.ending === "home"
        ? 0.06
        : state.ending === "keepers"
          ? 0.7
          : 0.22 + 0.06 * complete();
    sky.material.uniforms.night.value = dim;
    sun.intensity = 3.1 - dim;
    let distance = p.distanceTo(objective);
    near = distance < 14;
    if (run && !choice) {
      run.time += dt;
      if (point && fly && !ride && repair <= 0) {
        // Closest approach on the swept flight segment, including a long frame.
        crossing.subVectors(p, prior);
        const length = crossing.lengthSq();
        footprint.subVectors(objective, prior);
        const t = length ? clamp(footprint.dot(crossing) / length) : 0;
        const d = nearest
          .copy(prior)
          .addScaledVector(crossing, t)
          .distanceTo(objective);
        const fast = !!(keys.ShiftLeft || keys.ShiftRight);
        const kind = point.kind;
        if (kind !== "B" && d < 8 * gate.scale.x) {
          if (kind === "R" && !signal)
            damage("Shutters closed. Ease off W until they open.");
          else if (kind === "S" && (!fast || sqrt(length) < dt * 22)) {
            if (fast && length > 0) tell("Back up and surge through green.");
          } else if (
            kind === "F" &&
            fast &&
            sqrt(length) > dt * (23 + state.buildings[5] * 5)
          )
            damage("The glass cracked. Release Shift.");
          else {
            // The first contact lies on a sphere. Score the projected tangent
            // instead, otherwise a straight pass always earns the rim bonus.
            const aim = length ? max(0, footprint.dot(crossing) / length) : 0;
            const gap = length
              ? nearest
                  .copy(prior)
                  .addScaledVector(crossing, aim)
                  .distanceTo(objective)
              : 0;
            pass(gap);
          }
        }
      }
    }
    prior.copy(p);
    distance = p.distanceTo(objective);
    const receiver = run?.partner ?? i;
    const contact = !point && distance < 15;
    const ready = contact && !riding && !choice;
    action(
      choice
        ? ""
        : riding
          ? "Jump off"
          : ready
            ? run
              ? "Deliver light"
              : !verse() && state.choices[i] == null
                ? "Decide"
                : !state.met?.includes(i)
                  ? "Hear " + town()[1]
                  : verse()?.[0] || "Start patrol"
            : fly
              ? "Fold wings"
              : "Spread wings",
      choice ? null : ready ? () => talk(receiver) : change,
    );
    const menu = !!run || !!choice || riding;
    chimeButton.hidden =
      !point || point.kind !== "B" || riding || !near || !!choice;
    dial.hidden = trades.hidden = pay.hidden = menu;
    retry.hidden = !run || !!choice || riding;
    rank.hidden = menu || !!verse() || state.choices[i] == null;
    rank.textContent = "Route    " + ranks[state.rank];
    trades.textContent = cast[plan][2] + "    " + state.buildings[plan];
    pay.textContent = cost() ? "Build for " + cost() + " amber" : "Complete";
    pay.hidden = menu || !cost();
    yes.hidden = other.hidden = choice !== "ending";
    no.hidden = retryYes.hidden = choice !== "retreat";
    yes.textContent = town()[6];
    other.textContent = town()[7];
    $("#chapter").textContent = run?.title || "The Lantern Union";
    const dir = headingTo(objective);
    meter(
      run
        ? "Light " +
            min(run.leg + 1, run.path.length) +
            " of " +
            run.path.length +
            "    Chain " +
            run.combo
        : complete() + " of 6 keepers    " + state.amber + " amber",
    );
    goal(
      riding
        ? "Jump off to resume the flight."
        : choice === "ending"
          ? i === 6
            ? "Which shore gets to keep us?"
            : "Choose more delivery time or cargo protection for " +
              town()[1] +
              "."
          : choice
            ? "Leave the route and lose this delivery?"
            : point
              ? fly
                ? rules[point.kind] +
                  (point.kind === "R"
                    ? signal
                      ? "    Open"
                      : "    Closed"
                    : point.kind === "B"
                      ? signal
                        ? "    Ring now"
                        : "    Wait"
                      : "")
                : "Spread your wings and press F."
              : contact
                ? run
                  ? "Deliver the light to " + cast[receiver][1] + "."
                  : !verse() && state.choices[i] != null
                    ? "Start a dispatch or select another keeper."
                    : "Press Space to speak with " + cast[receiver][1] + "."
                : run
                  ? "Bring the light to " + cast[receiver][1] + "."
                  : "Find " +
                    town()[1] +
                    " at " +
                    shores[town()[0]][4] +
                    ". " +
                    (fly ? "Press F and hold W." : "Space to fly. F to aim."),
    );
    info(
      choice
        ? ""
        : dir +
            (run
              ? "    " +
                Math.floor(run.time) +
                (run.repeat ? " of " + run.target : "") +
                " s"
              : choice
                ? ""
                : "    " + upgrades[plan]),
    );
    return objective;
  }
  if (directBoss && !strait.active()) {
    p.set(-83, 49, -132);
    prior.copy(p);
    strait.start.onclick();
    face(V(-106, 62, -28));
  }
  return { tick, choosing: busy };
}

// The sky serpent follows a continuous folding path. Every vertebra samples
// the same path a little farther back, so all targets move with the creature.
function straitBeast() {
  const root = group(),
    skin = 0x0d4259,
    belly = 0x4fc6ce,
    brass = 0xc19148,
    ice = 0xb0ffff;
  const ribs = seq(37, () => group(root));
  const head = ribs[0];
  const hide = new T.MeshStandardMaterial({
    color: skin,
    roughness: 0.28,
    metalness: 0.47,
  });
  const scales = new T.MeshStandardMaterial({
    color: 0x206881,
    roughness: 0.33,
    metalness: 0.58,
  });
  const lens = new T.MeshBasicMaterial({ color: C(ice).multiplyScalar(3) });
  const shell = new T.SphereGeometry(1, 20, 14);
  mesh(head, shell, hide, 0, 0, 0, 5.3, 4.6, 6.4);
  mesh(head, shell, scales, 0, -0.8, 4.6, 3.6, 3.05, 4.7);
  const jaw = group(head, 0, -2.3, 0.6);
  mesh(jaw, shell, belly, 0, -0.28, 3.7, 3.95, 1.52, 5.2);
  // Split horns, streamers and both pairs of flukes.
  const flukes = [],
    rays = [];
  for (const side of [-1, 1]) {
    mesh(head, round, brass, side * 3.62, 0.96, 3.4, 1.32, 1.71, 1.96);
    mesh(head, round, lens, side * 4.16, 0.89, 4.03, 0.83, 1.06, 1.31);
    mesh(head, round, skin, side * 4.72, 0.8, 4.45, 0.38, 0.88, 0.42);
    for (let i = 0; i < 3; i++) {
      const h = mesh(
        head,
        cone,
        i === 2 ? ice : brass,
        side * (2.4 + i),
        4 + i * 1.57,
        -i * 2,
        1.38 - i * 0.31,
        6 - i,
        1.52 - i * 0.35,
      );
      h.rotation.set(-0.72, 0, -side * (0.42 + i * 0.12));
    }
    for (let i = 0; i < 7; i++) {
      mesh(
        head,
        cone,
        0xf6edce,
        side * 2.5,
        -2.3,
        2.5 + 0.83 * i,
        0.24,
        1.22,
        0.31,
      ).rotation.z = PI;
    }
    for (const j of [3, 7, 34]) {
      const fin = group(ribs[j], side * (j === 34 ? 0.2 : 2), 0, 0);
      flukes.push({ fin, side, j });
      const blades = [],
        veins = [];
      for (let k = 0; k < 17; k++) {
        const span = (j === 3 ? 21 : j === 34 ? 13 : 9) * (1 - (0.41 * k) / 17);
        const z = -k * 0.47;
        blades.push([
          side * span * 0.53,
          0,
          z,
          span * 0.62,
          0.35,
          1.19,
          k % 3 === 0 ? 0xe7a763 : 0x2f8f97,
          0,
          0.52 * side,
          0,
        ]);
        veins.push([
          side * span * 0.89,
          0,
          z - span * 0.24,
          span * 0.24,
          0.14,
          0.19,
          0x94f4ff,
          0,
          0.51 * side,
          0,
        ]);
      }
      batch(fin, round, blades, false);
      batch(fin, round, veins, false, lens);
    }
    for (let k = 0; k < 3; k++) {
      const line = new T.BufferGeometry(),
        attr = new T.BufferAttribute(new Float32Array(29 * 3), 3);
      line.setAttribute("position", attr);
      const strand = new T.Line(
        line,
        new T.LineBasicMaterial({ color: k ? 0xffc672 : ice }),
      );
      strand.frustumCulled = false;
      head.add(strand);
      rays.push({ attr, side, k });
    }
  }
  const plates = [],
    crest = [],
    lit = [],
    pearls = [];
  for (let j = 1; j < 37; j++) {
    const s = 4.55 * Math.pow(1 - j / 38, 0.76);
    plates.push([j, 0, 0, 0, s, s * 0.86, 3.65]);
    for (const side of [-1, 1]) {
      crest.push([j, s * side * 0.67, 0, 0, s * 0.36, s * 0.79, 2.8]);
      lit.push([j, s * side * 0.89, -s * 0.19, 0, 0.26, s * 0.18, 2.75]);
    }
    pearls.push([j, 0, s * 0.94, -0.7, s * 0.31, s * 1.14, 1.2]);
  }
  const layers = [
    [plates, shell, hide],
    [crest, round, scales],
    [lit, round, lens],
    [
      pearls,
      cone,
      new T.MeshStandardMaterial({
        color: brass,
        metalness: 0.61,
        roughness: 0.32,
      }),
    ],
  ].map(([data, geo, mat]) => {
    const inst = new T.InstancedMesh(geo, mat, data.length);
    inst.frustumCulled = false;
    root.add(inst);
    const parts = data.map(([j, x, y, z, w, h, d]) => {
      const matrix = new T.Matrix4().makeScale(w, h, d);
      if (data === pearls)
        matrix.premultiply(new T.Matrix4().makeRotationX(-0.62));
      return { j, matrix: matrix.setPosition(x, y, z) };
    });
    return { inst, parts };
  });
  const matrix = new T.Matrix4(),
    ahead = V();
  function drift(v, a, level) {
    v.set(
      -89 + 78 * sin(a),
      60 + 11 * sin(a * 2.0) + 4 * sin(a * 4.0) + level * 2,
      -89 + 67 * cos(a) + 15 * sin(a * 2),
    );
  }
  function fly(t, level) {
    const a = t * (0.132 + level * 0.021);
    for (let j = 0; j < ribs.length; j++) {
      const rib = ribs[j],
        u = a - j * 0.042;
      drift(rib.position, u, level);
      drift(ahead, u + 0.007, level);
      rib.lookAt(ahead);
      rib.rotateZ(0.27 * cos(u * 2));
      rib.updateMatrix();
    }
    layers.forEach(({ inst, parts }) => {
      parts.forEach(({ j, matrix: local }, i) =>
        inst.setMatrixAt(i, matrix.multiplyMatrices(ribs[j].matrix, local)),
      );
      inst.instanceMatrix.needsUpdate = true;
    });
    for (const { fin, j, side } of flukes)
      fin.rotation.z = side * (0.23 + 0.43 * sin(t * 2.1 - j * 0.18));
    jaw.rotation.x = 0.24 + 0.22 * sin(3 * t);
    for (const { attr, side, k } of rays) {
      for (let j = 0; j < 29; j++)
        attr.setXYZ(
          j,
          side * (2.9 + 0.48 * j + sin(j * 0.35 + 2 * t + k) * j * 0.14),
          -0.4 + j * 0.22 * sin(t * 1.7 - j * 0.28 + k),
          7 - j * 0.63,
        );
      attr.needsUpdate = true;
    }
  }
  return { root, ribs, fly };
}
function mourningStrait(state, face, restore) {
  const record = (state.strait ??= { wins: 0, bonds: 0, embers: 0 });
  const verses = [
    [
      "The empty bridle",
      "A serpent came to the pier wearing Ivo’s bell. Its reins were cut. Its mouth was sewn shut.",
      "She sings the name of the coast before it sank.",
    ],
    [
      "The keeper of teeth",
      "Scars on her jaw spell out a railway contract. Somebody used this creature to haul the dead.",
      "The chains come away. She shakes a hundred passenger tickets into the surf.",
    ],
    [
      "A cloud of daughters",
      "Her hatchlings followed the bell. The storm will scatter them unless we can calm her heart.",
      "A shoal of small lights gathers in the wake. The crossing belongs to them again.",
    ],
  ];
  let monster,
    elapsed = 0,
    stormTimer = 0,
    wasFlying = false,
    boost = false,
    echoUntil = 0;
  const halo = group(),
    shackle = ring(halo, 0, 0, 0, 7, 0x7bf8ff),
    glow = ring(halo, 0, 0, 0, 6.4, 0xffe7a0);
  const heart = mesh(halo, round, 0xffeba2, 0, 0, 0, 1.1, 1.6, 1.1, true);
  const storm = group(),
    hoops = [];
  for (let j = 0; j < 3; j++) {
    const hoop = ring(storm, 0, 0, 0, 14, 0xff4631);
    hoop.rotation.y = (j * PI) / 3;
    hoops.push(hoop);
  }
  const bolts = [];
  for (let j = 0; j < 36; j++)
    bolts.push([
      14 * cos(j * 0.7),
      0,
      14 * sin(j * 0.7),
      0.24,
      25,
      0.23,
      0xff8368,
      0,
      j * 0.7,
      0.14 * sin(j),
    ]);
  const flash = batch(storm, cube, bolts, false, new T.MeshBasicMaterial());
  const active = () => record.fight;
  const level = () => min(5, record.wins);
  const title = () => verses[min(2, record.wins)][0];
  const life = () => 4 + min(2, record.bonds);
  const amount = (n) =>
    [2 + min(3, level()), 2 + min(3, level()), 3 + min(2, level())][n];
  const waiting = () => active() && (active().lost || active().phase === 3);
  const label = tag(halo, "Catch ribbon", () => face(halo.position), 8, 400);
  function visibility() {
    const f = active();
    label.enabled = halo.visible = !!f && !waiting();
    if (monster) monster.root.visible = !!f;
    storm.visible = false;
    start.hidden = !!f;
    leave.hidden = !f;
    again.hidden = !f?.lost;
    answer.hidden = !f || f.phase === 0 || !!waiting();
    share.hidden = release.hidden = f?.phase !== 3;
  }
  function begin() {
    if (film) return;
    record.fight = { phase: 0, hit: 0, hp: life(), time: 0 };
    elapsed = 0;
    stormTimer = 5;
    echoUntil = 0;
    visibility();
    animate(0);
    face(halo.position);
    save();
    const focus = monster.ribs[4].position;
    shot(title(), verses[min(2, record.wins)][1], focus, 7, 17);
    film.rail = [V(-61, 80, 44), V(-29, 71, 8), focus];
    film.secondLine =
      "Follow the ribbons at her tail. Surge through them before the storm closes.";
    film.serpentIntro = true;
  }
  function quit() {
    if (film) return;
    delete record.fight;
    visibility();
    save();
    restore();
  }
  function resolve(bond) {
    if (active()?.phase !== 3 || film) return;
    const pay = 10 + level() * 4;
    state.amber += pay;
    record.wins++;
    if (bond) record.bonds++;
    else record.embers++;
    const where = monster.ribs[0].position.clone();
    quit();
    shot(
      bond ? "An open saddle" : "The first free crossing",
      verses[min(2, record.wins - 1)][2] +
        " You earned " +
        pay +
        " amber. " +
        (bond
          ? "She will shelter you in the next storm."
          : "Her sparks now guide your deliveries."),
      where,
      7,
      14,
    );
  }
  const start = tool("Challenge the sky serpent", begin);
  const leave = tool("Return to coast", quit);
  const again = tool("Retry serpent", begin);
  const answer = tool("Chime", sing);
  const share = tool("Shelter the serpent", () => resolve(true));
  const release = tool("Release the serpent", () => resolve(false));
  const canSing = () =>
    elapsed >= echoUntil &&
    (active()?.phase === 1
      ? sin(elapsed * 2.35) > 0.08
      : cos(elapsed * 2.9) > 0.21);
  function hurt(text) {
    const f = active();
    if (!f || waiting()) return;
    f.hp--;
    note(-12);
    tell(text);
    if (f.hp <= 0) {
      f.lost = true;
      visibility();
      shot(
        "Caught in the squall",
        "The sea gives you back. Her bell is still calling.",
        halo.position,
        4,
        6,
      );
    }
    save();
  }
  function sing() {
    const f = active();
    if (!f || film || waiting() || !wasFlying || !f.phase) return;
    if (p.distanceTo(halo.position) > 16)
      return tell("Fly closer to the light.");
    if (elapsed < echoUntil) return tell("Listen for the next beat.");
    if (!canSing()) return hurt("Out of tune. Wait for white.");
    if (f.phase === 2 && boost) return tell("Release Shift. Let her hear you.");
    echoUntil = elapsed + 1.18;
    progress();
  }
  function progress() {
    const f = active();
    if (!f) return;
    note(12 + f.hit * 2);
    f.hit++;
    if (f.hit >= amount(f.phase)) {
      f.hit = 0;
      f.phase++;
      stormTimer = 5;
      const where = monster.ribs[0].position;
      shot(
        ["", "The iron collar", "A borrowed heartbeat", "The storm opens"][
          f.phase
        ],
        [
          "",
          "A bell hangs from each wing. Answer when the golden circle turns white.",
          "Match her pulse. Fly close without surging and chime on the white beat.",
          "She lowers her head. Give her a place in the sanctuary or let her choose the sky.",
        ][f.phase],
        where,
        5,
        10,
      );
      visibility();
    }
    f.time = elapsed;
    save();
  }
  function animate(dt) {
    const f = active();
    if (!f) return;
    monster ??= straitBeast();
    monster.root.visible = true;
    elapsed += dt;
    monster.fly(elapsed, level());
    const target =
      monster.ribs[f.phase === 0 ? 32 - f.hit * 6 : f.phase === 1 ? 3 : 0];
    halo.position.copy(target.position);
    if (f.phase === 1)
      halo.position.add(
        V(f.hit % 2 === 0 ? -13 : 13, 0, -3).applyQuaternion(target.quaternion),
      );
    halo.position.y += f.phase === 0 ? 4 : 7;
    if (f.phase === 2) halo.position.z += 6;
    halo.lookAt(cam.position);
    glow.visible = canSing() || !f.phase;
    heart.visible = glow.visible;
    glow.scale.setScalar(0.9 + 0.1 * sin(elapsed * 6));
    shackle.rotation.z = elapsed;
  }
  visibility();
  if (active()) {
    elapsed = active().time;
    stormTimer = 4;
    animate(0);
  }
  function tick(dt, riding, flying, change) {
    const f = active();
    if (film?.serpentIntro && film.t === 0) {
      film.pos.copy(cam.position);
      film.q.copy(cam.quaternion);
      film.up.copy(cam.up);
    }
    animate(dt);
    wasFlying = flying && !riding;
    boost = !!(keys.ShiftLeft || keys.ShiftRight);
    const d = p.distanceTo(halo.position);
    if (!waiting() && !film) {
      stormTimer -= dt;
      const windup = 1.85 - level() * 0.12;
      if (stormTimer <= windup && !storm.visible) {
        storm.position.copy(p);
        storm.visible = true;
      }
      if (stormTimer <= 0) {
        if (p.distanceTo(storm.position) < 14)
          hurt("Storm hit. Surge out of the red sphere.");
        stormTimer = 4.8 - 0.39 * level();
        storm.visible = false;
      }
      flash.visible = stormTimer < 0.3;
      storm.rotation.y = elapsed * 0.6;
      if (
        !waiting() &&
        f.phase === 0 &&
        d < 12 &&
        wasFlying &&
        boost &&
        inputs().lengthSq() > 0.3
      )
        progress();
    }
    const stage = f.phase;
    const danger = storm.visible && p.distanceTo(storm.position) < 14;
    const ready = canSing() && d < 16 && wasFlying && !(stage === 2 && boost);
    const text =
      stage === 0
        ? "Catch the tail. Hold Shift and W."
        : stage === 1
          ? "Chase the wing bells."
          : "Stay close and release Shift.";
    label.el.textContent =
      stage === 0 ? "Catch ribbon" : ready ? "Chime now" : "Follow bell";
    answer.textContent = ready ? "Chime now" : "Chime";
    action(
      waiting()
        ? ""
        : riding
          ? "Jump off"
          : flying
            ? "Fold wings"
            : "Spread wings",
      waiting() ? null : change,
    );
    $("#chapter").textContent = title();
    goal(
      f.lost
        ? "The serpent slipped away. Retry or return to shore."
        : stage === 3
          ? "What should become of the sky serpent?"
          : danger
            ? "Storm closing. Move out of the red sphere."
            : !wasFlying
              ? "Spread your wings and press F."
              : ready && stage
                ? "Press C now."
                : text + (stage ? " Press C on white." : ""),
    );
    info(
      waiting()
        ? ""
        : headingTo(halo.position) + "    " + Math.round(d) + " m to light",
    );
    meter(
      waiting()
        ? ""
        : "Spirit " +
            f.hp +
            "    " +
            ["Ribbons", "Bells", "Heart"][stage] +
            " " +
            f.hit +
            " of " +
            amount(stage),
    );
    sky.material.uniforms.night.value = 0.53 + stage * 0.1;
    sun.intensity = 1.9;
    if (!waiting())
      bossPulse(
        "Sky serpent",
        1 - (stage + f.hit / amount(stage)) / 3,
        danger ? 1 : storm.visible ? 0.55 : 0.07,
      );
    return halo.position;
  }
  return {
    active,
    waiting,
    animate,
    tick,
    sing,
    start,
    log: () =>
      "<h3>The Mourning Strait</h3><p>Challenge the sky serpent to pause your current route. Space opens your wings. Track with F and hold W. Surge through her tail ribbons with Shift. Approach her bells and press C when white. Release Shift to match her heart. Escape red storms before they close.</p><p>Victories    " +
      record.wins +
      ". Shelter grants up to two extra spirit. Release grants up to three extra amber per delivery. Wins strengthen the next storm.</p>",
  };
}

// A child's folded note becomes a lamp, a lifeboat and eventually a fleet.
function paperFleet(pos, brother, face) {
  const state = (book.paperFleet ??= { step: 0 });
  const pier = V(0, coastGround(0, -14), -14);
  brother.position.copy(pier);
  const child = ranger(true);
  child.scale.multiplyScalar(0.72);
  const receiver = ranger(true);
  const rescue = V(32, 41, -155);
  const points = [pier, V(0, 29, -58), V(-9, 50, -106), rescue, rescue];
  const guard = "Harbor watch",
    post = "Sky post";
  function route(choice) {
    const home = pos(choice === guard ? 1 : 2);
    receiver.position.copy(home);
    points[5] = choice === guard ? V(-24, 63, -173) : V(109, 66, -160);
    points[6] = home;
  }
  route(state.choice);
  const aimAt = V().copy(points[state.step]);
  if (state.checkpoint) p.fromArray(state.checkpoint);
  face(aimAt);
  $("#chapter").textContent = "The Paper Fleet";
  const white = 0xfff8dc,
    gold = 0xffbc47,
    jade = 0x65ffbf,
    violet = 0xcf8fff;
  const paper = new T.BufferGeometry();
  const faces = [];
  for (const s of [-1, 1]) {
    const left = [-2.7, 0.95, s * 0.86],
      right = [2.7, 0.95, s * 0.86],
      a = [-1.5, 0, 0],
      b = [1.5, 0, 0];
    faces.push(
      ...left,
      ...right,
      ...b,
      ...left,
      ...a,
      ...b,
      ...a,
      ...b,
      0,
      2,
      s * 0.1,
    );
  }
  paper.setAttribute("position", new T.Float32BufferAttribute(faces, 3));
  paper.computeVertexNormals();
  const paperMat = new T.MeshStandardMaterial({
    color: 0xffcb78,
    emissive: 0x633612,
    side: T.DoubleSide,
  });
  function boat(size) {
    const root = group();
    root.scale.setScalar(size);
    mesh(root, paper, paperMat, 0, 0, 0, 1, 1, 1);
    for (const side of [-1, 1]) {
      mesh(root, cube, 0xf36235, 0, 0.96, side * 0.85, 5.4, 0.075, 0.08, true);
      mesh(root, round, gold, 2.42 * side, 1.19, 0, 0.11, 0.25, 0.11, true);
    }
    return root;
  }
  const noteBoat = boat(0.22),
    ark = boat(1.65);
  const wake = seq(11, (i) => boat(0.18 + 0.055 * (i % 4)));
  const arch = group(),
    loop = ring(arch, 0, 0, 0, 7, gold);
  loop.material = new T.MeshBasicMaterial({ color: gold });
  const sparks = seq(22, (i) => {
    const a = (i * tau) / 22;
    return mesh(
      arch,
      round,
      white,
      7 * sin(a),
      7 * cos(a),
      0,
      0.14,
      0.14,
      0.14,
      true,
    );
  });
  let t = 0,
    ready = false,
    airborne = false,
    ended = false;
  const waiting = () => state.step === 4 || ended;
  const holding = () => keys.ShiftLeft || keys.ShiftRight;
  const close = () =>
    p.distanceTo(aimAt) < (state.step === 0 ? 4.5 : state.step === 6 ? 14 : 10);
  function next() {
    state.step++;
    state.checkpoint = p.toArray();
    aimAt.copy(points[state.step]);
    face(aimAt);
    save();
    note(7 + state.step * 2);
  }
  function visit() {
    if (film || !close()) return;
    if (state.step === 0) {
      next();
      shot(
        "A cry in the folds",
        "Ivo turns the boat over. A small hand has written HELP inside the sail.",
        pier.clone().add(V(0, 1.45, 0)),
        6,
        4,
      );
      film.rail = [V(-2, 14, -7), V(1, 11, -11), noteBoat.position];
      film.secondLine =
        "The boat points into the storm. Take my wings. Find whoever wrote this.";
    } else if (state.step === 6 && !ended) {
      ended = true;
      finishLesson(
        "The Paper Fleet",
        state.choice === guard
          ? "Mara anchors her fleet by the windmill. Her watch absorbs one mistake on every flight."
          : "Mara opens a post office in the kiln. Her letters earn you two extra amber on every delivery.",
        state.choice,
      );
    }
  }
  function answer() {
    if (film || state.step !== 3 || !airborne || !close()) return;
    if (!ready) return tell("Wait for the white light. You can try again.");
    next();
    shot(
      "Mara",
      "I wrote on every boat. I thought the ink had washed away.",
      rescue.clone().add(V(0, 2, 0)),
      7,
      6,
    );
    film.rail = [V(19, 48, -141), V(32, 45, -148), child.position];
    film.secondLine =
      "I can watch for missing boats or carry letters to families. Where do we go?";
  }
  function decide(choice) {
    if (film || state.step !== 4) return;
    state.choice = choice;
    route(choice);
    next();
  }
  const watch = tool("Guard the harbor", () => decide(guard));
  const mail = tool("Carry letters", () => decide(post));
  const chime = tool("Chime", answer);
  const old = extraKey;
  extraKey = (k) => (k === "KeyC" ? answer() : old?.(k));
  journal = () =>
    "<h3>The Paper Fleet</h3><p>Walk to Ivo. Ask him about the boat. Open your wings with Space. Press F to track a target and hold W to fly. Hold Shift for green rings. Release Shift for violet rings. Hover near the lost child and press C when her signal turns white. Each crossing saves your progress.</p>";
  function animate(dt) {
    t += dt;
    const n = state.step;
    sky.material.uniforms.night.value =
      0.26 + 0.25 * smooth(0, 3, n) - 0.29 * smooth(4, 6, n);
    noteBoat.position.copy(pier);
    noteBoat.position.y += 1.75 + 0.14 * sin(t * 2);
    noteBoat.position.z += 1.25;
    noteBoat.rotation.z = 0.13 * sin(t * 3);
    brother.tick(t, false);
    brother.wave(t, n === 0);
    brother.rotation.y = Math.atan2(p.x - pier.x, p.z - pier.z);
    receiver.visible = n >= 5;
    receiver.tick(t, false);
    receiver.wave(t, true);
    receiver.rotation.y = Math.atan2(
      p.x - receiver.position.x,
      p.z - receiver.position.z,
    );
    if (n < 5) ark.position.copy(rescue);
    else ark.position.lerp(V(p.x + 4, p.y + 1, p.z + 3), 1 - Math.exp(-dt * 3));
    ark.position.y += 0.28 * sin(t * 1.8) * (n < 5 ? 1 : dt);
    ark.rotation.z = 0.12 * sin(t * 1.8);
    child.position.copy(ark.position).add(V(1.9, 1.23, 0));
    child.rotation.y = Math.atan2(
      p.x - child.position.x,
      p.z - child.position.z,
    );
    child.tick(t, false);
    child.wave(t, true);
    wake.forEach((boat, i) => {
      const a = i * 2.39 + t * 0.31,
        r = 6 + i * 0.83;
      boat.position
        .copy(ark.position)
        .add(V(r * cos(a), 2 + sin(a * 3) * 2 + i * 0.45, r * sin(a)));
      boat.rotation.y = -a - PI / 2;
      boat.rotation.z = 0.2 * sin(3 * a);
    });
    arch.visible = !waiting();
    arch.position.copy(aimAt);
    arch.lookAt(p);
    arch.rotateZ(t * 0.5);
    ready = sin(t * 2.95) > 0.04;
    arch.scale.setScalar(
      n === 0 ? 0.45 : n === 3 ? 0.8 + 0.11 * sin(t * 2.95) : 1,
    );
    loop.material.color.set(
      n === 2
        ? jade
        : n === 5 && state.choice === post
          ? violet
          : n === 3 && ready
            ? white
            : gold,
    );
    sparks.forEach((s, i) =>
      s.scale.setScalar(0.11 + 0.14 * (1 + sin(i * 0.86 - t * 5))),
    );
  }
  let last = 0;
  skyMotion = () => {
    if (film) {
      animate(clamp(film.t - last, 0, 0.08));
      last = film.t;
    }
  };
  function tick(dt, ride, fly, change) {
    last = 0;
    airborne = fly && !ride;
    animate(dt);
    if (airborne && close() && !film) {
      if (
        state.step === 1 ||
        (state.step === 2 && holding()) ||
        (state.step === 5 && (state.choice === guard || !holding()))
      )
        next();
    }
    const n = state.step,
      near = close(),
      nearPier = near && (n === 0 || n === 6) && !ride;
    watch.hidden = mail.hidden = n !== 4;
    chime.hidden = n !== 3 || !near || !airborne;
    chime.textContent = ready ? "Chime now" : "Wait for white";
    action(
      waiting()
        ? ""
        : ride
          ? "Jump off"
          : nearPier
            ? n === 0
              ? "Ask Ivo"
              : "Bring Mara ashore"
            : fly
              ? "Fold wings"
              : "Spread wings",
      waiting() ? null : nearPier ? visit : change,
    );
    const tasks = [
      "Meet Ivo on the pier.",
      "Cross the gold ring.",
      "Surge through the green ring.",
      "Answer the drifting boat.",
      "Choose Mara’s future.",
      state.choice === guard
        ? "Follow the gold light."
        : "Carry the letters through violet.",
      state.choice === guard
        ? "Bring Mara to the windmill."
        : "Bring Mara to Cinder village.",
    ];
    const lines = [
      "I folded a boat for every child on the last ferry. One came back.",
      "The wind lifts you if you let it. Fly to the first light.",
      "The current picks up here. Ride it through the green light.",
      "I hear a bell. Can you ring yours when mine flashes white?",
      "Guard the harbor to block one mistake per flight. Carry letters to earn two extra amber per delivery.",
      state.choice === guard
        ? "My first watch starts at the mill. I can see the harbor from there."
        : "Easy now. A burst of wind will tear the envelopes.",
      "There’s my mother. She kept the lamp lit.",
    ];
    const hint = waiting()
      ? "Choose below"
      : ride
        ? "Space to jump off"
        : nearPier
          ? "Space to speak"
          : !fly && n !== 0
            ? "Space to spread wings"
            : n === 3 && near
              ? ready
                ? "Press C now"
                : "Release W and wait for white"
              : n === 2
                ? "Hold Shift and W. F to aim"
                : n === 5 && state.choice === post
                  ? "Release Shift. Press F and hold W"
                  : "Press F and hold W";
    goal(tasks[n]);
    info(waiting() ? "" : headingTo(aimAt));
    meter("");
    mentor(n >= 3 ? "Mara" : "Ivo", lines[n], hint);
    return aimAt;
  }
  return { tick, choosing: waiting };
}

// Eight survivors carry different pages from the same ship's manifest.
// Catch the wreck, cut its two lines, then route the passenger to safety.
function windArchive(state, face, restoreRoute) {
  const s = (state.wind ??= {
    rescued: [],
    pick: 0,
    breaks: 0,
    active: false,
    stage: "hunt",
    lines: 0,
  });
  const pages = [
    [
      "Mina",
      -223,
      89,
      78,
      "I counted eight children on the deck. My mother counted seven. She never saw the girl under the stairs.",
      "Mina draws an eighth bunk in chalk.",
    ],
    [
      "Rook",
      191,
      76,
      -181,
      "I kept the log. The captain tore out a page each time the rain stopped.",
      "Rook rubs charcoal over the paper. A name appears.",
    ],
    [
      "Kit",
      -165,
      103,
      -211,
      "There was a light under the door. I hid a lamp there so the girl could read.",
      "Kit lights the lamps at the new pier.",
    ],
    [
      "Tess",
      229,
      85,
      142,
      "They wrote my age beside the fare. Anyone under seven sailed for free. I turned seven that night.",
      "Tess crosses out the fare in the ledger.",
    ],
    [
      "Linn",
      -100,
      72,
      198,
      "I told him we could make room. He said the rules were there for a reason.",
      "Linn moves the wall between the bunks.",
    ],
    [
      "Orla",
      85,
      80,
      -239,
      "That was my uniform he wore. I traded it for a place in the boat.",
      "Orla pulls a brass ticket punch from her sleeve.",
    ],
    [
      "Pax",
      -239,
      65,
      -92,
      "The boy with the whistle gave me a ticket with his own name on it.",
      "Pax remembers the song Ivo whistled.",
    ],
    [
      "Ada",
      142,
      96,
      224,
      "I slept under the stairs. I heard your brother say I could come out when the bells stopped.",
      "Ada writes her own name in the book.",
    ],
  ];
  const lit = () => s.rescued.filter((a) => a.safe).length;
  const live = () => s.active;
  const ship = group(),
    pier = group(),
    halo = group(),
    target = V(),
    lamp = V(),
    cloud = group();
  const amber = 0xffca62,
    aqua = 0x7af8ff,
    rust = 0xa34226;
  const shell = new T.SphereGeometry(1, 32, 18);
  const balloon = mesh(ship, shell, 0xf1c486, 0, 9, 0, 6, 5, 11);
  finishSurface(balloon, "cloth", 10, 4);
  const trim = [],
    frames = [],
    windows = [];
  for (let i = -4; i <= 4; i++) {
    const r = sqrt(1 - (i / 5) ** 2);
    const band = ring(ship, 0, 9, i * 2.2, 5.01 * r, i % 2 ? rust : amber);
    band.scale.x = 1.2;
    frames.push([
      0,
      -0.7,
      i * 1.9,
      5 * (1 - 0.035 * i * i),
      1.65,
      1.93,
      0x774023,
    ]);
    for (let side of [-1, 1]) {
      const x = side * 2.42 * (1 - 0.035 * i * i);
      trim.push([x, 2.6, i * 1.9, 0.105, 6, 0.105, 0x573d33]);
      windows.push([x, 0.51, i * 1.9, 0.28, 0.64, 1.35, amber]);
    }
  }
  finishSurface(batch(ship, cube, frames, false), "wood", 3, 2);
  batch(ship, cube, windows, false, new T.MeshBasicMaterial());
  batch(ship, cube, trim, false);
  const prop = group(ship, 0, 2, 9.2);
  for (let j = 0; j < 3; j++) {
    const a = (j * tau) / 3;
    box(
      prop,
      0xb16e3a,
      sin(a) * 1.3,
      cos(a) * 1.3,
      0,
      0.52,
      2.68,
      0.2,
    ).rotation.z = -a;
  }
  const lens = ring(halo, 0, 0, 0, 4.5, amber);
  const needle = mesh(halo, round, aqua, 0, 0, 0, 0.54, 0.54, 0.54, true);
  const notch = box(halo, amber, 0, 4.5, 0, 2.2, 0.65, 0.7, true);
  const storm = ring(cloud, 0, 0, 0, 1, 0xff6946);
  const empty = V(6, 65, -18);
  pier.position.copy(empty);
  const cells = pages.map((v, i) => {
    const a = (i * tau) / 8;
    const node = group(pier, 14 * sin(a), 0, 14 * cos(a));
    node.rotation.y = a;
    box(node, 0x835231, 0, -2, 0, 6, 0.66, 7);
    mesh(node, rod, 0x674123, 0, -4, 0, 1, 4, 1);
    mesh(node, cone, 0x2b7270, 0, 4, 0, 4.7, 3, 4.7);
    box(node, 0xffc26a, 0, 0.21, 0, 3.7, 4.4, 3.8, true);
    for (let j of [-2, 2])
      for (let k of [-2, 2]) box(node, 0x583830, j, 0.3, k, 0.45, 5, 0.45);
    return node;
  });
  const core = mesh(pier, rod, 0x805738, 0, -2, 0, 14, 0.4, 14);
  finishSurface(core, "wood", 5, 5);
  const rays = ring(pier, 0, 0, 0, 13.6, amber);
  rays.rotation.x = PI / 2;
  const companion = mesh(scene, round, amber, 0, 0, 0, 0.61, 1, 0.61, true);
  const wake = group();
  // The same courier accompanies the passenger once the ropes are cut.
  const letters = [
    "Mina drew two figures beneath a bunk. One had wings. She insists the other was you.",
    "Rook saved the torn page. The ink lists eight dinners, seven fares and a coat for Ada.",
    "A map of the stairs. Kit marked each step that creaks, so Ada could reach the kitchen unseen.",
    "Tess left a tooth in the envelope. The date proves the captain charged her a year too soon.",
    "A floor plan in blue thread. Linn stitched two hammocks where the captain kept his trunks.",
    "Orla sent back her stripes. A captain ought to know how many children are aboard.",
    "Pax drew a tune on the paper. The last four notes sound just like your brother calling you home.",
    "Ada wrote a ticket for Ivo. The destination reads wherever my family is.",
  ];
  s.post ??= {};
  const stamps = () => s.post[s.pick] || 0;
  const tracing = () => s.stage === "hunt" && !!s.tracing;
  const sprint = () => (s.pick + stamps()) % 2 === 0;
  const pathAngle = () => clock * (0.38 + s.pick * 0.018) + stamps() * 2;
  const bird = group(wake);
  batch(
    bird,
    round,
    [
      [0, 0, 0, 0.46, 0.42, 1.38, 0xfff0cf],
      [0, 0.24, 0.99, 0.26, 0.3, 0.68, 0xeacbaa, -0.46],
      [0, 0.48, 1.48, 0.32, 0.31, 0.39, 0xfffcdf],
      [0, 0.68, 1.48, 0.24, 0.14, 0.26, rust],
      [0, 0.46, 1.97, 0.13, 0.1, 0.49, 0xffc541],
      ...[-1, 1].flatMap((d) => [
        [d * 0.245, 0.5, 1.61, 0.064, 0.069, 0.069, 0x251d28],
        [d * 0.18, 0.08, -1.37, 0.27, 0.1, 0.86, 0x3e4655, 0.1, -d * 0.18],
      ]),
    ],
    false,
  );
  const wings = [-1, 1].map((d) => {
    const root = group(bird, d * 0.24, 0.08, 0.27),
      tip = group(root, d * 1.27, 0, 0);
    batch(
      root,
      round,
      seq(7, (i) => [
        d * (0.12 + i * 0.18),
        0,
        -0.07 * i,
        0.4,
        0.16,
        0.72,
        0xfff8d7,
      ]),
      false,
    );
    batch(
      tip,
      round,
      seq(8, (i) => [
        d * (0.32 + i * 0.115),
        0,
        -0.86 + i * 0.146,
        0.88,
        0.075,
        0.19,
        i < 5 ? 0x354157 : 0xffe9c8,
        0,
        d * (0.95 - i * 0.095),
      ]),
      false,
    );
    return { root, tip, d };
  });
  const seal = ring(wake, 0, 0, 0, 4, aqua);
  const letter = box(bird, 0xffae52, 0, -0.42, 0.15, 0.85, 0.47, 0.09, true);
  function trace() {
    if (!live() || film || s.stage !== "hunt" || s.lines || stamps() === 3)
      return;
    s.tracing = !s.tracing;
    refocus();
    saved();
  }
  function catchLetter() {
    if (!tracing() || film || p.distanceTo(target) > 13) return;
    if (!keys.KeyW || !!(keys.ShiftLeft || keys.ShiftRight) !== sprint()) {
      tell(
        sprint()
          ? "Hold Shift and W to catch up."
          : "Release Shift and keep flying with W.",
      );
      return;
    }
    s.post[s.pick] = stamps() + 1;
    note(12 + stamps() * 4);
    if (stamps() === 3) {
      s.tracing = false;
      shot(row()[0] + " sent a letter", letters[s.pick], target.clone(), 6, 6);
    }
    refocus();
    saved();
  }
  const village = () => {
    cells.forEach((n, i) => {
      const rec = s.rescued.find((a) => a.id === i);
      n.visible = !!rec;
      n.position.y = rec?.safe ? 0 : 3;
    });
  };
  const saved = () => {
    s.where = p.toArray();
    save();
  };
  const row = () => pages[s.pick];
  let clock = 0,
    tension = 0,
    pulse = 0,
    shield = 0,
    aligned = false;
  const next = () => {
    if (s.rescued.length >= pages.length) return;
    do {
      s.pick = (s.pick + 1) % pages.length;
    } while (s.rescued.some((a) => a.id === s.pick));
  };
  function aim() {
    if (tracing()) {
      const [, x, y, z] = row(),
        phase = pathAngle(),
        side = (stamps() === 1 ? -1 : 1) * 0.29,
        along = 0.27 + stamps() * 0.26;
      target.set(
        x * along - z * side + 24 * sin(phase),
        y + (stamps() === 1 ? 16 : -13) + 9 * sin(phase * 2),
        z * along + x * side + 24 * cos(phase),
      );
    } else if (s.stage === "hunt") {
      const [, x, y, z] = row();
      target.set(
        x + 24 * sin(clock * 0.34),
        y + 3 * sin(clock),
        z + 20 * cos(clock * 0.34),
      );
    } else if (s.stage === "safe") {
      const [, x, , z] = row();
      target.set(-z * 0.87, 97, x * 0.87);
    } else target.copy(empty);
  }
  function refocus() {
    aim();
    face(target);
  }
  function restore() {
    if (s.where) p.fromArray(s.where);
    refocus();
  }
  function begin() {
    if (film || s.end || live()) return;
    s.active = true;
    restore();
    saved();
    shot(
      "The eighth ticket",
      s.rescued.length
        ? "Find the next survivor. Each has a page from the passenger book."
        : "Seven names on a manifest. Eight voices calling from the broken airships. Bring them to the floating hostel.",
      target.clone(),
      7,
      8,
    );
  }
  function pause() {
    if (film) return;
    s.active = false;
    saved();
    restoreRoute();
  }
  function cycle() {
    if (!live() || film || tracing()) return;
    if (s.stage === "hunt" && !s.lines) {
      next();
      saved();
      refocus();
    } else if (["safe", "carry"].includes(s.stage) && shield <= 0) {
      shield = 1.25;
      note(14);
    }
  }
  function choose(safe) {
    if (film || s.stage !== "choose") return;
    s.safe = safe;
    s.stage = safe ? "safe" : "carry";
    s.ward = stamps() === 3;
    s.hp = 3;
    s.pulse = 0;
    pulse = 0;
    shield = 0;
    saved();
    refocus();
    shot(
      safe ? "The long shore" : "Run the squall",
      safe
        ? "Collect the blue lens. It shields the passenger all the way home."
        : "Race to the hostel. A red front needs C. Surge through blue with Shift and W. Keep off Shift in gold.",
      target.clone(),
      6,
      6,
    );
  }
  function release() {
    if (
      tracing() ||
      film ||
      !live() ||
      s.stage !== "hunt" ||
      p.distanceTo(target) > 18
    )
      return;
    if (!aligned) {
      tension = 0.42;
      tell("Wait until the bead touches the gold bar.");
      return;
    }
    s.lines++;
    tension = 0.52;
    note(13 + s.lines * 6);
    if (s.lines === 2) {
      s.stage = "choose";
      shot(row()[0], row()[4], ship.position.clone(), 7, 9);
    }
    saved();
  }
  function dock() {
    if (film || p.distanceTo(target) > 15) return;
    if (s.stage === "safe") {
      s.stage = "carry";
      s.armored = true;
      saved();
      refocus();
      tell("Protected. Fly back to the hostel.");
      return;
    }
    if (s.stage !== "carry") return;
    const who = row();
    const bonus = s.ward ? 4 : 0;
    state.amber += bonus;
    s.rescued.push({ id: s.pick, safe: s.safe, bonus });
    s.ward = false;
    state.amber += s.safe ? 3 : 6;
    s.lines = 0;
    s.armored = false;
    s.stage = s.rescued.length === 8 ? "vote" : "hunt";
    next();
    saved();
    refocus();
    village();
    shot(
      who[0] + " at the hostel",
      who[5] +
        (bonus ? " The intact letter earns four extra amber." : "") +
        (s.stage === "vote"
          ? " The hostel is full. Do we keep it above the bay or fly it out to find more survivors?"
          : " Another airship answers."),
      empty.clone(),
      6,
      9,
    );
  }
  function finish(fort) {
    if (film || s.stage !== "vote") return;
    s.end = fort ? "Refuge" : "Voyage";
    s.active = false;
    save();
    restoreRoute();
    shot(
      "Eight signatures",
      fort
        ? "Nobody will ever need a ticket here. Each Union flight can now survive an extra mistake."
        : "The hostel lifts anchor. Every Union delivery now earns three more amber.",
      empty.clone(),
      9,
      15,
    );
  }
  const open = voyageTool("The eighth ticket", begin),
    back = tool("Pause rescue", pause),
    post = tool("Follow courier", trace),
    select = tool("Another survivor", cycle),
    guard = tool("Veil", cycle),
    safe = tool("Seek the lens", () => choose(true)),
    risk = tool("Race the storm", () => choose(false)),
    keep = tool("Open a refuge", () => finish(true)),
    leave = tool("Launch the hostel", () => finish(false));
  function show(available) {
    village();
    open.hidden = live() || !available || !!s.end;
    open.textContent = s.where ? "Resume rescue" : "The eighth ticket";
    back.hidden = !live();
    post.hidden = !live() || s.stage !== "hunt" || !!s.lines || stamps() === 3;
    post.textContent = tracing() ? "Return to ship" : "Follow courier";
    select.hidden = !live() || s.stage !== "hunt" || !!s.lines || tracing();
    guard.hidden = !live() || s.stage !== "carry" || s.armored;
    safe.hidden = risk.hidden = !live() || s.stage !== "choose";
    keep.hidden = leave.hidden = !live() || s.stage !== "vote";
    ship.visible = halo.visible =
      live() && !tracing() && ["hunt", "choose"].includes(s.stage);
    lamp.copy(empty);
    if (s.end === "Voyage")
      lamp.add(V(47 * sin(elapsed * 0.13), 8, 47 * cos(elapsed * 0.13)));
    pier.position.copy(lamp);
    pier.visible = live() || !!s.rescued.length;
    wake.visible = live() && (tracing() || ["carry", "safe"].includes(s.stage));
    companion.visible = live() && s.stage === "safe";
    cloud.visible = live() && s.stage === "carry" && !s.armored;
  }
  function tick(dt, ride, fly, change) {
    clock += dt;
    tension = max(0, tension - dt);
    shield = max(0, shield - dt);
    aim();
    const distance = p.distanceTo(target),
      hunt = s.stage === "hunt",
      near = distance < (tracing() ? 13 : hunt ? 18 : 15);
    const voting = s.stage === "vote" || s.stage === "choose";
    const a = clock * (1.9 + s.pick * 0.12) * (s.lines ? -1 : 1);
    aligned = cos(a) > 0.92 && tension <= 0;
    ship.position.copy(target);
    ship.position.y += 1;
    ship.rotation.y = clock * 0.34;
    ship.rotation.z = 0.06 * sin(clock * 1.4);
    prop.rotation.z = clock * 6;
    halo.position.copy(target);
    halo.position.y += 5;
    halo.lookAt(cam.position);
    lens.material.color.set(aligned ? aqua : amber);
    needle.position.set(4.5 * sin(a), 4.5 * cos(a), 0);
    notch.scale.y = aligned ? 1.4 : 0.65;
    companion.position.copy(target);
    if (tracing()) {
      wake.position.copy(target);
      bird.rotation.y = pathAngle() + PI / 2;
      bird.rotation.z = 0.28;
      seal.lookAt(cam.position);
      seal.material.color.set(sprint() ? aqua : amber);
    } else {
      wake.position.set(p.x + 3.4 * cos(yaw), p.y + 2, p.z - 3.4 * sin(yaw));
      bird.rotation.y = yaw + PI;
      bird.rotation.z = 0.12 * sin(clock * 3);
    }
    seal.visible = tracing();
    letter.visible = tracing() || !!s.ward;
    const beat = clock * (tracing() && sprint() ? 10 : 6);
    bird.position.y = 0.24 * sin(beat - 1);
    wings.forEach(({ root, tip, d }) => {
      root.rotation.z = d * (0.22 + 0.63 * sin(beat));
      tip.rotation.z = d * (-0.23 + 0.49 * sin(beat - 0.94));
    });
    sky.material.uniforms.night.value = 0.59;
    sun.intensity = 1.96;
    const fronts = ["Veil", "Surge", "Glide"],
      idx = (s.pick + (s.pulse || 0)) % 3;
    if (cloud.visible && !film && !ride && !near && fly) {
      pulse += dt;
      const interval = 4.3 - 0.11 * s.pick + 0.1 * lit();
      const remaining = interval - pulse;
      cloud.position.copy(p);
      cloud.position.y += 1.8;
      cloud.lookAt(cam.position);
      storm.material.color.set([0xff5738, aqua, amber][idx]);
      storm.scale.setScalar(max(0.4, remaining * 4));
      if (remaining < 1.35)
        bossPulse(fronts[idx] + " now", s.hp / 3, 1 - remaining / 1.35);
      if (remaining <= 0) {
        pulse = 0;
        s.pulse++;
        const fast = keys.ShiftLeft || keys.ShiftRight;
        if (![shield > 0, !!fast && !!keys.KeyW, !fast][idx]) {
          if (s.ward) {
            s.ward = false;
            tell("The courier took the hit. The letter is gone.");
          } else s.hp--;
          note(0);
          if (!s.hp) {
            s.breaks++;
            s.hp = 3;
            s.stage = "safe";
            s.safe = true;
            refocus();
            tell("The storm took the sail. Find the blue lens to continue.");
          }
        } else note(19);
        saved();
      }
    }
    $("#chapter").textContent = "The eighth ticket";
    meter(
      s.rescued.length +
        " of 8 aboard    " +
        (hunt
          ? tracing()
            ? "Letter " + (stamps() + 1) + " of 3    Q to leave"
            : s.lines +
              " of 2 lines" +
              (stamps() === 3 ? "    Letter sealed" : "")
          : s.armored
            ? "Lens active"
            : s.stage === "carry"
              ? "Strength " + s.hp + (s.ward ? "    Courier guard" : "")
              : "Hostel"),
    );
    info(
      voting
        ? ""
        : headingTo(target) +
            (cloud.visible
              ? "    " +
                fronts[idx] +
                " in " +
                max(0, 4.3 - 0.11 * s.pick + 0.1 * lit() - pulse).toFixed(1) +
                " s"
              : ""),
    );
    goal(
      ride
        ? "Leave the ray to resume."
        : s.stage === "vote"
          ? "Give the survivors a home or let them become rescuers."
          : s.stage === "choose"
            ? "Three amber with the lens or six through the storm."
            : !fly
              ? "Spread your wings. Press F to track."
              : tracing()
                ? (sprint() ? "Hold Shift and W." : "Hold W without Shift.") +
                  (near
                    ? " Press Space now."
                    : " Press F to track the courier.")
                : hunt
                  ? near
                    ? aligned
                      ? "Cut now"
                      : "Wait for the bead to reach gold."
                    : "Intercept " +
                      row()[0] +
                      ". Press F and hold W." +
                      (!s.lines && stamps() < 3
                        ? " Try Q for a courier guard."
                        : "")
                  : near
                    ? "Press Space to land."
                    : s.stage === "safe"
                      ? "Retrieve the blue lens from the far side of the bay."
                      : s.armored
                        ? "Return to the floating hostel."
                        : "Red needs C. Blue needs Shift and W. Gold needs a glide.",
    );
    action(
      ride
        ? "Jump off"
        : voting
          ? ""
          : !fly
            ? "Spread wings"
            : near
              ? tracing()
                ? "Catch letter"
                : hunt
                  ? aligned
                    ? "Cut now"
                    : "Wait"
                  : s.stage === "safe"
                    ? "Take lens"
                    : "Land"
              : "Fold wings",
      ride
        ? change
        : voting
          ? null
          : !fly
            ? change
            : near
              ? tracing()
                ? catchLetter
                : hunt
                  ? release
                  : dock
              : change,
    );
    return target;
  }
  return {
    live,
    show,
    restore,
    tick,
    cycle,
    trace,
    waiting: () => s.stage === "vote" || s.stage === "choose",
    log: () =>
      "<h3>The eighth ticket</h3><p>Press F to aim. Fly with W. Cut two lines on each airship as the bead passes gold. C selects another survivor before the first cut. A safe rescue makes future storms slower. Each fast rescue pays twice as much amber. Hold Shift and W in blue, release Shift in gold, press C when the red ring closes. Pause to return to the Union.</p><p>Before the first cut, Q follows the courier or returns to the rescue. Catch three scraps with Space while flying. Use Shift and W in blue. Release Shift in gold. The letter absorbs one storm hit or earns four extra amber on arrival.</p>" +
      letters
        .map((text, i) =>
          s.post[i] === 3 ? "<p>" + pages[i][0] + "    " + text + "</p>" : "",
        )
        .join("") +
      s.rescued
        .map((a) => "<p>" + pages[a.id][0] + "    " + pages[a.id][5] + "</p>")
        .join("") +
      (s.end
        ? "<p>" +
          (s.end === "Refuge"
            ? "Refuge protects one cargo per flight."
            : "Voyage adds three amber per delivery.") +
          "</p>"
        : ""),
  };
}
