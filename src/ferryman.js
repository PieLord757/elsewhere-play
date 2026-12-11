// A conversation is optional. It stops the room's clock without erasing a recording.
const shoreTalk = [
  [
    "Ivo",
    "I know that look. You’re about to run back for me. Let me help this time.",
  ],
  [
    "The crossing",
    "The keeper takes a second each time we cross. I kept a few in my sleeve.",
  ],
  [
    "The orchard",
    "Do you remember the pear tree? You used to climb first and tell me where to put my feet.",
  ],
  [
    "Low tide",
    "I can hear the sea through these boards. Our boat must still be out there.",
  ],
  [
    "The choir",
    "Those voices belong to the people we left behind. We still have time to turn back.",
  ],
  [
    "One more morning",
    "This is the door I held for you. I want to know what it feels like to walk through it.",
  ],
];
function shoreSet(level) {
  const gold = 0xffc473,
    pale = 0x8bf6ec;
  const moves = [];
  const colors = [0x34243b, 0x194458, 0x415841, 0x235066, 0x492549, 0x81524e];
  const tiles = [],
    details = [];
  for (let j = -8; j <= 8; j++) {
    for (let s of [-1, 1]) {
      tiles.push([s * 13.2, 0.018, j * 1.8, 1.28, 0.034, 1.65, colors[level]]);
      details.push([
        s * 12.4,
        0.034,
        j * 1.8,
        0.045,
        0.03,
        1.78,
        level % 2 ? pale : gold,
      ]);
    }
  }
  if (level === 0) {
    const bell = group(scene, 0, 11, -7);
    mesh(bell, new T.CylinderGeometry(1.1, 2.3, 3.1, 32), 0xc47832, 0, -1.5, 0);
    ring(bell, 0, -3, 0, 2.34, gold).rotation.x = PI / 2;
    mesh(bell, round, gold, 0, -3.3, 0, 0.48, 0.8, 0.48, true);
    moves.push((t) => (bell.rotation.z = 0.22 * sin(t * 1.7)));
    for (let s of [-1, 1])
      for (let j = 0; j < 5; j++) {
        let lantern = group(scene, s * (5 + j * 2), 7 + (j % 3), 4 - j * 2);
        mesh(lantern, rod, 0x9d4630, 0, 0, 0, 0.41, 1.3, 0.41);
        mesh(lantern, round, 0xffb756, 0, 0.03, 0, 0.52, 0.57, 0.52, true);
        moves.push(
          (t) => (lantern.position.y = 6 + (j % 3) + 0.53 * sin(t + j)),
        );
      }
  } else if (level === 1) {
    for (let z = -11; z < 16; z += 5) {
      const arc = ring(scene, 0, 0, z, 15, pale);
      arc.scale.y = 0.81;
      for (let s of [-1, 1])
        for (let n = 0; n < 8; n++) {
          let a = ((n + 0.5) * PI) / 16;
          tiles.push([
            s * 15 * cos(a),
            12.4 * sin(a),
            z,
            1.4,
            3.1,
            1.2,
            0x356483,
            0,
            0,
            a * s,
          ]);
        }
    }
  } else if (level === 2) {
    const list = [];
    for (let s of [-1, 1])
      for (let j = 0; j < 8; j++)
        list.push([
          s * (15 + (j % 2) * 3),
          0,
          13 - j * 3.7,
          1.4 + (j % 3) * 0.35,
        ]);
    trees(scene, list, [0xd74023, 0xff9b45, 0xb71e36]);
    const petals = batch(
      scene,
      ball,
      seq(440, () => [
        r(-14, 14),
        r(0, 10),
        r(-8, 15),
        0.09,
        0.03,
        0.16,
        0xffaa4b,
        r(0, 3),
        r(0, 6),
      ]),
      false,
      new T.MeshBasicMaterial(),
    );
    moves.push((t) => {
      petals.rotation.y = t * 0.048;
      petals.position.y = sin(t * 0.5) * 1.4;
    });
  } else if (level === 3) {
    for (let j = 0; j < 18; j++) {
      const boat = group(
        scene,
        (j % 2 ? 1 : -1) * (16 + (j % 3) * 3),
        0,
        14 - j * 1.65,
      );
      mesh(boat, ball, 0x722e27, 0, 0, 0, 1.4, 0.74, 3.6);
      mesh(boat, rod, 0x382736, 0, 2, 0, 0.082, 5, 0.082);
      mesh(
        boat,
        cone,
        j % 3 ? 0xfbceb0 : 0xce5336,
        0,
        2.8,
        0.8,
        0.09,
        3.8,
        1.18,
      );
      moves.push((t) => {
        boat.position.y = sin(t + j) * 0.48;
        boat.rotation.z = 0.17 * sin(t + j);
      });
    }
    for (let j = 0; j < 28; j++)
      tiles.push([
        0,
        0.022,
        14 - j,
        24,
        0.03,
        0.96,
        j % 2 ? 0x355875 : 0x3d607a,
      ]);
  } else if (level === 4) {
    for (let s of [-1, 1])
      for (let j = 0; j < 26; j++) {
        const x = s * (3 + j * 0.52),
          h = 7 + sin(j * 0.53) * 3 + j * 0.29;
        const pipe = group(scene, x, h * 0.5, -8.8);
        mesh(pipe, rod, 0xbb7751, 0, 0, 0, 0.23, h, 0.23);
        mesh(pipe, rod, gold, 0, h * 0.5, 0, 0.25, 0.24, 0.25, true);
        moves.push(
          (t) => (pipe.position.y = h * 0.5 + 0.9 * sin(3 * t + j * 0.5)),
        );
      }
  } else {
    const dawn = mesh(scene, round, 0xffc579, 0, 14, -56, 10, 10, 10, true);
    moves.push((t) => (dawn.position.y = 14 + sin(t * 0.16) * 2));
    for (let j = 0; j < 14; j++) {
      const arc = ring(scene, 0, 0, -18 - j * 2, 10 + j * 0.35, gold);
      arc.scale.y = 1.5;
    }
    for (let s of [-1, 1])
      for (let j = 0; j < 60; j++)
        details.push([
          s * (3 + r(0, 11)),
          r(7, 15),
          r(-14, 15),
          0.08,
          0.45,
          0.08,
          gold,
        ]);
  }
  batch(scene, cube, tiles);
  batch(scene, cube, details, false, new T.MeshBasicMaterial());
  return (t) => moves.forEach((fn) => fn(t));
}
function brotherPact(level, sites, records, ghost, reset) {
  const boy = ranger(true);
  scene.add(boy);
  boy.position.set(3.6, 0.06, 6);
  boy.rotation.y = PI;
  const mark = tag(boy, "Talk to Ivo", talk, 2.8, 30);
  const stored = book.promises || {};
  let talking = false,
    answer = stored[level] || "",
    approach = 0;
  const lead = tool("Ivo takes the first seal", () => decide("lead"));
  const lend = tool("Borrow five seconds", () => decide("lend"));
  const back = tool("Decide later", () => {
    talking = false;
    display();
  });
  function display() {
    document.body.classList.toggle("conversation", talking);
    $("h1").textContent = talking ? "Ivo" : "Afterlife";
    $("#chapter").textContent = talking ? chambers[level][0] : intros[4][0];

    lead.hidden = lend.hidden = back.hidden = !talking;
    if (talking) {
      goal(shoreTalk[level][1]);
      info(
        level > 0 && stored[level - 1] === "lead"
          ? "Ivo remembers leading you through the last gate."
          : "Ivo is waiting for your answer.",
      );
      meter("Choose what Ivo does");
    }
  }
  function talk() {
    if (!mark.enabled || film) return;
    talking = true;
    approach = elapsed;
    stopLook();
    display();
  }
  function send() {
    if (records.length) return;
    const target = sites[0],
      trail = [];
    for (let k = 0; k <= 60; k++) {
      const f = k / 60;
      trail.push({
        t: f * 2.7,
        p: V(3.6, 1.85, 6).lerp(V(target.x, 1.85, target.z), f),
      });
    }
    records.push({ a: ghost(true), trail, site: 0, brother: true });
    reset();
  }
  function decide(value) {
    if (!talking) return;
    answer = value;
    stored[level] = value;
    book.promises = stored;
    save();
    talking = false;
    mark.enabled = false;
    display();
    look(p);
    if (value === "lead") send();
    else reset();
    shot(
      shoreTalk[level][0],
      value === "lead"
        ? "Follow my footsteps. I’ll keep the first seal lit."
        : "Take five of my seconds. Spend them on someone who needs them.",
      boy.position.clone().add(V(0, 1.3, 0)),
      4,
      3,
    );
  }
  display();
  if (answer === "lead") send();
  return {
    get talking() {
      return talking;
    },
    get bonus() {
      return answer === "lend" ? 5 : 0;
    },
    get first() {
      return answer === "lead" ? 1 : 0;
    },
    tick(t, won) {
      if (talking) {
        const frac = smooth(0, 0.58, t - approach);
        const eye = boy.position.clone().add(V(0, 1.6, 0));
        cam.position.copy(p).lerp(eye.clone().add(V(-1.35, 0.28, 3.15)), frac);
        cam.lookAt(eye);
      }

      mark.enabled = !won && !answer && !talking && !records.length;
      boy.visible = mark.enabled || talking || (!won && answer === "lend");
      if (boy.visible) {
        boy.tick(t, false);
        boy.rotation.y = Math.atan2(boy.position.x - p.x, boy.position.z - p.z);
        boy.wave?.(t, mark.enabled || talking);
      }
    },
    finalLine(line) {
      const together = Object.values(stored).filter((a) => a === "lead").length;
      if (level === 5 && Object.keys(stored).length >= 5)
        return together >= 3
          ? "Ivo steps onto the boat first. He turns and holds out his hand. This time we leave together."
          : "The bell falls silent. Ivo gives me one last second. We spend it watching the sun rise.";
      return answer === "lead"
        ? "Ivo kept his promise. " + line
        : answer === "lend"
          ? "The keeper crosses five seconds off his ledger. " + line
          : line;
    },
  };
}
