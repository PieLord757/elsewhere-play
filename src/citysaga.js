// The Night Post. The postmarks stay on a letter until its recipient breaks
// the seal. Buildings belong to a street, not a particular quest.
function citySaga() {
  if (learning) return firstLightAtNightPost();
  if (frontierRequested) return clockworkRepublic();
  const { rooms, titles, hues, lows, sparks, portals, districts } =
    glassStage();
  const archive = meridianWorkshop(rooms);
  const s = (book.citySaga ??= {
    world: 0,
    round: 0,
    marks: 0,
    sent: 0,
    coins: 0,
    homes: Array(20).fill(0),
    log: [],
    votes: [],
    records: [],
    badges: [],
    kits: [0, 0, 0],
    rush: false,
    falls: 0,
  });
  const keepsake = book.origin?.choice;
  const refuge = keepsake === "Orchard refuge";
  const millGift = keepsake === "Harbor mill";
  // A replay may change the keepsake, but it must never erase a developed street.
  if ((refuge || millGift) && !s.elinBuilt) {
    s.homes[refuge ? 1 : 2] ||= refuge ? 1 : -1;
    s.elinBuilt = true;
  }
  const originNote = refuge
    ? "Elin keeps the Orchard refuge open. Shelter lasts 0.6 seconds longer."
    : millGift
      ? "Elin runs the Harbor mill. Catch seals from 0.35 metres farther away."
      : "";
  const roads = ["Ferry", "Orchard", "Harbor", "Market", "Chapel"];
  const mayors = ["Lio", "Sal", "Fen", "Juno", "Tim"];
  const colors = [0xfcd781, 0x5ad59e, 0x88dfff, 0xff9d50, 0xeb9aff];
  const arcs = [
    "The counterfeit spring",
    "A winter on loan",
    "The workers’ theatre",
    "The door that opens both ways",
  ];
  // Each address has a reason to keep the letter. Two possible public works
  // change the balance of power and the steward who appears in the last scene.
  const mail = [
    [
      1,
      0,
      "A pressed blossom",
      "Sal hasn’t heard from her sister since the clocks stopped. The petal still smells of smoke.",
      "Plant it",
      "Read the watermark",
      "The first orange tree flowers under glass.",
      "A stamp appears. Someone in Ember city bought the entire spring.",
    ],
    [
      3,
      3,
      "A double invoice",
      "Juno charged the towns twice for a single sunrise. Her apprentices signed in charcoal.",
      "Pay the workers",
      "Audit the clocks",
      "The bakers leave bread on the furnace steps.",
      "A brass wheel has a tooth for every day stolen.",
    ],
    [
      2,
      2,
      "The missing days",
      "Fen stores each lost day in an icebox. Enough heat to open one would flood the lower pier.",
      "Lift the pier",
      "Divert the thaw",
      "Families watch the water rise from a new balcony.",
      "A narrow channel runs hot to the nursery.",
    ],
    [
      4,
      4,
      "The second bell",
      "Tim grew a tiny sun for his sister. It will last one spring or light a workshop for life.",
      "Share the spring",
      "Keep a pilot light",
      "A hundred windows open at once.",
      "The workshop burns long after its owner goes to bed.",
    ],
    [
      2,
      0,
      "The rent book",
      "Fen traded away summer to keep the fish cold. Now the lake has frozen to the bottom.",
      "Break the ice",
      "Lift the boats",
      "The fish follow you between the floes.",
      "A dry dock becomes a school for pilots.",
    ],
    [
      1,
      1,
      "Grandfather’s boots",
      "There is a seed inside each heel. His daughter wants a garden. His creditors want a map.",
      "Give her the boots",
      "Trace his steps",
      "Two paths of lemon trees cross the orchard.",
      "The old man walked backwards to erase his tracks.",
    ],
    [
      4,
      2,
      "A vial of night",
      "A midwife needs darkness to hatch the smallest stars. The miners need a light to get home.",
      "Draw the curtains",
      "Light the shaft",
      "The infants sleep through their first eclipse.",
      "A shaft of blue light reaches a buried post office.",
    ],
    [
      3,
      1,
      "A bag of names",
      "Juno finds the pay slips of workers who never came home. The last one has your name.",
      "Print the list",
      "Open the vault",
      "Every missing face has a seat at supper.",
      "Behind the vault is a staircase down to a stage.",
    ],
    [
      3,
      0,
      "One ticket left",
      "A travelling play tells the story of a courier who vanished before the final act.",
      "Invite the foundry",
      "Buy the script",
      "Juno stands up in the middle of the show and names the author.",
      "The last scene is written in your handwriting.",
    ],
    [
      2,
      3,
      "The paper ocean",
      "A painted wave folds into a life raft. The children want to ride it past the edge of town.",
      "Let them sail",
      "Study the folds",
      "They come back with a song no grownup knows.",
      "You learn how a room can hide inside a letter.",
    ],
    [
      1,
      4,
      "The understudy",
      "Sal’s sister steps out of the scenery. Every day she stays costs a page of the script.",
      "Burn the script",
      "Bind a second copy",
      "She misses her cue for the first time in years.",
      "On the second stage another audience is looking back.",
    ],
    [
      4,
      1,
      "The false sky",
      "An actor paints the night black. Behind it you find the hinges of a colossal door.",
      "Tell the audience",
      "Measure the door",
      "Hands reach up to help take down the set.",
      "The keyhole is the exact shape of a postage stamp.",
    ],
    [
      4,
      0,
      "The last issue",
      "Tim can press one more stamp. It will carry either a person or the plans for a new road.",
      "Send a scout",
      "Send the plans",
      "A bell rings from very far away.",
      "The first rail fits between two fingerprints.",
    ],
    [
      1,
      2,
      "A voice outside",
      "A knock from above shakes the trees. Sal recognizes her father’s wedding ring against the glass.",
      "Knock back",
      "Brace the glass",
      "One knock for yes. Two for no. Three for come home.",
      "A hairline crack stops just short of the school.",
    ],
    [
      2,
      4,
      "The return fare",
      "Fen has kept your fare on ice since before you were born. It is stamped for one person.",
      "Melt it down",
      "Copy the die",
      "In the puddle is the reflection of another sky.",
      "The press stamps a ticket for every house on the street.",
    ],
    [
      3,
      4,
      "An empty envelope",
      "The last letter is addressed to whoever owns the door. Juno waits for your signature.",
      "Sign every name",
      "Give her the key",
      "The lock recognizes the whole city.",
      "Juno fits the key to the station clock.",
    ],
  ];
  // Replies from the people affected by the last charter. The postmark
  // points at a new street, but the sender remembers what the player chose.
  const returns = [
    [
      "Autumn in an envelope",
      "The tree bears fruit shaped like letters.",
      "The stamps all bear Sal’s face.",
    ],
    [
      "Back pay",
      "The workers have bought the bakery.",
      "The missing teeth in the wheel spell your name.",
    ],
    [
      "A captain’s log",
      "The pier is high enough to touch the sky.",
      "A stranger has been swimming upstream.",
    ],
    [
      "A small shadow",
      "The children are growing faster than the sun.",
      "The workshop lamp draws moths from the next world.",
    ],
    [
      "Three hooks",
      "The last fisherman wants to retire.",
      "One of the student pilots has circled the glass.",
    ],
    [
      "Two left feet",
      "The roots meet under a house with no doors.",
      "You find the other end of Grandfather’s footprints.",
    ],
    [
      "The sleepless miner",
      "A hundred new stars need names.",
      "The old sorting office is still delivering yesterday’s mail.",
    ],
    [
      "An invitation",
      "The missing workers send a dinner menu.",
      "A dozen stagehands want to join the union.",
    ],
    [
      "A torn curtain",
      "Juno’s author would like to remain a secret.",
      "A new scene has appeared since you closed the book.",
    ],
    [
      "A tune in a bottle",
      "One singer cannot remember how to get home.",
      "A prisoner has folded a key into an envelope.",
    ],
    [
      "A little smoke",
      "The ashes are blowing into the school.",
      "The second audience is demanding a refund.",
    ],
    [
      "A hinge in the snow",
      "Someone has rebuilt the set overnight.",
      "The locksmith has vanished through his own door.",
    ],
    [
      "The scout’s glove",
      "It smells like rain from another world.",
      "There is a thumbprint trapped under the first rail.",
    ],
    [
      "A third knock",
      "Sal’s father wants to know who knocked.",
      "The pupils have filled the crack with flowers.",
    ],
    [
      "Salt on the ticket",
      "You can see a figure standing in the puddle.",
      "One passenger wants a ticket back.",
    ],
    [
      "Address unknown",
      "A child asks how to add her name to the door.",
      "The station clock is losing an hour each night.",
    ],
  ];
  const copper = 0xb57a43,
    gold = 0xffd785,
    ink = 0x192840;
  const at = (angle, r, y = 0) => V(r * sin(angle), y, -r * cos(angle));
  const dist = (v) => Math.hypot(p.x - v.x, p.z - v.z);
  let world = s.world,
    transit,
    clock = 0,
    toolReady = 0,
    invulnerable = 0,
    focus,
    vel = V(),
    race = null;
  const grades = (i) => Math.abs(s.homes[i]);
  const tier = (w, publicWorks) =>
    s.homes
      .slice(5 * w - 5, 5 * w)
      .reduce((v, n) => v + max(0, publicWorks ? n : -n), 0);
  const phase = () => s.sent % mail.length;
  function order() {
    let item = mail[phase()];
    if (s.round && s.previous) {
      const [title, first, second] = returns[phase()];
      item = [
        ...item.slice(0, 2),
        title,
        (s.previous[phase()] ? first : second) +
          " Decide who answers the petition.",
        "Ask the neighbors",
        "Ask the engineers",
        "The residents open a meeting hall on " +
          roads[(item[1] + 2 * s.round) % 5] +
          " street. No one has to sign in.",
        "The guild builds a dispatch office. A brass bell sounds at the door.",
      ];
    }
    const w = 1 + ((item[0] - 1 + s.round) % 4);
    const lot = (item[1] + 2 * s.round) % 5;
    return {
      item,
      w,
      lot,
      key: (w - 1) * 5 + lot,
      stamps: min(
        5,
        1 + Math.floor(phase() / 4) + min(2, s.round) + (s.rush ? 1 : 0),
      ),
    };
  }
  let job = order();
  const targetName = () => roads[job.lot] + " in " + titles[job.w];
  const population = () =>
    s.homes.reduce((a, n) => a + (n > 0 ? n * 7 : abs(n) * 4), 0);

  const postman = ranger(true);
  rooms[0].add(postman);
  postman.position.set(0, 0, 1.6);
  const parcel = group(rooms[0], 0, 1.1, 1.85);
  box(parcel, 0xffedb8, 0, 0, 0, 0.67, 0.43, 0.07);
  mesh(parcel, rod, 0x9d2518, 0, 0.01, 0.045, 0.11, 0.03, 0.11).rotation.x =
    PI / 2;
  const postTag = tag(postman, "Take the letter", () => use(), 2.45);
  // The observatory is a junction. Uncharted routes still require a transfer.
  function route(from, to) {
    let queue = [[from, []]],
      seen = new Set([from]);
    while (queue.length) {
      const [i, path] = queue.shift();
      if (i === to) return path;
      for (const next of portals.filter((g) => g.from === i)) {
        if (seen.has(next.to)) continue;
        seen.add(next.to);
        queue.push([next.to, path.concat(next)]);
      }
    }
  }
  function enter(g) {
    if (film || transit || g.from !== world) return;
    if (!s.taken) return tell("Meet Lio at the desk before you leave.");
    transit = { g, t: 0, start: cam.position.clone() };
    note(16);
  }
  for (const g of portals)
    g.sign = tag(g.a, titles[g.to], () => enter(g), -1.17);
  const sites = [],
    worlds = [];
  for (let w = 1; w <= 4; w++) {
    const root = rooms[w],
      pavement = [],
      trim = [],
      posts = [],
      roofs = [],
      windows = [];
    const steward = ranger(w === 3);
    root.add(steward);
    // Block fronts are angled inwards, leaving the central streets walkable.
    for (let l = 0; l < 5; l++) {
      const a = (tau * (l + 0.5)) / 5,
        b = group(root);
      const address = (w - 1) * 5 + l;
      const base = at(a, 11.4);
      b.position.copy(base);
      b.rotation.y = -a;
      const v = at(a, 8.6);
      const sign = group(root, v.x, 0.08, v.z);
      ring(sign, 0, 0, 0, 1.18, gold).rotation.x = PI * 0.5;
      const brass = group(b);
      const tiles = [],
        wood = [],
        glass = [];
      for (let k = -1; k <= 1; k++) {
        const h = k === 0 ? 3.4 : 2.25;
        tiles.push([
          k * 1.36,
          h * 0.5,
          0,
          1.32,
          h,
          1.8,
          k ? 0xedd2ab : colors[w],
        ]);
        for (let side of [-1, 1]) {
          wood.push([k * 1.36 + 0.56 * side, h * 0.5, 1, 0.083, h, 0.14, ink]);
          wood.push([
            k * 1.36 + 0.34 * side,
            h + 0.26,
            0,
            0.97,
            0.13,
            2.17,
            ink,
            0,
            0,
            -side * 0.68,
          ]);
        }
        for (let j = 1; j < h; j += 0.9) {
          wood.push([k * 1.36, j + 0.37, 1, 1.36, 0.082, 0.22, copper]);
          for (const x of [-0.24, 0.24])
            glass.push([k * 1.36 + x, j, 0.94, 0.37, 0.5, 0.04, 0xffce76]);
        }
      }
      batch(brass, cube, tiles, false);
      batch(brass, cube, wood, false);
      batch(brass, cube, glass, false, new T.MeshBasicMaterial());
      const tree = group(b, -1, 2.61, 0);
      for (let j = 0; j < 8; j++)
        mesh(
          tree,
          ball,
          j % 2 ? 0x7f9d48 : 0xce7652,
          cos(j * 2.4) * 0.7,
          j * 0.16,
          sin(j * 2.4) * 0.45,
          0.6,
          0.48,
          0.6,
        );
      const rotor = group(b, 0, 2.86, 1.24);
      ring(rotor, 0, 0, 0, 0.91);
      for (let j = 0; j < 6; j++) {
        const angle = (tau * j) / 6;
        box(
          rotor,
          copper,
          0.42 * sin(angle),
          0.42 * cos(angle),
          0,
          0.23,
          0.87,
          0.11,
        ).rotation.z = -angle;
      }
      for (let j = 0; j < 8; j++) {
        const r = 10 - j * 1.04;
        pavement.push([
          sin(a) * r,
          0.052,
          -cos(a) * r,
          1.56,
          0.086,
          1,
          0x75594c,
          0,
          -a,
        ]);
        for (const d of [-1, 1])
          trim.push([
            sin(a) * r + d * 0.74 * cos(a),
            0.1,
            -cos(a) * r + d * 0.74 * sin(a),
            0.04,
            0.018,
            1,
            copper,
            0,
            -a,
          ]);
      }
      for (const d of [-1, 1]) {
        const x = base.x + d * 2.4 * cos(a),
          z = base.z + d * 2.4 * sin(a);
        posts.push([x, 1.42, z, 0.11, 2.84, 0.11, ink]);
        windows.push([x, 2.83, z, 0.43, 0.77, 0.43, gold]);
        roofs.push([x, 3.3, z, 0.5, 0.45, 0.5, ink]);
      }
      const pin = tag(
        sign,
        roads[l],
        () => {
          if (job.key === address) use();
        },
        1.6,
      );
      sites.push({ address, b, brass, tree, rotor, pin, sign, v, scale: 0.1 });
    }
    batch(root, cube, pavement, false);
    batch(root, cube, trim, false);
    batch(root, cube, posts, false);
    batch(root, cone, roofs, false);
    batch(root, cube, windows, false, new T.MeshBasicMaterial());

    // Each region alters travel differently. Passing seals are moving targets.
    const wind = group(root);
    for (let j = 0; j < 2; j++) {
      const arm = group(wind);
      arm.rotation.y = j * PI;
      box(
        arm,
        w === 1 ? 0x70eeff : 0xff5947,
        0,
        0.18,
        4.7,
        0.39,
        0.17,
        8.9,
        true,
      );
    }
    const stamp = group(root);
    ring(stamp, 0, 0, 0, 0.99, 0xffd078);
    const rose = gem(stamp, 0, 0, 0);
    rose.scale.setScalar(0.47);
    const label = tag(stamp, "Catch seal", () => aim(), 1.24);
    const skyway = group(root);
    const beams = [];
    for (let j = 0; j < 5; j++) {
      const a = (tau * (j + 0.5)) / 5;
      const x = sin(a) * 7,
        z = -cos(a) * 7;
      for (let k = 0; k < 4; k++)
        beams.push([x, 1.52 + k * 0.07, z, 0.58, 0.05, 1.56, colors[w], 0, -a]);
    }
    batch(skyway, cube, beams, false);
    const visitors = [];
    for (let k = 0; k < 3; k++) {
      const traveler = ranger(k % 2 === 1);
      root.add(traveler);
      traveler.scale.setScalar(0.75);
      visitors.push(traveler);
    }
    worlds[w] = { root, steward, wind, stamp, rose, label, skyway, visitors };
  }
  const goldRoad = () => route(world, job.w)?.[0];
  function settle() {
    world = s.world;
    p.set(0, 2.45, world ? 6.7 : 7);
    vel.set(0, 0, 0);
    pitch = -0.12;
    yaw = 0;
    look(p);
    rooms.forEach((room, i) => (room.visible = i === world));
    invulnerable = 2;
    save();
  }
  settle();
  function aim() {
    if (!focus || film || transit) return;
    yaw = Math.atan2(p.x - focus.x, p.z - focus.z);
    pitch = -0.12;
  }
  function home() {
    if (transit || film) return;
    if (watch) endWatch(null);
    race = null;
    s.world = 0;
    settle();
    veil = 0.9;
  }
  function use() {
    if (transit || film) return;
    if (race || watch) return aim();
    if (!s.taken) {
      if (world) return home();
      if (dist(postman.position) > 3) return aim();
      s.taken = true;
      s.bruises = 0;
      job = order();
      save();
      shot(
        job.item[2],
        job.item[3],
        postman.position.clone().add(V(0, 1, 0)),
        6,
        2,
      );
    } else if (world !== job.w) {
      const gate = goldRoad();
      if (gate) enter(gate);
      else home();
    } else if (s.marks < job.stamps || dist(sites[job.key].v) > 2.4) aim();
    else
      tell(
        "Choose a reply below. The first builds a home. The second builds a workshop.",
      );
  }
  function reply(publicWorks) {
    if (
      !s.taken ||
      film ||
      transit ||
      world !== job.w ||
      s.marks < job.stamps ||
      dist(sites[job.key].v) > 2.4
    )
      return;
    const { item, key } = job;
    const credits =
      1 + (s.rush ? 2 : 0) + (!s.bruises ? 1 : 0) + (!publicWorks ? 1 : 0);
    s.coins += credits + (s.wyrm.wins >= 3 ? 1 : 0);
    s.homes[key] = (publicWorks ? 1 : -1) * min(6, grades(key) + 1);
    const line = item[publicWorks ? 6 : 7];
    s.log.push([item[2], item[publicWorks ? 4 : 5], line]);
    if (s.log.length > 16) s.log.shift();
    s.votes.push(publicWorks);
    s.sent++;
    s.taken = false;
    s.marks = 0;
    if (!s.bruises) s.clean = (s.clean || 0) + 1;
    let title = item[publicWorks ? 4 : 5],
      story = line;
    if (!phase()) {
      const votes = s.votes.filter(Boolean).length;
      title =
        votes > 8
          ? "The free road"
          : votes === 8
            ? "Two keys"
            : "The night train";
      story +=
        votes > 8
          ? " Lio puts a latch on both sides of the door. For the first time anyone can leave."
          : votes === 8
            ? " The door has two locks. Juno hands a key to Sal. Without asking, they turn together."
            : " The first train leaves at midnight. The engineers charge one story for a seat.";
      if (!s.records.includes(title)) s.records.push(title);
      s.previous = s.votes;
      s.round++;
      s.votes = [];
    }
    save();
    const house = sites[key].b.position;
    job = order();
    shot(title, story, house.clone().add(V(0, 1.4, 0)), 7, 2.5);
  }
  const civic = tool("", () => reply(true)),
    factory = tool("", () => reply(false));
  const retreat = tool("Back to Lio", home);
  const track = tool("Face route", aim);
  const rush = tool("Express", () => {
    if (s.taken || transit || film) return;
    s.rush = !s.rush;
    job = order();
    save();
    tell(
      s.rush
        ? "Extra postmark and harder winds. Earn two extra coins."
        : "Ordinary post.",
    );
  });
  const kitNames = ["Wide satchel", "Storm boots", "Paper kite"];
  function buy(i) {
    if (film || transit || s.taken || world !== 0) return;
    let n = s.kits[i],
      price = 3 + n * 3;
    if (n >= 4 || s.coins < price)
      return tell("Deliver more letters to pay for this.");
    s.coins -= price;
    s.kits[i]++;
    save();
    note(18);
  }
  const upgrades = kitNames.map((n, i) => tool(n, () => buy(i)));
  function jump() {
    if (film || transit || !world || toolReady > 0) return;
    invulnerable =
      1.4 +
      (refuge ? 0.6 : 0) +
      (book.watch?.legacy === "Common hour" ? 0.85 : 0) +
      (s.wyrm.wins >= 2 ? 0.64 : 0) +
      0.24 * s.kits[2];
    toolReady = 4;
    note(12);
  }
  const dodge = tool("Shelter", jump);
  extraKey = (k) => {
    if (s.wyrm?.active) return encounter.key(k);
    if (k === "KeyF") aim();
    if (k === "KeyQ") jump();
    if (k === "KeyB") home();
  };
  $("#keys").textContent =
    "Challenge controls    F faces target    Q vaults    Space rings the bell    B leaves    WASD   Move    Space   Talk or enter the next globe    F   Face route    Q   Shelter or brake    Shift   Sprint    B   Return to Lio";
  journal = () => {
    if (s.wyrm?.active) return encounter.log();
    const data = [1, 2, 3, 4]
      .map(
        (w) =>
          "<p>" +
          titles[w] +
          "    " +
          tier(w, true) +
          " homes    " +
          tier(w, false) +
          " workshops</p>",
      )
      .join("");
    return (
      (book.watch?.legacy ? "<h3>The Clockwork Republic</h3><p>" +
        (book.watch.legacy === "Common hour" ? "The shared bell adds 0.85 seconds to shelter." : "Four independent clocks extend your stamp reach by 42 cm.") + "</p>" : "") +
      (originNote ? "<h3>First light</h3><p>" + originNote + "</p>" : "") +
      encounter.log() +
      "<h3>" +
      arcs[Math.floor(phase() / 4)] +
      "</h3><p>" +
      (s.taken
        ? job.item[2] + ". " + job.item[3] + " Deliver to " + targetName() + "."
        : "Collect the next letter from Lio.") +
      "</p>" +
      "<p>Space follows the shortest route. Walk into each gold seal, then deliver the letter to the marked street. F faces the task. B returns you to the desk with your postmarks intact.</p>" +
      "<p>The first reply builds a home. Every home calms the wind, ice or sweep in the next city. The second builds a workshop. Each pays one extra coin now and widens the stamp catch in the next city. The nursery supports the garden.</p>" +
      "<p>Use Q to drift above danger or hold it to brake on ice. A hit costs a stamp. Express adds a stamp where possible and earns two extra coins. Perfect mail earns a bonus. Buy a satchel to catch seals from farther away, boots to resist weather or a kite for longer shelter.</p>" +
      "<p>After delivery you can develop any street. Select a lot, press F and walk to its sign. Each additional floor costs one more coin. Enter a relay to fund public works. Win on all four courses. The telescope in the observatory pays five coins for restoring the lost boat.</p><p>" +
      [1, 2, 3, 4]
        .map((w) => titles[w] + "    " + (s.medals[w]?.wins || 0) + " wins")
        .join("<br>") +
      "</p>" +
      "<h3>Election</h3><p>Every sixteen replies decide whether the door belongs to the residents, the engineers or both. New circuits shift addresses and retain buildings. Rebuild a street to change its use and raise it up to six floors.</p>" +
      "<p>" +
      s.votes.filter(Boolean).length +
      " resident votes    " +
      s.votes.filter((v) => !v).length +
      " engineer votes</p>" +
      "<p>Night watch    " +
      s.watches.reduce((a, b) => a + b, 0) +
      " of 12 rescues. After a delivery, choose Night watch. Run near people, then lead them to the centre. Two home floors let you lead three people. Two workshop floors add a rescue boat. Save unused boats for bonus coins. A third victory improves Chapel.</p>" +
      data +
      "<p>" +
      s.sent +
      " letters    " +
      (s.clean || 0) +
      " perfect    " +
      population() +
      " residents    " +
      s.records.length +
      " of 3 charters</p>" +
      s.log
        .slice()
        .reverse()
        .map((a) => "<p>" + a.join(". ") + "</p>")
        .join("")
    );
  };
  // The public works budget outlives each letter. A completed district can
  // host a relay. The winners' purse can finance the next street.
  s.medals ??= {};
  let planning = false,
    selected = 0;
  const street = () => sites[(world - 1) * 5 + selected];
  const cost = () => 2 + grades(street().address);
  function build(sign) {
    if (film || !world || !planning || race || s.taken) return;
    if (dist(street().v) > 2.4) return aim();
    const i = street().address;
    if (grades(i) >= 6 && Math.sign(s.homes[i]) === sign)
      return tell("This building has six floors.");
    if (s.coins < cost())
      return tell("Earn coins from the relay or the next delivery.");
    s.coins -= cost();
    s.homes[i] = sign * min(6, 1 + grades(i));
    save();
    note(18);
  }
  const plan = tool("Develop streets", () => {
    planning = !planning;
    selected = job.lot;
  });
  const next = tool("Next street", () => {
    selected = (selected + 1) % 5;
    focus = street().v;
    aim();
  });
  const house = tool("Home", () => build(1)),
    mill = tool("Workshop", () => build(-1));
  const relay = tool("Enter relay", () => {
    if (!world || s.taken || race || film) return;
    const circuit = s.medals[world]?.wins || 0;
    const easy = circuit === 0;
    const count = 5 + min(circuit, 5);
    race = {
      step: 0,
      left: count * (easy ? 4.1 : 3.2),
      count,
      first: (world + circuit) % 5,
      stride: 1 + (circuit % 4),
      elapsed: 0,
    };
    planning = false;
    vel.set(0, 0, 0);
    p.set(0, 2.35, 0);
    note(19);
    focus = nextFlag().v;
    aim();
  });
  const nextFlag = () =>
    sites[5 * world - 5 + ((race.first + race.step * race.stride) % 5)];
  const stop = tool("Leave relay", () => {
    race = null;
  });
  // Each district has five evacuation routes. The refuge is always the central square.
  s.watches ??= [0, 0, 0, 0, 0];
  const watchScenes = [
    [],
    [
      "Sal finds her sister stranded in the orchard. The ash on her coat is still warm.",
      "A second petal unfolds. It holds the names of five missing children.",
      "The last boat carries an orange tree. It flowers before the water recedes.",
    ],
    [
      "Fen taps out a warning from under the ice. Follow the street lamps.",
      "The thaw has opened the old mail tunnel. The porters refuse to leave their sacks.",
      "A line of wet footprints ends at the post office. Fen hangs five coats by the fire.",
    ],
    [
      "A stagehand has painted a sea so well it is spilling over the footlights.",
      "The stage turns. Five understudies are still trapped behind the set.",
      "Juno cuts the last rope. The painted moon floats down the river, full of people.",
    ],
    [
      "The nursery is drifting. Tim counts the children twice. Five beds are missing.",
      "The tide runs up the walls. Tim can hear a lullaby through a locked window.",
      "The children come out singing. For once the station clock keeps time with them.",
    ],
  ];
  let watch = null;
  const shelter = V(0, 0, 0);
  const refugees = [];
  const raft = group(scene);
  raft.visible = false;
  ring(raft, 0, 0.18, 0, 2, 0xffe8ac).rotation.x = PI / 2;
  const water = new T.Mesh(
    new T.CircleGeometry(10.6, 64),
    new T.MeshBasicMaterial({
      color: 0x41879f,
      transparent: true,
      opacity: 0.57,
      depthWrite: false,
    }),
  );
  raft.add(water);
  water.rotation.x = -PI / 2;
  function endWatch(won) {
    const run = watch;
    watch = null;
    boat.hidden = leaveWatch.hidden = true;
    raft.visible = false;
    for (const r of refugees) r.visible = false;
    if (won === null) return;
    const reward = won ? 5 + run.boats : 0;
    if (won) {
      s.watches[world]++;
      s.coins += reward;
      if (s.watches[world] === 3) {
        const i = 5 * (world - 1) + 4;
        s.homes[i] = (s.homes[i] < 0 ? -1 : 1) * min(6, grades(i) + 1);
      }
    }
    save();
    shot(
      won ? "The last boat" : "The siren",
      won
        ? mayors[world] +
            " rings the all clear. Five safe. You earned " +
            reward +
            " coins." +
            (s.watches[world] === 3
              ? " The chapel district gains a floor."
              : "")
        : "The ferrymen take over. Try again. Use the rescue boat on a distant street before the first lamp goes out.",
      shelter.clone().add(V(0, 1, 0)),
      5,
      3,
    );
  }
  const watchButton = tool("Night watch", () => {
    if (!world || race || planning || watch || film || s.taken) return;
    const rank = s.watches[world];
    const targets = seq(
      5,
      (i) => (i * (1 + ((world + rank) % 4)) + world + rank) % 5,
    );
    watch = {
      targets,
      limit: 9 - rank,
      left: 9 - rank,
      passengers: [],
      boats: 1 + (tier(world, false) >= 2 ? 1 : 0),
      capacity: 2 + (tier(world, true) >= 2 ? 1 : 0),
    };
    while (refugees.length < 5) {
      const r = ranger(refugees.length % 2 === 0);
      scene.add(r);
      refugees.push(r);
    }
    raft.visible = true;
    p.set(0, 2.35, 0);
    vel.set(0, 0, 0);
    shot(
      "Night watch",
      watchScenes[world][rank] +
        " Run to each lamp. Lead people back to the centre.",
      shelter.clone().add(V(0, 1, 0)),
      7,
      5,
    );
  });
  const boat = tool("Send boat", () => {
    if (!watch || !watch.boats || !watch.targets.length || film) return;
    watch.boats--;
    watch.targets.shift();
    note(22);
    watch.left = watch.limit;
  });
  const leaveWatch = tool("Leave watch", () => {
    if (watch) endWatch(null);
  });
  function watchTick(dt) {
    const r = watch,
      site = (i) => sites[(world - 1) * 5 + i];
    if (dist(shelter) < 2 && r.passengers.length) {
      r.passengers = [];
      note(20);
    }
    if (r.passengers.length < r.capacity) {
      const idx = r.targets.findIndex((i) => dist(site(i).v) < 2.35);
      if (idx >= 0) {
        r.passengers.push(r.targets.splice(idx, 1)[0]);
        if (idx === 0) r.left = r.limit;
        note(15);
      }
    }
    if (!r.targets.length && !r.passengers.length) return endWatch(true);
    if (r.targets.length && (r.left -= dt) <= 0) return endWatch(false);
    const goHome = !r.targets.length || r.passengers.length >= r.capacity;
    focus = goHome ? shelter : site(r.targets[0]).v;
    water.position.y =
      0.09 + 0.63 * (1 - r.left / r.limit) + 0.05 * sin(clock * 4);
    refugees.forEach((person, i) => {
      const index = r.passengers.indexOf(i),
        waiting = r.targets.includes(i);
      person.visible = waiting || index >= 0;
      if (!person.visible) return;
      if (waiting) {
        const a = site(i);
        person.position.copy(a.v);
        person.position.y = water.position.y * 0.6;
        a.sign.visible = true;
        a.pin.enabled = true;
        a.pin.el.textContent =
          roads[i] +
          (i === r.targets[0] ? "    " + Math.ceil(r.left) + " s" : "");
      } else {
        const behind = at(yaw, -1.5 - index * 0.75);
        behind.x += p.x;
        behind.z += p.z;
        person.position.lerp(behind, 1 - exp(-dt * 6));
      }
      person.rotation.y = Math.atan2(
        p.x - person.position.x,
        p.z - person.position.z,
      );
      person.tick(clock + i, !waiting);
      person.wave(clock, waiting);
    });
    goal(
      goHome
        ? "Lead the group to the centre ring."
        : "Reach " +
            roads[r.targets[0]] +
            " before the street floods. Shift sprints.",
    );
    info(
      headingTo(focus) +
        "    " +
        (5 - r.targets.length - r.passengers.length) +
        " safe    " +
        r.passengers.length +
        " following    " +
        (r.targets.length ? Math.ceil(r.left) + " s" : "Return"),
    );
    action("Face rescue", aim);
    boat.hidden = !r.boats || !r.targets.length;
    boat.textContent = "Send boat    " + r.boats + " left";
  }
  function district(dt) {
    watchButton.hidden =
      !world ||
      s.taken ||
      !!race ||
      planning ||
      !!watch ||
      s.watches[world] >= 3;
    watchButton.textContent = "Night watch    " + (s.watches[world] + 1);
    boat.hidden = leaveWatch.hidden = !watch;
    if (watch) {
      relay.hidden = plan.hidden = true;
      watchTick(dt);
      return;
    }
    const free = world && !s.taken;
    if (!free) planning = false;
    plan.hidden = !free || !!race;
    plan.textContent = planning ? "Finish building" : "Develop streets";
    relay.hidden = !free || !!race || planning;
    stop.hidden = !race;
    next.hidden = !planning;
    const site = planning ? street() : race ? nextFlag() : null;
    const reachable = site && dist(site.v) < 2.4;
    house.hidden = mill.hidden = !planning || !reachable;
    if (planning) {
      focus = site.v;
      house.textContent = "Home    " + cost();
      mill.textContent = "Workshop    " + cost();
      next.textContent = "Next street";
      goal(
        roads[selected] +
          "    " +
          grades(site.address) +
          " floors. " +
          (reachable ? "Spend coins to build." : "Approach the street sign."),
      );
      info(headingTo(focus) + "    " + titles[world]);
      action("Return to Lio", home);
      track.hidden = false;
    }
    if (race) {
      focus = site.v;
      goal(
        "Run through " + roads[site.address % 5] + ". Shift sprints. F turns.",
      );
      action("Face flag", aim);
      info(
        headingTo(focus) +
          "    " +
          race.step +
          " of " +
          race.count +
          "    " +
          Math.ceil(race.left) +
          " seconds",
      );
    }
    if (site) {
      site.sign.visible = site.pin.enabled = true;
      site.pin.el.textContent = roads[site.address % 5];
    }
  }
  function raceTick(dt) {
    race.left -= dt;
    race.elapsed += dt;
    if (race.left <= 0) {
      race = null;
      tell("The parade has passed. Try another start.");
      return;
    }
    if (dist(nextFlag().v) > 1.77) return;
    race.step++;
    note(8 + race.step);
    if (race.step === race.count) {
      const best = (s.medals[world] ??= { wins: 0, times: {} });
      best.times[race.count] = min(
        best.times[race.count] || Infinity,
        race.elapsed,
      );
      best.wins++;
      s.coins += race.count;
      save();
      shot(
        "Lantern relay",
        titles[world] +
          " rewards you with " +
          race.count +
          " coins. Best time for " +
          race.count +
          " flags is " +
          best.times[race.count].toFixed(1) +
          " seconds.",
        V(0, 2, 0),
        5,
        3,
      );
      race = null;
    }
  }
  const shield = ring(scene, 0, 0, 0, 1.35, 0x72fcff);
  shield.rotation.x = PI / 2;
  function move(dt, w, wind) {
    const input = inputs();
    const desire = input.multiplyScalar(keys.ShiftLeft ? 9 : 5.7);
    if (w === 2) {
      vel.lerp(desire, 1 - exp(-dt * (keys.KeyQ ? 19 : 1.55 / wind)));
    } else vel.copy(desire);
    if (
      w === 1 &&
      (s.taken || race) &&
      invulnerable <= 0 &&
      s.marks < job.stamps
    ) {
      vel.x += sin(clock * 1.5) * 2.1 * wind;
    }
    if (w === 4 && invulnerable <= 0) {
      const length = max(2, p.length());
      vel.x += (p.z * wind * 1.75) / length;
      vel.z -= (p.x * wind * 1.75) / length;
    }
    const before = p.clone();
    p.addScaledVector(vel, dt);
    if (!w) slideEye(before, p, 2.35);
    const d = Math.hypot(p.x, p.z);
    if (d > 9.65) {
      p.x *= 9.65 / d;
      p.z *= 9.65 / d;
    }
    p.y = mix(
      p.y,
      2.35 + (toolReady > 0 && invulnerable > 0 ? 0.95 : 0),
      1 - exp(-8 * dt),
    );
    look(p);
  }
  function weather(w) {
    return (
      (s.rush ? 1.45 : 1) *
      max(0.44, 1 - 0.079 * s.kits[1] - 0.043 * tier(w === 1 ? 4 : w - 1, true))
    );
  }
  function playWorld(dt) {
    const { wind, stamp, rose, label, steward, visitors, skyway } =
      worlds[world];
    const previous = world === 1 ? 4 : world - 1;
    const gust = weather(world);
    const active = job.w === world && s.taken;
    const collect = active && s.marks < job.stamps;
    skyway.visible = tier(previous, false) >= 2;
    for (let j = 0; j < 5; j++) {
      const site = sites[(world - 1) * 5 + j],
        n = s.homes[site.address];
      site.b.scale.y = mix(
        site.b.scale.y,
        n ? 0.62 + 0.22 * abs(n) : 0.16,
        1 - exp(-3 * dt),
      );
      site.tree.visible = n > 0;
      site.rotor.visible = n < 0;
      site.rotor.rotation.z = clock;
      site.pin.enabled = active && !collect && job.lot === j;
      site.sign.visible = site.pin.enabled;
    }
    const goalSite = sites[job.key];
    steward.visible = active;
    steward.position.copy(goalSite.v).multiplyScalar(1.12);
    steward.rotation.y = Math.atan2(
      steward.position.x - p.x,
      steward.position.z - p.z,
    );
    steward.tick(clock, false);
    steward.wave(clock, !collect);
    visitors.forEach((a, i) => {
      a.visible = tier(world, true) + tier(world, false) > i;
      const angle = clock * 0.26 + (tau * i) / 3;
      a.position.copy(at(angle, 6 + i * 0.43));
      a.rotation.y = -angle - PI / 2;
      a.tick(clock, true);
    });
    const a =
      (tau * (job.lot + 0.5)) / 5 + (s.marks + 1) * 2.38 + s.round * 0.59;
    const arc = a + 0.23 * gust * sin(clock * 1.3);
    stamp.position.copy(at(arc, 6.1, 1.41 + 0.34 * sin(clock * 2)));
    stamp.rotation.y = -arc;
    rose.rotation.y = clock * 2;
    label.enabled = stamp.visible = collect;
    wind.visible = (collect || !!race) && (world === 3 || world === 1);
    const speed = world === 3 ? 0.91 : 0.42;
    wind.rotation.y = clock * gust * speed;
    if (
      race &&
      world === 3 &&
      invulnerable <= 0 &&
      Math.hypot(p.x, p.z) > 1.7 &&
      abs(p.x * cos(wind.rotation.y) - p.z * sin(wind.rotation.y)) < 0.42
    ) {
      race.left -= 2;
      invulnerable = 1.6;
      tell("Red sweep costs two seconds.");
    }
    if (collect && !transit) {
      const swept = abs(
        p.x * cos(wind.rotation.y) - p.z * sin(wind.rotation.y),
      );
      if (
        world === 3 &&
        swept < 0.42 &&
        invulnerable <= 0 &&
        Math.hypot(p.x, p.z) > 1.7
      ) {
        invulnerable = 2.1;
        s.falls++;
        s.bruises++;
        s.marks = max(0, s.marks - 1);
        save();
        tell("Scorched. Press Q to cross the red line safely.");
        note(1);
        return;
      }
      if (
        dist(stamp.position) <
        1.18 +
          (millGift ? 0.35 : 0) +
          (book.watch?.legacy === "Free towns" ? 0.42 : 0) +
          (s.wyrm.wins >= 1 ? 0.31 : 0) +
          0.19 * s.kits[0] +
          0.055 * tier(previous, false)
      ) {
        s.marks++;
        save();
        note(15 + 2 * s.marks);
      }
    }
  }
  const republic = tool("The Clockwork Republic", () => requestFrontier(true));
  const encounter = nightPostWyrm(s, rooms, settle);
  update = (dt) => {
    if (s.wyrm.active) {
      shield.visible = false;
      return encounter.tick(dt);
    }
    republic.hidden = !!world || !!s.taken || !!transit;
    encounter.challenge.hidden = !!world || !!s.taken || !!transit;
    clock += dt;
    invulnerable = max(0, invulnerable - dt);
    toolReady = max(0, toolReady - dt);
    sky.material.uniforms.high.value.set(hues[world]);
    sky.material.uniforms.low.value.set(lows[world]);
    sky.material.uniforms.night.value = world && world < 4 ? 0.12 : 0.95;
    scene.fog.color.set(lows[world]);
    sparks.rotation.y = clock * 0.03;
    districts(clock);
    archive(dt, world, transit || s.taken);
    if (book.meridian === 4 && !s.boatReward) {
      s.boatReward = true;
      s.coins += 5;
      save();
    }
    if (race) raceTick(dt);
    if (transit) {
      const f = transit;
      f.t += dt;
      cam.position.lerpVectors(f.start, f.g.a.position, smooth(0, 1, f.t));
      cam.lookAt(f.g.a.position);
      if (f.t >= 0.96) {
        s.world = f.g.to;
        transit = null;
        veil = 1;
        settle();
      }
    } else {
      const gust = world ? weather(world) : 1;
      move(dt, world, gust);
    }
    shield.visible = !!world && invulnerable > 0;
    shield.position.copy(p);
    shield.position.y = 0.37;
    if (world) playWorld(dt);
    postTag.enabled = !world && !s.taken;
    postman.rotation.y = Math.atan2(
      postman.position.x - p.x,
      postman.position.z - p.z,
    );
    postman.tick(clock, false);
    postman.wave(clock, !s.taken);
    parcel.visible = !s.taken;
    const gate = s.taken && job.w !== world ? goldRoad() : null;
    for (const g of portals) {
      g.sign.enabled = g.from === world && s.taken && !transit;
      g.a.rotation.y = 0.42 * sin(clock * 0.57);
      g.a.position.y = 3 + 0.15 * sin(clock);
    }
    const seal = s.taken && job.w === world && s.marks < job.stamps;
    focus = !s.taken
      ? world
        ? null
        : postman.position
      : gate
        ? gate.a.position
        : job.w !== world
          ? null
          : seal
            ? worlds[world].stamp.position
            : sites[job.key].v;
    const close = focus && dist(focus) < 2.4;
    const handoff = s.taken && job.w === world && !seal && close;
    civic.hidden = factory.hidden = !handoff;
    if (handoff) {
      civic.textContent = job.item[4] + " (home)";
      factory.textContent = job.item[5] + " (shop)";
    }
    retreat.hidden = !world || !s.taken || !focus;
    track.hidden = !focus || !!gate || handoff;
    rush.hidden = !!s.taken || !!world;
    rush.textContent = s.rush ? "Use ordinary post" : "Take express post";
    dodge.hidden = !seal && !race;
    dodge.textContent = toolReady
      ? "Shelter in " + Math.ceil(toolReady)
      : "Shelter";
    upgrades.forEach((t, i) => {
      const cost = 3 + s.kits[i] * 3;
      t.hidden = !!world || !!s.taken || s.kits[i] === 4 || cost > s.coins;
      t.textContent = kitNames[i] + "   " + cost;
    });
    const tip = [
      "",
      "Steer against the current.",
      "Hold Q to brake.",
      "Press Q to cross the red sweep.",
      "Steer against the orbit.",
    ];
    $("#chapter").textContent = arcs[Math.floor(phase() / 4)];
    const line = !s.taken
      ? world
        ? "Your street has changed. Return for the next letter."
        : "Walk to Lio. Take the letter for " + titles[job.w] + "."
      : !focus
        ? "Return to the desk to reach " + titles[job.w] + "."
        : gate
          ? "Take the letter to " + targetName() + "."
          : seal
            ? "Catch the gold seal. " + tip[world]
            : handoff
              ? "Choose a home or a workshop."
              : "Bring the letter to " +
                mayors[world] +
                " at " +
                roads[job.lot] +
                ".";
    goal(line);
    info(
      (focus ? headingTo(focus) + "    " : "") +
        titles[world] +
        "    " +
        (s.taken
          ? s.marks + " of " + job.stamps + " seals"
          : s.sent + " delivered"),
    );
    meter(s.coins + " coins    " + population() + " residents");
    action(
      transit || handoff
        ? ""
        : !focus
          ? "Return to Lio"
          : gate
            ? "Enter " + titles[gate.to]
            : !s.taken && dist(focus) < 3
              ? "Take letter"
              : "Face route",
      use,
    );
    district(dt);
  };
}

