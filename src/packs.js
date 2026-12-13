// The Wild Accord. Each territory remembers its own expedition and pact.
// Population changes only when a player settles a dispute, never on a clock.
function packSaga(floor, spawn, arch, flies, seen, shifting) {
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
  const s = (book.packs ??= {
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
    current().pledge
      ? "rest"
      : current().step < 0
        ? "meet"
        : path()[current().step] ||
          (current().step === path().length ? "duel" : "pact");
  const ground = (x, z, dy = 0) => V(x, floor(x, z) + dy, z);
  const camp = (i) => ground(territories[i][2], territories[i][3]);
  const near = (v) => Math.hypot(v.x - p.x, v.z - p.z);
  const health = () => 6 + 2 * s.hide;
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
  const power = () => 2 + s.power + (s.settlers >= 3 ? 1 : 0);
  const nr = () => Math.min(7, 3 + Math.floor(s.place / 3) + s.winter);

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
    if (duty === "duel") route = [orbit(1, 63)];
    if (["meet", "rest", "pact"].includes(duty)) route = [v.clone()];
    guide.position.copy(v);
    guide.rotation.y = 0;
    escort = false;
    const start = q.reach ? route[q.reach - 1] : v;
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
      duty === "duel" ? 3 : duty === "trail" || duty === "cache" ? 1 : 0;
    const life = () => (duty === "duel" ? 6 + s.place + s.winter * 2 : 4);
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
      m.shell.scale.setScalar(i === 0 && duty === "duel" ? 1.85 : 1);
    });
    if (duty === "duel") {
      animal(7, v.clone().add(V(5, 0, 0)));
      animal(1, v.clone().add(V(-4, 0, -2)));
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
    yaw = Math.atan2(p.x - v.x, p.z - v.z);
    pitch = flies(form)
      ? clamp(Math.atan2(v.y - p.y, max(1, near(v))) - 0.12, -1, 0.85)
      : -0.11;
  }
  function cue(title, text, v) {
    save();
    shot(title, text, v.clone().add(V(0, 1.6, 0)), 6, 7);
  }
  function advance() {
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
      kind === 5 ? 8 : kind === 11 ? 13 : kind === 7 ? 10 : kind === 1 ? 9 : 6;
    let hit = false;
    for (const [i, m] of rivals.entries()) {
      if (!m.shell.visible || near(m.shell.position) > reach || alt > 6)
        continue;
      const dmg =
        power() +
        (kind === 5 ? 3 : kind === 7 ? 1 : kind === 11 ? 2 : 0) +
        (mark > 0 ? 2 : 0);
      q.beasts[i] = max(0, q.beasts[i] - dmg);
      m.head.rotation.x = -0.63;
      m.wait = 0.5;
      if (kind === 5) m.charge = 0;
      hit = true;
      if (!q.beasts[i]) {
        m.shell.visible = m.zone.visible = m.label.enabled = false;
        m.drop.visible = true;
        m.drop.position.copy(m.shell.position);
        note(19);
        tell("Pick up the amber. Walk through its light.");
      }
      if (kind !== 7 && kind !== 5) break;
    }
    if (hit) {
      cool = kind === 5 ? 1.25 : 0.55;
      shield = max(shield, 0.23);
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
      button.hidden = !returning || s[stat] >= cap;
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
    goal(task);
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
    meter(wildlife[form] + "    " + names[duty]);
    $("#chapter").textContent = site()[0] + "    " + settled() + " of 9";
    pointer.el.textContent =
      duty === "meet" || duty === "pact"
        ? site()[1]
        : duty === "herd" && !escort
          ? "Calf"
          : names[duty];
    btn.hidden = false;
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
    shop.hidden = s.amber < 4 && !returning;
    shop.textContent = returning ? "Close gear" : "Equip";
    purchases.forEach((refresh) => refresh());
  }
  function tick(dt, id, transfer, pulse, height) {
    t += dt;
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
      a.copy(ground(o.x + 11 * sin(phase), o.z + 9 * cos(phase)));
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
    get species() {
      return formFor[duty];
    },
  };
}
