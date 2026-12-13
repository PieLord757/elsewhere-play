// A second story slot. Navigation, weather and flight are shared. Each island has its own interaction.
let skyChapter = false,
  skyMotion = null,
  flightState = null;
const crossings = [
  {
    name: "The drowned meridian",
    start:
      "At noon the sea climbed the clock tower. My mother is still up there, winding it by hand.",
    colors: [0x684961, 0xffb46c, 0x145466, 0xf5b463, 0x8a4135],
    night: 0.14,
    stops: [
      [
        "The brass quay",
        0,
        14,
        -36,
        "The tide runs backwards when I touch the hour hand.",
      ],
      [
        "The dry cistern",
        -74,
        8,
        -69,
        "Below the water, a second town still waits for sunrise.",
      ],
      [
        "The sundial",
        59,
        43,
        -91,
        "Mother has two keys. One opens the locks. The other stops time.",
      ],
    ],
    choice: ["Open the locks", "Stop the clock"],
    fork: [
      [
        "The spillway",
        92,
        10,
        28,
        "The lower town empties into a river. Someone rings a school bell.",
      ],
      [
        "The frozen wave",
        -94,
        56,
        33,
        "Every drop hangs in the air. Mother walks across the water.",
      ],
    ],
    end: ["The minute hand", 0, 65, -118],
    ends: [
      "Across the new river, two towns build a bridge from the old clock hands.",
      "Mother puts the spring in my palm. Tomorrow, she says, we can take our time.",
    ],
  },
  {
    name: "The long return",
    start:
      "Four people left the orbital nursery. The launch manifest has five names. Find the missing pressure suit.",
    colors: [0x19134d, 0x714764, 0x20184c, 0x84edff, 0xcb4d22],
    night: 1,
    stops: [
      [
        "Service dock",
        0,
        21,
        -41,
        "Oxygen is still flowing into the fifth suit.",
      ],
      [
        "Relay seven",
        83,
        48,
        -24,
        "A tiny voice counts the stars. Someone is hiding in the service pod.",
      ],
      [
        "Cold storage",
        -43,
        14,
        -94,
        "The child will come out if we promise to take the greenhouse too.",
      ],
    ],
    choice: ["Tow the greenhouse", "Carry the seeds"],
    fork: [
      [
        "The freight arm",
        89,
        60,
        53,
        "The greenhouse is heavy. Our engines are running hot.",
      ],
      [
        "The seed vault",
        -89,
        10,
        31,
        "She makes me count all forty envelopes before we leave.",
      ],
    ],
    end: ["Docking cradle", 0, 77, -115],
    ends: [
      "The first thing the rescue crew sees is a lemon tree drifting through the airlock.",
      "We plant the first seed in a boot. She writes her name on the side.",
    ],
  },
  {
    name: "The wind nursery",
    start:
      "My sister taught me the call of the sailback. Tonight a calf answers from the other side of the storm.",
    colors: [0x24618b, 0xffc891, 0x135764, 0x85ffdd, 0xef6946],
    night: 0.18,
    stops: [
      [
        "Reed island",
        0,
        17,
        -34,
        "A strip of red cloth hangs from a fin. My sister found this calf before I did.",
      ],
      [
        "The kelp forest",
        -73,
        8,
        -49,
        "It can hear me, but it is afraid to cross the open water.",
      ],
      [
        "Cloud shelf",
        68,
        49,
        -83,
        "Two calls answer. Its mother is high above us. The rest of the pod has gone south.",
      ],
    ],
    choice: ["Follow its mother", "Lead the pod back"],
    fork: [
      [
        "The nesting cliff",
        -86,
        67,
        -91,
        "Its mother circles once and lowers a wing.",
      ],
      [
        "Shelter bay",
        81,
        11,
        55,
        "One by one the missing sailbacks rise from the mist.",
      ],
    ],
    end: ["The crown", 0, 70, -122],
    ends: [
      "The calf falls asleep against her wing. For a moment I feel my sister’s hand in mine.",
      "The whole pod takes up our call. Nine towns hear the tune before morning.",
    ],
  },
  {
    name: "The glass ocean",
    start:
      "A hairline crack runs across Grandfather’s last globe. Inside it, the people have started to see our sky.",
    colors: [0x26295b, 0xfdadbb, 0x583475, 0xffc6f0, 0x7067d8],
    night: 0.68,
    stops: [
      [
        "The prism",
        0,
        18,
        -38,
        "The first shard holds a street. Every door has my number.",
      ],
      [
        "The rose window",
        74,
        37,
        -65,
        "A girl in the glass copies every move I make except one. She waves.",
      ],
      [
        "The blue kiln",
        -64,
        13,
        -70,
        "She asks me to leave a way out. The glassmaker taught me never to leave a seam.",
      ],
    ],
    choice: ["Cut a doorway", "Make a window"],
    fork: [
      [
        "The thin place",
        -94,
        47,
        50,
        "There is a warm breeze on both sides of the glass.",
      ],
      [
        "The lens",
        84,
        22,
        36,
        "She draws a map in the condensation. A second sun shines through.",
      ],
    ],
    end: ["The inner sky", 0, 56, -118],
    ends: [
      "In the morning two sets of footprints cross the glassmaker’s desk.",
      "Every night she lights a lamp. Every night I light one too.",
    ],
  },
  {
    name: "The last crossing",
    start:
      "The ferryman counted six souls on the pier. A seventh shadow keeps pace with my boat.",
    colors: [0x08183d, 0x8f658f, 0x172740, 0x93ecff, 0x4d5987],
    night: 0.96,
    stops: [
      [
        "The jetty",
        0,
        10,
        -32,
        "A bell rings where the boat was a moment ago.",
      ],
      [
        "The drowned choir",
        -76,
        20,
        -65,
        "The shadow follows my old footsteps. It knows my brother’s name.",
      ],
      [
        "Vigil tower",
        67,
        39,
        -78,
        "I remember now. The seventh shadow is the part of me that stayed with him.",
      ],
    ],
    choice: ["Invite it aboard", "Give it the boat"],
    fork: [
      [
        "The quiet bend",
        78,
        9,
        40,
        "It sits beside me. For once the oars dip together.",
      ],
      [
        "The far shore",
        -84,
        29,
        42,
        "It sails away alone. I find I can walk on the river.",
      ],
    ],
    end: ["The seventh bell", 0, 59, -109],
    ends: [
      "The ferryman counts again. Six souls. My shadow is finally under my feet.",
      "Long after I have gone home, a lamp moves on the river. Someone else is getting a ride.",
    ],
  },
];
function flightCreature(parent, palette, small = false) {
  const atanTail = (i, t, b) =>
    Math.atan(
      (0.028 * sin(t - i * 0.27) -
        i * 0.00756 * cos(t - i * 0.27) -
        b * 0.054) /
        0.24,
    );
  const a = group(parent),
    fin = [],
    tail = [],
    ink = palette[4],
    light = palette[3];
  mesh(a, round, ink, 0, 0, 0.15, 0.85, 0.44, 1.82);
  mesh(a, round, 0xffedcd, 0, -0.18, -0.16, 0.8, 0.29, 1.54);
  for (const side of [-1, 1]) {
    mesh(a, round, 0x142038, 0.61 * side, 0.07, -0.83, 0.19, 0.14, 0.25);
    mesh(a, round, light, 0.735 * side, 0.1, -0.95, 0.085, 0.075, 0.106, true);
    const shape = new T.PlaneGeometry(1, 1, 32, 12),
      pos = shape.attributes.position,
      uv = shape.attributes.uv,
      colors = [];
    for (let i = 0; i < pos.count; i++) {
      const u = uv.getX(i),
        v = uv.getY(i);
      let c = C(ink).lerp(C(light), smooth(0.52, 0.96, u) * 0.84);
      if (v < 0.12 || v > 0.94 || abs(u - 0.7) < 0.03) c = C(0xffe6ac);
      colors.push(...c.toArray());
    }
    shape.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    let wing = mesh(
      a,
      shape,
      new T.MeshStandardMaterial({
        vertexColors: true,
        side: T.DoubleSide,
        roughness: 0.56,
        metalness: 0.2,
      }),
    );
    wing.frustumCulled = false;
    fin.push({ side, shape, pos, uv });
  }
  for (let i = 0; i < 19; i++) {
    const width = 0.25 * (1 - i / 22);
    tail.push(
      mesh(
        a,
        round,
        i % 5 === 0 ? light : ink,
        0,
        0,
        1 + i * 0.24,
        width,
        width,
        0.24,
        i % 5 === 0,
      ),
    );
  }
  if (!small) {
    const rider = ranger();
    a.add(rider);
    rider.scale.setScalar(0.48);
    rider.position.set(0, 0.28, 0);
    rider.tick(0, false);
    a.rider = rider;
  }
  a.flap = (t, fast, bank) => {
    const phase = t * 2.7;
    for (let { side, shape, pos, uv } of fin) {
      for (let i = 0; i < pos.count; i++) {
        let u = uv.getX(i),
          v = uv.getY(i),
          sweep = sin(phase - u * 2.5 + v * 0.65);
        pos.setXYZ(
          i,
          side * (0.28 + u * 4.5),
          u * (0.28 + sweep * (fast ? 1.45 : 0.73) + bank * side * 0.42) +
            sin(v * PI) * 0.23,
          (v - 0.5) * (3.1 * (1 - u ** 1.32) + 0.06) + u * u * 1.65 - 0.2,
        );
      }
      pos.needsUpdate = true;
      shape.computeVertexNormals();
    }
    tail.forEach((b, i) => {
      b.position.x = i * 0.028 * sin(phase - i * 0.27) - bank * i * 0.054;
      b.position.y = i * 0.022 * cos(phase * 0.7 - i * 0.22);
      b.rotation.y = atanTail(i, phase, bank);
    });
    if (a.rider) {
      a.rider.tick(t, false);
      a.rider.rotation.x = -0.29 + (fast ? -0.2 : 0);
      a.rider.rotation.z = bank * 0.28;
    }
  };
  return a;
}
function flightLandscape(i, c) {
  const dark = [0x703745, 0x342b53, 0x344653, 0x714770, 0x27374e][i];
  const blocks = [],
    rocks = [],
    green = [],
    lamps = [];

  let root = group(scene, 0, 0, -161),
    motion = [];
  function arc(parent, radius, y, col, tilt = 0) {
    let loop = ring(parent, 0, y, 0, radius, col);
    loop.rotation.x = tilt;
    return loop;
  }
  for (let j = 0; j < 65; j++) {
    let a = j * 2.4,
      x = sin(a) * r(185, 279),
      z = cos(a) * r(183, 252),
      h = r(18, 102);
    if (z < 0 && abs(x) < 90) continue;
    rocks.push([x, 0, z, r(14, 37), h, 32, dark, 0, a, 0.12 * cos(a)]);
  }
  if (i === 0) {
    for (let k = -3; k <= 3; k++) {
      const x = k * 21,
        h = 82 - abs(k) * 11;
      box(root, dark, x, h / 2, 0, 16, h, 15);
      mesh(root, cone, 0x347973, x, h + 9, 0, 11, 23, 11);
      for (let j = 0; j < h - 4; j += 8)
        box(root, c[3], x, j, 0, 17, 0.51, 16, true);
    }
    const clock = group(root, 0, 74, 13);
    for (let j = 0; j < 12; j++)
      box(
        clock,
        0xffefc0,
        23 * sin((j * PI) / 6),
        23 * cos((j * PI) / 6),
        0,
        1,
        4,
        1,
        true,
      ).rotation.z = (-j * PI) / 6;
    arc(clock, 26, 0, c[3]);
    arc(clock, 22, 0, c[3]);
    const hand = group(clock);
    box(hand, c[3], 0, 10, 1, 1, 21, 1, true);
    motion.push((t) => (hand.rotation.z = -t * 0.36));
  } else if (i === 1) {
    const globe = group(root, 0, 108, -57);
    planetSurface(globe, 68, 0xd75234);
    for (let k = 0; k < 8; k++)
      arc(
        globe,
        85 + k * 2.1,
        0,
        k % 3 === 0 ? c[3] : 0xb8615e,
        1.25,
      ).rotation.z = 0.4;
    globe.rotation.z = 0.4;
    const arm = group(root, 0, 57, 0);
    arc(arm, 46, 0, c[3]);
    for (let j = 0; j < 8; j++) {
      let g = group(arm);
      g.rotation.z = (j * PI) / 4;
      box(g, dark, 0, 24, 0, 2, 45, 3);
      box(g, 0xffdaad, 0, 46, 0, 18, 7, 6);
      box(g, c[3], 0, 46, 3.1, 15, 1, 1, true);
    }
    motion.push((t) => (arm.rotation.z = t * 0.085));
  } else if (i === 2) {
    for (let s of [-1, 1]) {
      let trunk = group(root, s * 35, 0, 0);
      for (let j = 0; j < 10; j++) {
        let x = -s * 32 * (j / 10) ** 3;
        mesh(
          trunk,
          ball,
          0x653830,
          x,
          10 * j + 2,
          0,
          16 - j * 0.65,
          18,
          16 - j * 0.55,
        );
        for (let b = 0; b < 4; b++) {
          let a = b * 1.57 + j * 0.8;
          if (j >= 6)
            green.push([
              s * 35 + x + cos(a) * 19,
              10 * j + 3,
              -161 + sin(a) * 19,
              3.8,
            ]);
        }
      }
    }
    for (let n = 0; n < 15; n++) {
      let h = r(24, 72),
        x = r(-62, 62);
      const vine = group(root, x, 102, r(-14, 14));
      mesh(vine, rod, 0x314956, 0, -h / 2, 0, 0.18, h, 0.18);
      mesh(vine, round, c[3], 0, -h, 0, 0.86, 1.9, 0.86, true);
      motion.push((t) => (vine.rotation.z = 0.05 * sin(t + n)));
    }
  } else if (i === 3) {
    for (let j = 0; j < 5; j++) {
      const shell = group(root, 0, 52, 0);
      shell.rotation.z = j * 0.66;
      arc(shell, 35 + j * 6, 0, j % 2 ? 0xff8a81 : c[3]);
      for (let n = 0; n < 8; n++)
        mesh(
          shell,
          new T.OctahedronGeometry(1),
          c[4],
          (35 + j * 6) * cos(n * 0.7854),
          (35 + j * 6) * sin(n * 0.7854),
          0,
          3,
          6,
          3,
        );
      motion.push((t) => (shell.rotation.y = 0.94 * sin(t * 0.26 + j)));
    }
    mesh(root, round, 0xffefb4, 0, 52, 0, 20, 20, 20, true);
  } else {
    for (let j = -4; j <= 4; j++) {
      const h = 100 - abs(j) * 13;
      box(root, dark, j * 18, h * 0.5, 0, 9, h, 10);
      mesh(root, cone, 0x3d2756, j * 18, h + 14, 0, 9, 32, 9);
      for (let n = 0; n < 3; n++)
        box(root, c[3], j * 18 + n * 2 - 2, h - 17, 5.1, 0.38, 25, 1, true);
    }
    const bell = group(root, 0, 65, 23);
    mesh(bell, new T.CylinderGeometry(7, 15, 24, 32), 0xb86e35, 0, -8, 0);
    arc(bell, 15, -20, 0xffbc66, PI / 2);
    mesh(bell, round, c[3], 0, -24, 0, 4, 4, 4, true);
    motion.push((t) => (bell.rotation.z = sin(t) * 0.31));
  }
  for (let j = 0; j < 70; j++) {
    const a = j * 2.3999,
      dist = r(42, 173),
      x = sin(a) * dist,
      z = cos(a) * dist,
      h = r(1, 10);
    if (abs(x) < 14 || z < -135) continue;
    rocks.push([x, -0.7, z, 8, h, 8, dark, 0, a, 0]);
    if (i === 2 || i === 0) green.push([x, h - 0.9, z, r(0.7, 1.7)]);
    else blocks.push([x, h + 2, z, 2, r(6, 19), 2, dark, 0, a, 0.1]);
  }
  for (let j = 0; j < 200; j++) {
    let x = r(-128, 128),
      z = r(-128, 120),
      y = r(1, 5);
    lamps.push([x, y, z, 0.13, 0.52, 0.13, c[3]]);
  }
  if (green.length)
    trees(
      scene,
      green,
      i === 2 ? [0xd25836, 0xffb83c, 0xeb632c] : [0x247165, 0x349781, 0x74b66d],
    );
  if (blocks.length) batch(scene, cube, blocks);
  batch(scene, ball, rocks);
  for (const row of rocks) solidRock(row);
  const lights = batch(scene, round, lamps, false, new T.MeshBasicMaterial());
  return (t) => {
    for (let f of motion) f(t);
    lights.position.y = 0.67 * sin(t);
    lights.rotation.y = t * 0.01;
  };
}
function makeFlight(i) {
  const data = crossings[i],
    c = data.colors;
  setup(c[0], c[1], 0.0039);
  sky.material.uniforms.night.value = data.night;
  const sea = water(c[2], 0);
  sea.scale.setScalar(3);
  const frozen = { value: 0 };
  let landscape = flightLandscape(i, c),
    hero = flightCreature(scene, c),
    escort = flightCreature(scene, c, true);
  escort.scale.setScalar(0.54);
  const key = "elsewhere.flight.1." + i;
  let state = { leg: 0, choice: -1, history: [] };
  try {
    Object.assign(state, JSON.parse(localStorage.getItem(key) || "{}"));
  } catch {}
  const write = () => {
    try {
      localStorage.setItem(key, JSON.stringify(state));
    } catch {}
  };
  let step = state.leg,
    branch = state.choice,
    choice = false,
    done = false;
  const route = () => [...data.stops, data.fork[max(0, branch)], data.end];
  const at = (n) => V(...route()[n].slice(1, 4));
  let goalPoint = V(),
    velocity = V(),
    bank = 0,
    charge = 0,
    phase = 0,
    cruise = false,
    near = false;
  const halo = group(),
    aura = ring(halo, 0, 0, 0, 6, new T.MeshBasicMaterial({ color: c[3] })),
    pointerGem = gem(halo, 0, 0, 0, 0xffefb2);
  const radius = 9;
  const nearMark = tag(
    pointerGem,
    "Fly here",
    () => {
      if (near) act?.();
      else headFor();
    },
    3,
    360,
  );
  const wisps = seq(18, (j) =>
    mesh(scene, ball, c[3], 0, 0, 0, 0.12, 0.1, 0.35, true),
  );
  const echo = group();
  const sparks = seq(26, (j) =>
    mesh(echo, ball, c[3], 0, 0, 0, 0.14, 0.14, 0.14, true),
  );
  const modes = [
    "Set the hour",
    "Cool engines",
    "Call the calf",
    "Turn prism",
    "Leave echo",
  ];
  let ice = state.choice === 1 && i === 0;
  const optionA = tool(data.choice[0], () => decide(0)),
    optionB = tool(data.choice[1], () => decide(1));
  const main = tool("Main story", () => switchFlight(false));
  let reply = 0,
    prism = 0,
    counting = false;
  const hints = [
    "Advance the clock to the requested hour.",
    "Brake and hold still to dock. Tap to vent heat.",
    "Call when the calf comes close to you.",
    "Match the colours in the lantern.",
    "Leave an echo and fly clear. Return after it lights up.",
  ];
  const hues = [0x7ce6fb, 0xffac47, 0xff81af, 0xceff86],
    namesOfHues = ["blue", "amber", "rose", "green"];
  const coordinates = () => (step === 0 ? V(0, 19, 36) : at(step - 1));
  function position() {
    goalPoint.copy(at(min(step, 4)));
    halo.position.copy(goalPoint);
    charge = reply = prism = 0;
    phase = 0;
    counting = cruise = false;
    velocity.set(0, 0, 0);
    face();
  }
  function face() {
    const d = goalPoint.clone().sub(p);
    yaw = Math.atan2(-d.x, -d.z);
    pitch = Math.atan2(d.y, Math.hypot(d.x, d.z));
    pendingX = pendingY = 0;
  }
  function headFor() {
    if (choice || done) return;
    if (cruise) {
      cruise = false;
      return;
    }
    face();
    cruise = true;
  }
  function decide(n) {
    if (!choice || film) return;
    state.choice = branch = n;
    choice = false;
    write();
    position();
    ice = branch === 1 && i === 0;
    tell(data.choice[n]);
    renderUI();
  }
  function settle() {
    if (done || choice || film) return;
    const here = route()[step];
    step++;
    state.leg = step;
    write();
    note(19);
    note(26);
    if (step === 3 && branch < 0) choice = true;
    if (step === 5) {
      done = true;
      state.history = [...new Set([...state.history, branch])];
      write();
    }
    if (!choice && !done) position();
    else {
      velocity.set(0, 0, 0);
      cruise = false;
    }
    renderUI();
    shot(
      here[0],
      done ? data.ends[branch] : here[4],
      hero.position.clone(),
      5.5,
      7,
    );
  }
  function interact() {
    if (film || choice) return;
    if (done) {
      state.leg = 0;
      state.choice = -1;
      write();
      start(i);
      return;
    }
    if (!near) {
      headFor();
      return;
    }
    if (i === 0) {
      prism = (prism + 1) % 12;
      note(13 + prism);
      if (prism === (step * 5 + 2 + (branch === 1 ? 3 : 0)) % 12) settle();
    }
    if (i === 1) {
      charge = min(1, charge + 0.18);
      velocity.multiplyScalar(0.25);
      note(13 + Math.floor(charge * 10));
    }
    if (i === 2) {
      if (escort.position.distanceTo(p) < 6) {
        reply++;
        note(19 + reply * 3);
        phase = 0;
        if (reply >= 2) settle();
      } else tell("Wait for the calf to fold its wings");
    }
    if (i === 3) {
      prism = (prism + 1) % 4;
      note(14 + prism * 4);
    }
    if (i === 4 && !counting) {
      counting = true;
      cruise = false;
      note(15);
    }
  }
  function fuse() {
    if (!near || i !== 3 || choice || done || film) return;
    if (prism === tone()) {
      reply++;
      note(24);
      if (reply === 3) settle();
    } else {
      reply = 0;
      tell("The lantern went dark. Try the first colour again.");
    }
  }
  function tone() {
    return (step + reply * (branch === 1 ? 3 : 1) + 1) % 4;
  }
  const fire = tool("Seal colour", fuse);
  extraKey = (k) => {
    if (trial.active) {
      if (k === "KeyF") trial.pointAtGate();
      return;
    }
    if (k === "KeyF") face();
    if (k === "KeyQ") fuse();
  };
  function renderUI() {
    near = p.distanceTo(goalPoint) < radius;
    nearMark.el.textContent = near ? modes[i] : "Fly here";
    halo.visible = nearMark.enabled = !choice && !done;
    optionA.hidden = optionB.hidden = !choice;

    fire.hidden = i !== 3 || !near || choice || done;
    main.hidden = !done;
    action(
      done
        ? "Fly again"
        : choice
          ? ""
          : near
            ? modes[i]
            : cruise
              ? "Brake"
              : "Fly to beacon",
      interact,
    );

    if (choice) {
      goal(data.stops[2][4]);
      info("Choose your course");
      meter("");
      return;
    }
    if (done) {
      goal(data.ends[branch]);
      info("Landing complete");
      meter(state.history.length + " of 2 endings");
      return;
    }
    let d = goalPoint.distanceTo(p);
    const dz = Math.round(goalPoint.y - p.y);
    info(
      route()[step][0] +
        "    " +
        Math.ceil(d) +
        " m    " +
        headingTo(goalPoint).split(" ")[0] +
        (abs(dz) > 3
          ? "    " + abs(dz) + " m " + (dz > 0 ? "above" : "below")
          : ""),
    );
    let message = near
      ? hints[i]
      : "Follow the lights or select the beacon to glide there.";
    let status = "";
    if (i === 0 && near)
      status =
        "Hand " +
        (prism || 12) +
        "    Set to " +
        ((step * 5 + 2 + (branch === 1 ? 3 : 0)) % 12 || 12);
    if (i === 1 && near)
      status = "Docking    " + Math.floor(charge * 100) + "%";
    if (i === 2 && near) {
      status = "Calls    " + reply + " of 2";
      if (escort.position.distanceTo(p) < 6)
        message = "Call now while the calf is close.";
    }
    if (i === 3 && near) {
      status =
        "Prism    " + namesOfHues[prism] + "    Need " + namesOfHues[tone()];
      message =
        "Turn to " +
        namesOfHues[tone()] +
        ", then seal the colour. " +
        reply +
        " of 3 sealed.";
    }
    if (i === 4 && counting) {
      message = charge
        ? "Return to the echo."
        : "Move at least 15 m away from the echo.";
      if (!charge)
        action("Fly clear", () => {
          velocity.set(0, 0, 135);
          cruise = false;
          pitch = 0;
          yaw = 0;
        });
      status = charge ? "Echo awake" : "Echo waiting";
    }
    goal(message);
    meter(status || "Crossing " + (step + 1) + " of 5");
  }
  if (step >= 5) done = true;
  choice = step === 3 && branch < 0;
  p.copy(coordinates());
  position();
  $("#chapter").textContent = "Sky story";
  $("h1").textContent = data.name;
  $("#keys").textContent =
    "WASD   Fly and turn    Drag to steer    Space   Interact    F   Face beacon    Shift   Accelerate" +
    (i === 3 ? "    Q   Seal colour" : "");
  $("#choose").textContent = "Main story";
  $("#reset").textContent = "Retry crossing";
  $("#trips").textContent = "Expeditions";
  journal = () =>
    "<h3>" +
    data.name +
    "</h3><p>" +
    data.start +
    "</p><p>" +
    hints[i] +
    "</p>" +
    album(
      "Flight log",
      route().map((v, j) =>
        step > j ? v[4] || data.ends[branch] : "Undiscovered",
      ),
      (j) => j < step,
    ) +
    album("Endings", data.choice, (j) => state.history.includes(j));
  const trial = timeTrial(i, state, write, velocity, () => {
    p.copy(coordinates());
    position();
    renderUI();
  });
  const weather = squall({ region: i === 3 ? 10 : 3, code: 235 + i });
  let lastYaw = yaw;
  const pod =
    i === 2
      ? seq(3, (j) => {
          let a = flightCreature(scene, [...c.slice(0, 4), 0x1a6787], true);
          a.scale.setScalar(j === 0 ? 4 : 1.4);
          return a;
        })
      : [];
  const visuals = (t) => {
    landscape(t);
    const storm =
      !trial.active && !done && step === 2 && (i === 2 || i === 3 || i === 4);
    weather(t, storm);
    scene.fog.density = storm ? 0.007 : 0.0039;
    pod.forEach((a, j) => {
      a.visible = step >= 3 && (j === 0 || branch === 1);
      if (!a.visible) return;
      let ph = t * 0.24 + j * 0.34;
      a.position.set(
        54 * cos(ph),
        53 + 5 * sin(ph * 3) - j * 6,
        -90 + 21 * sin(ph) + j * 7,
      );
      a.rotation.y = PI - ph;
      a.flap(t * 0.53 + j, false, 0);
    });
    hero.flap(t, velocity.length() > 13, bank);
    escort.flap(t + 1.1, escort.position.distanceTo(p) > 6, -bank);
    const distance = i === 2 && near ? 8 + 5 * cos(phase * 2.25) : 6;
    escort.position
      .copy(p)
      .add(
        V(cos(t * 0.45) * distance, 1.4 + sin(t * 2), sin(t * 0.45) * distance),
      );
    escort.rotation.y = -t * 0.45;
    escort.visible = i === 2 || step >= 3;
    halo.lookAt(cam.position);
    pointerGem.rotation.y = t;
    aura.rotation.z = t * 0.3;
    if (i === 3) aura.material.color.set(hues[prism]);
    if (i === 0) {
      sea.material.uniforms.clock = ice ? frozen : wind;
      sea.material.uniforms.sea.value.set(ice ? 0x88ddea : c[2]);
    }
  };
  skyMotion = visuals;
  update = (dt) => {
    if (trial.active ? !trial.over : !choice && !done) {
      const steerX = Number(!!keys.KeyD) - Number(!!keys.KeyA) + joy[0],
        throttle = Number(!!keys.KeyW) - Number(!!keys.KeyS) - joy[1];
      if (abs(throttle) + abs(steerX) > 0.08) cruise = false;
      yaw -= steerX * dt * 1.55;
      let dir = V(0, 0, -1).applyEuler(new T.Euler(pitch, yaw, 0, "YXZ"));
      let target = V(),
        speed = keys.ShiftLeft ? 37 : 19;
      if (i === 1 && branch === 0) speed *= 0.7;
      if (cruise && !trial.active) {
        const delta = goalPoint.clone().sub(p);
        if (delta.length() < 4) {
          cruise = false;
          velocity.multiplyScalar(0.15);
        } else
          target
            .copy(delta)
            .normalize()
            .multiplyScalar(min(speed, delta.length() * 1.7));
      } else target.copy(dir).multiplyScalar(throttle * speed);
      if (cruise && solidHit(p, target.clone().multiplyScalar(0.55), 1, 1.6))
        target.y = speed;
      velocity.lerp(target, 1 - exp(-dt * 5.8));
      const before = p.clone();
      p.addScaledVector(velocity, dt);
      slideScenery(before, p, 1, 1.6);
      p.x = clamp(p.x, -145, 145);
      p.z = clamp(p.z, -137, 146);
      p.y = clamp(p.y, 4, 118);
      bank = mix(
        bank,
        clamp((yaw - lastYaw) * 9, -0.62, 0.62),
        1 - exp(-dt * 5),
      );
      lastYaw = yaw;
    }
    hero.position.copy(p);
    hero.rotation.set(pitch * 0.66, yaw, bank, "YXZ");
    let dir = V(0, 0, -1).applyEuler(new T.Euler(pitch, yaw, 0, "YXZ"));
    cam.position.copy(p).addScaledVector(dir, -12 * zoom);
    cam.position.y = max(2.2, cam.position.y + 4.7);
    shortenView(p, cam.position);
    cam.lookAt(
      p
        .clone()
        .addScaledVector(dir, 9)
        .add(V(0, 2, 0)),
    );
    if (trial.active) {
      cruise = false;
      halo.visible = nearMark.enabled = false;
      optionA.hidden = optionB.hidden = fire.hidden = main.hidden = true;
      echo.visible = false;
      wisps.forEach((a) => (a.visible = false));
      trial.animate(dt);
      trial.show();
      visuals(elapsed);
      return;
    }
    trial.show();
    const dist = p.distanceTo(goalPoint);
    wisps.forEach((a, j) => {
      a.visible = !done && !choice && dist > radius;
      a.position.lerpVectors(p, goalPoint, (j + (elapsed % 1)) / 19);
      a.lookAt(goalPoint);
    });
    near = dist < radius;
    phase += dt;
    if (i === 1 && near && !choice && !done) {
      charge = clamp(charge + (velocity.length() < 1.8 ? 0.19 : -0.1) * dt);
      if (charge >= 1) settle();
    }
    if (i === 4 && counting && !done && !choice) {
      if (dist > 15) charge = 1;
      if (charge && near) settle();
    }
    echo.position.copy(goalPoint);
    echo.visible = counting && !choice && !done;
    sparks.forEach((a, j) =>
      a.position.set(
        4 * cos(j * 0.242 + elapsed),
        4 * sin(j * 0.242 + elapsed),
        sin(elapsed * 2 + j),
      ),
    );
    if (charge && i === 4) echo.scale.setScalar(1.6);
    visuals(elapsed);
    renderUI();
  };
  flightState = state;
}
function switchFlight(open) {
  if (expedition) storeRun();
  expedition = 0;
  skyChapter = open;
  start(mode);
}
$("#flight").onclick = () => switchFlight(!skyChapter);
// Curves are authored in flight order. The fastest successful run leaves a visible pace bird.
const courses = [
  [
    [0, 19, -19],
    [-35, 17, -50],
    [-78, 12, -92],
    [-46, 40, -103],
    [18, 65, -88],
    [69, 48, -64],
    [86, 17, 16],
    [52, 10, 71],
    [-42, 17, 94],
    [0, 19, 36],
  ],
  [
    [0, 29, -19],
    [36, 54, -47],
    [94, 74, -63],
    [104, 38, -9],
    [73, 24, 66],
    [0, 49, 103],
    [-62, 83, 60],
    [-76, 44, 1],
    [-52, 17, -75],
    [0, 19, 36],
  ],
  [
    [0, 15, -20],
    [28, 12, -51],
    [65, 36, -89],
    [28, 67, -105],
    [-21, 71, -104],
    [-75, 37, -75],
    [-105, 17, -18],
    [-73, 25, 37],
    [-39, 42, 89],
    [0, 19, 36],
  ],
  [
    [0, 24, -21],
    [-27, 42, -63],
    [-78, 61, -62],
    [-87, 26, 10],
    [-24, 11, 49],
    [41, 36, 51],
    [92, 64, -4],
    [68, 31, -63],
    [21, 21, -91],
    [0, 19, 36],
  ],
  [
    [0, 14, -22],
    [20, 10, -65],
    [58, 24, -92],
    [94, 52, -41],
    [61, 39, 8],
    [22, 15, 57],
    [-38, 23, 81],
    [-87, 40, 49],
    [-58, 17, -19],
    [0, 19, 36],
  ],
];
function timeTrial(i, saveState, commit, velocity, resume) {
  const course = courses[i].map((row) => V(...row));
  let running = false,
    gate = 0,
    timer = 0,
    trace = [],
    over = false;
  const holder = group();
  holder.visible = false;
  const rings = course.map((point, j) => {
    const a = group(holder);
    a.position.copy(point);
    a.lookAt(course[(j + course.length - 1) % course.length]);
    const loop = ring(
      a,
      0,
      0,
      0,
      8.5,
      new T.MeshBasicMaterial({
        color: 0x9cfdea,
        transparent: true,
        opacity: 0.42,
      }),
    );
    return loop;
  });
  const ghost = group(holder);
  for (let sign of [-1, 1])
    mesh(
      ghost,
      round,
      0xa3fff6,
      sign * 1.4,
      0,
      0,
      1.94,
      0.15,
      0.75,
      true,
    ).rotation.z = 0.25 * sign;
  const startButton = tool("Time trial", begin),
    leave = tool("Leave trial", () => {
      running = false;
      holder.visible = false;
      resume();
    });
  leave.hidden = true;
  function begin() {
    stopLook();
    running = true;
    over = false;
    timer = 0;
    trace = [];
    gate = 0;
    p.set(0, 19, 36);
    velocity.set(0, 0, 0);
    holder.visible = true;
    pointAtGate();
    note(14);
    show();
  }
  function pointAtGate() {
    const v = course[gate].clone().sub(p);
    yaw = Math.atan2(-v.x, -v.z);
    pitch = Math.atan2(v.y, Math.hypot(v.x, v.z));
    pendingX = pendingY = 0;
  }
  function show() {
    startButton.hidden = running;
    leave.hidden = !running;
    if (!running) return;
    const pb = saveState.bestTime
      ? "Best " + saveState.bestTime.toFixed(2) + " s"
      : "First attempt";
    if (over) {
      action("Try again", begin);
      goal("Circuit complete. Race your fastest flight.");
      meter(timer.toFixed(2) + " s");
      info(pb);
      return;
    }
    const target = course[gate];
    action("Face next gate", pointAtGate);
    goal("Fly through the gold gates. Hold W to fly and Shift to sprint.");
    info(
      "Gate " +
        (gate + 1) +
        " of 10    " +
        headingTo(target) +
        "    " +
        Math.round(target.y - p.y) +
        " m vertical",
    );
    meter(timer.toFixed(2) + " s    " + pb);
  }
  function animate(dt) {
    if (over) return;
    if (velocity.length() > 0.05 || timer) timer += dt;
    if (trace.length < 3000 && trace.length <= timer * 8)
      trace.push(p.toArray().map((x) => Math.round(x * 10) / 10));
    let prev = saveState.track,
      j = (timer * 8) | 0;
    ghost.visible = !!prev?.[j + 1];
    if (ghost.visible) {
      const next = V(...prev[j + 1]);
      ghost.position.set(...prev[j]).lerp(next, timer * 8 - j);
      ghost.lookAt(next);
    }
    if (p.distanceTo(course[gate]) < 8.5) {
      note(15 + gate * 2);
      if (++gate === course.length) {
        over = true;
        velocity.set(0, 0, 0);
        if (!saveState.bestTime || timer < saveState.bestTime) {
          saveState.bestTime = timer;
          saveState.track = trace;
          commit();
        }
      }
    }
    rings.forEach((a, j) => {
      a.visible = j >= gate;
      a.material.opacity = j === gate ? 1 : 0.23;
      a.material.color.set(j === gate ? 0xffca58 : 0x8af3ff);
    });
  }
  return {
    show,
    animate,
    pointAtGate,
    get active() {
      return running;
    },
    get over() {
      return over;
    },
  };
}
