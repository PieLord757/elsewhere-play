// The Wild Accord. Each territory remembers its own expedition and pact.
// Population changes only when a player settles a dispute, never on a clock.
function packSaga(floor, spawn, arch, flies, seen, shifting) {
  if (learning) return hollowBell(floor, spawn, arch, shifting);
  if (frontierRequested) return emberMigration(floor, spawn, arch, shifting);
  const territories = [
    // Name, keeper, camp, itinerary, testimony, discovery, named shadow
    [
      "Redleaf",
      "Nima",
      2,
      -21,
      "trail herd",
      "A wolf brought my daughter’s boots to the well. Then it led me to an empty cabin.",
      "Two sets of prints leave the cabin. The larger ones walk backwards.",
      "The Imitator",
    ],
    [
      "Salt Quay",
      "Iris",
      -270,
      -204,
      "wing cache trail",
      "The fishing boats left three tides ago. Something keeps answering the harbor bell.",
      "A boat full of shed skins. Every collar bears the royal seal.",
      "The Toll Collector",
    ],
    [
      "Copper Wood",
      "Orin",
      115,
      -357,
      "cache leap herd",
      "I took the King’s silver to cut a road. By spring it had grown teeth.",
      "His road is a trap. The stakes face inward, towards the village.",
      "The Turnkey",
    ],
    [
      "White Teeth",
      "Asha",
      463,
      -271,
      "leap wing chase",
      "The avalanche carried a whole house downhill. Its supper was still warm.",
      "A living map runs through the snow. Someone has drawn a border around every heartbeat.",
      "The Surveyor",
    ],
    [
      "Iris Marsh",
      "Bela",
      -482,
      70,
      "chase trail cache",
      "When they took the reeds the marsh went dry. Now I can hear the river coughing.",
      "A lock under the roots. Someone has been selling rain upstream.",
      "The Well Mouth",
    ],
    [
      "Honey Rise",
      "Venn",
      525,
      166,
      "herd chase leap",
      "I let the bears have the first comb. Then the flowers stopped opening.",
      "The wax holds the imprint of a mouth. It is trying to say your name.",
      "The Sweet Tooth",
    ],
    [
      "Black Sail",
      "Rin",
      -473,
      427,
      "wing leap cache chase",
      "The ravens have picked every letter from the archive. Help me read the sky.",
      "The names in the treaty are all animals. The King signed in a borrowed body.",
      "The Witness",
    ],
    [
      "Lavender Reach",
      "Tali",
      53,
      497,
      "herd wing chase trail",
      "The farmhands refused to lock their gates. My father dismissed them all.",
      "A hundred tracks cross the old wall. The workers have joined the migration.",
      "The Last Fence",
    ],
    [
      "Saffron Crown",
      "Ena",
      562,
      564,
      "trail cache wing leap herd",
      "My sister wore the crown for one day. She hasn’t been human since.",
      "Your sister is the crown. Each oath you made has taught her a different way home.",
      "The Borrowed King",
    ],
  ];
  // The same decision changes both a family and its neighbours.
  const letters = [
    [
      "Nima opens a school in the old well house. Small foxes sleep under the benches.",
      "Nima leaves her daughter’s boots on the porch. In the morning, three tiny prints lead indoors.",
    ],
    [
      "Iris hangs a lantern from each mast. Nobody sails under a borrowed name again.",
      "The seals carry the last bell offshore. You can hear it when the tide turns.",
    ],
    [
      "Orin trains the loggers to lay roads between roots. It takes four days to move a cart.",
      "Orin removes the final stake. His oldest horse walks away, then turns and waits for him.",
    ],
    [
      "Asha pins the map above the clinic. Now the searchers know where the snow hides its dead.",
      "Asha burns the map. The ash makes a flock of blackbirds that flies beneath the ice.",
    ],
    [
      "Bela takes down the lock. A wooden pipe reaches every courtyard.",
      "Bela gives the river its bends back. By dusk the marsh is singing.",
    ],
    [
      "Venn sells the combs for medicine. His new labels carry a bear’s print.",
      "Venn leaves all the honey where he found it. The bears bring him a branch of ripe figs.",
    ],
    [
      "Rin prints the names on the harbor wall. For once, every fisher can read the law.",
      "The ravens carry the law into the high branches. The words part like leaves in the wind.",
    ],
    [
      "Tali quarters families in the empty granary. Her father comes to ask for a room.",
      "The gates become a long table. Tali sets a place for her father at the far end.",
    ],
    [
      "Ena takes the seal. She makes one law before melting it down. Nobody may sell a voice.",
      "Ena folds the royal tent and sends its silk downriver. A thousand nests gain a roof.",
    ],
  ];
  const campaign = (book.packs ??= {
    winter: 0,
    place: 0,
    amber: 0,
    heart: 6,
    power: 0,
    hide: 0,
    healers: 0,
    sanctuaries: 0,
    settlers: 0,
    lost: 0,
    history: [],
    wilds: [],
  });

  // A hunt is a self-contained dream. Keep loot and win counts in its own
  // cabinet. Never grant a valley pledge, campaign amber or seasonal progress.
  const hunting =
    Number.isInteger(book.huntIndex) &&
    book.huntIndex >= 0 &&
    book.huntIndex < 9;
  if (!hunting) tool("The Ember Migration", () => requestFrontier(true));
  if (!hunting && book.antlers?.active)
    return walkingCity(floor, spawn, arch, shifting, campaign);
  if (!hunting)
    voyageTool(
      book.antlers?.ending ? "Visit the walking city" : "The Walking City",
      () => {
        if (film || shifting()) return;
        book.antlers ??= { leg: 0, stage: 0, choices: [], breaks: 0 };
        book.antlers.active = true;
        save();
        start(mode);
      },
    );
  const legacy = hunting ? null : book.migration?.gift;
  const origin = hunting ? "" : book.origin?.choice;
  const gift =
    origin === "bell"
      ? "The bell gives you an extra moment to parry."
      : origin === "den"
        ? "The fox adds three damage to your first hit after switching bodies."
        : "";
  const s = hunting
    ? {
        place: book.huntIndex,
        winter: 0,
        amber: 0,
        heart: 10,
        power: 1,
        hide: 2,
        healers: 0,
        sanctuaries: 0,
        settlers: 0,
        lost: 0,
        history: [],
        wilds: [],
      }
    : campaign;
  const vault = hunting ? (book.dreamRelics ??= {}) : (s.relics ??= {});
  vault.wins ??= Array(9).fill(0);
  vault.sockets ??= [];
  const records = hunting ? (vault.records ??= {}) : {};
  let fightSeconds = 0,
    taken = 0,
    parries = 0;
  function recordText(i) {
    const r = records[i];
    if (!r) return "";
    return (
      " Best fight " +
      r.seconds.toFixed(1) +
      " s. Most parries " +
      r.parries +
      ". " +
      (r.clean
        ? "Flawless crown earned."
        : "Finish untouched for a flawless crown.")
    );
  }
  const keepsakes = [
    ["Mirror scale", "Parries return two more damage."],
    ["Tide clasp", "Your strikes reach three metres farther."],
    ["Jailer’s token", "Crush and pounce recover faster."],
    ["North star", "The gold parry window lasts longer."],
    ["River pearl", "A parry restores two hearts."],
    ["Wax wing", "The first hit after changing bodies deals double damage."],
    ["Inkstone", "Every third hit marks your enemy."],
    ["Briar loop", "A landed blow protects you for half a second."],
    ["Royal seal", "Gain three damage at half health or below."],
  ];
  const wearing = (i) => vault.sockets.includes(i);
  function newSeason() {
    s.wilds = territories.map((v, i) => ({
      step: -1,
      reach: 0,
      people: 4 + ((i + s.winter) % 4),
      pledge: "",
      beasts: [],
    }));
  }
  if (!s.wilds.length) newSeason();
  const current = () => s.wilds[s.place],
    site = () => territories[s.place];
  const path = () => {
    const chapters = site()[4].split(" ");
    // Refugees bring new trails to crowded valleys and poachers disturb sparse ones.
    if (current().people >= 9 && !chapters.includes("herd"))
      chapters.push("herd");
    if (current().people <= 2 && !chapters.includes("chase"))
      chapters.unshift("chase");
    const offset = s.winter % chapters.length;
    return chapters.slice(offset).concat(chapters.slice(0, offset));
  };
  const job = () =>
    hunting
      ? "duel"
      : current().pledge
        ? "rest"
        : current().step < 0
          ? "meet"
          : path()[current().step] ||
            (current().step === path().length ? "duel" : "pact");
  const ground = (x, z, dy = 0) => V(x, floor(x, z) + dy, z);
  const camp = (i) => ground(territories[i][2], territories[i][3]);
  const near = (v) => Math.hypot(v.x - p.x, v.z - p.z);
  const health = () =>
    6 +
    2 * s.hide +
    (legacy === "Grove" ? 2 : 0) +
    (!hunting && book.antlers?.ending === "Roots" ? 2 : 0);
  const settled = () => s.wilds.filter((v) => v.pledge).length;
  const color = [
    0xff6738, 0x53d6f4, 0xffbb48, 0xbbdbff, 0x76ffcb, 0xffda40, 0xbcaaff,
    0xf388ef, 0xffce77,
  ];
  const names = {
    trail: "Scent trail",
    herd: "The crossing",
    cache: "Buried stores",
    leap: "Ridge bells",
    wing: "The jet stream",
    chase: "The letter thief",
    duel: "The usurper",
    pact: "The oath",
    meet: "The summons",
    rest: "The accord",
  };
  const formFor = {
    trail: 1,
    herd: 7,
    cache: 4,
    leap: 9,
    wing: 3,
    chase: 11,
    duel: 5,
  };
  const talents = [
    "Mend",
    "Mark prey",
    "Crown leap",
    "Lift",
    "Hide",
    "Crush",
    "Moon flare",
    "Pack howl",
    "Mend",
    "Bound",
    "Dive",
    "Pounce",
  ];
  const colors = { wood: 0x492f31, brass: 0xcc8c43 };
  const bodyColor = 0x211937;
  const huts = [],
    rims = [],
    lights = [];
  const sites = territories.map(([n, keeper, x, z], i) => {
    const v = camp(i);
    const lantern = group(scene, ...v.toArray());
    const cubs = [];
    for (let side of [-1, 1]) {
      const base = x + side * 3;
      huts.push([base, v.y + 2.5, z, 0.48, 6, 0.48, colors.wood]);
      for (let h of [0.5, 3.7, 4.1, 5.25])
        rims.push([base, v.y + h, z, 0.65, 0.19, 0.65, colors.brass]);
      lights.push([base, v.y + 4.65, z + 0.5, 0.51, 0.78, 0.52, color[i]]);
    }
    for (let j = 0; j < 9; j++) {
      const dx = (j - 4) * 1.04;
      huts.push([
        x + dx,
        v.y + 5.7 + dx * dx * 0.046,
        z,
        1.12,
        0.42,
        1.41,
        j % 2 ? 0x273748 : 0x314356,
        0,
        0,
        dx * 0.09,
      ]);
      rims.push([
        x + dx,
        v.y + 5.42 + dx * dx * 0.046,
        z,
        1.13,
        0.1,
        1.58,
        colors.brass,
        0,
        0,
        dx * 0.09,
      ]);
    }
    const disc = ring(lantern, 0, 4.36, 0, 1.06, color[i]);
    const flag = group(lantern, -2.4, 5.3, 0);
    for (let k = 0; k < 7; k++)
      box(flag, color[i], 0, -k * 0.32, 0, 0.63, 0.331, 0.08);
    for (let j = 0; j < 3; j++) {
      const a = group(lantern, -5 - j * 1.5, 0, -2);
      mesh(a, rod, 0x663634, 0, 1, 0, 0.21, 2, 0.21);
      mesh(a, round, color[i], 0, 2, 0, 1.34, 1.6, 1.23);
      cubs.push(a);
    }
    const cabin = group(lantern, 6, 0, -4);
    cabin.position.y = floor(x + 6, z - 4) - v.y;
    box(cabin, 0x934c32, 0, 1.4, 0, 3.9, 3, 3.8);
    for (const side of [-1, 1]) {
      box(cabin, 0x273748, side * 1.16, 3.43, 0, 2.84, 0.23, 4.65).rotation.z =
        -side * 0.51;
      box(cabin, 0xffc470, side * 1.26, 1.62, 1.93, 0.73, 0.95, 0.1, true);
    }
    box(cabin, 0x4c3323, 0, 1, 1.97, 1, 2, 0.14);
    return { v, disc, flag, cubs, lantern, cabin };
  });
  batch(scene, cube, huts);
  batch(scene, cube, rims, false);
  batch(scene, cube, lights, false, new T.MeshBasicMaterial());
  const deer = seq(isSoftware ? 3 : 6, (i) => {
    const hoof = creature(2);
    hoof.scale.multiplyScalar(i % 3 === 0 ? 0.48 : 0.79);
    return hoof;
  });
  const guide = ranger(true),
    calf = creature(2),
    runner = creature(11);
  calf.scale.multiplyScalar(0.63);
  const signal = group(),
    pointer = tag(signal, "Follow", () => face(), 2.7, 150);
  const pennant = ring(signal, 0, 0.62, 0, 3.8, 0xffdf8b);
  const gemStone = gem(signal, 0, 1.4, 0);
  const rivals = seq(3, (i) => {
    const shell = group(),
      head = group(shell, 0, 1.55, 0),
      claws = [];
    mesh(head, round, bodyColor, 0, 0, 0, 1.04, 1.17, 0.86);
    for (const side of [-1, 1]) {
      mesh(
        head,
        cone,
        0xa47875,
        0.68 * side,
        1.03,
        0,
        0.31,
        1.68,
        0.31,
      ).rotation.z = -side * 0.58;
      mesh(
        head,
        round,
        0xff4224,
        0.37 * side,
        0.22,
        -0.8,
        0.27,
        0.09,
        0.13,
        true,
      ).rotation.z = side * 0.28;
      for (let j = 0; j < 4; j++)
        claws.push(
          mesh(
            head,
            cone,
            bodyColor,
            side * (0.28 + j * 0.22),
            -0.91,
            j * 0.13,
            0.29,
            1.43,
            0.32,
          ),
        );
    }
    const halo = ring(head, 0, 0.14, 0.38, 1.45, 0xf56742);
    const zone = group();
    const circle = ring(zone, 0, 0.12, 0, 1, 0xff4936);
    circle.rotation.x = PI / 2;
    const inner = ring(zone, 0, 0.14, 0, 1, 0xffd681);
    inner.rotation.x = PI / 2;
    const drop = group();
    mesh(
      drop,
      new T.OctahedronGeometry(0.55),
      0xffae32,
      0,
      0,
      0,
      1,
      1.8,
      1,
      true,
    );
    const label = tag(shell, "Shade", () => strike(), 3.8, 43);
    return {
      shell,
      head,
      claws,
      zone,
      inner,
      halo,
      drop,
      label,
      phase: i,
      wait: 0,
      charge: 0,
    };
  });
  const circle = ring(scene, 0, 0, 0, 2, 0x7effc3);
  circle.rotation.x = PI / 2;
  const ally = creature(7);
  let form = 0,
    alt = 0,
    shield = 0,
    cool = 0,
    ward = 0,
    mark = 0,
    returning = false;
  let route = [],
    duty = "",
    t = 0,
    escort = false,
    guideAnimal,
    called = 0;
  const previous = new Map();
  const power = () =>
    2 +
    s.power +
    (s.settlers >= 3 ? 1 : 0) +
    (legacy === "Village" ? 1 : 0) +
    (!hunting && book.antlers?.ending === "Road" ? 1 : 0);
  const nr = () => Math.min(7, 3 + Math.floor(s.place / 3) + s.winter);

  let beast = null,
    victory = false,
    newForm = false,
    combo = 0;
  const mounts = new Map();
  const arenaTool = tool("Hunt the Imitator", () => visitHunt(0));
  const nextHunt = tool("Next rival", () => visitHunt((s.place + 1) % 9));
  const retrace = tool("Hunt again", () => visitHunt(s.place));
  const leaveHunt = tool("Back to valley", () => visitHunt(null));
  function visitHunt(index) {
    if (film || shifting()) return;
    if (index === null) delete book.huntIndex;
    else book.huntIndex = index;
    save();
    start(2);
  }
  function reward() {
    vault.wins[s.place]++;
    if (hunting) {
      const best = records[s.place];
      records[s.place] = {
        seconds: min(best?.seconds ?? Infinity, fightSeconds),
        parries: max(best?.parries ?? 0, parries),
        clean: !!best?.clean || taken === 0,
      };
    }
    if (vault.sockets.length < 2 && !wearing(s.place))
      vault.sockets.push(s.place);
    save();
    note(27);
    tell(
      "Recovered " + keepsakes[s.place][0] + ". Open Equip to change relics.",
    );
  }
  const relicSlots = [0, 1].map((i) =>
    tool("", () => {
      if (!returning || film || shifting()) return;
      const allowed = [
        -1,
        ...vault.wins.flatMap((n, j) =>
          n && j !== vault.sockets[1 - i] ? [j] : [],
        ),
      ];
      const next =
        allowed[(allowed.indexOf(vault.sockets[i] ?? -1) + 1) % allowed.length];
      vault.sockets[i] = next;
      if (next !== -1) tell(keepsakes[next][1]);
      save();
      note(16);
    }),
  );
  function animal(id, where) {
    if (!id) return;
    const key = s.place + "." + id;
    let old = previous.get(key);
    if (old) {
      old.x = where.x;
      old.z = where.z;
    } else {
      old = spawn(id, where.x, where.z);
      previous.set(key, old);
    }
    return old;
  }
  function setupRun(resume) {
    const v = camp(s.place),
      q = current();
    duty = job();
    const dice = seeded(1937 + 31 * s.place + 113 * q.step + 797 * s.winter);
    const drift = dice(tau),
      bearing = (i) => drift + (i * tau) / (nr() + 2);
    const orbit = (i, d, h = 0) =>
      ground(v.x + sin(bearing(i)) * d, v.z + cos(bearing(i)) * d, h);
    route = seq(nr(), (i) =>
      orbit(i, 35 + dice(46), duty === "wing" ? 7 + dice(12) : 0),
    );
    if (duty === "herd") route.push(v.clone());
    if (duty === "duel") route = [hunting ? ground(0, -9) : orbit(1, 63)];
    if (["meet", "rest", "pact"].includes(duty)) route = [v.clone()];
    if (!["meet", "rest", "pact"].includes(duty))
      route = route.map((point) => clearMarker(point, floor));
    guide.position.copy(v);
    guide.rotation.y = 0;
    escort = false;
    const start = hunting ? ground(0, 0) : q.reach ? route[q.reach - 1] : v;
    calf.position.copy(start).add(V(1, 0, -2));
    runner.position.copy(route[q.reach]);
    if (resume) {
      p.copy(start).add(V(0, 0, 8));
      if (duty === "meet" && s.travel) p.set(s.travel[0], 0, s.travel[1]);
      else if (duty === "meet" && !s.place && !settled()) p.set(0, 0, 3);
      p.y = floor(p.x, p.z);
    }
    guideAnimal = animal(formFor[duty], ground(p.x - 3, p.z - 6));
    const a =
      duty === "duel"
        ? hunting
          ? 1
          : 3
        : duty === "trail" || duty === "cache"
          ? 1
          : 0;
    const life = () =>
      duty === "duel" ? (hunting ? 46 : 24) + s.place * 3 + s.winter * 2 : 4;
    if (!q.beasts.length && a)
      q.beasts = seq(a, (i) =>
        i === 0 ? life() : 3 + Math.floor(s.place / 4),
      );
    rivals.forEach((m, i) => {
      m.shell.visible = i < a && q.beasts[i] > 0;
      m.drop.visible = i < a && q.beasts[i] === 0;
      m.zone.visible = m.label.enabled = false;
      m.wait = i * 0.68 + 0.46;
      m.charge = 0;
      const o = route[duty === "duel" ? 0 : route.length - 1];
      const start = ground(
        o.x + (i === 1 ? 11 : i === 2 ? -11 : 0),
        o.z - i * 5,
      );
      m.origin = start;
      m.shell.position.copy(start);
      m.drop.position.copy(start);
      m.shell.scale.setScalar(1);
    });
    beast?.hide();
    beast = null;
    rivals[0].head.visible = duty !== "duel";
    if (duty === "duel") {
      q.peak ??= life();
      if (!mounts.has(s.place)) {
        const root = group(rivals[0].shell);
        const rig = crownBeast(root, s.place);
        mounts.set(s.place, { root, rig });
      }
      beast = encounter(mounts.get(s.place), q);
      animal(7, (hunting ? p : v).clone().add(V(5, 0, 0)));
      animal(1, (hunting ? p : v).clone().add(V(-4, 0, -2)));
    }
    if (duty === "rest" || (duty === "meet" && settled()))
      animal(3, p.clone().add(V(3, 0, -2)));
    ward = 0;
    shield = 1;
    cool = 0;
    mark = 0;
    save();
  }
  function objective() {
    const q = current();
    // The shade can chase the player away from the final print.
    // Guide them to its actual drop before returning to the trail.
    if (
      (duty === "trail" || duty === "cache") &&
      q.reach === route.length - 1
    ) {
      if (q.beasts[0] === 0) return rivals[0].drop.position;
      if (q.beasts[0] > 0) return rivals[0].shell.position;
    }
    if (duty === "duel") {
      const i = q.beasts.findIndex((n) => n > 0);
      if (i >= 0) return rivals[i].shell.position;
      const j = q.beasts.indexOf(0);
      if (j >= 0) return rivals[j].drop.position;
    }
    if (duty === "chase") return runner.position;

    if (
      formFor[duty] &&
      duty !== "duel" &&
      family(form) !== formFor[duty] &&
      guideAnimal
    ) {
      return (
        guideAnimal.model?.position || ground(guideAnimal.x, guideAnimal.z)
      );
    }
    if (duty === "herd" && !escort) return calf.position;
    return route[q.reach];
  }
  function face() {
    const v = objective();
    if (!v) return;
    yaw = flies(form)
      ? Math.atan2(p.x - v.x, p.z - v.z)
      : trailBearing(v, floor);
    pitch = flies(form)
      ? clamp(Math.atan2(v.y - p.y, max(1, near(v))) - 0.12, -1, 0.85)
      : beast && current().beasts[0] > 0
        ? clamp(Math.atan2(v.y - p.y + 1, max(1, near(v))), -0.32, 0.19)
        : -0.11;
  }
  function cue(title, text, v) {
    save();
    shot(title, text, v.clone().add(V(0, 1.6, 0)), 6, 7);
  }
  function advance() {
    if (duty === "duel") {
      reward();
      if (hunting) {
        victory = true;
        beast.hide();
        return;
      }
    }
    const q = current(),
      before = duty;
    q.reach = 0;
    q.step++;
    q.beasts = [];
    s.heart = min(health(), s.heart + 2);
    s.amber += 2;
    setupRun(false);
    face();
    if (before === "duel") cue(site()[7], site()[6], guide.position);
    else tell("Two amber earned. " + names[duty] + " begins.");
  }
  function point() {
    const q = current();
    note(19);
    q.reach++;
    if (q.reach === route.length) {
      advance();
      return;
    }
    save();
    face();
  }
  function strike() {
    if (cool > 0 || shifting() || film) return;
    const q = current(),
      kind = family(form);
    const reach =
      (kind === 5
        ? 8
        : kind === 11
          ? 13
          : kind === 7
            ? 10
            : kind === 1
              ? 9
              : 6) + (wearing(1) ? 3 : 0);
    let hit = false;
    for (const [i, m] of rivals.entries()) {
      if (!m.shell.visible || near(m.shell.position) > reach || alt > 6)
        continue;
      let dmg =
        power() +
        (wearing(8) && s.heart <= health() / 2 ? 3 : 0) +
        (kind === 5 ? 3 : kind === 7 ? 1 : kind === 11 ? 2 : 0) +
        (mark > 0 ? 2 : 0);
      if (wearing(5) && newForm) dmg *= 2;
      if (origin === "den" && newForm) dmg += 3;
      newForm = false;
      if (beast && i === 0) dmg = beast.hit(dmg);
      q.beasts[i] = max(0, q.beasts[i] - dmg);
      m.head.rotation.x = -0.63;
      m.wait = 0.5;
      if (kind === 5) m.charge = 0;
      hit = true;
      if (!q.beasts[i]) {
        m.shell.visible = m.zone.visible = m.label.enabled = false;
        if (i === 0) beast?.hide();
        m.drop.visible = true;
        m.drop.position.copy(clearMarker(m.shell.position, floor));
        note(19);
        tell("Pick up the amber. Walk through its light.");
      }
      if (kind !== 7 && kind !== 5) break;
    }
    if (hit) {
      cool = kind === 5 ? 1.25 : 0.55;
      if (wearing(2) && (kind === 5 || kind === 11)) cool *= 0.65;
      if (wearing(6) && ++combo % 3 === 0) mark = 3;
      shield = max(shield, wearing(7) ? 0.53 : 0.23);
      if (kind === 1) mark = 3.5;
      save();
      note(7);
    }
    return hit;
  }
  function settle(tame) {
    const q = current();
    if (duty !== "pact" || near(guide.position) > 7 || film || shifting())
      return;
    q.pledge = tame ? "village" : "wild";

    if (tame) {
      s.settlers++;
      s.amber += 5;
    } else {
      s.sanctuaries++;
      s.heart = health();
    }
    // A village draws game out of neighbouring valleys. Sanctuaries return it.
    for (const i of [(s.place + 1) % 9, (s.place + 8) % 9]) {
      const adjacent = s.wilds[i];
      adjacent.people = clamp(adjacent.people + (tame ? -2 : 2), 1, 12);
    }
    q.people = min(12, q.people + (tame ? 1 : 4));
    const final = settled() === 9;
    let title = tame ? "A gate with a key" : "No fences";
    let text =
      letters[s.place][tame ? 0 : 1] +
      (tame
        ? " Five amber. Fewer deer on both borders."
        : " The neighbouring herds grow.");
    if (final) {
      title =
        s.sanctuaries === s.settlers + 1
          ? "The shared crown"
          : s.sanctuaries > s.settlers
            ? "Queen of the wood"
            : "The last human";
      text =
        title === "The shared crown"
          ? "Your sister comes back at dawn as a woman. In the evening she slips into a wolf. For the first time, she chooses."
          : s.sanctuaries > s.settlers
            ? "She lays the crown down and follows the migrating herd. She does not turn back."
            : "She takes your hand across the table. Under the floorboards, something scratches to get in.";
      s.history.push(title);
    }
    setupRun(false);
    face();
    cue(title, text, guide.position);
  }
  function call() {
    if (shifting() || film) return;
    const q = current(),
      v = objective();
    if (duty === "meet") {
      if (near(v) > 7) return face();
      delete s.travel;
      q.step = 0;
      setupRun(false);
      face();
      cue(site()[1], site()[5], v);
      return;
    }
    if (duty === "pact") {
      if (near(v) > 7) return face();
      tell("Choose a village or a sanctuary below.");
      return;
    }
    if (duty === "rest") return next();
    if (duty === "duel") {
      if (beast && q.beasts[0] > 0) return beast.guard();
      if (!strike()) face();
      return;
    }
    if (family(form) !== formFor[duty]) {
      tell("Borrow a " + wildlife[formFor[duty]] + " nearby. Click its name.");
      face();
      return;
    }
    if (duty === "herd") {
      if (!escort && near(calf.position) < 7) {
        escort = true;
        face();
        tell("Keep the calf within 13 m. Stop if it falls behind.");
      } else face();
      return;
    }
    if (near(v) > 7) return face();
    if (duty === "chase" && near(v) > 5) return tell("Get within five metres.");
    if (duty === "leap" && alt < 1)
      return tell("Jump with Space to ring the bell.");
    if (duty === "wing" && abs(p.y - v.y) > 6)
      return tell("Fly through the ring at its height.");
    if (q.reach === route.length - 1 && q.beasts.some((n) => n >= 0)) {
      tell("Defeat the shade with Space. Gather its amber.");
      return;
    }
    point();
  }
  function skill(id) {
    form = id;
    if (shifting() || film) return false;
    const familyId = family(id);
    if (strike()) return familyId !== 4 && familyId !== 7;
    if (beast && cool > 0) return false;
    if (!familyId || familyId === 8) {
      if (ward <= 0 && s.heart < health()) {
        s.heart = min(health(), s.heart + 2);
        ward = 12;
        note(21);
        save();
      }
    }
    if (familyId === 4 && ward <= 0) {
      shield = 2;
      ward = 4;
    }
    if (["trail", "cache", "chase", "herd"].includes(duty)) call();
    if (familyId === 4 || familyId === 7) return false;
    return true;
  }
  function next() {
    if (shifting() || film) return;
    if (settled() === 9) {
      if (duty !== "rest") return;
      s.winter++;
      s.sanctuaries = s.settlers = 0;
      s.place = 0;
      delete s.travel;
      newSeason();
      setupRun(true);
      face();
      cue(
        "Returning winter",
        "The valleys remember you. New tracks cut deeper into the snow. Your gear and songs remain.",
        camp(0),
      );
      return;
    }
    let i = s.place;
    do {
      i = (i + 1) % 9;
    } while (s.wilds[i].pledge);
    s.place = i;
    s.travel = [p.x, p.z];
    setupRun(false);
    face();
    tell("Tracking " + site()[0] + ". Progress kept in every valley.");
  }
  const interact = tool("Speak", call);
  const summon = tool("Call", () => {
    if (!formFor[duty] || shifting() || film || called > 0) return;
    if (guideAnimal?.model && guideAnimal.model.position.distanceTo(p) < 38) {
      face();
      tell(
        "The " +
          wildlife[formFor[duty]].toLowerCase() +
          " is already close. Click its name.",
      );
      return;
    }
    // A transfer consumes the world object. Never point the player to a stale model.
    previous.delete(s.place + "." + formFor[duty]);
    guideAnimal = animal(
      formFor[duty],
      ground(p.x - 6 * sin(yaw), p.z - 6 * cos(yaw)),
    );
    called = 6;
    face();
    tell(
      "Look at the " + wildlife[formFor[duty]].toLowerCase() + " and click.",
    );
  });
  const settleVillage = tool("Build village", () => settle(true));
  const settleForest = tool("Protect herd", () => settle(false));
  const switcher = tool("Next valley", next);
  const shop = tool("Equip", () => {
    if (film || shifting()) return;
    returning = !returning;
  });
  const purchases = [
    ["Claws", "power", 4],
    ["Heart", "hide", 5],
    ["Call wolf", "healers", 3],
  ].map(([title, stat, cap]) => {
    const price = () => 4 + 3 * s[stat];
    const button = tool(title, () => {
      if (!returning || s[stat] >= cap || shifting() || film) return;
      if (s.amber < price())
        return tell("Collect more amber from shades and trails.");
      s.amber -= price();
      s[stat]++;
      if (stat === "hide") s.heart = health();
      save();
      note(24);
      tell(title + "    Rank " + s[stat]);
    });
    return () => {
      button.hidden = hunting || !returning || s[stat] >= cap;
      button.textContent = title + "    " + price();
    };
  });
  function combat(dt) {
    const q = current();
    for (const [i, m] of rivals.entries()) {
      if (m.drop.visible) {
        m.drop.position.y =
          floor(m.drop.position.x, m.drop.position.z) + 1.2 + 0.3 * sin(t * 4);
        m.drop.rotation.y = t * 2.5;
        if (near(m.drop.position) < 4.6 && alt < 5) {
          m.drop.visible = false;
          q.beasts[i] = -1;
          const loot = duty === "duel" && i === 0 ? 4 : 2;
          s.amber += loot;
          note(24);
          save();
          tell("Amber gathered    " + loot);
          if (duty === "duel" && q.beasts.every((x) => x === -1)) {
            advance();
            return;
          }
        }
      }
      if (!m.shell.visible) continue;
      if (i === 0 && beast) {
        beast.tick(dt);
        continue;
      }
      const a = m.shell.position;
      const range = near(a),
        wake = near(m.origin) < 32,
        danger = duty === "duel" && i === 0 ? 7 : 5;
      const chargeTime = max(
        0.71,
        1.53 - s.place * 0.05 - min(s.winter, 4) * 0.06,
      );
      m.wait = max(0, m.wait - dt);
      m.label.enabled = range < 31;
      m.label.el.textContent =
        (duty === "duel" && !i ? site()[7] : "Shade") + "    " + q.beasts[i];
      m.shell.rotation.y = Math.atan2(a.x - p.x, a.z - p.z);
      m.head.position.y = 1.7 + 0.19 * cos(t * 3 + i);
      m.head.rotation.x *= exp(-dt * 7);
      m.halo.rotation.y = sin(t * 2 + i) * 0.66;
      m.claws.forEach((c, j) => (c.rotation.z = 0.35 * sin(t * 4 + j * 0.54)));
      if (m.charge > 0) {
        m.charge = max(0, m.charge - dt);
        m.inner.scale.setScalar(max(0.01, 1 - m.charge / chargeTime));
        if (!m.charge) {
          m.wait = 1.62;
          if (near(m.zone.position) < danger && shield <= 0 && alt < 3) {
            s.heart -= i || duty !== "duel" ? 1 : 2;
            shield = 1.3;
            note(-12);
            if (s.heart <= 0) {
              s.lost++;
              s.heart = health();
              s.amber = max(0, s.amber - 2);
              setupRun(true);
              face();
              shield = 5;
              cue(
                "The rescue",
                site()[1] +
                  " carries you clear. Your pack used up to two amber. Wounds you dealt remain.",
                guide.position,
              );
              return;
            }
            save();
            tell("You took a hit. Dodge the next red circle.");
          }
        }
      } else if (wake && range < 9 && m.wait <= 0 && alt < 6) {
        m.zone.position.copy(ground(p.x, p.z));
        m.zone.scale.setScalar(danger);
        m.charge = chargeTime;
        note(1);
      } else {
        const target = wake && range > 3 ? p : wake ? a : m.origin;
        const stride =
          (dt * (wake ? 5.5 : 8)) /
          max(0.001, Math.hypot(a.x - target.x, a.z - target.z));
        a.x = mix(a.x, target.x, min(1, stride));
        a.z = mix(a.z, target.z, min(1, stride));
        a.y = floor(a.x, a.z);
      }
      m.zone.visible = m.charge > 0;
    }
  }
  function hint() {
    const q = current(),
      v = objective(),
      dist = near(v);
    const task =
      duty === "meet"
        ? "Visit " + site()[1] + ". F faces the keeper. Press C nearby."
        : duty === "pact"
          ? "Return to " +
            site()[1] +
            ". Choose food for the village or land for the herd."
          : duty === "rest"
            ? settled() === 9
              ? "Your verdict is saved. Explore or call the next winter."
              : "The valley is safe. Choose another territory."
            : duty === "duel"
              ? q.beasts.some((n) => n > 0)
                ? "Use Space near shades. Dodge red circles. Bears interrupt attacks."
                : "Walk through the fallen amber."
              : family(form) !== formFor[duty]
                ? "Click the " +
                  wildlife[formFor[duty]].toLowerCase() +
                  ". Call it if out of sight."
                : q.reach === route.length - 1 && q.beasts.some((n) => n >= 0)
                  ? q.beasts[0] > 0
                    ? "Use Space near the shade. Dodge the red circle."
                    : "Pick up the amber."
                  : {
                      herd: !escort
                        ? "Move close to the calf. C calls it."
                        : near(calf.position) > 13
                          ? "Wait for the calf to catch up."
                          : "Lead the calf through the gold circle.",
                      trail: "Follow the scent. Space at each print.",
                      cache: "Burrow with Space at each cache.",
                      leap: "Space jumps. Cross the bell in the air.",
                      wing: "Fly through the ring. F aims at its height.",
                      chase:
                        "Sprint after the courier. Space within five metres.",
                    }[duty];
    goal(
      victory
        ? (taken === 0 ? "Flawless crown. " : "Hunt complete. ") +
            keepsakes[s.place][0] +
            " recovered. " +
            fightSeconds.toFixed(1) +
            " s. " +
            parries +
            " parries."
        : beast && q.beasts[0] > 0
          ? beast.cue()
          : task,
    );
    info(
      headingTo(v) +
        "    " +
        (path().includes(duty)
          ? q.reach + " of " + route.length + "    "
          : "") +
        "Heart " +
        s.heart +
        "    Amber " +
        s.amber,
    );
    meter(
      wildlife[form] +
        "    " +
        (victory
          ? "Hunt won"
          : beast && q.beasts[0] > 0
            ? beast.phase()
            : names[duty]),
    );
    $("#chapter").textContent = site()[0] + "    " + settled() + " of 9";
    pointer.el.textContent =
      duty === "meet" || duty === "pact"
        ? site()[1]
        : duty === "herd" && !escort
          ? "Calf"
          : names[duty];
    if (hunting)
      $("#chapter").textContent =
        site()[7] + "    Hunt " + (s.place + 1) + " of 9";
    btn.hidden = victory;
    btn.textContent =
      talents[family(form)] + (cool > 0 ? "    " + cool.toFixed(1) : "");
    interact.hidden =
      returning || ["rest", "pact", "leap", "wing"].includes(duty);
    interact.textContent =
      duty === "meet" ? "Speak" : duty === "duel" ? "Strike" : "Interact";
    switcher.hidden = returning || (duty !== "rest" && duty !== "meet");
    switcher.textContent = settled() === 9 ? "Next winter" : "Next valley";
    summon.hidden =
      returning || !formFor[duty] || family(form) === formFor[duty];
    if (!summon.hidden)
      summon.textContent =
        "Call " +
        wildlife[formFor[duty]] +
        (called > 0 ? " " + Math.ceil(called) : "");
    settleVillage.hidden = settleForest.hidden =
      returning || duty !== "pact" || dist > 7;
    if (beast && q.beasts[0] > 0) {
      interact.textContent = "Parry";
      if (!returning)
        btn.textContent = cool > 0 ? "Recover " + cool.toFixed(1) : "Strike";
    }
    arenaTool.hidden = hunting || returning;
    nextHunt.hidden = !hunting || returning;
    leaveHunt.hidden = !hunting;
    retrace.hidden = !hunting || returning;
    if (hunting) {
      interact.hidden ||= victory;
      switcher.hidden = true;
      summon.hidden = true;
    }
    const count = vault.wins.filter(Boolean).length;
    if (hunting) {
      nextHunt.textContent =
        "Next rival   " + territories[(s.place + 1) % 9][7];
    }
    shop.hidden = (hunting || s.amber < 4) && !count && !returning;
    relicSlots.forEach((a, i) => {
      a.hidden = !returning || !count;
      a.textContent =
        "Slot " +
        (i + 1) +
        "    " +
        (keepsakes[vault.sockets[i]]?.[0] || "Empty");
    });
    shop.textContent = returning ? "Close gear" : "Equip";
    purchases.forEach((refresh) => refresh());
  }
  function tick(dt, id, transfer, pulse, height) {
    t += dt;
    if (id !== form) newForm = true;
    form = id;
    alt = height;
    for (const [i, a] of sites.entries()) {
      const q = s.wilds[i];
      a.disc.rotation.y = t * 0.57;
      a.lantern.visible = near(a.v) < 170;
      if (!a.lantern.visible) continue;
      a.cabin.visible = q.pledge === "village";
      a.flag.visible = q.pledge !== "wild";
      a.flag.children.forEach(
        (k, j) => (k.position.z = 0.05 * j * sin(t * 3 + j * 0.46 + i)),
      );
      a.cubs.forEach((k, j) => {
        k.visible = q.people > 2 + j * 2;
        k.scale.setScalar(0.6 + 0.06 * q.people);
      });
    }
    const centre = sites[s.place].v;
    for (let i = 0; i < deer.length; i++) {
      const a = deer[i],
        phase = t * 0.094 + i * 2.36;
      a.visible = i * 2 < current().people && near(centre) < 90;
      if (!a.visible) continue;
      const radius = 17 + (i % 5) * 3;
      a.position.copy(
        ground(centre.x + radius * cos(phase), centre.z + radius * sin(phase)),
      );
      a.rotation.y = PI - phase;
      a.tick(t + i, true);
    }
    guide.tick(t, false);
    guide.wave(t, duty === "meet");
    calf.visible = duty === "herd";
    runner.visible = duty === "chase";
    ally.visible = s.healers > 0;
    if (ally.visible) {
      ally.position.copy(ground(p.x + 2 * cos(yaw), p.z - 2 * sin(yaw)));
      ally.rotation.y = yaw;
      ally.tick(t, inputs().lengthSq() > 0);
    }
    shield = max(0, shield - dt);
    ward = max(0, ward - dt);
    cool = max(0, cool - dt);
    mark = max(0, mark - dt);
    called = max(0, called - dt);
    if (transfer) return;
    if (s.healers && s.heart < health() && ward <= 0) {
      s.heart++;
      ward = 22 - 4 * s.healers;
      save();
      note(22);
    }
    if (duty === "herd") {
      const a = calf.position;
      calf.tick(t, escort && near(a) > 2);
      if (escort) {
        const d = near(a);
        if (family(form) !== 7) escort = false;
        else if (d > 2) {
          const u = min(1, (dt * (9 + s.sanctuaries * 0.8)) / d);
          a.x = mix(a.x, p.x, u);
          a.z = mix(a.z, p.z, u);
          a.y = floor(a.x, a.z);
          calf.rotation.y = Math.atan2(a.x - p.x, a.z - p.z);
        }
        if (escort && d < 13 && near(objective()) < 6) point();
      }
    } else if (duty === "chase") {
      const o = route[current().reach],
        a = runner.position;
      const phase = t * 0.83;
      const before = a.clone();
      a.copy(ground(o.x + 11 * sin(phase), o.z + 9 * cos(phase)));
      slideScenery(before, a);
      runner.rotation.y = phase - PI / 2;
      runner.tick(t, true);
    } else if (
      (duty === "leap" || duty === "wing") &&
      family(form) === formFor[duty]
    ) {
      const v = objective();
      if (near(v) < 6 && (duty === "leap" ? alt > 1 : abs(p.y - v.y) < 6))
        point();
    }
    combat(dt);
    const v = objective();
    arch.visible = false;
    arch.position.copy(v);
    signal.position.copy(v);
    pointer.enabled = signal.visible =
      !victory &&
      duty !== "rest" &&
      !(duty === "duel" && current().beasts.some((x) => x > 0)) &&
      (!formFor[duty] || duty === "duel" || family(form) === formFor[duty]);
    gemStone.rotation.y = t;
    pennant.rotation.x = duty === "wing" || duty === "leap" ? 0 : PI / 2;
    pennant.rotation.y = pennant.rotation.x
      ? 0
      : Math.atan2(p.x - v.x, p.z - v.z);
    circle.visible = shield > 0.1;
    circle.position.copy(p).y += 0.22;
    hint();
  }
  journal = () =>
    (!hunting && book.antlers?.ending
      ? "<h3>The Walking City</h3><p>" +
        (book.antlers.ending === "Roots"
          ? "The city took root. Your heart holds two more beats."
          : "The city roams. Your strikes deal one more damage.") +
        "</p>"
      : "") +
    (legacy
      ? "<h3>The Ember Migration</h3><p>" +
        (legacy === "Grove"
          ? "The grove adds two hearts."
          : "The village adds one damage per strike.") +
        "</p>"
      : "") +
    (gift ? "<h3>The Hollow Bell</h3><p>" + gift + "</p>" : "") +
    (hunting
      ? "<h3>Dream hunt</h3><p>Leave the hunt to resume your campaign. Hunts have their own relics. No amber or pledges cross over. The clock runs from engagement to the final blow. Defeat every rival without taking damage to earn all nine flawless crowns.</p>"
      : "") +
    "<h3>Crown beasts</h3><p>F faces a rival. Strike with Space in close range. Dodge the red pattern, or press C when gold flashes. A parry opens the crown to heavy damage. In Equip, cycle two distinct relics.</p>" +
    keepsakes
      .map(([name, hint], i) =>
        vault.wins[i]
          ? "<p>" +
            name +
            "    " +
            vault.wins[i] +
            " wins. " +
            hint +
            recordText(i) +
            "</p>"
          : "",
      )
      .join("") +
    "<h3>The Wild Accord</h3><p>F faces a destination. C interacts. Click a nearby creature to inhabit it. Space uses its talent. H returns to human form. Hold Shift to sprint. When flying, look up or down to change altitude.</p><p>Use Space within six metres of a shade. Step out of its warning circle. Bears interrupt groups. Wolves strike the whole pack. Foxes mark enemies for a second hit. Humans and moths heal. Hares hide. Pick up amber to improve your claws, heart or wolf companion.</p><p>Villages give five amber and stronger attacks after three pledges. Sanctuaries feed neighbouring herds and speed your escort. A healer wolf mends you between attacks.</p><h3>Territories</h3>" +
    territories
      .map(
        ([name, keeper], i) =>
          "<p>" +
          name +
          "    " +
          keeper +
          "    " +
          s.wilds[i].people +
          " deer    " +
          (s.wilds[i].pledge ||
            (s.wilds[i].step < 0 && "Unmet") ||
            "Following") +
          (s.wilds[i].pledge
            ? "<br>" + letters[i][s.wilds[i].pledge === "wild" ? 1 : 0]
            : "") +
          "</p>",
      )
      .join("") +
    "<p>Claws " +
    s.power +
    "    Heart " +
    s.hide +
    "    Wolf " +
    s.healers +
    "</p><h3>Winters</h3><p>" +
    (s.history.join("<br>") ||
      "Make nine pledges to learn your sister’s fate.") +
    "</p>" +
    album("Field guide", wildlife.slice(1), (i) => seen.has(i + 1));
  $("#keys").textContent +=
    "    F   Face objective    C   Interact    H   Human    Shift   Sprint    E   Inhabit";
  setupRun(true);
  tick(0, 0, null, 0, 0);
  face();
  return {
    tick,
    face,
    call,
    skill,
    get rivalRange() {
      return beast && current().beasts[0] > 0
        ? near(rivals[0].shell.position)
        : Infinity;
    },
    get species() {
      return formFor[duty];
    },
  };

  function encounter(mount, q) {
    const m = rivals[0],
      a = m.shell.position,
      idx = s.place;
    mount.root.visible = true;
    m.label.dy = 6;
    // One terrain-following mesh for every ring in the current attack.
    // Reuse it on defeat. Update vertices only when the beast commits.
    const segments = 36;
    function makeWarning() {
      const geom = new T.BufferGeometry();
      const verts = new T.BufferAttribute(
        new Float32Array(26 * segments * 6),
        3,
      );
      geom.setAttribute("position", verts);
      const indexes = [];
      for (let i = 0; i < 26 * segments; i++) {
        const j = i * 2,
          k = (i % segments === segments - 1 ? i + 1 - segments : i + 1) * 2;
        indexes.push(j, j + 1, k, k, j + 1, k + 1);
      }
      geom.setIndex(indexes);
      const warning = mesh(
        scene,
        geom,
        new T.MeshBasicMaterial({
          color: 0xff4424,
          side: T.DoubleSide,
          transparent: true,
          opacity: 0.94,
          depthWrite: false,
        }),
      );
      warning.frustumCulled = warning.visible = false;
      return warning;
    }
    const warning = (mount.warning ??= makeWarning());
    function project() {
      const verts = warning.geometry.attributes.position;
      let index = 0;
      for (const { x, z, r } of zones) {
        for (let j = 0; j < segments; j++) {
          const theta = (j * tau) / segments;
          for (const radius of [r - 0.18, r + 0.04]) {
            const px = x + radius * sin(theta),
              pz = z + radius * cos(theta);
            verts.setXYZ(index++, px, floor(px, pz) + 0.15, pz);
          }
        }
      }
      verts.needsUpdate = true;
      warning.geometry.setDrawRange(0, zones.length * segments * 6);
      warning.material.color.setHex(0xff4424);
      warning.visible = true;
    }
    const moves = [
      "Echo   Keep moving",
      "Undertow   Get inside the ring",
      "Stampede   Step sideways",
      "Meridian   Run diagonally",
      "Sinkhole   Sprint away",
      "Hive   Leave the comb",
      "Scissors   Run between the blades",
      "Stockade   Slip through the gap",
    ];
    let cycle = 0,
      pattern = idx,
      wait = 1.1,
      left = 0,
      duration = 0,
      stun = 0,
      hurt = 0,
      lock = 0,
      started = false;
    let dash = null,
      impact = null;
    const phase = () =>
      q.beasts[0] > q.peak * 0.58 ? 1 : q.beasts[0] > q.peak * 0.25 ? 2 : 3;
    const windowOpen = () =>
      left > 0 &&
      left <= (wearing(3) ? 0.55 : 0.36) + (origin === "bell" ? 0.16 : 0);
    const clear = () => (warning.visible = false);
    const zones = [];
    function arm() {
      const level = phase();
      cycle++;
      pattern =
        idx === 8 ? [2, 0, 3, 4, 7, 6, 5, 1][(cycle + level - 2) % 8] : idx;
      const angle = Math.atan2(p.x - a.x, p.z - a.z);
      const dx = sin(angle),
        dz = cos(angle),
        range = near(a);
      duration = left = 1.68 - level * 0.17;
      zones.length = 0;
      dash = null;
      // A single set of footprints drives the projected warning and collision.
      function disk(u, v, r) {
        zones.push({ x: p.x + dx * v + dz * u, z: p.z + dz * v - dx * u, r });
      }
      switch (pattern) {
        case 0:
          disk(0, 0, 3.6);
          for (let i = 1; i < level; i++) disk(i === 1 ? 4 : -4, -1, 3.3);
          break;
        case 1:
          for (let i = 0; i < 16; i++) {
            const theta = (2 * PI * i) / 16;
            const radius = max(5, range);
            disk(
              radius * sin(theta),
              radius * cos(theta) - range,
              2.2 + 0.5 * level,
            );
          }
          break;
        case 2: {
          const end = 4 + level;
          for (let j = -range; j <= end; j += 2.3)
            disk(0, j, 2.3 + 0.42 * level);
          dash = ground(p.x + dx * end, p.z + dz * end);
          break;
        }
        case 3:
          for (let i = -3; i <= 3; i++) {
            disk(i * 3, 0, 1.6 + 0.13 * level);
            if (i) disk(0, i * 3, 1.6 + 0.13 * level);
          }
          break;
        case 4:
          disk(0, -1, 4.4 + 0.7 * level);
          break;
        case 5:
          disk(0, 0, 2.5);
          for (let j = 0; j < 6; j++) {
            const theta = ((j + cycle * 0.5) * PI) / 3;
            disk(5.9 * sin(theta), 5.9 * cos(theta), 1.8 + 0.23 * level);
          }
          break;
        case 6:
          for (let i = -4; i <= 4; i++) {
            disk(i * 2, i * 1.8, 1.6 + 0.16 * level);
            if (i) disk(-i * 2, i * 1.8, 1.6 + 0.16 * level);
          }
          break;
        case 7:
          for (let j = -4; j <= 4; j++) {
            if (j !== (cycle % 2 ? 1 : -1)) disk(j * 3.4, 0, 1.9);
            if (level > 1 && j !== 0) disk(j * 3.4, -4, 1.9);
            if (level === 3 && j !== 0) disk(j * 3.4, 4, 1.9);
          }
      }
      if (idx === 8 && level > 1) disk(cycle % 2 ? 4 : -4, 2, 3);
      project();
      note(2);
    }
    function resolve() {
      clear();
      wait = 0.92 - 0.11 * phase();
      if (dash) impact = dash;
      if (
        shield > 0 ||
        alt >= 3 ||
        !zones.some(({ x, z, r }) => Math.hypot(x - p.x, z - p.z) < r)
      )
        return;
      taken++;
      s.heart -= phase() === 1 ? 1 : 2;
      shield = 1.25;
      note(-12);
      if (s.heart <= 0) {
        s.lost++;
        s.heart = health();
        s.amber = max(0, s.amber - 2);
        setupRun(true);
        face();
        shield = 5;
        cue(
          "The rescue",
          "Your pack carries you clear. Wounds you dealt remain.",
          guide.position,
        );
      } else {
        tell("Dodge the red rings or parry on gold.");
        save();
      }
    }
    function guard() {
      if (lock > 0 || stun > 0) return;
      if (!windowOpen()) {
        lock = 0.7;
        tell("Too early. Wait for gold.");
        return;
      }
      parries++;
      q.beasts[0] = max(1, q.beasts[0] - (wearing(0) ? 5 : 3));
      if (wearing(4)) s.heart = min(health(), s.heart + 2);
      clear();
      left = 0;
      wait = 0.15;
      shield = stun = 1.6;
      cool = 0;
      hurt = 0.4;
      note(28);
      save();
      tell("Crown open. Strike now!");
    }
    function tick(dt) {
      const d = near(a),
        awake = near(m.origin) < 34;
      if (!started && (d < 12 || !hunting || q.beasts[0] < q.peak))
        started = true;
      if (started) fightSeconds += dt;
      const charge = left > 0 ? 1 - left / duration : 0;
      if (awake) bossPulse(site()[7], q.beasts[0] / q.peak, charge);
      mount.rig.tick(t, charge, Math.min(1, hurt * 3));
      m.label.enabled = awake;
      m.label.el.textContent = windowOpen()
        ? "C   Parry"
        : site()[7] + "    " + q.beasts[0];
      hurt = max(0, hurt - dt);
      lock = max(0, lock - dt);
      if (!awake) {
        clear();
        left = 0;
        impact = null;
      }
      if (stun > 0) {
        stun = max(0, stun - dt);
        return;
      }
      if (left > 0) {
        const wasGold = windowOpen();
        left = max(0, left - dt);
        if (!wasGold && windowOpen()) note(17);
        if (pattern === 4 && d > 3) {
          p.x = mix(p.x, a.x, 0.28 * dt);
          p.z = mix(p.z, a.z, 0.28 * dt);
        }
        warning.material.color.setHex(windowOpen() ? 0xffdf54 : 0xff4424);
        warning.material.opacity = 0.78 + 0.2 * cos(22 * left);
        warning.position.y = windowOpen() ? 0.12 : 0;
        if (!left) resolve();
        return;
      }
      m.shell.rotation.y = Math.atan2(p.x - a.x, p.z - a.z);
      if (!started) return;
      wait -= dt;
      if (awake && d < 9 && wait <= 0 && !impact) {
        arm();
        return;
      }
      const target = impact || (awake ? p : m.origin),
        dist = Math.hypot(a.x - target.x, a.z - target.z);
      const stride = impact ? 37 : !awake ? 9 : 4 + phase();
      const step =
        min(stride * dt, max(0, dist - (awake && !impact ? 4.6 : 0))) /
        max(0.001, dist);
      a.x = mix(a.x, target.x, step);
      a.z = mix(a.z, target.z, step);
      if (awake && !impact && d < 8 && d > 1) {
        const angle = m.shell.rotation.y,
          side = (cycle % 2 ? -1 : 1) * dt * (0.8 + phase() * 0.55);
        a.x += cos(angle) * side;
        a.z -= sin(angle) * side;
      }
      if (impact && dist < 0.25) impact = null;
      a.y = floor(a.x, a.z);
    }
    return {
      tick,
      guard,
      hide() {
        clear();
        mount.root.visible = false;
        m.label.dy = 3.8;
      },
      hit(dmg) {
        hurt = 0.35;
        return stun > 0 ? dmg * 2 : dmg;
      },
      phase: () => ["Watchful", "Enraged", "Last stand"][phase() - 1],
      cue: () =>
        stun > 0
          ? "Crown open. Space for double damage"
          : windowOpen()
            ? "C now to parry"
            : left > 0
              ? moves[pattern] + ". Parry on gold"
              : near(a) > 8
                ? "F to face. Move close and strike with Space."
                : "Space to strike. Press C when the rings turn gold.",
    };
  }
}