// A second mechanism lives under the observatory floor. The post office
// stays intact during the descent. Only the current watch is ever at risk.
function nightPostWyrm(s, rooms, settle) {
  const b = (s.wyrm ??= {
    active: false,
    wins: 0,
    phase: 0,
    deaths: 0,
    perfect: 0,
  });
  const lore = [
    [
      "The Bell Eater",
      "The clock swallowed Fen’s little brother. Pull the gold seals from its scales before the last chime.",
      "Fen counts the bells again. This time a child answers. Your satchel catches seals from farther away.",
    ],
    [
      "The Hollow Tide",
      "The nursery clock was built to swallow floods. Someone has put a passenger train inside it. Jump the blue tide.",
      "The passengers pour onto the platform. The engineer stitches a second sail into your kite. Shelter lasts longer.",
    ],
    [
      "The First Postmaster",
      "The last face in the gears is Lio’s. He paid for the road with all the days of his childhood. Give them back.",
      "An old man lifts a small boy onto his shoulders. Together they sign the ledger. Each delivery now earns an extra coin.",
    ],
  ];
  const brass = 0xca8038,
    gold = 0xffdd91,
    night = 0x17253b,
    red = 0xfa3c28,
    azure = 0x45ecff;
  const name = () => lore[Math.min(2, b.wins)][0];
  const log = () =>
    "<h3>The Bell Eater</h3><p>" +
    min(3, b.wins) +
    " of 3 clocks restored. " +
    b.deaths +
    " broken watches. " +
    b.perfect +
    " flawless runs.</p>" +
    (b.active
      ? "<p>Shift sprints. Press F to face the next signal. Run through the seals. Jump red hands and blue waves with Q. Keep out of the dragon’s reach.</p><p>At the central bell, wait for the white flash. Press Space once. Lead each child through the gate. A broken watch sends you to the start of this phase. B returns to the post.</p>"
      : "<p>Choose Challenge at Lio’s desk before taking a letter. Rescue the lost couriers for permanent delivery upgrades.</p>") +
    lore
      .slice(0, b.wins)
      .map((row) => "<p>" + row[2] + "</p>")
      .join("");
  const challenge = tool("Challenge the Bell Eater", () => {
    if (!film && !s.world && !s.taken && !b.active) begin(true);
  });
  const jump = tool("Vault", vault),
    turn = tool("Face signal", face),
    leave = tool("Leave clock", exit);
  function show(fight) {
    jump.hidden = leave.hidden = turn.hidden = !fight;
    challenge.hidden = fight;
    challenge.textContent =
      b.wins >= 3 ? "Challenge the last watch again" : "Challenge " + name();
  }
  show(false);
  let kit,
    level,
    phaseTime,
    t = 0,
    shield,
    cool,
    air,
    health,
    progress,
    next,
    carrying,
    flash,
    roar,
    tempo,
    ready,
    dir = V(),
    tail = [];
  const pos = (a, r, h = 0) => V(sin(a) * r, h, -cos(a) * r);
  const range = (v) => Math.hypot(p.x - v.x, p.z - v.z);
  function geometry() {
    const root = group(),
      pillars = [],
      windows = [],
      ribs = [],
      ticks = [];
    mesh(root, rod, night, 0, -0.56, 0, 19.8, 1, 19.8);
    for (let i = 0; i < 96; i++) {
      const a = (tau * i) / 96,
        major = i % 8 === 0;
      function add(list, r, y, w, h, d, c) {
        list.push([sin(a) * r, y, -cos(a) * r, w, h, d, c, 0, -a]);
      }
      add(
        ticks,
        16.5,
        0.04,
        major ? 0.37 : 0.11,
        0.07,
        major ? 3.1 : 0.92,
        major ? gold : brass,
      );
      const height = 11 + 5 * cos(a * 7) + 4 * cos(a * 12);
      add(pillars, 28, height * 0.5 - 6, 1.74, height + 13, 2, night);
      for (let j = 1; j < height; j += 2)
        add(windows, 26.94, j, 0.26, 0.94, 0.04, j % 3 ? gold : azure);
      if (!major) continue;
      add(pillars, 21, 6, 2, 14, 2, 0x5b3652);
      for (let j of [1, 2, 10, 12, 13, 14])
        add(ribs, 21, j, 2.4, 0.32, 2.4, brass);
      add(windows, 19.96, 6, 0.4, 7, 0.1, gold);
      const v = pos(a, 21, 16);
      mesh(root, cone, brass, v.x, v.y, v.z, 2.1, 5, 2.1);
    }
    batch(root, cube, pillars, false);
    batch(root, cube, windows, false, new T.MeshBasicMaterial());
    batch(root, cube, ticks, false, new T.MeshBasicMaterial());
    batch(root, cube, ribs, false);
    for (const rad of [2.6, 4, 9.1, 14.9, 18.6, 19.1]) {
      const r = ring(root, 0, 0.054, 0, rad, rad === 18.6 ? azure : brass);
      r.rotation.x = PI / 2;
    }
    // Five concentric track wheels above the fighting floor are driven by
    // a common shaft. Only the third face closes the outer escapement.
    const crowns = seq(5, (j) => {
      const wheel = group(root, 0, 12 + 1.67 * j, 0),
        slats = [],
        lamps = [];
      for (let k = 0; k < 96; k++) {
        const a = (k * tau) / 96;
        const r = 21 - j * 1.54;
        slats.push([
          r * sin(a),
          0,
          r * cos(a),
          r * 0.071,
          0.58,
          0.91,
          k % 3 ? night : brass,
          0,
          a,
        ]);
        lamps.push([
          (r - 0.5) * sin(a),
          0,
          (r - 0.5) * cos(a),
          0.13,
          0.51,
          0.21,
          j % 2 ? azure : gold,
          0,
          a,
        ]);
        if (k % 4 === 0)
          slats.push([
            (r - 0.42) * sin(a),
            -0.22,
            (r - 0.42) * cos(a),
            0.48,
            1.39,
            1.28,
            brass,
            0,
            a,
          ]);
      }
      batch(wheel, cube, slats, false);
      batch(wheel, cube, lamps, false, new T.MeshBasicMaterial());
      return wheel;
    });
    const wyrm = group(root);
    const gears = seq(17, (i) => {
      const body = group(wyrm),
        wheel = group(body),
        teeth = [];
      const r = 1.55 * (1 - i * 0.047);
      mesh(body, round, 0x234966, 0, 0, 0, r, r, 0.95);
      ring(wheel, 0, 0, 0, r, gold);
      for (let n = 0; n < 14; n++) {
        const a = (n * tau) / 14;
        teeth.push([
          cos(a) * r,
          sin(a) * r,
          0,
          r * 0.39,
          r * 0.23,
          0.42,
          brass,
          0,
          0,
          a,
        ]);
      }
      batch(wheel, cube, teeth, false);
      mesh(
        body,
        cone,
        brass,
        0,
        r * 1.13,
        -0.28,
        r * 0.32,
        r,
        0.27,
        false,
      ).rotation.x = -0.53;
      for (const side of [-1, 1]) {
        mesh(
          body,
          round,
          i % 3 ? azure : gold,
          side * r,
          0.09,
          0,
          0.21,
          0.25,
          0.59,
          true,
        );
        if (i % 2 === 0)
          mesh(
            body,
            cone,
            0xba354e,
            side * r * 1.37,
            0.12,
            -0.33,
            0.38,
            1.3 * r,
            0.27,
          ).rotation.z = -side * 1.15;
      }
      return { body, wheel };
    });
    const skull = gears[0].body;
    // The fringes open under load, then settle back against the spine.
    const fans = seq(2, (k) => {
      const d = k ? 1 : -1,
        fan = group(gears[2].body, d, 0, 0),
        plates = [],
        filaments = [];
      for (let j = 0; j < 13; j++) {
        const a = 0.12 + (1.61 * j) / 12,
          r = 3.35 + 1.2 * sin(j * 0.31);
        plates.push([
          d * r * 0.5 * cos(a),
          0,
          -r * 0.5 * sin(a),
          r,
          0.11,
          0.4,
          j % 3 ? 0x38556d : brass,
          0,
          d * a,
        ]);
        filaments.push([
          d * r * cos(a),
          0.06,
          -r * sin(a),
          0.56,
          0.17,
          0.22,
          j % 2 ? gold : azure,
          0,
          d * a,
        ]);
      }
      batch(fan, cube, plates, false);
      batch(fan, cube, filaments, false, new T.MeshBasicMaterial());
      return fan;
    });
    const motes = seq(34, (j) => [
      0,
      0,
      0,
      0.07,
      0.26,
      0.07,
      j % 2 ? azure : gold,
    ]);
    const burst = batch(root, cube, motes, false, new T.MeshBasicMaterial());
    burst.frustumCulled = false;
    const halo = ring(root, 0, 0.24, 0, 1.47, azure);
    halo.rotation.x = PI / 2;
    const jaw = group(skull, 0, -0.64, 0.93);
    mesh(skull, round, brass, 0, 0.25, 1.32, 1.29, 0.62, 1.57);
    mesh(jaw, round, 0x873740, 0, 0, 0.53, 1.07, 0.32, 1.26);
    const whiskers = [];
    for (const side of [-1, 1]) {
      mesh(skull, round, night, side * 0.96, 0.65, 0.94, 0.69, 0.65, 0.74);
      mesh(skull, round, gold, side * 1.02, 0.69, 1.4, 0.52, 0.43, 0.37, true);
      mesh(skull, round, 0x06081b, side * 1.04, 0.69, 1.74, 0.078, 0.34, 0.08);
      mesh(
        skull,
        cone,
        brass,
        side * 1.08,
        1.83,
        -0.15,
        0.45,
        2.36,
        0.45,
      ).rotation.z = -side * 0.34;
      for (let k = 0; k < 3; k++) {
        mesh(
          skull,
          cone,
          0xfff1b2,
          side * 0.74,
          -0.26,
          1.5 + k * 0.38,
          0.12,
          0.58,
          0.12,
        ).rotation.x = PI;
        mesh(
          skull,
          cone,
          gold,
          side * (1.11 + k * 0.14),
          1.71 + k * 0.41,
          -0.08,
          0.16,
          1.12,
          0.13,
        ).rotation.z = -side * 1.1;
      }
      const fin = group(skull, side * 0.62, 0.21, 2.36);
      const curve = new T.CatmullRomCurve3(
        [
          [0, 0, 0],
          [side * 1.4, -0.3, 0.58],
          [side * 2.7, 0.33, 0.09],
          [side * 3.3, 0.63, -0.95],
          [side * 4.8, 0.24, -1.67],
        ].map((v) => V(...v)),
      );
      mesh(
        fin,
        new T.TubeGeometry(curve, 24, 0.07, 5, false),
        gold,
        0,
        0,
        0,
        1,
        1,
        1,
        true,
      );
      whiskers.push(fin);
    }
    const hand = group(root),
      wave = ring(root, 0, 0.37, 0, 1, azure);
    wave.rotation.x = PI / 2;
    const bars = [];
    for (let j = 0; j < 3; j++) {
      const beam = group(hand);
      beam.rotation.y = (tau * j) / 3;
      box(beam, red, 0, 0.28, 10, 0.44, 0.41, 16, true);
      box(beam, brass, 0, 0.12, 10, 1, 0.1, 16);
      for (let i = 0; i < 6; i++)
        mesh(beam, cone, gold, 0, 0.67, 3 + i * 2.75, 0.26, 0.62, 0.26);
      bars.push(beam);
    }
    const dial = group(root),
      cage = group(root),
      latch = gem(root, 0, 1, 0);
    for (let j = 0; j < 8; j++) {
      const a = (j * tau) / 8;
      mesh(cage, rod, brass, sin(a), 1, cos(a), 0.061, 2, 0.061);
    }
    const child = ranger(true);
    root.add(child);
    child.scale.setScalar(0.68);
    const player = ranger(false);
    root.add(player);
    const bell = mesh(dial, cone, brass, 0, 3.46, 0, 1.54, 2.06, 1.54);
    mesh(dial, round, gold, 0, 2.56, 0, 0.32, 0.48, 0.32, true);
    const timing = ring(dial, 0, 2.43, 0, 1.54, gold);
    timing.rotation.x = PI / 2;
    timing.material = timing.material.clone();
    const pulse = ring(dial, 0, 0.11, 0, 2, azure);
    pulse.rotation.x = PI / 2;
    const port = group(root, 0, 0, 15.5);
    ring(port, 0, 1.78, 0, 1.92, azure);
    ring(port, 0, 1.78, 0, 2.15, gold);
    return {
      root,
      gears,
      crowns,
      fans,
      halo,
      burst,
      jaw,
      whiskers,
      hand,
      wave,
      bars,
      child,
      player,
      dial,
      cage,
      latch,
      bell,
      timing,
      pulse,
      port,
    };
  }
  function reset() {
    phaseTime = progress = air = cool = 0;
    shield = 2.6;
    health = 5;
    carrying = false;
    ready = false;
    p.set(0, 0, 12);
    yaw = 0;
    pitch = -0.21;
    dir.set(0.12, 0, 0.96);
    flash = 0;
    tail = seq(17, (i) => pos(-i * 0.182, 8 + i * 0.35, 2));
    next = b.phase === 1 ? V() : pos(0.65, 12);
  }
  function begin(intro) {
    b.active = true;
    level = min(2, b.wins);
    kit ??= geometry();
    kit.root.visible = true;
    for (const room of rooms) room.visible = false;
    for (const tag of tags) tag.enabled = false;
    for (const el of $("#tools").children) el.hidden = true;
    show(true);
    reset();
    save();
    tick(0);
    if (intro) shot(name(), lore[level][1], V(0, 2, -7), 6, 7);
  }
  function exit() {
    if (film) return;
    b.active = false;
    kit.root.visible = false;
    show(false);
    settle();
    veil = 1;
  }
  function face() {
    if (!next || film) return;
    yaw = Math.atan2(p.x - next.x, p.z - next.z);
  }
  function vault() {
    if (film || cool > 0) return;
    air = 0.83;
    cool = 1.83;
    note(18);
  }
  function ringBell() {
    if (film) return;
    if (b.phase !== 1 || range(V()) > 2.65) return face();
    if (!ready) {
      tell("Wait for the white flash.");
      return;
    }
    flash = 0.67;
    ready = false;
    b.chime = Math.floor(phaseTime / tempo);
    progress++;
    note(18 + progress);
  }
  function struck() {
    if (shield > 0 || air > 0) return;
    health--;
    shield = 2.1;
    b.hit = true;
    tell("Cracked! Press Q to vault the next sweep.");
    note(1);
    if (!health) {
      b.deaths++;
      reset();
      save();
      shot(
        "A second hand",
        "Time folds back to your last checkpoint. Sprint with Shift. Vault hazards with Q.",
        V(0, 2, 0),
        4,
        3,
      );
    }
  }
  function advance() {
    b.phase++;
    b.chime = -1;
    if (b.phase === 3) {
      b.phase = 0;
      if (!b.hit) b.perfect++;
      b.hit = false;
      if (b.wins < 3) {
        s.coins += 4 + b.wins * 3;
        b.wins++;
      }
      exit();
      shot(nameFor(level), lore[level][2], V(0, 2, 1.6), 8, 3);
    } else {
      save();
      reset();
      shot(
        b.phase === 1 ? "The brass tongue" : "The letters open",
        b.phase === 1
          ? "Stand under the bell. Press Space each time it shines white."
          : "The children are free. Reach each child and escort them to the blue gate.",
        V(0, 2, 0),
        5,
        4,
      );
    }
  }
  function nameFor(i) {
    return [
      "The boy who counted",
      "The last platform",
      "The postmaster’s birthday",
    ][i];
  }
  function tick(dt) {
    t += dt;
    phaseTime += dt;
    shield = max(0, shield - dt);
    air = max(0, air - dt);
    cool = max(0, cool - dt);
    const {
      gears,
      jaw,
      whiskers,
      hand,
      wave,
      bars,
      child,
      player,
      dial,
      cage,
      latch,
      bell,
      timing,
      pulse,
      port,
    } = kit;
    const chase = b.phase === 0,
      chime = b.phase === 1,
      rescue = b.phase === 2;
    const count = (chase ? 3 : chime ? 2 : 1) + level;
    const speed = keys.ShiftLeft || keys.ShiftRight ? 9.3 : 5.8;
    const input = inputs();
    p.addScaledVector(input, dt * speed);
    const radius = Math.hypot(p.x, p.z);
    if (radius > 17.65) {
      p.x *= 17.65 / radius;
      p.z *= 17.65 / radius;
    }
    p.y = 0.03 + (air > 0 ? 2.1 * sin((PI * air) / 0.83) : 0);
    player.position.copy(p);
    player.tick(t, input.lengthSq() > 0.02);
    if (input.lengthSq() > 0.02)
      player.rotation.y = Math.atan2(-input.x, -input.z);
    player.visible = shield <= 0 || shield > 1.4 || sin(t * 24) > -0.45;
    kit.halo.visible = air > 0 || shield > 0;
    kit.halo.position.copy(p);
    kit.halo.position.y += 0.24;
    kit.crowns.forEach((wheel, k) => {
      wheel.visible = k < 3 + level;
      wheel.rotation.y = t * (k % 2 ? -1 : 1) * (0.068 + k * 0.016);
    });
    kit.fans.forEach((fan, k) => {
      fan.scale.setScalar(1 + level * 0.24);
      fan.rotation.z = (k ? 1 : -1) * (0.37 + 0.41 * sin(t * 2));
    });
    flash = max(0, flash - dt);
    kit.burst.visible = flash > 0;
    if (flash) {
      const points = kit.burst.instanceMatrix.array;
      for (let i = 0; i < kit.burst.count; i++) {
        const d = (0.72 - flash) * (3 + (i % 5));
        points[16 * i + 12] = p.x + cos(i * 2.4) * d;
        points[16 * i + 13] =
          p.y + 1 + sin((PI * flash) / 0.72) * (1.8 + (i % 3));
        points[16 * i + 14] = p.z + sin(i * 2.4) * d;
      }
      kit.burst.instanceMatrix.needsUpdate = true;
    }
    const head = tail[0];
    // The head predicts a short sprint, but its acceleration is limited.
    // Reconstruct the rest of the spine with fixed length constraints.
    const target = chime
      ? pos(t * 0.51, 8.7)
      : p.clone().addScaledVector(input, 1.35 + level * 0.46);
    target.y = 2;
    const seek = target.sub(head);
    if (seek.lengthSq() > 1e-6) dir.lerp(seek.normalize(), 1 - exp(-dt * 2.46));
    head.addScaledVector(dir, dt * (chime ? 6 : 4.21 + level * 1.04));
    head.y = 2;
    for (let i = 0; i < tail.length; i++) {
      const segment = tail[i],
        model = gears[i];
      if (i) {
        let link = segment.clone().sub(tail[i - 1]);
        if (link.lengthSq() < 0.001) link.set(0, 0, -1);
        segment
          .copy(tail[i - 1])
          .addScaledVector(link.normalize(), 1.9 - i * 0.05);
      }
      model.body.position.copy(segment);
      model.body.position.y +=
        sin(t * 2.15 - i * 0.48) * (0.53 + 0.11 * i) +
        i * 0.31 +
        (chime ? 3 : 0);
      const normal = i ? tail[i - 1].clone().sub(segment) : dir;
      model.body.rotation.y = Math.atan2(normal.x, normal.z);
      model.body.rotation.z = 0.27 * sin(t * 2 - i * 0.32);
      model.wheel.rotation.z = t * (i % 2 ? -0.81 : 0.81);
    }
    roar = range(head);
    jaw.rotation.x = 0.21 + 0.26 * sin(4 * t) + max(0, 1 - roar / 7) * 0.75;
    whiskers.forEach(
      (w, i) => (w.rotation.z = (i ? 1 : -1) * 0.29 * sin(4 * t)),
    );
    const theta = (level === 1 ? -1 : 1) * phaseTime * (0.43 + 0.13 * level);
    hand.rotation.y = theta;
    for (let i = 0; i < 3; i++) {
      bars[i].visible = i <= level;
      const a = theta + (i * tau) / 3;
      if (
        bars[i].visible &&
        radius > 2.8 &&
        p.x * sin(a) + p.z * cos(a) > 2 &&
        abs(p.x * cos(a) - p.z * sin(a)) < 0.51
      )
        struck();
    }
    const tidalRadius = (phaseTime * (level + 3)) % 21;
    wave.visible = level > 0;
    wave.scale.setScalar(max(0.1, tidalRadius));
    if (wave.visible && abs(radius - tidalRadius) < 0.52 && radius > 2.8)
      struck();
    if (!chime && roar < 2.39) struck();
    if (film) return;
    port.visible = rescue;
    child.visible = rescue;
    dial.visible = chime;
    cage.visible = rescue && !carrying;
    latch.visible = chase;
    let prompt,
      button = "Face target";
    if (chase) {
      const a =
        0.76 + progress * 2.31 + sin(phaseTime * 0.96) * (0.19 + level * 0.066);
      next = pos(a, progress % 2 ? 13.4 : 10.4);
      latch.position.copy(next);
      latch.position.y = 1.6 + 0.21 * sin(5 * t);
      latch.rotation.y = t * 2;
      if (range(next) < 1.92) {
        progress++;
        flash = 0.68;
        note(16 + progress);
        shield = max(shield, 1.32);
      }
      prompt = "Catch the gold seals. Shift sprints. Q vaults the red hand.";
    } else if (chime) {
      next = V();
      tempo = 2.22 - 0.19 * level;
      const beat = phaseTime / tempo,
        beatIndex = Math.floor(beat),
        cycle = beat - beatIndex;
      const windowOpen = cycle > 0.56 && cycle < 0.87 - 0.035 * level;
      ready = windowOpen && b.chime !== beatIndex;
      pulse.scale.setScalar(0.35 + (1 - cycle) * 2.8);
      timing.material.color.set(ready ? 0xffffff : brass);
      timing.scale.setScalar(ready ? 1.2 : 0.79);
      bell.rotation.z = 0.36 * sin(tau * beat);
      if (radius <= 2.65) {
        button = ready ? "Ring now" : "Wait for white";
        prompt = "Press Space once at the white flash.";
        if (cycle > 0.94 && b.chime !== beatIndex) struck();
      } else prompt = "Reach the brass bell in the centre.";
    } else {
      if (!carrying) {
        next = pos(2.35 + progress * 1.97 + level * 0.32, 12.7);
        child.position.copy(next);
        cage.position.copy(next);
        child.wave(t, true);
        if (range(next) < 2.1) {
          carrying = true;
          note(18);
          shield = max(shield, 1.5);
        }
      } else {
        next = port.position;
        child.position.lerp(p, 1 - exp(-dt * 4.4));
        child.position.y = 0.03;
        child.rotation.y = player.rotation.y;
        child.tick(t, true);
        if (range(next) < 1.95 && child.position.distanceTo(next) < 3) {
          carrying = false;
          progress++;
          note(25);
          shield = max(shield, 1.7);
        }
      }
      prompt = carrying
        ? "Stay by the blue gate until the child passes."
        : "Reach the child inside the brass cage.";
    }
    const forward = V(-sin(yaw), 0, -cos(yaw));
    cam.position.copy(p).addScaledVector(forward, -6.9);
    const eyeRadius = Math.hypot(cam.position.x, cam.position.z);
    if (eyeRadius > 19.2) {
      cam.position.x *= 19.2 / eyeRadius;
      cam.position.z *= 19.2 / eyeRadius;
    }
    cam.position.y = 4.8 + 0.38 * p.y;
    // Leave a clear sightline when the serpent passes behind the courier.
    const view = new T.Line3(cam.position, p.clone().add(V(0, 1.1, 0)));
    const nearest = V();
    for (const { body } of gears) {
      view.closestPointToPoint(body.position, true, nearest);
      const behind =
        (body.position.x - p.x) * forward.x +
          (body.position.z - p.z) * forward.z <
        -0.5;
      body.visible = !(behind && body.position.distanceToSquared(nearest) < 15);
    }
    cam.lookAt(
      p
        .clone()
        .addScaledVector(forward, 2.43)
        .setY(1.56 + clamp(pitch, -0.5, 0.5) * 3 + 0.48 * p.y),
    );
    const light = level === 2 ? 0x572039 : level === 1 ? 0x154978 : 0x382e66;
    sky.material.uniforms.high.value.set(light);
    sky.material.uniforms.low.value.set(0xf2a55b);
    sky.material.uniforms.night.value = 0.72;
    scene.fog.color.set(light);
    if (progress >= count) {
      advance();
      return;
    }
    $("#chapter").textContent = name();
    goal(prompt);
    info(
      headingTo(next) +
        "    " +
        progress +
        " of " +
        count +
        "    " +
        health +
        " hearts",
    );
    meter(cool ? "Vault in " + Math.ceil(cool) : "Vault ready");
    action(button, chime ? ringBell : face);
    if (typeof bossPulse === "function")
      bossPulse(
        name(),
        clamp(1 - (b.phase + progress / count) / 3),
        clamp(max(1 - roar / 10, 1 - health / 5)),
      );
  }
  function key(k) {
    if (k === "KeyF") face();
    if (k === "KeyQ") vault();
    if (k === "KeyB") exit();
  }
  if (b.active) begin(false);
  else if (typeof directBoss !== "undefined" && directBoss) begin(true);
  return { challenge, key, tick, log };
}

