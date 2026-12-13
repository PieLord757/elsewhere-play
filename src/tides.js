// One keeper, one construction trade and one tradition per island.
// Each flight has a score written in six motifs. Later verses combine them.
// G gold, D drift, S surge, B chime, F fragile, R rolling shutters.
function tideSaga(pos, brother, face) {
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
  const busy = () => !!choice;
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
      run.cover = complete() - polarities();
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
    if (k === "KeyC") sound();
    else old?.(k);
  };
  $("#keys").textContent += "    C   Chime when the bell is white";
  journal = () => {
    let s =
      "<h3>The Lantern Union</h3><p>Choose a keeper. Press Space to open your wings, F to track, W to fly. Talk nearby with Space. Fly a clean line for two bonus amber. Skim a rim for two more. After three errors, recover the last light. Return to the keeper after each route.</p><p>Green needs Shift. Violet breaks under a surge. Catch blue lights on the move. Wait outside red shutters until they open. Hover by a bell and press C in the white pulse.</p><p>Choose a sanctuary trade and spend amber between flights. Your upgrades rise on the landing island. Four flights per keeper unlock a final decision. Revisit each for fresh scored routes. Your last choice opens a path to Ivo. Follow the bright ring first. A faint ring shows the turn after it.</p>";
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
  if (state.at) p.copy(pos(state.at));
  if (!verse() && state.choices[state.selected] == null && !flight())
    choice = "ending";
  setPoint();
  prior.copy(p);
  let filmTime = 0;
  skyMotion = () => {
    if (film) {
      motion(clamp(film.t - filmTime, 0, 0.08));
      filmTime = film.t;
    }
  };
  function tick(dt, ride, fly, changeWings) {
    riding = ride;
    flying = fly;
    change = changeWings;
    filmTime = 0;
    motion(dt);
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
  return { tick, choosing: busy };
}