// A fixed route through Redleaf. Only checkpoints persist. Animals are world
// objects consumed by a transfer, so restore a nearby fox after a reload.
function hollowBell(floor, spawn, arch, shifting) {
  const run = (book.bell ??= { step: 0, path: "", scars: 0 });
  const at = (x, z, h = 0) => V(x, floor(x, z) + h, z);
  const distance = (v) => Math.hypot(v.x - p.x, v.z - p.z);
  const chapel = at(2, -14),
    den = at(39, -33),
    steps = [at(12, -24), at(27, -29), at(22, -47)];
  const hollow = steps[2];
  const ringing = () => run.path === "bell";
  const refuge = () => (ringing() ? chapel : den);
  const arena = () => (ringing() ? at(-4, -23) : at(48, -38));
  const restart =
    run.step === 0
      ? at(0, 4)
      : run.step < 3
        ? chapel
        : run.step <= 5
          ? steps[run.step - 3]
          : run.step <= 7
            ? hollow
            : refuge();
  p.copy(at(restart.x, restart.z + (run.step === 0 ? 0 : 3)));
  arch.visible = false;
  let t = 0,
    body = 0,
    fox,
    charge = 0,
    hold = 0,
    relief = 0,
    delay = 0.65,
    stroke = 0;
  const inFight = () => run.step >= 8 && run.step <= 10;
  const tracks = () => run.step >= 1 && run.step <= 4;
  const needFox = () => tracks() && body !== 1;
  const belfry = group();
  belfry.position.copy(chapel);
  const bronze = 0xaa5d29,
    oak = 0x4e2a20;
  for (const side of [-1, 1]) {
    mesh(belfry, cube, oak, side * 2.2, 2.3, 0, 0.43, 5, 0.52);
    mesh(belfry, cube, 0x806c56, side * 2.2, 0.4, 0, 1, 1.4, 1);
    mesh(belfry, cube, oak, side * 1.69, 3.85, 0, 0.18, 1.78, 0.23).rotation.z =
      side * 0.72;
    mesh(
      belfry,
      cube,
      0x293e42,
      side * 1.43,
      5.67,
      0,
      3.56,
      0.19,
      2.8,
    ).rotation.z = -side * 0.47;
    mesh(belfry, cube, 0xc74631, side * 2.2, 3.5, 0.38, 0.34, 1.6, 0.06);
  }
  mesh(belfry, cube, oak, 0, 4.8, 0, 5.9, 0.34, 0.57);
  const bell = group(belfry, 0, 4.6, 0);
  mesh(bell, rod, bronze, 0, -0.4, 0, 0.14, 0.87, 0.14);
  mesh(bell, new T.CylinderGeometry(0.46, 0.83, 1.19, 24), bronze, 0, -1.27, 0);
  for (const y of [-0.86, -1.78, -1.95])
    mesh(
      bell,
      rod,
      0xf4b354,
      0,
      y,
      0,
      y > -1 ? 0.63 : 0.94,
      0.09,
      y > -1 ? 0.63 : 0.94,
    );
  mesh(bell, round, 0x452625, 0, -2, 0, 0.21, 0.36, 0.21);
  mesh(bell, rod, 0xb77745, 0, -3, 0, 0.045, 1.77, 0.045);
  // The opening fox lives in the normal roaming pool. The cord follows its
  // actual position until the player takes the rope at the chapel.
  if (run.step === 0) fox = spawn(1, chapel.x, chapel.z + 1);
  const tether = mesh(scene, rod, 0xc03125, 0, 0, 0, 0.037, 1, 0.037);
  const up = V(0, 1, 0);
  const cover = group();
  cover.position.copy(den);
  for (let i = 0; i < 11; i++) {
    const a = (i * PI) / 10;
    const x = 2.7 * cos(a),
      y = 3.1 * sin(a),
      z = -1.35;
    const bank = mesh(
      cover,
      round,
      i % 2 ? 0x695f56 : 0x545650,
      x,
      y,
      z,
      0.86,
      0.95,
      1.5,
    );
    bank.rotation.z = a;
    mesh(
      cover,
      round,
      i % 2 ? 0x6c802d : 0x3f6429,
      x,
      y + 0.63,
      z,
      0.91,
      0.44,
      1.3,
    ).rotation.z = a * 0.12;
    if (i % 2 === 0)
      mesh(
        cover,
        rod,
        0x434329,
        x * 0.91,
        y - 0.25,
        z + 1.2,
        0.05,
        0.8 + i * 0.05,
        0.05,
      );
  }
  mesh(cover, round, 0x332b28, 0, 1, -2.1, 2.5, 1.8, 0.55);
  const clapper = group();
  mesh(clapper, rod, bronze, 0, 0.28, 0, 0.07, 0.64, 0.07);
  mesh(clapper, round, 0xffca65, 0, -0.13, 0, 0.26, 0.28, 0.26, true);
  ring(clapper, 0, 0, 0, 0.65, 0xffcb4f);
  const fawn = creature(2);
  fawn.scale.multiplyScalar(0.58);
  const knot = group(fawn, 0.29, 0.62, -0.56);
  mesh(knot, rod, 0xd93027, 0, 0, 0, 0.17, 0.19, 0.17);
  mesh(knot, cube, 0xe42c24, 0.17, -0.12, 0.06, 0.34, 0.1, 0.07).rotation.z =
    -0.49;
  fawn.position.copy(run.step >= 8 ? refuge() : hollow).add(V(1, 0, 1));
  const rill = ranger(true);
  rill.position.copy(at(-1.6, -12));
  const guide = group();
  const fire = gem(guide, 0, 1.55, 0, 0xffda75);
  const targetTag = tag(guide, "Bell", () => face(), 3, 90);
  const sign = steps.map((v, i) => {
    const pole = group();
    pole.position.copy(v);
    for (let j = 0; j < 4; j++) {
      const twig = mesh(
        pole,
        cube,
        oak,
        j * 0.21 - 0.32,
        0.59,
        0,
        0.11,
        1.4 + j * 0.11,
        0.09,
      );
      twig.rotation.z = (1.6 - j) * 0.14;
    }
    mesh(pole, cube, 0xca3a2c, 0, 1, 0, 1.26, 0.31, 0.15);
    const streamer = mesh(
      pole,
      cube,
      0xeb503d,
      -0.44,
      0.65,
      0.13,
      0.19,
      0.89,
      0.05,
    );
    return streamer;
  });
  const prints = seq(16, () =>
    mesh(scene, round, 0xffcc55, 0, 0, 0, 0.13, 0.07, 0.25, true),
  );
  const crown = group();
  crown.position.copy(arena());
  const spirit = crownBeast(crown, 0);
  const flood = ring(scene, 0, 0, 0, 3.6);
  flood.rotation.x = PI / 2;
  flood.material = new T.MeshBasicMaterial({ color: 0xff5134 });
  const inner = ring(scene, 0, 0, 0, 3.6);
  inner.rotation.x = PI / 2;
  inner.material = flood.material;
  const opening = () =>
    run.step === 9 && charge > 0 && charge <= (ringing() ? 0.9 : 0.74);
  function placeFox() {
    fox = spawn(1, p.x - 5, p.z - 6);
    face();
  }
  function aimAt() {
    if (needFox()) return fox?.model?.position || at(fox.x, fox.z);
    if (run.step === 0) return chapel;
    if (tracks()) return steps[max(0, run.step - 2)];
    if (run.step <= 6) return hollow;
    if (run.step === 7) return refuge();
    if (inFight()) return crown.position;
    return fawn.position;
  }
  function face() {
    const v = aimAt();
    yaw =
      inFight() || needFox()
        ? Math.atan2(p.x - v.x, p.z - v.z)
        : trailBearing(v, floor);
    pitch = inFight() ? 0.04 : -0.15;
  }
  function beat(step) {
    run.step = step;
    save();
    note(14 + step);
    if (needFox() && !fox) placeFox();
    face();
  }
  function sceneBeat(title, line, reply, focus) {
    const center = focus.clone().add(V(0, 1.55, 0));
    shot(title, line, center, 6.7, 6);
    film.secondLine = reply;
    film.rail = [
      center.clone().add(V(-5, 3, 9)),
      center.clone().add(V(3, 1, 6)),
      center,
    ];
  }
  const ringAlarm = tool("Warn Redleaf", () => choose("bell"));
  const quiet = tool("Hide the fawn", () => choose("den"));
  const recall = tool("Call fox", () => {
    if (needFox() && !shifting() && !film) {
      if (!fox) placeFox();
      else if (!fox.model || distance(fox.model.position) > 8) {
        fox.x = p.x - 5;
        fox.z = p.z - 6;
        face();
      } else face();
    }
  });
  const use = tool("", () => call());
  if (use.dataset) use.dataset.key = "C";
  function choose(path) {
    if (run.step !== 6 || film || shifting()) return;
    run.path = path;
    crown.position.copy(arena());
    beat(7);
    sceneBeat(
      ringing() ? "The last warning" : "The silent road",
      ringing()
        ? "A hundred families will hear the bell. So will the thing that took her voice."
        : "The fawn tucks its muzzle under my hand. Its breath smells of apples.",
      ringing()
        ? "Nima takes the fawn. I take the rope."
        : "Nima will lead the families out. I must get this one to the den.",
      hollow,
    );
  }
  function call() {
    if (shifting() || film) return;
    if (run.step === 0 && distance(chapel) < 5) {
      beat(1);
      stroke = 3;
      sceneBeat(
        "The third note",
        "Two quick pulls meant run. My sister and I invented a third.",
        "Come and find me. Only she knew that one. How did she teach a fox?",
        chapel,
      );
    } else if (
      run.step === 7 &&
      distance(refuge()) <= 5 &&
      (ringing() || distance(fawn.position) < 6)
    ) {
      beat(8);
      stroke = ringing() ? 4 : 0;
      crown.visible = true;
      crown.rotation.y = Math.atan2(
        p.x - crown.position.x,
        p.z - crown.position.z,
      );
      spirit.tick(t, 0.3, 0);
      sceneBeat(
        "A borrowed voice",
        "From the throat of the beast comes my sister’s laugh.",
        "It gets one thing wrong. She always snorted at the end.",
        crown.position,
      );
    } else if (run.step === 9) {
      if (!opening()) return tell("Wait until the circle turns gold.");
      charge = 0;
      relief = 1.1;
      beat(10);
    } else if (run.step === 11 && distance(fawn.position) < 5) {
      finishLesson(
        "The broken clapper",
        ringing()
          ? "Redleaf wakes in time. The bell’s echo gives you more time to parry in every valley."
          : "The fawn finds its herd. Your first strike after changing bodies deals three more damage in every valley.",
        run.path,
      );
    } else face();
  }
  function skill() {
    if (shifting() || film) return false;
    if (tracks() && body === 1) {
      if (run.step === 1) {
        beat(2);
        return true;
      }
      if (distance(aimAt()) >= 5) {
        face();
        return false;
      }
      if (run.step < 4) {
        beat(run.step + 1);
        return true;
      }
      beat(5);
      sceneBeat(
        "A cut ribbon",
        "Here is the other half of her scarf. Someone tied it around a fawn’s leg.",
        "The knot is loose enough for it to grow. She had time to be kind.",
        hollow,
      );
      return true;
    }
    if (run.step === 10 && distance(crown.position) < 6 && hold <= 0) {
      run.scars++;
      save();
      hold = 0.68;
      relief = 0.55;
      note(14);
      if (run.scars >= 2) {
        beat(11);
        crown.visible = false;
        sceneBeat(
          "The cry underneath",
          "The shell splits. Something small tumbles out. A bronze clapper, wet with sap.",
          "Nine names are scratched into the metal. The first is Nima. She is waiting at Redleaf.",
          fawn.position,
        );
      }
      return false;
    }
    face();
    return false;
  }
  function coach() {
    const close = distance(aimAt()) < 5;
    if (needFox())
      return [
        "Borrow a fox",
        "Your sister fed this one by hand. Look for the red tail.",
        "Click Fox to enter its body. Use Call fox if it wanders.",
      ];
    switch (run.step) {
      case 0:
        return close
          ? [
              "Listen at the bell",
              "A third note. Did you hear it too?",
              "Press C to catch the rope.",
            ]
          : [
              "Reach the chapel",
              "I’m Rill. I saw her running past the bell at dawn.",
              "Press F to face the gold light. Hold W to walk.",
            ];
      case 1:
        return [
          "Find her scent",
          "Smell the apples? She always kept one in her coat.",
          "Press Space to reveal the trail.",
        ];
      case 2:
      case 3:
      case 4:
        return [
          "Track the ribbon    " + (run.step - 1) + " of 3",
          [
            "She tore her scarf here. Find the red cloth.",
            "These hoofprints are too small for a stag.",
            "Listen. Something’s caught in the thorns.",
          ][run.step - 2],
          close
            ? "Press Space to read the scent."
            : "Press F to face the prints. Follow them with W.",
        ];
      case 5:
        return distance(hollow) >= 7
          ? [
              "Go back to the fawn",
              "Don’t leave it caught in the thorns.",
              "Press F and approach the last ribbon.",
            ]
          : [
              "Free the fawn",
              "I need your hands to untie that knot.",
              "Press H to return to your body.",
            ];
      case 6:
        return [
          "Choose who hears us",
          "Warn the village and gain more time to parry. Hide the fawn and strike harder after switching.",
          "Choose Warn Redleaf or Hide the fawn. Your first choice carries into the campaign.",
        ];
      case 7:
        if (ringing())
          return [
            "Sound the alarm",
            "Take the rope. I’ll carry the fawn.",
            "Press F and walk to the chapel. Press C at the bell.",
          ];
        if (distance(fawn.position) > 5)
          return [
            "Wait for the fawn",
            "Give it a moment to catch up.",
            "Stay still until the fawn reaches you.",
          ];
        return [
          "Lead it to shelter",
          "I know a hollow in the roots. The beast cannot reach it.",
          "Press F and walk to the den. Press C with the fawn nearby.",
        ];
      case 8:
        return charge > 0
          ? [
              "Escape the echo",
              "That red mark is where it will strike. I can shield you here.",
              "Hold A or D to leave the circle before it closes.",
            ]
          : [
              "Draw the echo",
              "I’ll protect you while you learn its call.",
              "Press F. Walk within ten metres of the beast.",
            ];
      case 9:
        return opening()
          ? ["Parry now", "Gold. Answer it!", "Press C now."]
          : [
              "Turn its cry back",
              "The next cry has a second note. Wait for gold.",
              charge > 0
                ? "Stay near the beast. Press C when the circle turns gold."
                : "Press F and walk within ten metres.",
            ];
      case 10:
        return [
          "Break the shell    " + run.scars + " of 2",
          "The echo is stunned. Its voice belongs to your sister.",
          distance(crown.position) < 6
            ? hold > 0
              ? "Let your breath return."
              : "Press Space to strike."
            : "Press F and approach within six metres.",
        ];
      default:
        return [
          "Take the clapper",
          "Nima keeps the ledger of missing children. Take this to her.",
          "Press F and walk to the fawn. Press C to leave for Redleaf.",
        ];
    }
  }
  function rehearse(dt) {
    const d = distance(crown.position);
    crown.rotation.y = Math.atan2(
      p.x - crown.position.x,
      p.z - crown.position.z,
    );
    if (run.step === 10) {
      crown.position.y = floor(crown.position.x, crown.position.z) - 0.7;
    } else if (charge > 0) {
      const before = opening();
      charge = max(0, charge - dt);
      if (!before && opening()) note(24);
      if (charge === 0) {
        delay = 0.95;
        if (run.step === 8 && distance(flood.position) > 3.6) beat(9);
        else {
          note(5);
          tell(
            run.step === 8
              ? "Safe here. Move out of the next red circle."
              : "Safe here. Press C when gold flashes.",
          );
        }
      }
    } else if ((delay -= dt) <= 0 && d <= 10) {
      charge = 2.65;
      flood.position.copy(at(p.x, p.z, 0.26));
      inner.position.copy(flood.position);
      note(4);
    }
    flood.visible = inner.visible = charge > 0;
    inner.scale.setScalar(charge / 2.65);
    flood.material.color.setHex(opening() ? 0xffdf54 : 0xff4727);
    const danger = charge ? 1 - charge / 2.65 : 0;
    spirit.tick(t, danger, min(1, relief * 2));
    bossPulse("The borrowed voice", 1 - run.scars / 2, danger);
  }
  function tick(dt, id, transfer) {
    t += dt;
    body = id;
    stroke = max(0, stroke - dt);
    hold = max(0, hold - dt);
    relief = max(0, relief - dt);
    bell.rotation.z = sin(5.2 * t) * (run.step === 0 ? 0.29 : stroke * 0.2);
    rill.tick(t, false);
    rill.wave(t, run.step === 0);
    rill.rotation.y = Math.atan2(rill.position.x - p.x, rill.position.z - p.z);
    knot.visible = run.step <= 5;
    clapper.visible = run.step === 11;
    clapper.position
      .copy(fawn.position)
      .add(V(-0.8, 1.1 + 0.13 * sin(t * 3), 0.2));
    clapper.rotation.y = t * 2;
    tether.visible = run.step === 0 && !!fox?.model;
    if (tether.visible) {
      const grip = bell.localToWorld(V(0, -3.86, 0));
      const tip = fox.model.position.clone().add(V(0, 0.71, 0));
      tether.position.lerpVectors(grip, tip, 0.5);
      tether.scale.y = grip.distanceTo(tip);
      tether.quaternion.setFromUnitVectors(up, tip.sub(grip).normalize());
    }
    if (!transfer && !film) {
      if (tracks() && body === 1) fox = null;
      if (needFox() && !fox) placeFox();
      if (run.step === 5 && body === 0 && distance(hollow) < 7) beat(6);
      if (run.step === 7) {
        const v = ringing() ? refuge() : p;
        const q = fawn.position;
        const d = Math.hypot(v.x - q.x, v.z - q.z);
        if (d > 2) {
          const u = min(1, (dt * (ringing() ? 15 : 7.6)) / d);
          q.x = mix(q.x, v.x, u);
          q.z = mix(q.z, v.z, u);
          q.y = floor(q.x, q.z);
          fawn.rotation.y = Math.atan2(q.x - v.x, q.z - v.z);
        }
      }
    }
    fawn.tick(t, run.step === 7);
    if (run.step >= 8 && ringing()) {
      fawn.position.copy(at(chapel.x + 1, chapel.z - 1));
    }
    crown.visible = inFight();
    if (inFight() && !transfer) rehearse(dt);
    else flood.visible = inner.visible = false;
    const target = aimAt();
    guide.position.copy(target);
    guide.visible = targetTag.enabled =
      !needFox() && !inFight() && run.step !== 6;
    targetTag.el.textContent =
      run.step === 0
        ? "Chapel"
        : tracks()
          ? "Ribbon"
          : run.step === 7
            ? ringing()
              ? "Chapel"
              : "Den"
            : "Fawn";
    if (run.step === 1) guide.visible = targetTag.enabled = false;
    fire.rotation.y = t * 1.4;
    for (const [i, ribbon] of sign.entries())
      ribbon.rotation.z = 0.42 + 0.23 * sin(t * 3 + i);
    const trace = tracks() && run.step > 1 && body === 1;
    prints.forEach((foot, i) => {
      foot.visible = trace;
      if (!trace) return;
      const u = (i + 0.33) / prints.length;
      const from = run.step === 2 ? chapel : steps[run.step - 3];
      const x = mix(from.x, target.x, u) + (i % 2 ? 0.17 : -0.17);
      const z = mix(from.z, target.z, u);
      foot.position.copy(at(x, z, 0.13));
      foot.rotation.y = Math.atan2(target.x - from.x, target.z - from.z);
      foot.scale.y = 0.075 + 0.045 * sin(t * 4 - i * 0.6);
    });
    const [task, line, key] = coach();
    goal(task);
    info(headingTo(target));
    meter(wildlife[id]);
    mentor("Rill", line, key);
    $("#chapter").textContent = "The Hollow Bell";
    ringAlarm.hidden = quiet.hidden = run.step !== 6;
    recall.hidden = !needFox();
    use.hidden = ![0, 7, 9, 11].includes(run.step);
    use.textContent =
      run.step === 0
        ? "Listen"
        : run.step === 7
          ? ringing()
            ? "Ring bell"
            : "Shelter"
          : run.step === 9
            ? "Parry"
            : "Depart";
    btn.hidden = !((tracks() && body === 1) || run.step === 10);
    btn.textContent = run.step === 10 ? "Strike" : "Read scent";
  }
  journal = () =>
    "<h3>The Hollow Bell</h3><p>" +
    coach().join(". ") +
    "</p><p>F faces the next stop. Click a fox to borrow its body. Space reads scent. H returns you to human form. C interacts or parries.</p>";
  if (needFox()) placeFox();
  face();
  return {
    tick,
    face,
    call,
    skill,
    get species() {
      return needFox() ? 1 : 0;
    },
    get rivalRange() {
      return inFight() ? distance(crown.position) : Infinity;
    },
  };
}