// First Light at the Night Post. Story checkpoints are separate from dispatches.
function firstLightAtNightPost() {
  const { rooms, hues, lows, portals, districts, sparks } = glassStage();
  const archive = meridianWorkshop(rooms);
  const l = (book.firstLight ??= { step: 0, choice: "" });
  const gate = portals.find((a) => !a.from && a.to === 1).a;
  const root = rooms[1],
    lio = ranger(true),
    elin = ranger(false);
  rooms[0].add(lio);
  root.add(elin);
  lio.position.set(0, 0, 1.6);
  elin.scale.setScalar(0.82);
  const gold = 0xffd476,
    teal = 0x88f5ee;
  const letter = group(rooms[0], 0.34, 1.32, 1.99);
  box(letter, 0xffecca, 0, 0, 0, 0.7, 0.42, 0.09);
  mesh(letter, round, 0xcb3614, 0, 0, 0.055, 0.09, 0.09, 0.02);
  const seal = group(root),
    jewel = gem(seal, 0, 0, 0);
  ring(seal, 0, 0, 0, 0.91, gold);
  const clock = group(root, 0, 0.18, 0);
  for (let a of [0, PI]) {
    const hand = group(clock);
    hand.rotation.y = a;
    box(hand, teal, 0, 0, 4.6, 0.24, 0.12, 9.1, true);
  }
  const flood = mesh(
    root,
    new T.CircleGeometry(15.8, 64),
    new T.MeshStandardMaterial({
      color: 0x368592,
      transparent: true,
      opacity: 0.62,
      roughness: 0.17,
      side: T.DoubleSide,
    }),
    0,
    0.15,
    0,
  );
  flood.rotation.x = -PI / 2;
  const storm = group(root),
    rain = [];
  for (let i = 0; i < 530; i++) {
    rain.push([
      r(-13, 13),
      r(0, 13),
      r(-12, 12),
      0.009,
      r(0.16, 0.65),
      0.009,
      0xa5e5ec,
      0,
      0,
      0.15,
    ]);
  }
  for (let j = 0; j < 2; j++) {
    const sheet = batch(
      storm,
      cube,
      rain,
      false,
      new T.MeshBasicMaterial({ transparent: true, opacity: 0.55 }),
    );
    sheet.position.y = j * 13;
  }
  const frame = group(root, 0, 0, -8.9);
  for (const side of [-1, 1]) {
    box(frame, 0x53392a, 1.24 * side, 1.62, 0, 0.22, 3.24, 0.25);
    box(frame, gold, 1.24 * side, 1.62, 0.15, 0.048, 3.24, 0.05, true);
    const roof = box(frame, 0x314357, side * 0.76, 3.39, 0, 1.88, 0.22, 1.74);
    roof.rotation.z = -side * 0.49;
  }
  box(frame, 0xb78a56, 0, 0.34, 0, 2.8, 0.52, 1.46);
  const shutter = group(frame);
  for (let i = -2; i < 3; i++)
    box(shutter, 0x945e34, i * 0.44, 1.45, 0.65, 0.079, 2.2, 0.08);
  const towLine = mesh(root, rod, gold, 0, 0, 0, 0.026, 1, 0.026, true);
  const up = V(0, 1, 0);
  const raft = group(root);
  for (let i = -3; i <= 3; i++)
    box(
      raft,
      i % 2 ? 0xb66f35 : 0xe1ac62,
      i * 0.24,
      0,
      0,
      0.23,
      0.13,
      1.78 - 0.04 * i * i,
    );
  const dock = group(root, 0, 0.32, 4.9);
  mesh(dock, rod, 0x7a593d, 0, 0, 0, 1.85, 0.42, 1.85);
  ring(dock, 0, 0.29, 0, 1.67, gold).rotation.x = PI / 2;
  const bubble = ring(root, 0, 0.45, 0, 1.17, teal);
  bubble.rotation.x = PI / 2;
  const streets = ["Orchard refuge", "Harbor mill"].map((name, i) => {
    const a = ((1.5 + i) * tau) / 5,
      site = group(root, sin(a) * 11.4, 0, -cos(a) * 11.4);
    site.rotation.y = -a;
    const pad = V(sin(a) * 8.5, 0, -cos(a) * 8.5);
    const lot = group(site);
    for (let j = -1; j <= 1; j++) {
      const h = j ? 2.41 : 3.6;
      box(lot, i ? 0xab7355 : 0xf8e4aa, j * 1.42, h / 2, 0, 1.41, h, 2.2);
      for (let side of [-1, 1]) {
        box(
          lot,
          0x1d3547,
          j * 1.42 + side * 0.38,
          h + 0.23,
          0,
          1,
          0.17,
          2.6,
        ).rotation.z = -side * 0.73;
        for (let y = 0.98; y < h - 0.1; y += 1.02)
          box(
            lot,
            gold,
            j * 1.42 + side * 0.32,
            y,
            1.11,
            0.38,
            0.61,
            0.08,
            true,
          );
      }
    }
    const rotor = group(lot, 0, 2.7, 1.49);
    if (i) {
      for (let n = 0; n < 5; n++) {
        let arm = group(rotor);
        arm.rotation.z = (n * tau) / 5;
        box(arm, 0x573123, 0, 0.85, 0, 0.09, 1.68, 0.12);
        box(arm, 0xffdcb7, 0.19, 1.1, 0, 0.32, 0.95, 0.08);
      }
    } else {
      for (const x of [-2.4, 2.4]) {
        mesh(lot, rod, 0x754634, x, 1.14, 1, 0.16, 2.28, 0.16);
        for (let j = 0; j < 9; j++)
          mesh(
            lot,
            round,
            j % 2 ? 0x83af42 : 0xe4996a,
            x + 0.51 * sin(2.4 * j),
            1.91 + j * 0.18,
            1 + 0.51 * cos(2.4 * j),
            0.61,
          );
      }
    }
    return { lot, pad, rotor, name };
  });
  const signal = group(),
    beacon = tag(signal, "Lio", () => use(), 0.76);
  ring(signal, 0, 0, 0, 0.39, gold);
  const lantern = gem(signal, 0, 0, 0);
  lantern.scale.setScalar(0.25);
  const inGarden = () => l.step >= 2,
    chosen = () => streets[Number(l.choice === streets[1].name)];
  let t = 0,
    transit = null,
    grace = 0,
    cool = 0,
    build = 0,
    failed = false;
  const distance = (v) => Math.hypot(v.x - p.x, v.z - p.z);
  const target = () =>
    [
      lio.position,
      gate.position,
      seal.position,
      frame.position,
      dock.position,
      dock.position,
      chosen().pad,
      chosen().pad,
    ][l.step];
  function face() {
    if (film || transit) return;
    const v = target();
    yaw = Math.atan2(p.x - v.x, p.z - v.z);
    pitch = l.step === 1 ? 0.02 : -0.13;
  }
  function checkpoint(step) {
    l.step = step;
    save();
    note(15 + step);
  }
  function settle() {
    const w = Number(inGarden());
    rooms.forEach((o, i) => (o.visible = i === w));
    p.set(0, 2.35, [7, 1, 6.8, -2, -6, 4.9, 4.9, 4.9][l.step]);
    if (l.step === 7) {
      p.copy(chosen().pad).multiplyScalar(0.74);
      p.y = 2.35;
      build = 1;
    }
    elin.position.set(0, 0.6, l.step < 4 ? -8.77 : l.step === 4 ? -7 : 4.9);
    face();
    look(p);
  }
  function shelter() {
    if (film || transit || l.step !== 2 || cool > 0) return;
    grace = 1.4;
    cool = 4;
    note(13);
  }
  const power = tool("Shelter", shelter);
  const choices = streets.map((site) =>
    tool(site.name, () => {
      if (film || l.step !== 5) return;
      l.choice = site.name;
      checkpoint(6);
      face();
    }),
  );
  function use() {
    if (film || transit) return;
    if (l.step === 7) {
      if (build < 1) return;
      return finishLesson(
        "The first delivery",
        l.choice === streets[0].name
          ? "Elin opens the Orchard refuge. Your shelter now lasts 0.6 seconds longer."
          : "Elin restarts the Harbor mill. The wind draws seals to you from 0.35 metres farther away.",
        l.choice,
      );
    }
    if (l.step === 5 || distance(target()) > 2.35) return face();
    if (!l.step) {
      checkpoint(1);
      face();
      shot(
        "The letter that floats",
        "Lio flattens a wet envelope. “Elin drew the plan for a house that floats. The last fold is missing.”",
        gate.position.clone(),
        6,
        2.5,
      );
      film.rail = [V(1.5, 1.3, 3.1), V(0.62, 1.56, 2.91), V(0, 1.45, 1.6)];
    } else if (l.step === 1) {
      transit = { start: cam.position.clone(), time: 0 };
      note(17);
    } else if (l.step === 3) {
      checkpoint(4);
      face();
      shutter.position.y = 3;
      raft.visible = true;
      seal.visible = false;
      shot(
        "A second passenger",
        "“I kept the last fold for a boat.” Elin turns the envelope inside out. A raft unfolds beneath her.",
        elin.position.clone().add(V(0, 0.9, 0)),
        5,
        2,
      );
      film.rail = [V(-2.4, 1.4, -6), V(0.3, 1.27, -6.5), V(0, 1.69, -8.7)];
    } else if (l.step === 6) {
      checkpoint(7);
      face();
    } else face();
  }
  extraKey = (k) => {
    if (k === "KeyF") face();
    if (k === "KeyQ") shelter();
  };
  $("#keys").textContent =
    "WASD moves    Shift sprints    F faces your route    Q shelters    Space interacts";
  $("#chapter").textContent = "The Window in the Rain";
  journal = () =>
    "<h3>The last fold</h3><p>Take Lio’s letter through the globe. Press Q before crossing the blue current. Walk through the gold seal to unlock Elin’s window. Lead her raft to the dock.</p><p>Orchard builds a home and extends shelter. Harbor builds a workshop and draws seals closer. Deliver the plans to the street you choose.</p>";
  settle();
  const current = group(root, 0, 0, 1.8);
  for (let j = 0; j < 4; j++)
    box(current, teal, 0, 0.25 + j * 0.13, 0, 22, 0.045, 0.12, true);
  update = (dt) => {
    t += dt;
    cool = max(0, cool - dt);
    grace = max(0, grace - dt);
    const w = Number(inGarden());
    sky.material.uniforms.high.value.set(hues[w]);
    sky.material.uniforms.low.value.set(lows[w]);
    sky.material.uniforms.night.value = w ? 0.47 * (1 - build) : 0.95;
    scene.fog.color.set(lows[w]);
    sparks.rotation.y = t * 0.05;
    districts(t);
    archive(dt, w, true);
    gate.rotation.y = 0.42 * sin(t * 0.57);
    letter.visible = !l.step;
    letter.position.y = 1.32 + 0.06 * sin(t * 3);
    if (l.step === 1)
      lio.position.lerp(V(-1.23, 0, -3.12), 1 - exp(-dt * 1.25));
    const walking = l.step === 1 && lio.position.z > -3;
    lio.rotation.y = walking
      ? 0.25
      : Math.atan2(lio.position.x - p.x, lio.position.z - p.z);
    lio.tick(t, walking);
    lio.wave(t, !l.step);
    seal.position.set(1.25 * sin(t), 1.37 + 0.15 * sin(2 * t), -2.4);
    seal.visible = clock.visible = current.visible = l.step === 2;
    current.position.y = 0.07 * sin(t * 6);
    jewel.rotation.y = t * 2;
    clock.rotation.y = 0.46 * t;
    if (transit) {
      const f = transit;
      f.time += dt;
      cam.position.lerpVectors(f.start, gate.position, smooth(0, 1, f.time));
      cam.lookAt(gate.position);
      if (f.time > 0.96) {
        transit = null;
        veil = 1;
        checkpoint(2);
        settle();
      }
    } else if (l.step !== 5 && l.step !== 7) {
      const before = p.clone();
      p.addScaledVector(inputs(), dt * (keys.ShiftLeft ? 9 : 5.7));
      if (!w) slideEye(before, p, 2.35);
      if (l.step === 2) {
        if (grace === 0 && p.z < 2.05 && p.z > 1.22) {
          p.z = 2.07;
          failed = true;
        }
        if (!grace && p.z > 2.1) p.x += dt * sin(t * 1.5) * 0.98;
        if (distance(seal.position) < 1.34) {
          checkpoint(3);
          face();
        }
      }
      const d = Math.hypot(p.x, p.z);
      if (d > 9.66) {
        p.x *= 9.66 / d;
        p.z *= 9.66 / d;
      }
      p.y = mix(p.y, grace > 0 ? 3.12 : 2.35, 1 - exp(-dt * 8));
      look(p);
    }
    bubble.visible = grace > 0;
    bubble.position.copy(p);
    bubble.position.y = 0.52;
    if (l.step === 7) {
      build = min(1, build + dt * 0.45);
      const v = chosen().pad;
      cam.position.copy(v).multiplyScalar(0.48);
      cam.position.y = 2.4 + 1.1 * sin(build * PI);
      cam.lookAt(v.clone().multiplyScalar(1.35).setY(1.57));
    }
    for (const s of streets) {
      s.lot.scale.y =
        0.14 + 0.86 * (s.name === l.choice ? smooth(0, 1, build) : 0);
      s.rotor.rotation.z = t;
    }
    storm.position.y = -((t * 12) % 13);
    storm.visible = build < 0.65;
    flood.position.y = 0.27 + 0.048 * sin(t * 3) - 0.4 * build;
    shutter.position.y = mix(
      shutter.position.y,
      l.step >= 4 ? 3 : 0,
      1 - exp(-dt * 4),
    );
    if (l.step === 4) {
      const near = distance(dock.position) < 2;
      const dest = near ? dock.position.clone() : p.clone();
      const gap = distance(elin.position);
      if (near || gap > 1.8) {
        dest.y = 0.52;
        elin.position.lerp(dest, 1 - exp(-dt * 2.2));
      }
      if (near && elin.position.distanceTo(dock.position) < 1.26) {
        checkpoint(5);
        yaw = Math.atan2(p.x - elin.position.x, p.z - elin.position.z);
        pitch = -0.22;
        look(p);
        shot(
          "A single sheet",
          "“We can fold a refuge out of this letter, or a mill. One holds people above the water. The other powers the post.”",
          elin.position.clone().add(V(0, 0.83, 0)),
          6,
          2,
        );
        const gaze = elin.position.clone().add(V(0, 1.1, 0));
        film.rail = [
          gaze.clone().add(V(-3, 1, -4)),
          gaze.clone().add(V(0.6, 0.47, -2.4)),
          gaze,
        ];
      }
    }
    raft.visible = l.step === 4;
    raft.position.copy(elin.position);
    raft.position.y = 0.42 + 0.055 * sin(t * 4);
    raft.rotation.z = 0.07 * sin(t * 3);
    towLine.visible = raft.visible;
    if (towLine.visible) {
      const end = p.clone().setY(1.15);
      const pull = end.clone().sub(raft.position);
      towLine.position.lerpVectors(raft.position, end, 0.5);
      towLine.scale.y = pull.length();
      towLine.quaternion.setFromUnitVectors(up, pull.normalize());
    }
    elin.rotation.y = Math.atan2(elin.position.x - p.x, elin.position.z - p.z);
    elin.tick(t, false);
    elin.wave(t, l.step === 3 || l.step === 5);
    const v = target(),
      close = distance(v) < 2.35;
    const lines = [
      [
        "Lio",
        "That little window in the rain? My sister is in there. Run with me.",
        close ? "Space takes the letter." : "Hold W to walk. F faces Lio.",
        "Take Lio’s letter.",
        "Take letter",
        "Lio",
      ],
      [
        "Lio",
        "All that water fits in the little green globe.",
        close
          ? "Space enters the Rain garden."
          : "Press F. Hold W to approach the globe.",
        "Enter the Rain garden.",
        "Enter Rain garden",
        "Rain garden",
      ],
      [
        "Elin",
        failed
          ? "Let the kite lift you over the blue line."
          : "The current tore my seal off the letter. Catch it!",
        grace > 0
          ? "Hold W to pass through the seal."
          : p.z < 1.3
            ? "F faces the moving seal. Walk through it."
            : "Press Q for shelter. Run forward with W.",
        "Cross the current and catch the seal.",
        "Face seal",
        "Catch seal",
      ],
      [
        "Elin",
        "Press the seal to my window. I can get us out.",
        close ? "Space lifts the bars." : "Press F. Walk to the window.",
        "Free Elin.",
        "Open window",
        "Elin",
      ],
      [
        "Elin",
        "Keep pulling! The paper will hold.",
        "Press F. Lead the raft to the gold ring. Wait there.",
        "Bring Elin to the dock.",
        "Face dock",
        "Safe dock",
      ],
      [
        "Elin",
        "A refuge extends shelter. A mill draws distant seals closer.",
        "Choose the street that receives the plans.",
        "Choose a future for the garden.",
        "",
        "",
      ],
      [
        "Elin",
        "Put the folded plans in the street sign.",
        close ? "Space delivers the plans." : "Press F. Walk to the street.",
        "Deliver the plans.",
        "Deliver plans",
        l.choice,
      ],
      [
        "Elin",
        l.choice === streets[0].name
          ? "Now everyone has a high window. Shelter lasts longer."
          : "The mill is turning. Your bag draws seals closer.",
        build === 1
          ? "Press Space to join the Night Post."
          : "Watch the street rise.",
        "First delivery complete.",
        build === 1 ? "Join Night Post" : "",
        "",
      ],
    ];
    const [speaker, line, hint, task, verb, label] = lines[l.step];
    signal.position.copy(v);
    signal.position.y = l.step === 1 ? 4.35 : 2.47 + 0.1 * sin(4 * t);
    lantern.rotation.y = t * 2;
    signal.visible = beacon.enabled = !!label && !transit;
    beacon.el.textContent = label;
    power.hidden = l.step !== 2;
    power.textContent = cool > 0 ? "Shelter in " + Math.ceil(cool) : "Shelter";
    for (const b of choices) b.hidden = l.step !== 5;
    mentor(speaker, line, hint);
    goal(task);
    info(
      label
        ? headingTo(v) + "    " + label
        : l.step === 5
          ? "Elin is safe"
          : l.choice,
    );
    action(
      transit
        ? ""
        : !close && [0, 1, 3, 6].includes(l.step)
          ? "Face route"
          : verb,
      use,
    );
  };
}
