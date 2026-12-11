// The nine hearths have different call and response rules. A silent game remains fully playable.
const hearths = [
  [
    "The ferryman",
    "The last boat left in fog. Ring the bells from the far shore back to the pier.",
    "A ferry knocks against the jetty. Its passenger is a fox with a ribbon in its teeth.",
    "31221",
    "reverse",
  ],
  [
    "Copper leaves",
    "Each autumn the trees keep one note for themselves. Play the missing beat where the light fades.",
    "A hundred copper leaves turn over. Each one bears a name.",
    "121323",
    "silent",
  ],
  [
    "The snow line",
    "The mountain answers each low note with a high one. The middle note stays the same.",
    "Snow slips off the roofs. Someone left two pairs of boots beside the door.",
    "1332123",
    "mirror",
  ],
  [
    "Water glass",
    "The rushes lean with the wind. Answer the bells in reverse order.",
    "A woman stands in the reeds. She holds a paper boat your sister made.",
    "32312",
    "reverse",
  ],
  [
    "The empty chair",
    "A child has been tapping the same three notes on the kitchen table. Answer her.",
    "The shutters fly open. A small voice asks if you will stay for supper.",
    "132",
    "echo",
  ],
  [
    "The beekeeper",
    "The hive hums in two voices. Swap the low and high notes.",
    "The beekeeper puts a jar on the sill. A single bee circles the sun.",
    "21233",
    "mirror",
  ],
  [
    "The falling star",
    "Read the lanterns even when their sound falls away.",
    "A falling star stops above the town. For the first time in years, it casts a shadow.",
    "3112321",
    "silent",
  ],
  [
    "The night garden",
    "Repeat the gardener’s tune. Watch for the double note.",
    "The gate swings inward. Nine rows of lavender bend toward the mountain.",
    "221312",
    "echo",
  ],
  [
    "The last loom",
    "Unpick the weaver’s song. Start at the last note and work back to the first.",
    "A strip of red cloth runs through every window. The loose end is tied around your wrist.",
    "13231221",
    "reverse",
  ],
];
function answerFor([, , , line, rule]) {
  return rule === "reverse"
    ? [...line].reverse().join("")
    : rule === "mirror"
      ? [...line].map((n) => 4 - Number(n)).join("")
      : line;
}
function townChoir(towns, routes, names, floor, finished) {
  const notes = [12, 16, 19],
    colors = [0x6df8fe, 0xffcc64, 0xff90c0];
  const ensemble = group(),
    station = group(ensemble);
  ensemble.visible = false;
  const bells = seq(3, (i) => {
    const g = group(station, (i - 1) * 3, 0, 0);
    mesh(g, rod, 0x43384a, 0, 1, 0, 0.23, 4, 0.23);
    mesh(g, cone, 0x3d4854, 0, 3.7, 0, 1.34, 1.1, 1.34);
    for (let h of [0.75, 3.2]) mesh(g, rod, 0xb57b39, 0, h, 0, 1, 0.15, 1);
    const core = mesh(g, round, colors[i], 0, 2, 0, 0.65, 1.04, 0.65, true);
    const rim = ring(g, 0, 2, 0, 1.2, colors[i]);
    const label = tag(
      g,
      ["Z    Low", "X    Middle", "C    High"][i],
      () => play(i),
      -0.5,
      55,
    );
    label.el.className = "tag bell";
    label.enabled = false;
    return { g, core, rim, label };
  });
  let town = null,
    near = null,
    clock = 0,
    last = -1,
    reply = "",
    glow = -1,
    fade = 0,
    repeat = 0;
  const button = tool("Listen", toggle);
  button.hidden = true;
  if (button.dataset) button.dataset.key = "Q";
  const replay = tool("Repeat tune", listen);
  replay.hidden = true;
  if (replay.dataset) replay.dataset.key = "Space";
  function listen() {
    clock = -0.65;
    last = -1;
    reply = "";
    glow = -1;
    repeat++;
  }
  function toggle() {
    if (town) {
      leave();
      return;
    }
    if (!near || shifting || film) return;
    stopLook();
    town = near;
    const v = town.stone.position;
    ensemble.position.set(v.x, v.y - 7, v.z);
    ensemble.visible = true;
    town.stone.visible = false;
    bells.forEach((b) => (b.label.enabled = true));
    document.body.classList.add("listening");
    button.className = replay.className = "song";
    button.textContent = "Leave";
    replay.hidden = false;
    repeat = 0;
    listen();
  }
  function leave() {
    bells.forEach((b) => (b.label.enabled = false));
    ensemble.visible = false;
    town = null;
    replay.hidden = true;
    button.textContent = "Listen";
    document.body.classList.remove("listening");
  }
  function sound(i, audible = true) {
    glow = i;
    fade = 0.52;
    if (audible) note(notes[i], 1.5);
  }
  function play(i) {
    if (!town || film || clock < hearths[town.id][3].length * 0.79) return;
    const song = hearths[town.id],
      answer = answerFor(song);
    if (answer[reply.length] !== String(i + 1)) {
      note(3);
      tell("Listen again");
      listen();
      return;
    }
    sound(i);
    reply += String(i + 1);
    if (reply === answer) {
      const id = town.id;
      routes.add(id);
      book.routes = [...routes];
      save();
      town.windows.visible = true;
      leave();
      button.hidden = true;
      near = null;
      finished();
      shot(
        names[id],
        song[2] +
          (routes.size === 9 ? " The valley remembers every name." : ""),
        ensemble.position.clone(),
        6,
        13,
      );
    }
  }
  function check() {
    near = null;
    for (let site of towns) {
      site.windows.visible = routes.has(site.id);
      site.stone.visible = !site.windows.visible && town !== site;
      if (!site.stone.visible) continue;
      site.stone.rotation.y = elapsed * 0.6;
      const v = site.stone.position;
      if (Math.hypot(p.x - v.x, p.z - v.z) < 16 && abs(p.y - v.y) < 22)
        near = site;
    }
    button.hidden = !near && !town;
  }
  function tick(dt) {
    const [title, line, , melody, rule] = hearths[town.id];
    clock += dt;
    fade -= dt;
    let idx = Math.floor(clock / 0.79),
      listenNow = idx < melody.length;
    if (idx !== last && listenNow && idx >= 0) {
      last = idx;
      sound(+melody[idx] - 1, rule !== "silent" || idx % 2 === 0);
    }
    bells.forEach(({ core, g, rim }, i) => {
      let a = i === glow ? clamp(fade * 2) : 0;
      core.scale.setScalar(0.43 + 0.62 * a);
      core.scale.y *= 1.5;
      g.position.y = 0.13 * sin(time * 1.5 + i) + a * 0.4;
      rim.scale.setScalar(1 + 0.6 * a);
      rim.rotation.y = 0.26 * sin(time + i);
    });
    cam.position.copy(ensemble.position).add(V(0, 4.3, 10.5));
    cam.lookAt(ensemble.position.clone().add(V(0, 1.9, 0)));
    $("#chapter").textContent = names[town.id];
    $("h1").textContent = title;
    goal(line);
    info(listenNow ? "Listen and watch" : "Play your answer");
    let hint = repeat >= 3 ? answerFor(hearths[town.id]) : "";
    meter(
      [...melody]
        .map((n, i) =>
          i < reply.length ? "◆" : hint ? "ZXC"[+hint[i] - 1] : "◇",
        )
        .join("    "),
    );
  }
  return {
    check,
    tick,
    play,
    get active() {
      return !!town;
    },
    get nearby() {
      return near;
    },
    toggle,
    listen,
  };
}