// The Walking City. The last cleared encounter is the camp on reload.
// No wall clock, automatic depletion between sessions or separate save slot.
function walkingCity(floor, spawn, arch, shifting, campaign) {
  const s = book.antlers;
  const chapters = [
    [
      "The empty school",
      -82,
      -95,
      [1, 5, 7],
      "Nima counted the children three times. Twelve empty chairs. At dusk, twelve small windows lit up between a stag’s antlers.",
      "Children",
      "Wheat",
      "The children know an old guard song.",
      "Seeds rattle inside twelve lunch tins.",
    ],
    [
      "A missing tide",
      -338,
      -267,
      [6, 7, 1],
      "Iris used to read the weather from her mast. She says the next tide will come over the mountains.",
      "Pilots",
      "Salt",
      "The pilots teach you to read the wind.",
      "The salt keeps the last fish fresh.",
    ],
    [
      "The hollow pines",
      62,
      -484,
      [5, 1, 6],
      "Orin felled a pine and heard a woman scream. The trees hold everyone the crown took. Their roots hurt when they walk.",
      "Carpenters",
      "Pine cones",
      "The carpenters bolt a second school to the first.",
      "The cones split open when your sister laughs.",
    ],
    [
      "The bride of snow",
      407,
      -413,
      [7, 6, 5],
      "Asha has been waiting under a frozen arch for thirty years. A silver bird brings a new invitation each spring.",
      "Wedding party",
      "Apple trees",
      "Asha spots her bride among the children’s teachers.",
      "The blossom smells like Asha’s wedding cake.",
    ],
    [
      "The fever garden",
      624,
      24,
      [1, 7, 5],
      "Venn saved a single hive. It can feed one village. More if a city can learn to move with the flowers.",
      "Beekeepers",
      "The hive",
      "The keepers promise honey at the next stop.",
      "The first worker draws a map on the glass.",
    ],
    [
      "The borrowed orchard",
      379,
      405,
      [6, 5, 1],
      "Tali dug up her father’s orchard and found your sister’s boots underneath. A thin root still curls through the lace.",
      "Farmers",
      "Rootstock",
      "The farmers remember exactly where they buried the boots.",
      "A white shoot follows every footprint.",
    ],
    [
      "The great unbinding",
      29,
      612,
      [7, 5, 6],
      "Your sister speaks from every window. The stag can carry one more promise. Give it a place to rest, or swear never to fence it in.",
    ],
  ];
  const home = [119, 93];
  const at = (x, z, h = 0) => V(x, floor(x, z) + h, z);
  const stage = () => chapters[s.leg];
  const end = () => s.stage === 3;
  const kin = () => s.choices.filter(Boolean).length;
  const stores = () => s.choices.length - kin();
  const type = () => (end() ? 0 : stage()[3][s.stage]);
  const station = (i, j) => {
    if (j < 0) return i ? station(i - 1, 2) : at(...home);
    const [x, z] = i ? chapters[i - 1].slice(1, 3) : home;
    const u = (j + 1) / 3;
    const bend = j === 2 ? 0 : (j ? 63 : -52) * (i % 2 ? -1 : 1);
    return clearMarker(
      at(
        mix(x, chapters[i][1], u) + bend,
        mix(z, chapters[i][2], u) - bend * 0.42,
      ),
      floor,
    );
  };
  let anchor,
    origin,
    goalPoint = V(),
    bird,
    form = 0,
    t = 0,
    clock = 0,
    beats = 0,
    lock = 0,
    hearts = 3,
    engaged = false,
    closeCall = 0,
    following = false;
  const gap = (v) => Math.hypot(p.x - v.x, p.z - v.z);
  const needed = () => type() && family(form) !== type();
  const world = group();
  arch.visible = false;
  const stag =
    isSoftware || typeof window === "undefined" ? creature(2) : walkingHart();
  world.add(stag);
  stag.scale.setScalar(6.6);
  const feet = stag.children.filter((o) => o.isGroup && o.position.y === 1.25);
  // Follow the actual slope below the planted hooves. Maintain the stride
  // arc above the surface on the swinging half of each step.
  const hoof = V();
  function plantHooves() {
    stag.updateMatrixWorld(true);
    for (const leg of feet) {
      const lift = max(0, sin(leg.rotation.x)) * 0.88;
      let reach = 1;
      for (let pass = 0; pass < 2; pass++) {
        hoof
          .set(
            leg.position.x,
            0,
            leg.position.z - 1.25 * reach * sin(leg.rotation.x),
          )
          .applyMatrix4(stag.matrixWorld);
        const drop = stag.position.y + 8.25 - floor(hoof.x, hoof.z) - lift;
        reach = clamp(drop / (8.25 * cos(leg.rotation.x)), 0.38, 1.86);
      }
      leg.scale.y = reach;
    }
  }
  const town = group(stag, 0, 1.67, 0.19);
  const timber = [],
    windows = [],
    roofs = [],
    ribs = [];
  // Hanging timber homes, copper chimney caps and two tiers of lit galleries.
  for (const side of [-1, 1]) {
    for (let i = 0; i < 8; i++) {
      const z = i * 0.18 - 0.5,
        x = side * (0.47 + 0.07 * cos(i)),
        h = 0.25 + 0.11 * sin(i * 1.3);
      timber.push(
        [x, h / 2, z, 0.25, h, 0.17, 0x8e5237],
        [x + 0.08 * side, 0.04, z, 0.31, 0.022, 0.19, 0x512820],
      );
      roofs.push([
        x,
        h + 0.075,
        z,
        0.216,
        0.16,
        0.149,
        i % 2 ? 0x1b5753 : 0x954025,
        0,
        PI / 4,
      ]);
      ribs.push([x - 0.08 * side, h + 0.09, z, 0.038, 0.17, 0.032, 0xd79951]);
      for (let j = 0; j < 2; j++)
        windows.push([
          x + 0.13 * side,
          h * 0.65,
          z - 0.045 + j * 0.09,
          0.012,
          0.055,
          0.047,
          i % 3 ? 0xffd77d : 0xff9b57,
        ]);
    }
    for (let k = 0; k < 6; k++)
      ribs.push([
        side * 0.36,
        -0.31,
        k * 0.22 - 0.39,
        0.038,
        0.87,
        0.04,
        0xae7a46,
        0,
        0,
        -side * 0.3,
      ]);
  }
  timber.push([0, 0, 0.08, 1.4, 0.08, 1.58, 0x704534]);
  finishSurface(batch(town, cube, timber), "wood");
  finishSurface(batch(town, new T.ConeGeometry(1, 1, 4), roofs), "slate");
  batch(town, cube, ribs);
  batch(town, cube, windows, false, new T.MeshBasicMaterial());
  const cargo = chapters.slice(0, 6).map((_, i) => {
    const lamp = group(town, 0, 0.06, -0.51 + 0.22 * i);
    mesh(lamp, rod, 0xad7c43, 0, 0.22, 0, 0.022, 0.44, 0.022);
    const flame = mesh(
      lamp,
      round,
      0x64ffc1,
      0,
      0.5,
      0,
      0.095,
      0.14,
      0.095,
      true,
    );
    // Each choice has its own lamp colour. Do not recolour shared materials.
    flame.material = flame.material.clone();
    lamp.userData.flame = flame;
    for (const side of [-1, 1]) {
      const balcony = group(lamp, side * 0.67, 0.01, 0);
      lamp.userData[side === 1 ? "crew" : "store"] = balcony;
      if (side === 1) {
        mesh(balcony, rod, 0xd96320, 0, 0.045, 0, 0.028, 0.09, 0.03);
        mesh(balcony, round, 0xde9658, 0, 0.113, 0, 0.028, 0.032, 0.028);
        mesh(balcony, rod, 0x284862, 0, 0.139, 0, 0.038, 0.017, 0.038);
      } else {
        mesh(balcony, rod, 0x9f6b47, 0, 0.045, 0, 0.042, 0.09, 0.042);
        for (const y of [0.015, 0.073])
          mesh(balcony, rod, 0x534f40, 0, y, 0, 0.044, 0.012, 0.044);
      }
    }
    return lamp;
  });
  function markCargo(i) {
    const { flame, crew, store } = cargo[i].userData;
    flame.material.color.setHex(s.choices[i] ? 0xffba56 : 0x64ffc1);
    crew.visible = !!s.choices[i];
    store.visible = !crew.visible;
  }
  s.choices.forEach((_, i) => markCargo(i));
  const roots = group(world);
  const shoots = [],
    blossoms = [];
  for (let i = 0; i < 39; i++) {
    const a = 2.4 * i,
      d = 3 + i * 0.17,
      h = 1 + 0.68 * cos(i * 2.77);
    const x = sin(a) * d,
      z = cos(a) * d;
    shoots.push([x, h / 2, z, 0.061, h, 0.061, 0xede6b1]);
    for (let j = 0; j < 4; j++)
      blossoms.push([
        x + 0.21 * cos(j * 1.57),
        h + 0.11 * sin(i + j),
        z + 0.21 * sin(j * 1.57),
        0.22,
        0.26,
        0.21,
        0xffd38a,
      ]);
  }
  batch(roots, rod, shoots, false);
  batch(roots, ball, blossoms, false, new T.MeshBasicMaterial());
  roots.visible = false;
  let bloom = s.ending === "Roots" ? 1 : 0;
  const crew = ranger(true);
  world.add(crew);
  const birdModel = creature(10);
  world.add(birdModel);
  birdModel.scale.setScalar(3.5);
  const signal = gem(world, 0, 0, 0, 0xffdd7e);
  const border = ring(world, 0, 1, 0, 1, 0xff995e);
  border.rotation.x = PI / 2;
  const glints = seq(12, (i) =>
    mesh(world, ball, 0xa7ffde, 0, 0, 0, 0.09, 0.13, 0.36, true),
  );
  const lockHouse = group(world);
  const blocks = [];
  for (let i = 0; i < 16; i++) {
    const a = (i * tau) / 16;
    blocks.push([
      2.35 * sin(a),
      2.6 + 2.35 * cos(a),
      0,
      0.89,
      0.57,
      0.55,
      i % 2 ? 0x772a21 : 0x92512f,
      0,
      0,
      -a,
    ]);
  }
  finishSurface(batch(lockHouse, cube, blocks), "metal");
  const dial = box(lockHouse, 0xffeeba, 0, 2.6, 0, 0.11, 3.8, 0.11, true);
  const guard = seq(3, () => {
    const a = creature(7);
    world.add(a);
    return a;
  });
  const guide = tag(signal, "Trail", () => face(), 1.2, 180);
  const give = tool("", () => choose(true)),
    carry = tool("", () => choose(false));
  const leave = tool("Return to valley", () => {
    if (film || shifting()) return;
    s.active = false;
    save();
    start(mode);
  });
  const recall = tool("", call);
  const ready = () => !film && !shifting();
  // The rescue is a detour from the first crossing of each camp. Use the
  // campaign save for both rewards and expenditure, including mid-crossing.
  const young = [
    [1, "Soot", "A school ribbon trails from one ear."],
    [2, "Reed", "A loop of fishing line cuts into his ankle."],
    [5, "Bramble", "She keeps calling into the stump of a pine."],
    [4, "Pip", "A wedding ring lies in the snow by his feet."],
    [7, "Clover", "She has honey on her muzzle and a swollen nose."],
    [11, "Ash", "He sleeps in the hollow of a muddy boot."],
  ];
  s.rescues ??= {};
  s.wards ??= 0;
  const canTrack = () => !s.stage && s.leg < young.length && !s.rescues[s.leg];
  let cub,
    nest,
    trust = 0,
    scare = 0;
  const rescue = tool("", () => {
    if (!ready() || !canTrack()) return;
    if (s.tracking) {
      s.tracking = null;
      cub.visible = false;
      place();
      face();
    } else {
      s.tracking = "search";
      beginTrail();
    }
    save();
  });
  const adopt = tool("Take aboard", () => finishTrail(true));
  const escort = tool("Lead home", () => {
    if (!ready() || s.tracking !== "trust" || !nearCub()) return;
    s.tracking = "lead";
    save();
    face();
  });
  function beginTrail() {
    const angle = s.leg * 2.4 + 0.85;
    const point = (a, r) =>
      clearMarker(at(origin.x + r * sin(a), origin.z + r * cos(a)), floor);
    nest = point(angle + 1.8, 72);
    if (!cub || cub.userData.camp !== s.leg) {
      if (cub) world.remove(cub);
      cub = creature(young[s.leg][0]);
      cub.userData.camp = s.leg;
      cub.scale.multiplyScalar(0.78);
      world.add(cub);
    }
    cub.visible = true;
    cub.position.copy(point(angle, 47));
    trust = scare = 0;
    engaged = false;
    face();
  }
  const nearCub = () => p.distanceTo(cub.position) <= 7;
  function finishTrail(aboard) {
    if (!ready() || !canTrack() || !nearCub()) return;
    if (
      aboard ? s.tracking !== "trust" : s.tracking !== "lead" || gap(nest) > 7
    )
      return;
    const name = young[s.leg][1];
    s.rescues[s.leg] = aboard ? "city" : "den";
    if (aboard) s.wards++;
    else campaign.amber += 3;
    s.tracking = null;
    save();
    cub.visible = false;
    place();
    shot(
      name,
      aboard
        ? name + " takes the night watch. The next missed guard costs no heart."
        : "Two bright eyes appear at the den. " +
            name +
            " runs to meet them. You find three pieces of amber in the bedding.",
      aboard ? town.getWorldPosition(V()) : nest.clone(),
      6,
      aboard ? 12 : 5,
    );
  }
  function rescueTick(dt) {
    const [species, name, story] = young[s.leg];
    const d = p.distanceTo(cub.position);
    const leading = s.tracking === "lead";
    const choosing = s.tracking === "trust";
    const active = dt > 0 && !film;
    const rushed = keys.ShiftLeft && inputs().length() > 0.1;
    let moving = false;
    if (active && !leading && !choosing) {
      scare = max(0, scare - dt);
      if (rushed && d < 17) {
        if (!scare) note(1);
        scare = 3;
      }
      trust = scare || d > 7 ? 0 : min(1, trust + dt / 2);
    }
    if (leading && active && d > 2.2 && d <= 18) {
      const q = cub.position;
      const old = q.clone();
      q.lerp(p, min(1, (dt * 8) / d));
      q.y = floor(q.x, q.z);
      slideScenery(old, q, 0.4, 1);
      q.y = floor(q.x, q.z);
      moving = true;
    }
    cub.rotation.y = Math.atan2(cub.position.x - p.x, cub.position.z - p.z);
    cub.tick(t, moving);
    goalPoint.copy(leading && d <= 18 ? nest : cub.position);
    signal.position.copy(goalPoint).y += 2.2;
    signal.rotation.y = t;
    signal.visible = guide.enabled = true;
    guide.el.textContent = leading && d <= 18 ? "Den" : name;
    border.position.copy(cub.position).y += 0.24;
    border.visible = !leading;
    border.scale.setScalar(1 + 4 * (1 - trust));
    border.material.color.setHex(scare ? 0xdf5146 : 0x9affdc);
    birdModel.visible = lockHouse.visible = false;
    for (const item of guard) item.visible = false;
    for (const item of glints) item.visible = false;
    recall.hidden = true;
    adopt.hidden = escort.hidden = !choosing || !nearCub();
    const home = leading && gap(nest) <= 7 && nearCub();
    btn.hidden = !(home || (!choosing && !leading && trust >= 1));
    btn.textContent = leading ? "Release" : "Befriend";
    $("#chapter").textContent = "The Walking City";
    meter(
      name +
        "    " +
        wildlife[species] +
        "    " +
        (leading
          ? "Gap " + Math.round(d) + " m"
          : choosing
            ? story
            : "Trust " + Math.round(trust * 100) + "%"),
    );
    info(headingTo(goalPoint) + "    F to aim    Shields " + s.wards);
    goal(
      leading
        ? home
          ? "Press Space to reunite the family."
          : d > 18
            ? "Go back. " + name + " lost sight of you."
            : d > 10
              ? "Slow down. Let " + name + " catch up."
              : "Walk to the den. Keep " + name + " within 18 m."
        : choosing
          ? nearCub()
            ? "Take aboard for one shield or lead home for three amber."
            : "Return to " + name + "."
          : scare
            ? "Stop sprinting. " + name + " needs a moment."
            : d > 7
              ? "Walk to " +
                name +
                ". Do not sprint. H returns you to human form."
              : trust >= 1
                ? "Press Space to offer your hand."
                : "Stay close to earn trust.",
    );
  }
  function call() {
    if (s.tracking) return face();
    if (!ready() || !needed()) return face();
    if (closeCall > 0 && bird && (!bird.model || gap(bird.model.position) < 28))
      return face();
    const q = clearMarker(at(p.x - sin(yaw) * 7, p.z - cos(yaw) * 7), floor);
    bird = spawn(type(), q.x, q.z);
    closeCall = 5;
    face();
  }
  function face() {
    const q =
      s.tracking && cub
        ? s.tracking === "lead" && p.distanceTo(cub.position) <= 18
          ? nest
          : cub.position
        : needed() && bird?.model
          ? bird.model.position
          : goalPoint;
    yaw = trailBearing(q, floor);
    pitch =
      !s.tracking && type() === 6 && !needed()
        ? clamp(Math.atan2(q.y - p.y, max(4, gap(q))) - 0.12, -0.65, 0.61)
        : -0.14;
    pendingX = pendingY = 0;
  }
  function place() {
    beats = clock = lock = closeCall = 0;
    engaged = following = false;
    hearts = 3 + Math.floor(stores() / 2);
    bird = null;
    anchor = station(s.leg, min(s.stage, 2));
    origin = station(s.leg, s.stage - 1);
    stag.position.copy(origin);
    stag.position.x -= s.leg === 0 && s.stage === 0 ? 16 : 12;
    stag.position.y = floor(stag.position.x, stag.position.z);
    goalPoint.copy(anchor);
    crew.position.copy(anchor);
    lockHouse.position.copy(anchor);
    if (type() === 6) goalPoint.y += 18;
    face();
  }
  function choose(people) {
    if (!ready() || !end() || s.ending || gap(anchor) > 13) return;
    const a = stage();
    if (s.leg === 6) {
      s.ending = people ? "Road" : "Roots";
      campaign.amber += kin() + stores() * 2;
      if (!people) campaign.heart += 2;
      save();
      shot(
        people ? "The moving school" : "A forest of names",
        people
          ? "Your sister opens the school door. A child asks how to spell home. She points to the hoofprints. Your strikes gain one damage."
          : "The antlers push into the earth. A thousand white shoots spell the names of the missing. Your heart gains two beats.",
        town.getWorldPosition(V()),
        9,
        12,
      );
      return;
    }
    s.choices.push(people);
    markCargo(s.leg);
    s.leg++;
    s.stage = 0;
    place();
    save();
    shot(
      a[people ? 7 : 8],
      stage()[4],
      stag.position.clone().add(V(0, 11, 0)),
      9,
      15,
    );
  }
  function advance() {
    s.stage++;
    save();
    note(26);
    place();
    if (end())
      shot(
        stage()[0],
        s.leg === 6
          ? "She puts the key in your hand. Choose a permanent home or an open road."
          : "One berth remains on this deck. People extend your timing window. Stores fortify your shelter and yield more amber.",
        crew.position,
        6,
        5,
      );
  }
  const count = () => (type() === 1 ? 4 : type() === 6 ? 3 : s.leg > 4 ? 5 : 3);
  const interval = () =>
    type() === 7 ? 3.7 - s.leg * 0.16 : 2.85 - s.leg * 0.13;
  const opening = () => clock > interval() - (0.82 + 0.08 * kin());
  function hurt() {
    clock = 0;
    note(1);
    if (s.wards > 0) {
      s.wards--;
      save();
      tell("A warning cry saves a heart.");
      return;
    }
    if (--hearts <= 0) {
      s.breaks++;
      save();
      place();
      tell("The city retreats. Earlier crossings are safe.");
    }
  }
  function use() {
    if (!ready() || end() || lock > 0) return false;
    if (s.tracking) {
      if (s.tracking === "lead") finishTrail(false);
      else if (s.tracking === "search" && trust >= 1 && nearCub()) {
        s.tracking = "trust";
        save();
        note(23);
      }
      return false;
    }
    if (needed()) {
      call();
      return false;
    }
    const k = type();
    if (gap(goalPoint) > (k === 7 ? 13 : 8)) return false;
    if (k === 6 && abs(goalPoint.y - p.y) > 7) return false;
    if ([7, 5].includes(k)) {
      if (!engaged) return false;
      if (!opening()) {
        hurt();
        tell("Too early. Wait for gold.");
        return false;
      }
      clock = 0;
    }
    beats++;
    lock = 0.42;
    note(14 + beats);
    if (beats >= count()) advance();
    return false;
  }
  function tick(dt, id, transfer) {
    form = id;
    t += dt;
    const k = type();
    const live = !transfer && !film;
    if (live) {
      lock = max(0, lock - dt);
      closeCall = max(0, closeCall - dt);
    }
    const distance = gap(anchor);
    const center = stag.position;
    const lead = gap(center);
    following = lead > 18 && s.ending !== "Roots";
    roots.visible = s.ending === "Roots";
    if (roots.visible) {
      bloom = min(1, bloom + dt * 0.34);
      roots.position.copy(center);
      roots.scale.setScalar(smooth(0, 1, bloom));
    }
    if (following && live) {
      const u = min(1, (dt * (13 + 0.24 * lead)) / lead);
      const before = center.clone();
      center.x = mix(center.x, p.x, u);
      center.z = mix(center.z, p.z, u);
      center.y = floor(center.x, center.z);
      slideScenery(before, center, 1.4, 6);
      center.y = floor(center.x, center.z);
      const turn = Math.atan2(center.x - p.x, center.z - p.z) - stag.rotation.y;
      stag.rotation.y += Math.atan2(sin(turn), cos(turn)) * (1 - exp(-4 * dt));
    }
    stag.tick(t * 0.58, following);
    plantHooves();
    town.rotation.z = 0.025 * sin(t * 2);
    cargo.forEach((o, i) => (o.visible = i < s.choices.length));
    crew.visible = end();
    if (end()) {
      crew.tick(t, false);
      crew.wave(t, true);
    }
    adopt.hidden = escort.hidden = true;
    rescue.hidden = !canTrack();
    if (canTrack())
      rescue.textContent = s.tracking
        ? "Leave trail"
        : "Track " + wildlife[young[s.leg][0]].toLowerCase();
    if (s.tracking) return rescueTick(live ? dt : 0);
    birdModel.visible = k === 6;
    lockHouse.visible = k === 5;
    if (k === 1) {
      const u = (beats + 1) / 4;
      const x = mix(origin.x, anchor.x, u) + sin(u * tau) * 23,
        z = mix(origin.z, anchor.z, u);
      goalPoint.copy(clearMarker(at(x, z), floor));
    } else if (k === 6) {
      const angle = t * 0.39 + beats * 2;
      goalPoint.copy(
        at(
          anchor.x + sin(angle) * 18,
          anchor.z + cos(angle) * 18,
          19 + sin(angle * 2) * 6,
        ),
      );
      birdModel.position.copy(goalPoint);
      birdModel.rotation.y = angle - PI / 2;
      birdModel.tick(t, true);
    } else goalPoint.copy(anchor);
    if ((k === 7 || k === 5) && !needed() && distance < 12 && live) {
      engaged = true;
      clock += dt;
      if (clock >= interval()) hurt();
    } else engaged = false;
    guard.forEach((o, i) => {
      o.visible = k === 7;
      if (!o.visible) return;
      const a = (i * tau) / 3 + beats * 0.85,
        r = 3 + 13 * (1 - clock / interval());
      o.position.copy(at(anchor.x + r * sin(a), anchor.z + r * cos(a)));
      o.rotation.y = a;
      o.tick(t, engaged);
    });
    dial.rotation.z = (tau * clock) / interval();
    lockHouse.rotation.y = Math.atan2(p.x - anchor.x, p.z - anchor.z);
    glints.forEach((g, i) => {
      g.visible = k === 1 && !needed();
      if (!g.visible) return;
      const u = (i + 0.5) / 12;
      g.position.copy(
        at(
          mix(p.x, goalPoint.x, u),
          mix(p.z, goalPoint.z, u),
          0.4 + 0.21 * sin(t * 4 - i),
        ),
      );
      g.rotation.y = Math.atan2(p.x - goalPoint.x, p.z - goalPoint.z);
    });
    signal.position.copy(goalPoint).y += k === 6 ? 3 : 2;
    signal.rotation.y = t;
    guide.enabled = !needed() && !s.ending;
    signal.visible = guide.enabled;
    border.visible = engaged;
    border.position.copy(anchor).y += 0.56;
    border.scale.setScalar(1 + 7 * (1 - clock / interval()));
    border.material.color.setHex(opening() ? 0xffdb35 : 0xdf5146);
    const name = wildlife[k];
    const close = gap(goalPoint) < (k === 7 ? 12 : 8);
    const right = k !== 6 || abs(goalPoint.y - p.y) < 7;
    const action =
      k === 1
        ? "Read scent"
        : k === 5
          ? "Break seal"
          : k === 6
            ? "Catch raven"
            : "Howl";
    btn.hidden = !!needed() || end();
    btn.textContent = engaged && opening() ? "Now" : action;
    recall.hidden = !needed();
    recall.textContent = "Call " + name.toLowerCase();
    give.hidden = carry.hidden = !end() || !!s.ending || distance > 13;
    give.textContent = s.leg === 6 ? "Keep moving" : stage()[5];
    carry.textContent = s.leg === 6 ? "Take root" : stage()[6];
    guide.el.textContent = end() ? "Conductor" : action;
    $("#chapter").textContent = "The Walking City";
    meter(
      stage()[0] +
        "    " +
        (s.leg + 1) +
        " of 7    " +
        (end()
          ? "Camp"
          : name + "    " + beats + " of " + count() + "    Hearts " + hearts),
    );
    info(
      headingTo(goalPoint) +
        "    F to aim    " +
        kin() +
        " crews    " +
        stores() +
        " stores" +
        (s.wards ? "    Shields " + s.wards : ""),
    );
    goal(
      s.ending
        ? "The city is safe. Return to the valley."
        : end()
          ? distance > 13
            ? "Find the conductor."
            : s.leg === 6
              ? "Take root for health or keep moving for power."
              : "Choose your passengers or their stores."
          : needed()
            ? "Press C to call a " + name.toLowerCase() + ". Click it to shift."
            : !close || !right
              ? k === 6
                ? "Follow the raven. F adjusts your altitude."
                : "Follow the light. Hold Shift to sprint."
              : k === 1 || k === 6
                ? action + " with Space."
                : !engaged
                  ? "Step closer."
                  : opening()
                    ? "Gold! Press Space now."
                    : "Wait for gold. " +
                      (interval() - clock).toFixed(1) +
                      " s to impact.",
    );
  }
  journal = () =>
    "<h3>The Walking City</h3><p>" +
    stage()[4] +
    "</p><p>Before the first crossing at each of six camps, track a lost animal. Walk close and gain trust. A night watch saves a heart on a missed guard. Escort the animal home instead for three amber. Leave trail abandons the current attempt.</p><p>Shields " +
    s.wards +
    Object.entries(s.rescues)
      .map(
        ([id, fate]) =>
          "</p><p>" +
          young[id][1] +
          (fate === "city"
            ? " joined the night watch."
            : " returned to the den."),
      )
      .join("") +
    "</p><p>Press C to call the required animal. Click it to borrow its body. Use F to aim. Use Space to read scent or catch a raven. As a wolf or bear wait for gold before you use Space. Each crew widens that window. Every two stores add a heart. Your cargo earns amber at the final stop.</p>" +
    s.choices
      .map(
        (v, i) =>
          "<p>" + chapters[i][0] + "    " + chapters[i][v ? 7 : 8] + "</p>",
      )
      .join("") +
    "<p>Retreats    " +
    s.breaks +
    "</p>";
  place();
  p.copy(clearMarker(origin.clone(), floor));
  if (s.tracking) beginTrail();
  tick(0, 0, null);
  face();
  if (!s.intro) {
    s.intro = true;
    yaw = PI / 2;
    pitch = 0.5;
    zoom = zoomTarget = 1.72;
    save();
    shot(
      "The Walking City",
      stage()[4],
      stag.position.clone().add(V(0, 10, 0)),
      9,
      15,
    );
  }
  return {
    tick,
    face,
    call,
    skill: use,
    get species() {
      return type();
    },
    get rivalRange() {
      return engaged ? gap(anchor) : Infinity;
    },
  };
}

