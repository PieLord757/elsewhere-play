// Each atlas entry has a stable seed. The story slot stays untouched.
let lastActivity = -999,
  journey = null,
  expedition = false,
  playing = 0,
  nextWrite = 0,
  roundState,
  chronometer = 0;
const regions = [
  [
    "Salt delta",
    "River of glass",
    "Cradle valley",
    "Rose quarry",
    "Stone gardens",
    "Wind terraces",
    "Floodplain",
    "Amber caves",
    "Twin marshes",
    "Clock forest",
    "Sunken capital",
    "Headwaters",
  ],
  [
    "Perihelion",
    "Pale giants",
    "Reef of moons",
    "The divide",
    "Coronal sea",
    "Nebula nine",
    "Graveyard",
    "Hall of ice",
    "Falling stars",
    "Red tide",
    "Binary dawn",
    "Aphelion",
  ],
  [
    "Redleaf basin",
    "Starfall cliffs",
    "Juniper coast",
    "Knife ridge",
    "Honey terraces",
    "Copper wood",
    "Lavender reach",
    "Wind cathedral",
    "Iris marsh",
    "Black sails",
    "White teeth",
    "Saffron flats",
  ],
  [
    "Sea glass",
    "Moth lantern",
    "Winter seed",
    "Black mirror",
    "Fountain",
    "Paper sun",
    "Cloud pearl",
    "Ivory tower",
    "Rain barrel",
    "Snow globe",
    "Prism garden",
    "Grand Orrery",
  ],
  [
    "The pier",
    "Embalmer",
    "Ash fields",
    "Priory",
    "Silent wells",
    "The vault",
    "Chapel",
    "Iron bridge",
    "Lighthouse",
    "River mouth",
    "The choir",
    "Last crossing",
  ],
];
const stories = [
  [
    "Water remembers",
    "The inland sea has receded. Reach back into the past and reroute the aqueducts before the wells run dry.",
    "A heron lands beside the first full cistern. A village can return.",
  ],
  [
    "Drift pilots",
    "The last courier missed her burn. Trace her route and carry her cargo through the gravity wells.",
    "The mail pod opens. Families read their first letters in years.",
  ],
  [
    "The great migration",
    "Something is driving the animals out of their homes. Lead the stragglers across the valley before the herds separate.",
    "At the edge of the valley, the herd answers your call.",
  ],
  [
    "The light inside",
    "A mirror broke inside the last snow globe. Restore the paths of light that keep the sleeping cities warm.",
    "The smallest window in the smallest house lights up.",
  ],
  [
    "The ferryman",
    "Each door remembers who stood at its threshold. Leave echoes at the seals to guide the lost through the maze.",
    "A boat slips from the pier with every seat filled.",
  ],
];
function seeded(n) {
  let a = ((n + 1) * 1597334677) >>> 0;
  return (k = 1) => {
    a = (Math.imul(1664525, a) + 1013904223) >>> 0;
    return (a / 4294967296) * k;
  };
}
function seq(n, fn) {
  return Array.from({ length: n }, (_, i) => fn(i));
}
const atlasKey = (i) => "elsewhere.atlas.1." + i;
function readAtlas(i) {
  try {
    return JSON.parse(localStorage.getItem(atlasKey(i))) || {};
  } catch {
    return {};
  }
}
function writeAtlas() {
  try {
    localStorage.setItem(atlasKey(mode), JSON.stringify(journey));
  } catch {}
}
function storeRun() {
  if (expedition) {
    journey.runs[expedition - 1] = roundState;
    writeAtlas();
  }
}
function changeRun(i) {
  if (expedition) storeRun();
  skyChapter = false;
  expedition = i;
  start(mode);
}
function launchStory(i) {
  journey = readAtlas(i);
  journey.runs ??= {};
  slider.oninput = null;
  slider.setAttribute?.(
    "aria-label",
    expedition && i === 1 ? "Heading" : "Time",
  );
  playing = 0;
  nextWrite = 4;
  $("#trips").textContent = expedition ? "Atlas" : "Expeditions";
  $("#choose").textContent = expedition ? "Story" : "Games";
  $("#reset").textContent = expedition ? "Retry leg" : "↻ Retry";
  $("#fresh").hidden = !!expedition;
  $("#replay").hidden = !!expedition;
  if (!expedition) {
    [
      eons,
      gravity,
      soul,
      sagaActive() ? () => citySaga() : featureActive() ? nestedWorlds : worlds,
      chambersMode ? echo : coast,
    ][i]();
    return;
  }
  let id = expedition - 1,
    region = Math.floor(id / 12),
    index = id % 12;
  roundState = journey.runs[id] ??= { leg: 0, seconds: 0, errors: 0 };
  journey.recent = id;
  if (roundState.done) {
    roundState.leg = 0;
    roundState.done = false;
    roundState.errors = roundState.seconds = 0;
    roundState.camp = 0;
    roundState.assists = 0;
  }
  const leg = roundState.leg,
    count = 6 + Math.floor(index / 3) + Math.floor(region / 4);
  let difficulty = Math.min(
    11,
    Math.floor((region + index) / 2) + Math.floor(leg / 4),
  );
  let run = {
    id,
    region,
    index,
    leg,
    count,
    difficulty,
    name: regions[i][region],
    code: 1 + id * 37 + leg + mode * 100003,
  };
  run.random = seeded(run.code);
  const prefix = run.name + "    Route " + (index + 1);
  $("#chapter").textContent = prefix;
  let title = stories[i];
  let won = false;
  run.hint = () => {
    roundState.assists = (roundState.assists || 0) + 1;
    storeRun();
  };
  run.fail = () => {
    roundState.errors++;
    storeRun();
  };
  run.advance = () => {
    if (won) return;
    won = true;
    roundState.leg++;
    roundState.best =
      roundState.leg === count
        ? min(roundState.best || Infinity, roundState.seconds)
        : roundState.best;
    if (roundState.leg === count) {
      roundState.done = true;
      roundState.clean =
        roundState.clean || (!roundState.errors && !roundState.assists);
    }
    storeRun();
    note(19);
    note(26);
    $("#tools").replaceChildren();
    slider.hidden = true;
    let done = roundState.done;
    for (let a of clickables) a.enabled = false;
    extraKey = null;
    goal(done ? title[2] : "Checkpoint saved. Continue when ready.");
    meter(
      done
        ? "Expedition complete"
        : roundState.leg + " of " + count + " complete",
    );
    info(
      prefix +
        "    " +
        stamp(roundState.seconds) +
        "    " +
        roundState.errors +
        " misses    " +
        (roundState.assists || 0) +
        " assists",
    );
    update = () => {};
    action(done ? "Return to atlas" : "Continue", () => {
      if (done) openAtlas();
      else start(mode);
    });
    if (done) shot(run.name, title[2], null, 4.4);
  };
  run.status = (text) => info(leg + 1 + " of " + count + "    " + text);
  [irrigation, orbit, migration, prisms, labyrinth][i](run);
  const advanceWorld = update;
  update = (dt) => {
    if (won) return;
    if (
      !document.hidden &&
      dt > 0 &&
      (time - lastActivity < 24 ||
        Object.values(keys).some(Boolean) ||
        joy.some(Boolean))
    ) {
      roundState.seconds += dt;
      journey.active = (journey.active || 0) + dt;
      playing += dt;
      if (playing > nextWrite) {
        nextWrite = playing + 5;
        storeRun();
      }
    }
    advanceWorld(dt);
  };
  const original = journal;
  journal = () =>
    "<h3>" +
    prefix +
    "</h3><p>" +
    title[1] +
    "</p><p>Leg " +
    (leg + 1) +
    " of " +
    count +
    "    " +
    stamp(roundState.seconds) +
    " in this expedition    " +
    roundState.errors +
    " misses    " +
    (roundState.assists || 0) +
    " assists</p>" +
    (original?.() || "");
  storeRun();
}
function stamp(t) {
  return Math.floor(t / 60) + "m " + Math.floor(t % 60) + "s";
}
function openAtlas() {
  if (!$("#book").hidden) {
    $("#book").hidden = true;
    return;
  }
  showBook();
  $("#branches").hidden = $("#replay").hidden = $("#fresh").hidden = true;
  $("#manual").hidden = true;
  $("#tabs").hidden = true;
  let recent = journey.recent || 0;
  const list = Object.values(journey.runs);
  const completed = list.filter((r) => r.best != null).length;
  const draw = (region) => {
    $("#entries").innerHTML =
      "<small>" +
      names[mode] +
      " expeditions</small><h2>" +
      stories[mode][0] +
      "</h2><p>" +
      stories[mode][1] +
      "</p><p>" +
      completed +
      " of 144 finished    " +
      list.filter((r) => r.clean).length +
      " flawless    " +
      stamp(journey.active || 0) +
      ' active</p><div class="row" id="quick"></div><hr><div class="row" id="region"></div><div id="atlasGrid"></div><p>Choose any route. Each leg saves automatically when you finish it. Your story has a separate save.</p>';
    function insert(id, text, fn) {
      let a = document.createElement("button");
      a.textContent = text;
      a.onclick = fn;
      $(id).append(a);
      return a;
    }
    insert(
      "#quick",
      expedition ? "Back to story" : "Keep playing story",
      () => {
        if (skyChapter) switchFlight(false);
        else if (expedition) changeRun(0);
        else showBook();
      },
    );
    let recentState = journey.runs[recent];
    if (!recentState?.done)
      insert(
        "#quick",
        recentState ? "Continue route " + (recent + 1) : "Begin route 1",
        () => changeRun(recent + 1),
      ).className = "active";
    insert("#region", "‹ Prev", () => draw((region + 11) % 12));
    insert("#region", region + 1 + "    " + regions[mode][region], () => {});
    insert("#region", "Next ›", () => draw((region + 1) % 12));
    for (let i = 0; i < 12; i++) {
      let id = region * 12 + i,
        data = journey.runs[id],
        length = 6 + Math.floor(i / 3) + Math.floor(region / 4);
      let label = data?.done
        ? "Replay    " + stamp(data.best)
        : data?.leg
          ? "Resume    " + data.leg + " of " + length
          : length + " legs";
      let a = insert("#atlasGrid", "", () => changeRun(id + 1));
      a.innerHTML =
        "<strong>" +
        String(id + 1).padStart(3, "0") +
        (data?.clean ? " ✦" : data?.best ? " ✓" : "") +
        "</strong>" +
        label;
      if (data && !data.done) a.className = "active";
    }
  };
  draw(Math.floor(recent / 12));
}
$("#trips").onclick = openAtlas;
$("#choose").onclick = () => {
  setOptions(false);
  if (skyChapter) switchFlight(false);
  else if (expedition) changeRun(0);
  else document.body.classList.toggle("switching");
};
let detailMode = 0;
function chooseDetail(next) {
  detailMode = isSoftware ? 2 : next;
  graphics.select(detailMode === 2 ? 2 : 0);
  quality = detailMode !== 2;
  $("#quality").textContent = [
    "Graphics auto",
    "Graphics high",
    "Graphics light",
  ][detailMode];
  resize();
  shadowBudget();
}
$("#quality").onclick = () => {
  chooseDetail((detailMode + 1) % 3);
  try {
    localStorage.setItem("elsewhere.graphics", String(detailMode));
  } catch {}
};
function missionIntro() {
  if (!expedition) {
    intro();
    return;
  }
  const arrival = "arrival" + mode;
  if (roundState.seen && visitedStories.has(arrival)) return;
  visitedStories.add(arrival);
  roundState.seen = true;
  storeRun();
  shot(
    regions[mode][Math.floor((expedition - 1) / 12)],
    stories[mode][1],
    null,
    5,
  );
}
function expeditionScene(run) {
  let palettes = [
    [0x143b68, 0xffb373],
    [0x060824, 0x3e405e],
    [0x245879, 0xebac89],
    [0x24143e, 0xcb6791],
    [0x101129, 0x675265],
  ];
  setup(...palettes[mode], 0.006);
  sky.material.uniforms.night.value = mode === 0 ? 0.18 : 0.86;
  mote(2200);
  let mass = [];
  for (let i = 0; i < 160; i++) {
    let a = r(0, tau),
      d = r(48, 115),
      s = r(1, 4),
      h = r(3, 26);
    mass.push([d * sin(a), -8, d * cos(a), s, h, s, 0x2e3546, 0, a, 0.09]);
  }
  if (mode === 0 || mode === 4)
    batch(scene, mode === 4 ? cube : ball, mass, false);
  sky.material.uniforms.high.value.offsetHSL(run.region * 0.037, 0, 0);
  sky.material.uniforms.low.value.offsetHSL(run.region * 0.037, 0, 0);
  let lamp = new T.PointLight(
    [0xffbf68, 0x89eaff, 0xffdf83, 0xff9ddd, 0x6bcdff][mode],
    240,
    38,
  );
  lamp.position.set(-5, 9, -4);
  scene.add(lamp);
}
function boardView(size, tilt = 0.8) {
  let radius = size * (1.1 + max(0, 1.38 - cam.aspect) * 0.4);
  cam.position.set(0, radius * sin(tilt), radius * cos(tilt));
  cam.lookAt(0, 0, 0);
}
function surface(g, fn) {
  let t = { obj: g, fn, enabled: true, range: 300 };
  clickables.push(t);
  return t;
}
function pathMesh(points, color, radius = 0.055) {
  let a = group();
  for (let i = 1; i < points.length; i++) {
    let d = points[i].clone().sub(points[i - 1]),
      m = mesh(a, rod, color, 0, 0, 0, radius, d.length(), radius, true);
    m.position.lerpVectors(points[i - 1], points[i], 0.5);
    m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize());
  }
  return a;
}
const dirs = [
  [0, -1],
  [1, 0],
  [0, 1],
  [-1, 0],
];
function neighbor(i, d, n) {
  let x = (i % n) + dirs[d][0],
    z = Math.floor(i / n) + dirs[d][1];
  return x < 0 || z < 0 || x >= n || z >= n ? -1 : z * n + x;
}
function spanning(n, rng) {
  let start = Math.floor(rng(n * n)),
    lanes = seq(n * n, () => []),
    seen = new Set([start]),
    queue = [start];
  while (queue.length) {
    let k = Math.floor(rng(queue.length)),
      a = queue[k],
      options = seq(4, (d) => d).filter(
        (d) => neighbor(a, d, n) >= 0 && !seen.has(neighbor(a, d, n)),
      );
    if (!options.length) {
      queue.splice(k, 1);
      continue;
    }
    let d = options[Math.floor(rng(options.length))],
      b = neighbor(a, d, n);
    seen.add(b);
    queue.push(b);
    lanes[a].push(d);
    lanes[b].push((d + 2) % 4);
  }
  return { start, lanes };
}
function irrigation(run) {
  expeditionScene(run);
  let n = 4 + Math.floor(run.difficulty / 3),
    rng = run.random,
    { start, lanes } = spanning(n, rng);
  let shifts = seq(n * n, (i) => (i === start ? 0 : Math.floor(rng(4)))),
    step = 2.25,
    history = [],
    era = 0;
  let pieces = [],
    springs = [],
    watered = 0,
    moves = 0,
    select = -1;
  water(0x16647b, -1.8);
  let deck = group(),
    colors = [0xc37948, 0x3c9885, 0x60648e];
  let periods = run.difficulty < 2 ? 1 : run.difficulty < 7 ? 2 : 3;
  let phases = seq(n * n, (i) => i % periods);
  const choose = tool("Next era", () => {
    era = (era + 1) % periods;
    refresh();
  });
  choose.hidden = periods === 1;
  function turn(i) {
    if (i === start) return;
    if (phases[i] !== era) {
      tell("Switch to " + ["dawn", "noon", "dusk"][phases[i]]);
      return;
    }
    history.push(i);
    shifts[i] = (shifts[i] + 1) % 4;
    note(10 + (i % n));
    moves++;
    refresh();
  }
  for (let i = 0; i < n * n; i++) {
    let x = ((i % n) - (n - 1) / 2) * step,
      z = (Math.floor(i / n) - (n - 1) / 2) * step,
      tile = group(deck, x, 0, z),
      pivot = group(tile),
      a = group(pivot);
    box(tile, 0x263341, 0, -1.12, 0, 2.17, 2.2, 2.17);
    let top = box(tile, colors[phases[i]], 0, 0, 0, 2.11, 0.19, 2.11);
    let light = new T.MeshBasicMaterial({ color: 0xf7e1b3 });
    mesh(a, rod, light, 0, 0.15, 0, 0.24, 0.13, 0.24);
    for (let d of lanes[i]) {
      let arm = group(a);
      arm.rotation.y = (-d * PI) / 2;
      box(arm, 0x303444, 0, 0.12, -0.54, 0.53, 0.12, 1.14);
      box(arm, light, 0, 0.2, -0.54, 0.24, 0.06, 1.14);
    }
    let crown = group(tile);
    if (i === start) {
      let g = gem(crown, 0, 0.95, 0, 0x9cffff);
      g.scale.setScalar(0.51);
    } else if (lanes[i].length === 1) {
      mesh(crown, rod, 0xffdaa2, 0, 0.51, 0, 0.28, 0.68, 0.28);
      mesh(crown, cone, 0xd66b38, 0, 1, 0, 0.46, 0.48, 0.46);
    }
    let marker = mesh(
      tile,
      ball,
      colors[phases[i]],
      -0.76,
      0.19,
      -0.76,
      0.12,
      0.12,
      0.12,
      true,
    );
    surface(tile, () => turn(i));
    pieces.push({ a, light, top, crown, marker, tile });
  }
  function refresh() {
    let wet = new Set([start]);
    for (let i of wet)
      for (let d of lanes[i]) {
        let dir = (d + shifts[i]) % 4,
          b = neighbor(i, dir, n);
        if (b >= 0 && lanes[b].includes((dir + 6 - shifts[b]) % 4)) wet.add(b);
      }
    watered = wet.size;
    pieces.forEach(({ a, light, top, marker }, i) => {
      a.rotation.y = (-shifts[i] * PI) / 2;
      light.color
        .set(wet.has(i) ? 0x36ebff : 0xffe5aa)
        .multiplyScalar(wet.has(i) ? 2.15 : 0.83);
      top.material = mats[colors[phases[i]] + false];
      top.visible = phases[i] === era || i === start;
      marker.visible = !top.visible;
    });
    if (watered === n * n) run.advance();
  }
  action("Undo", () => {
    if (!history.length) return;
    let i = history.pop();
    shifts[i] = (shifts[i] + 3) % 4;
    refresh();
  });
  tool("Trace fault", () => {
    let i = lanes.findIndex((ds, i) =>
      ds.some((d) => !ds.includes((d + shifts[i]) % 4)),
    );
    if (i >= 0) {
      select = i;
      era = phases[i];
      refresh();
      tell("Turn the raised tile " + (4 - shifts[i]) + " times");
      run.hint();
    }
  });
  journal = () =>
    "<p>Turn tiles to connect every channel to the crystal. Blue channels carry water. In later regions each era unlocks a different set of raised tiles. All three eras share one network.</p>";
  $("#keys").textContent =
    "Click a tile to turn it clockwise    Space undoes one turn";
  function draw() {
    boardView(n * 2.88, 1.12);
    for (let [i, q] of pieces.entries()) {
      q.tile.position.y = mix(
        q.tile.position.y,
        i === select ? 0.38 : q.top.visible ? 0.12 : 0,
        0.16,
      );
      if (
        i === select &&
        !lanes[i].some((d) => !lanes[i].includes((d + shifts[i]) % 4))
      )
        select = -1;
    }
    sky.material.uniforms.night.value = era * 0.34;
    goal(
      periods === 1
        ? "Turn the aqueducts. Supply every tile with blue water."
        : "Turn raised tiles. Change era to reach the others.",
    );
    run.status(watered + " of " + n * n + " irrigated");
    meter(["Dawn", "Noon", "Dusk"][era] + "    " + moves + " turns");
  }
  update = draw;
  draw();
  refresh();
}
function prisms(run) {
  expeditionScene(run);
  const rng = run.random,
    n = 4 + Math.floor(run.difficulty / 4),
    base = run.difficulty >= 7 ? 3 : 2;
  const rules = run.index % 4,
    shape = ["Cross", "Diagonals", "Row and column", "Ring"][rules];
  const effects = seq(n * n, (i) =>
    seq(n * n, (j) => {
      let x = abs((i % n) - (j % n)),
        y = abs(Math.floor(i / n) - Math.floor(j / n));
      return [
        x + y <= 1,
        x === y && x <= 1,
        x === 0 || y === 0,
        max(x, y) <= 1,
      ][rules]
        ? j
        : -1;
    }).filter((j) => j >= 0),
  );
  let steps = seq(n * n, () => 0),
    history = [],
    values = seq(n * n, () => 0),
    focus = -1,
    moves = 0;
  function advance(i, amount) {
    for (let j of effects[i]) values[j] = (values[j] + base + amount) % base;
    steps[i] = (steps[i] + base + amount) % base;
  }
  // Reject positions one or two clicks away from completion.
  function trivial() {
    const active = values.flatMap((v, i) => (v ? [i] : []));
    if (active.length < 4) return true;
    for (let i = 0; i < steps.length; i++) {
      advance(i, 1);
      const changed = values.flatMap((v, k) => (v ? [k] : []));
      let easy =
        changed.length === 0 ||
        (changed.every((k) => values[k] === base - 1) &&
          effects.some(
            (mask) =>
              mask.length === changed.length &&
              mask.every((v, k) => changed[k] === v),
          ));
      advance(i, -1);
      if (easy) return true;
    }
    return false;
  }
  for (let attempt = 0; attempt < 64; attempt++) {
    steps.fill(0);
    values.fill(0);
    for (let j = 0; j < 6 + run.difficulty + run.leg + (run.id % 3); j++)
      advance(Math.floor(rng(n * n)), 1);
    if (!trivial()) break;
  }
  const crystals = [],
    colors = [0xffc76a, 0x54d9ff, 0xfe64bc];
  function touch(i) {
    history.push(i);
    advance(i, 1);
    focus = -1;
    moves++;
    note(12 + 2 * (i % n));
    if (values.every((v) => !v)) run.advance();
  }
  let pattern = group();
  for (let i = 0; i < n * n; i++) {
    let x = i % n,
      z = Math.floor(i / n),
      a = group(pattern, (x - (n - 1) / 2) * 3, 0, (z - (n - 1) / 2) * 3);
    let foot = mesh(a, rod, 0x151737, 0, -0.48, 0, 1.23, 0.77, 1.23);
    let globe = mesh(
      a,
      new T.SphereGeometry(1.04, 24, 18),
      new T.MeshPhysicalMaterial({
        color: 0xabdafc,
        transparent: true,
        opacity: 0.18,
        depthWrite: false,
        roughness: 0.12,
        metalness: 0.42,
      }),
      0,
      0.74,
      0,
    );
    let inner = group(a, 0, 0.6, 0);
    let m = new T.MeshBasicMaterial({ color: 0xffffff });
    let belt = ring(a, 0, 0.04, 0, 1.16);
    belt.material = m;
    belt.rotation.x = PI / 2;
    let gemShape = mesh(inner, new T.OctahedronGeometry(0.64), m);
    for (let k = 0; k < 7; k++)
      mesh(
        inner,
        ball,
        m,
        0.72 * cos(k * 0.9),
        0.09 * sin(k * 2),
        0.72 * sin(k * 0.9),
        0.067,
      );
    let satellite = ring(a, 0, 0.77, 0, 0.92);
    satellite.material = m;
    surface(a, () => touch(i));
    crystals.push({ m, inner, a, satellite, gemShape });
  }
  action("Undo", () => {
    if (history.length) advance(history.pop(), -1);
    focus = -1;
  });
  tool("Reveal move", () => {
    focus = steps.findIndex((v) => v !== 0);
    if (focus >= 0) {
      run.hint();
      tell(
        "Turn the raised star " +
          (base - steps[focus]) +
          " time" +
          (base - steps[focus] > 1 ? "s" : ""),
      );
    }
  });
  journal = () =>
    "<p>A click changes the selected globe and its neighbors in the indicated pattern. Turn every globe gold. The late puzzles add pink between blue and gold. The raised hint always has a route back to gold.</p>";
  $("#keys").textContent = "Click to change a group    Space to undo";
  update = () => {
    boardView(n * 3.94, 1.1);
    let lit = 0;
    crystals.forEach(({ a, m, inner, satellite, gemShape }, i) => {
      let v = values[i];
      if (!v) lit++;
      m.color.set(colors[v]).multiplyScalar(1.64);
      inner.rotation.y = time * (v + 1) * 0.36;
      satellite.rotation.x = v === 0 ? 1.55 : v === 1 ? 0.19 : -0.72;
      a.position.y = mix(a.position.y, i === focus ? 0.85 : 0, 0.12);
      gemShape.scale.y = v === 0 ? 0.58 : 1.16;
    });
    goal(
      "Turn every globe gold. Each move affects a " + shape.toLowerCase() + ".",
    );
    run.status(lit + " of " + values.length + " restored");
    meter(
      shape +
        "    " +
        moves +
        " turns    " +
        (base === 2 ? "Blue → gold" : "Blue → pink → gold"),
    );
  };
}
// Predict and fly with the same fixed time step, including during a slow frame.
function flight(wells, angle, power, origin = V(-11, 0.65, 0)) {
  let x = origin.x,
    y = origin.z,
    vx = cos(angle) * power,
    vy = sin(angle) * power;
  let trace = [V(x, 0.65, y)];
  for (let k = 0; k < 900; k++) {
    for (let w of wells) {
      let dx = w.x - x,
        dy = w.z - y,
        d2 = dx * dx + dy * dy;
      if (d2 < w.s * w.s) return trace;
      let g = w.mass / ((d2 + 0.24) ** 1.5 * 90);
      vx += dx * g;
      vy += dy * g;
    }
    x += vx / 90;
    y += vy / 90;
    if (abs(y) > 9.7 || abs(x) > 12.5) return trace;
    trace.push(V(x, 0.65, y));
  }
  return trace;
}
function flightPlan(run) {
  let rnd = run.random;
  for (let n = 0; n < 40; n++) {
    let wells = seq(2 + Math.floor(run.difficulty / 4), (i) => ({
      x: -5 + 3.7 * i + rnd(1.6),
      z: (i % 2 === 0 ? -1 : 1) * (1.5 + rnd(4.3)),
      s: 0.82 + rnd(1.05),
      mass: 28 + rnd(65),
    }));
    let angle = ((Math.floor(rnd(101)) - 50) * PI) / 180,
      power = 5 + Math.floor(rnd(60)) * 0.1;
    let trace = flight(wells, angle, power);
    let k = trace.findIndex((v) => v.x > 9.4);
    if (k > 0) return { wells, angle, power, trace: trace.slice(0, k + 1) };
  }
  let wells = [
    { x: 0, z: -4, s: 1.5, mass: 42 },
    { x: 0, z: 4, s: 1.5, mass: 42 },
  ];
  return {
    wells,
    angle: 0,
    power: 9,
    trace: flight(wells, 0, 9).filter((v) => v.x <= 10),
  };
}
function orbit(run) {
  expeditionScene(run);
  const plan = flightPlan(run);
  let { wells } = plan;
  const gates = seq(
    2 + Math.floor(run.difficulty / 4),
    (i) =>
      plan.trace[
        Math.round(
          ((plan.trace.length - 1) * (i + 1)) /
            (2 + Math.floor(run.difficulty / 4)),
        )
      ],
  );
  let orbits = [];
  for (let [i, w] of wells.entries()) {
    let a = group(scene, w.x, 0.65, w.z);
    planetSurface(a, w.s, [0xd85e39, 0x52a6c4, 0xb876b1, 0x77ae7f][i]);
    let b = ring(a, 0, 0, 0, w.s * 1.43);
    b.rotation.x = 1.24;
    b.rotation.y = i;
    orbits.push(a);
  }
  let hoops = gates.map((q, i) => {
    let g = group(scene, ...q.toArray());
    let hoop = ring(g, 0, 0, 0, 0.92, 0x9affff);
    hoop.rotation.x = PI * 0.5;
    let inner = ring(g, 0, 0, 0, 0.77, 0xf8ffff);
    inner.rotation.x = PI * 0.5;
    if (i === gates.length - 1) gem(g, 0, 0, 0).scale.setScalar(0.52);
    return g;
  });
  let ship = group();
  mesh(ship, cone, 0xfff3b0, 0, 0, 0, 0.22, 0.91, 0.22, true).rotation.z =
    -PI / 2;
  let plume = mesh(ship, ball, 0x5dedff, -0.48, 0, 0, 0.29, 0.12, 0.14, true);
  let path = [],
    dots = seq(100, () =>
      mesh(scene, ball, 0xe0f7ff, 0, 0, 0, 0.044, 0.044, 0.044, true),
    );
  let angle = 0,
    power = 8,
    index = 0,
    gate = 0,
    flying = false,
    aligned = false;
  const docking = run.difficulty >= 2 || run.leg >= 2;
  let origin = V(-11, 0.65, 0),
    reference = () => {
      if (!gate) return [(plan.angle * 180) / PI, plan.power];
      let j = plan.trace.indexOf(gates[gate - 1]),
        v = plan.trace[j]
          .clone()
          .sub(plan.trace[j - 1])
          .multiplyScalar(90);
      return [(Math.atan2(v.z, v.x) * 180) / PI, v.length()];
    };
  function alignComputer() {
    [angle, power] = reference();
    aligned = true;
    predict();
    tell("Flight computer aligned");
  }
  const hull = group(ship);
  for (let s of [-1, 1]) {
    mesh(hull, ball, 0x7bcaff, -0.14, 0, s * 0.23, 0.39, 0.08, 0.14, true);
    mesh(
      hull,
      cone,
      0xffad62,
      -0.5,
      0,
      s * 0.23,
      0.1,
      0.56,
      0.1,
      true,
    ).rotation.z = PI / 2;
  }
  const track = seq(28, () =>
    mesh(scene, ball, 0x72ffff, 0, 0, 0, 0.1, 0.06, 0.1, true),
  );

  function predict() {
    path = flight(wells, (angle * PI) / 180, power, origin);
    dots.forEach((d, i) => {
      d.visible = i * 4 < path.length;
      if (d.visible) d.position.copy(path[i * 4]);
    });
    slider.value = 500 + angle / (gate ? 0.36 : 0.14);
    ship.position.copy(path[0]);
    ship.rotation.y = (-angle * PI) / 180;
  }
  function adjust(a, b) {
    if (flying) return;
    aligned = false;
    let maxAngle = gate ? 180 : 70;
    angle = clamp(angle + a, -maxAngle, maxAngle);
    power = clamp(
      Math.round((power + b) * 10) / 10,
      gate ? 1 : 4,
      gate ? 30 : 13,
    );
    predict();
  }
  function fire() {
    if (flying) {
      miss();
      return;
    }
    index = 0;
    flying = true;
    note(16);
  }
  function miss() {
    flying = false;
    if (aligned) {
      gate = 0;
      origin = V(-11, 0.65, 0);
      aligned = false;
    }
    run.fail();
    tell(gate + " gates cleared. Adjust your course.");
    if (!docking) gate = 0;
    index = 0;
    predict();
  }
  action("Launch", fire);
  tool("− 2°", () => adjust(-2, 0));
  tool("+ 2°", () => adjust(2, 0));
  tool("− thrust", () => adjust(0, -0.25));
  tool("+ thrust", () => adjust(0, 0.25));
  tool("Navigator", () => {
    if (flying) return;
    run.hint();
    alignComputer();
  });
  slider.hidden = false;
  slider.value = 500;
  slider.oninput = () =>
    adjust(Math.round((+slider.value - 500) * (gate ? 0.36 : 0.14)) - angle, 0);
  extraKey = (k) => {
    if (k === "KeyA") adjust(-1, 0);
    if (k === "KeyD") adjust(1, 0);
    if (k === "KeyW") adjust(0, 0.1);
    if (k === "KeyS") adjust(0, -0.1);
  };
  journal = () =>
    "<p>Set your heading and thrust to cross the gates from left to right. Dots preview the first part of your trajectory. Heavy worlds bend the route. Later routes dock at each ring. Set a new heading and speed before you leave. Navigator flies a valid route and counts as an assist.</p>";
  $("#keys").textContent =
    "A and D heading    W and S thrust    Space launch or abort";
  predict();
  update = (dt) => {
    boardView(24, 1.38);
    track.forEach((a, i) => {
      let k = Math.floor(index) - i * 2;
      a.visible = flying && k >= 0 && k < path.length;
      if (a.visible) {
        a.position.copy(path[k]);
        a.scale.setScalar(0.094 * (1 - i / 28));
      }
    });
    orbits.forEach((a, i) => (a.rotation.y = time * 0.09 * (i + 1)));
    hoops.forEach((m, i) => {
      m.rotation.y = time;
      m.visible = i >= gate;
    });
    plume.scale.x = 0.34 + 0.16 * sin(time * 37);
    if (flying) {
      let end = index + dt * 90;
      for (let j = Math.floor(index) + 1; j <= Math.floor(end); j++) {
        if (j >= path.length) {
          miss();
          return;
        }
        ship.position.copy(path[j]);
        let d = path[j].clone().sub(path[j - 1]);
        ship.rotation.y = -Math.atan2(d.z, d.x);
        if (path[j].distanceTo(gates[gate]) < 0.91) {
          note(14 + gate * 4);
          gate++;
          if (gate === gates.length) {
            run.advance();
            return;
          }
          if (docking && !aligned) {
            origin = gates[gate - 1];
            index = 0;
            flying = false;
            angle = 0;
            power = 8;
            predict();
            tell("Docked. Set the next burn.");
            return;
          }
        }
      }
      index = end;
    }
    goal(
      docking
        ? "Dock at each ring. Adjust your next burn before launch."
        : "Bend your flight through all " +
            gates.length +
            " rings. Avoid the planets.",
    );
    run.status(gate + " of " + gates.length + " gates");
    meter(Math.round(angle) + "°    " + power.toFixed(1) + " thrust");
    btn.textContent = flying ? "Abort" : "Launch";
  };
}
function mazePlan(run) {
  let n = 6 + Math.floor(run.difficulty * 0.5),
    rnd = run.random,
    { start, lanes } = spanning(n, rnd);
  let order = [start],
    pred = {};
  pred[start] = -1;
  for (let i of order)
    for (let d of lanes[i]) {
      let k = neighbor(i, d, n);
      if (pred[k] === undefined) {
        pred[k] = i;
        order.push(k);
      }
    }
  let exit = order.pop(),
    tips = order.filter((i) => i !== start && lanes[i].length === 1);
  let choices = tips.concat(
    order.filter((i) => i !== start && lanes[i].length > 1),
  );
  let seals = [];
  while (seals.length < 2 + Math.floor(run.difficulty / 3))
    seals.push(choices.splice(Math.floor(rnd(min(choices.length, 8))), 1)[0]);
  return { n, start, lanes, seals, exit, pred };
}
function labyrinth(run) {
  expeditionScene(run);
  let { n, start, lanes, seals, exit } = mazePlan(run),
    at = start,
    trail = [start],
    echoes = [],
    moving = 0,
    from = at;
  const pos = (i) =>
    V(((i % n) - (n - 1) / 2) * 2, 0.56, (Math.floor(i / n) - (n - 1) / 2) * 2);
  let walls = [],
    slabs = [],
    rims = [],
    targets = [];
  lanes.forEach((ds, i) => {
    let q = pos(i);
    slabs.push([
      q.x,
      -0.48,
      q.z,
      1.98,
      0.86,
      1.98,
      i % 2 ? 0x36465e : 0x263049,
    ]);
    let tile = box(
      scene,
      new T.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        depthWrite: false,
      }),
      q.x,
      0.16,
      q.z,
      1.96,
      0.04,
      1.96,
    );
    surface(tile, () => {
      if (pending.length || moving > 0) return;
      pending = findPath(i);
    });
    for (let d of [0, 1, 2, 3]) {
      if (ds.includes(d) || (d === 0 && i >= n) || (d === 3 && i % n !== 0))
        continue;
      let x = q.x + dirs[d][0],
        z = q.z + dirs[d][1];
      walls.push([
        x,
        0.38,
        z,
        d % 2 ? 0.14 : 2.06,
        0.85,
        d % 2 ? 2.06 : 0.14,
        0x88685c,
      ]);
      rims.push([
        x,
        0.83,
        z,
        d % 2 ? 0.06 : 2,
        0.042,
        d % 2 ? 2 : 0.06,
        0xffb975,
      ]);
    }
  });
  batch(scene, cube, walls);
  batch(scene, cube, slabs);
  batch(scene, cube, rims, false, new T.MeshBasicMaterial());
  function findPath(end) {
    let seen = new Map([[at, []]]);
    for (let [j, route] of seen) {
      if (j === end) return route;
      for (let d of lanes[j]) {
        let k = neighbor(j, d, n);
        if (!seen.has(k)) seen.set(k, [...route, k]);
      }
    }
    return [];
  }
  function pawn(c) {
    let a = group();
    mesh(a, cone, c, 0, 0, 0, 0.38, 1, 0.38, true);
    mesh(a, round, c, 0, 0.54, 0, 0.24, 0.24, 0.24, true);
    return a;
  }
  let hero = pawn(0xff7236);
  hero.position.copy(pos(at));
  let home = ring(scene, ...pos(start).toArray(), 0.67);
  home.rotation.x = PI / 2;
  let door = gem(scene, ...pos(exit).toArray());
  door.scale.setScalar(0.6);
  let pending = [],
    clock = 0,
    lit = 0,
    marks = seals.map((i) => {
      let a = ring(scene, ...pos(i).toArray(), 0.69, 0x8de7ff);
      a.rotation.x = PI / 2;
      return a;
    });
  let watch = seq(Math.min(4, Math.floor((run.difficulty + 1) / 3)), (i) => {
    let t = group();
    mesh(t, round, 0xff3249, 0, 0, 0, 0.39, 0.39, 0.39, true);
    ring(t, 0, 0, 0, 0.6, 0xff3249).rotation.x = PI / 2;
    let path = seq(n * n, (j) => j).filter(
      (j) => j !== start && j !== exit && !seals.includes(j),
    );
    let ai = path[Math.floor(run.random(path.length))];
    let route = [ai];
    for (let k = 0; k < 5; k++) {
      let ds = lanes[ai];
      ai = neighbor(ai, ds[Math.floor(run.random(ds.length))], n);
      route.push(ai);
    }
    return { t, route: route.concat(route.slice(1, -1).reverse()) };
  });
  function rewind() {
    let i = seals.indexOf(at);
    if (i < 0 || moving > 0 || echoes.some((e) => e.end === at)) {
      tell("Stop on an empty cyan seal first");
      return;
    }
    echoes.push({ end: at, steps: trail.slice(), pawn: pawn(0x81ffff) });
    resetMaze();
    note(22);
  }
  function resetMaze() {
    pending = [];
    at = from = start;
    hero.position.copy(pos(start));
    trail = [start];
    moving = clock = 0;
  }
  action("Rewind", rewind);
  tool("Return to entrance", resetMaze);
  tool("Undo echo", () => {
    if (echoes.length) scene.remove(echoes.pop().pawn);
    resetMaze();
  });
  function stride(d) {
    if (moving > 0 || !lanes[at].includes(d)) return;
    pending = [neighbor(at, d, n)];
  }
  extraKey = (k) => stride(["KeyW", "KeyD", "KeyS", "KeyA"].indexOf(k));
  $("#keys").textContent =
    "Click a floor tile to walk    WASD step    Space rewind";
  tool("Freeze sentries", () => {
    if (watch.length) {
      run.hint();
      watch.forEach((w) => (w.t.visible = false));
      watch.length = 0;
      tell("Sentries frozen");
    }
  }).hidden = !watch.length;
  journal = () =>
    "<p>Send the orange keeper to a cyan ring. Rewind to leave a copy. Once all rings hold echoes, reach the gold exit. Red sentries reset the active walk. You can make short moves to wait for a gap.</p>";
  update = (dt) => {
    boardView(n * 2.77, 1.29);
    clock += dt;
    if (!moving && pending.length) {
      from = at;
      at = pending.shift();
      moving = 0.21;
      trail.push(at);
    }
    moving = max(0, moving - dt);
    hero.position.lerpVectors(pos(from), pos(at), 1 - moving / 0.21);
    echoes.forEach((e) => {
      let f = clock / 0.21,
        j = min(e.steps.length - 1, Math.floor(f));
      e.pawn.position.lerpVectors(
        pos(e.steps[j]),
        pos(e.steps[min(j + 1, e.steps.length - 1)]),
        f % 1,
      );
    });
    lit = 0;
    marks.forEach((a, i) => {
      let ok = echoes.some(
        (e) => e.end === seals[i] && clock >= (e.steps.length - 1) * 0.21,
      );
      if (ok) lit++;
      a.visible = !ok;
    });
    let unlocked = lit === seals.length;
    for (let [i, w] of watch.entries()) {
      let u = clock * (1.2 + i * 0.2),
        k = Math.floor(u) % w.route.length;
      w.t.position.lerpVectors(
        pos(w.route[k]),
        pos(w.route[(k + 1) % w.route.length]),
        u % 1,
      );
      if (
        !unlocked &&
        at !== start &&
        !seals.includes(at) &&
        hero.position.distanceTo(w.t.position) < 0.57
      ) {
        resetMaze();
        run.fail();
        tell("Caught. Your echoes remain.");
      }
    }
    door.rotation.y = time;
    door.scale.setScalar(unlocked ? 0.88 : 0.39);
    if (!moving && at === exit && unlocked) {
      run.advance();
      return;
    }
    goal(
      unlocked
        ? "Reach the gold exit."
        : echoes.length === marks.length
          ? "Wait for the echoes to arrive."
          : "Walk to each cyan seal and rewind." +
            (watch.length ? " Dodge red sentries." : ""),
    );
    run.status(lit + " of " + marks.length + " seals");
    meter(trajectoryText());
  };
  function trajectoryText() {
    return trail.length - 1 + " steps    " + echoes.length + " echoes";
  }
}
function migrationPlan(run) {
  let rng = run.random,
    coords = [
      [0, 0],
      [-500, 570],
      [-615, -610],
      [-495, 154],
      [624, 23],
      [10, -635],
      [-20, 650],
      [158, -318],
      [-652, 3],
      [-655, -316],
      [632, -595],
      [647, 689],
    ];
  let [x, z] = coords[run.region];
  x += rng(290) - 145;
  z += rng(290) - 145;
  let heading = rng(tau),
    count = 4 + Math.floor(run.difficulty / 3);
  let points = seq(count, (_, j) => {
    heading += rng(1.95) - 0.975;
    let d = 118 + rng(128);
    function bound(v) {
      return abs(v) > 923 ? Math.sign(v) * (1846 - abs(v)) : v;
    }
    x = bound(x + sin(heading) * d);
    z = bound(z + cos(heading) * d);
    return [x, z];
  });
  let species = 1 + ((run.index + run.region * 3 + run.leg * 5) % 11);
  return { points, species };
}
function migration(run) {
  soul(run);
}
function caravan(run, floor, spawn, arch, flies, abilities) {
  let { points, species } = migrationPlan(run);
  const bird = flies(species);
  let j = roundState.camp || 0,
    groupies = seq(3, (i) => {
      let a = creature(species);
      scene.add(a);
      a.scale.multiplyScalar(0.63 + i * 0.065);
      return a;
    });
  let guide = gem(scene, 0, 0, 0, 0xa3ffdd);
  let joined = false,
    calling = 0,
    win = false,
    rest = 0,
    streak = 0;
  let trail = seq(26, () =>
    mesh(scene, ball, 0x9fffff, 0, 0, 0, 0.115, 0.1, 0.27, true),
  );
  let circle = ring(scene, 0, 0, 0, 7, 0x90fff3);
  circle.rotation.x = PI / 2;
  let camp = points[max(0, j - 1)],
    to = V(),
    weather = squall(run);
  p.set(camp[0], floor(...camp), camp[1] + 18);
  function locate() {
    let a = points[j];
    to.set(a[0], floor(...a), a[1]);
    arch.visible = true;
    arch.position.copy(to);
    circle.position.copy(to);
    circle.position.y += 0.51;
  }
  locate();
  function face() {
    let v = !joined ? guide.position : to;
    yaw = Math.atan2(p.x - v.x, p.z - v.z);
    pitch = joined ? -0.13 : clamp(Math.atan2(v.y - p.y - 5, 11), -0.8, 0.5);
  }
  function attract() {
    let x = p.x + 2,
      z = p.z - 11;
    spawn(species, x, z);
    guide.position.set(x, floor(x, z) + 5, z);
  }
  attract();
  face();
  groupies.forEach((a, i) => a.position.copy(p).add(V((i - 1) * 2, 0, 4)));
  let lead = tool("Face trail", face);
  lead.dataset && (lead.dataset.key = "F");
  let whistle = tool("Call herd", () => {
    if (rest > 0) return;
    calling = 6;
    rest = 11;
    note(24);
  });
  if (whistle.dataset) whistle.dataset.key = "C";
  journal = () =>
    "<p>Storms slow the herd. Whistle when they fall behind, then let your call recharge. In bird form, descend before using your ability. Inhabit the animal beneath the blue light. Cross the valley with all three young animals. Lost animals follow your whistle. Use your ability at each spring when all three have caught up. Shift sprints. F faces the spring.</p>";
  return {
    face,
    species,
    call: () => whistle.onclick(),
    tick(dt, form, transfer, pulse, alt, returnBtn) {
      if (win) return;
      lead.hidden = false;
      whistle.hidden = !joined;
      returnBtn.hidden = !form;
      if (!transfer && form === species && !joined) {
        joined = true;
        guide.visible = false;
        tell("Three young follow your footsteps");
      }
      if (joined && form !== species) {
        joined = false;
        attract();
        guide.visible = true;
        face();
      }
      const wet = run.difficulty >= 2 && sin(elapsed * 0.16 + run.leg) > 0.22;
      weather(elapsed, wet);
      rest = max(0, rest - dt);
      whistle.textContent =
        rest > 0 ? "Call in " + Math.ceil(rest) + "s" : "Call herd";
      scene.fog.density = mix(scene.fog.density, wet ? 0.012 : 0.0036, dt);
      let far = 0,
        arrived = 0;
      calling = max(0, calling - dt);
      for (let [i, b] of groupies.entries()) {
        let target = p
          .clone()
          .add(
            V((i - 1) * 2.45, 0, 3 + i * 0.77).applyAxisAngle(V(0, 1, 0), yaw),
          );
        let delta = target.sub(b.position);
        delta.y = 0;
        let d = delta.length();
        if (joined && d > 0.45) {
          let speed = (bird ? 35 : 17) * (calling > 0 ? 2.6 : wet ? 0.54 : 0.9);
          b.position.addScaledVector(delta, min(1, (speed * dt) / d));
          b.rotation.y = Math.atan2(-delta.x, -delta.z);
        }
        b.position.y =
          floor(b.position.x, b.position.z) +
          (bird ? 2 + i + sin(time * 3 + i) * 0.45 : 0);
        b.tick(time + i, joined && d > 0.45);
        if (Math.hypot(b.position.x - to.x, b.position.z - to.z) < 18)
          arrived++;
        far = max(d, far);
      }
      let distance = Math.hypot(to.x - p.x, to.z - p.z);
      guide.rotation.y = time;
      trail.forEach((m, i) => {
        m.visible = joined;
        if (!joined) return;
        m.position.lerpVectors(
          p,
          to,
          min(1, ((i + 1) * 2.6) / max(distance, 1)),
        );
        m.position.y =
          floor(m.position.x, m.position.z) +
          0.83 +
          sin(time * 3 + i * 0.6) * 0.27;
        m.rotation.y = Math.atan2(to.x - p.x, to.z - p.z);
      });
      let ready = joined && distance < 11 && arrived === 3;
      let high = bird && alt > 15;
      let jump = [2, 9].includes(form);
      if (ready && high) goal("Descend below 15 m to meet the herd.");
      goal(
        !joined
          ? "Find the " +
              wildlife[species].toLowerCase() +
              " near the blue light. Click to inhabit it."
          : far > 32
            ? "Slow down and call the young back to you."
            : ready
              ? high
                ? "Descend below 15 m to meet the herd."
                : "Use " + abilities[form] + " to awaken the spring."
              : distance < 11
                ? "Wait for the entire herd."
                : "Guide all three young to the golden spring.",
      );
      run.status(
        "Spring " +
          (j + 1) +
          " of " +
          points.length +
          "    " +
          headingTo(joined ? to : guide.position),
      );
      meter(
        wildlife[form] +
          "    " +
          (joined
            ? (wet ? "Storm    " : "") +
              "Herd distance " +
              Math.ceil(far) +
              " m" +
              (bird ? "    Height " + Math.ceil(alt) + " m" : "")
            : "Seeking " + wildlife[species]),
      );
      if (ready && !high && (!jump || alt > 1.1) && pulse > 0.51 && !transfer) {
        j++;
        roundState.camp = j % points.length;
        storeRun();
        if (j === points.length) {
          win = true;
          run.advance();
          return;
        }
        locate();
        face();
        tell("The spring runs clear");
      }
    },
  };
}
