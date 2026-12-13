// The Night Post. The postmarks stay on a letter until its recipient breaks
// the seal. Buildings belong to a street, not a particular quest.
function citySaga() {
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
    s.coins += credits;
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
    invulnerable = 1.4 + 0.24 * s.kits[2];
    toolReady = 4;
    note(12);
  }
  const dodge = tool("Shelter", jump);
  extraKey = (k) => {
    if (k === "KeyF") aim();
    if (k === "KeyQ") jump();
    if (k === "KeyB") home();
  };
  $("#keys").textContent =
    "WASD   Move    Space   Talk or enter the next globe    F   Face route    Q   Shelter or brake    Shift   Sprint    B   Return to Lio";
  journal = () => {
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
    p.addScaledVector(vel, dt);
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
        1.18 + 0.19 * s.kits[0] + 0.055 * tier(previous, false)
      ) {
        s.marks++;
        save();
        note(15 + 2 * s.marks);
      }
    }
  }
  update = (dt) => {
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