// Loft elliptical rings through anatomically distinct shoulders, belly, hocks
// and muzzle. Only the animal carrying the town needs this near-camera rig.
function walkingHart() {
  const body = group(),
    legs = [],
    ears = [];
  const coat = 0x985031,
    tawny = 0xbe7747,
    sock = 0x533126,
    ivory = 0xf3d19b;
  const sphere = new T.SphereGeometry(1, 20, 14);
  function oval(parent, tone, x, y, z, w, h, d) {
    const m = mesh(
      parent,
      sphere,
      new T.MeshStandardMaterial({ color: tone, roughness: 0.78 }),
      x,
      y,
      z,
      w,
      h,
      d,
    );
    return m;
  }
  // Each row contains distance along the spine, centre height, radii and tint.
  function shape(parent, rows, vertical = false) {
    const g = new T.BufferGeometry(),
      positions = [],
      uv = [],
      colors = [],
      index = [];
    const n = 24;
    for (let i = 0; i < rows.length; i++) {
      const [z, y, w, h, color] = rows[i];
      for (let j = 0; j <= n; j++) {
        const a = (tau * j) / n;
        const light = vertical ? 0.94 : 0.92 + 0.08 * cos(a);
        const tint = C(color).multiplyScalar(light);
        const [u, v] = [w * sin(a), y + h * cos(a)];
        if (vertical) positions.push(u, z, v);
        else positions.push(u, v, z);
        colors.push(tint.r, tint.g, tint.b);
        uv.push(j / n, i / (rows.length - 1));
        if (i && j) {
          const k = i * (n + 1) + j,
            l = k - n - 1;
          if (vertical) index.push(l - 1, l, k, k, k - 1, l - 1);
          else index.push(l - 1, k - 1, k, k, l, l - 1);
        }
      }
    }
    g.setIndex(index);
    g.setAttribute("position", new T.Float32BufferAttribute(positions, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    const m = mesh(
      parent,
      g,
      new T.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.92,
        side: T.DoubleSide,
      }),
    );
    finishSurface(m, "leather", 3, 3);
    return m;
  }
  shape(body, [
    [-0.98, 1.46, 0.004, 0.004, sock],
    [-0.88, 1.42, 0.23, 0.29, sock],
    [-0.71, 1.32, 0.35, 0.428, coat],
    [-0.45, 1.26, 0.361, 0.443, coat],
    [-0.08, 1.25, 0.351, 0.404, tawny],
    [0.25, 1.27, 0.322, 0.346, tawny],
    [0.58, 1.3, 0.365, 0.395, coat],
    [0.78, 1.34, 0.319, 0.321, coat],
    [0.94, 1.35, 0.18, 0.246, ivory],
    [0.99, 1.36, 0.001, 0.001, ivory],
  ]);
  shape(
    body,
    [
      [0.98, -0.65, 0.06, 0.06, sock],
      [1.31, -0.69, 0.335, 0.315, sock],
      [1.55, -0.79, 0.286, 0.324, coat],
      [1.79, -0.897, 0.215, 0.241, coat],
      [2, -1, 0.168, 0.155, tawny],
      [2.16, -1.04, 0.12, 0.115, tawny],
    ],
    true,
  );
  const head = group(body, 0, 2.075, -1.03);
  shape(head, [
    [-0.67, -0.21, 0.004, 0.004, sock],
    [-0.609, -0.208, 0.119, 0.085, sock],
    [-0.47, -0.17, 0.117, 0.117, ivory],
    [-0.325, -0.09, 0.147, 0.138, tawny],
    [-0.189, -0.024, 0.182, 0.195, coat],
    [-0.015, 0.016, 0.18, 0.219, coat],
    [0.113, 0.01, 0.14, 0.156, coat],
    [0.16, 0, 0.01, 0.01, coat],
  ]);
  oval(head, 0x241a17, 0, -0.168, -0.618, 0.122, 0.072, 0.063);
  const tail = oval(body, ivory, 0, 1.33, 0.964, 0.073, 0.16, 0.086);
  const branches = [];
  function antler(a, b, w, tone) {
    const vec = b.clone().sub(a),
      center = a.clone().lerp(b, 0.5);
    const q = new T.Quaternion().setFromUnitVectors(
      V(0, 1, 0),
      vec.clone().normalize(),
    );
    const rot = new T.Euler().setFromQuaternion(q);
    branches.push([
      center.x,
      center.y,
      center.z,
      w,
      vec.length() * 1.16,
      w,
      tone,
      rot.x,
      rot.y,
      rot.z,
    ]);
  }
  for (const side of [-1, 1]) {
    const ear = group(head, side * 0.13, 0.12, -0.014);
    ear.rotation.z = -side * 0.97;
    ears.push(ear);
    oval(ear, coat, 0, 0.134, 0, 0.087, 0.178, 0.045);
    oval(ear, 0xd89870, 0, 0.14, -0.017, 0.065, 0.136, 0.031);
    oval(
      head,
      ivory,
      0.153 * side,
      0.021,
      -0.255,
      0.03,
      0.068,
      0.093,
    ).rotation.x = 0.32;
    oval(head, 0x241614, 0.172 * side, 0.015, -0.248, 0.029, 0.041, 0.057);
    oval(head, 0xffe7c3, 0.199 * side, 0.029, -0.269, 0.006, 0.01, 0.011);
    const spine = [
      [0.1, 0.135, -0.087],
      [0.18, 0.362, -0.065],
      [0.36, 0.53, 0.015],
      [0.523, 0.618, 0.211],
      [0.606, 0.736, 0.381],
      [0.66, 0.954, 0.499],
      [0.615, 1.074, 0.516],
    ].map(([x, y, z]) => V(side * x, y, z));
    for (let j = 1; j < spine.length; j++) {
      const v = spine[j];
      antler(spine[j - 1], v, 0.068 - j * 0.008, j > 4 ? ivory : 0xaa7441);
      if (j > 4) continue;
      const elbow = v.clone().add(V(0.052 * side, 0.12, -0.148));
      antler(v, elbow, 0.032, 0xd6a469);
      antler(
        elbow,
        elbow.clone().add(V(0.026 * side, 0.145 + j * 0.017, -0.037)),
        0.019,
        ivory,
      );
    }
    for (const direction of [-1, 1]) {
      const leg = group(body, side * 0.217, 1.25, direction * 0.59);
      legs.push(leg);
      shape(
        leg,
        [
          [-1.215, 0, 0.063, 0.068, sock],
          [-1.09, -0.018, 0.054, 0.053, sock],
          [-0.98, -0.014, 0.041, 0.041, sock],
          [-0.696, direction * 0.09, 0.049, 0.061, coat],
          [-0.605, direction * 0.112, 0.067, 0.085, coat],
          [-0.506, direction * 0.101, 0.052, 0.074, tawny],
          [-0.358, 0, 0.084, 0.117, tawny],
          [-0.206, -direction * 0.04, 0.115, 0.166, coat],
          [0.023, 0, 0.152, 0.238, coat],
          [0.183, 0, 0.127, 0.18, coat],
          [0.31, 0, 0.04, 0.06, coat],
        ],
        true,
      );
      oval(leg, 0x261f1a, 0, -1.186, -0.036, 0.081, 0.079, 0.12);
    }
  }
  finishSurface(
    batch(head, new T.CylinderGeometry(0.6, 1, 1, 9), branches),
    "wood",
  );
  body.tick = (t, moving) => {
    for (let j = 0; j < 4; j++)
      legs[j].rotation.x = moving
        ? 0.4 * sin(t * 7.7 + (j === 0 || j === 3 ? 0 : PI))
        : 0;
    head.rotation.y = 0.16 * sin(t * 1.06);
    head.rotation.x = 0.07 * cos(t * 1.41);
    ears[0].rotation.x = 0.25 * sin(3 * t);
    ears[1].rotation.x = 0.28 * cos(t * 3.3);
    tail.rotation.z = 0.24 * sin(t * 2.5);
  };
  return body;
}
