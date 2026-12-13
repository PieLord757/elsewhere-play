let bellRequested = false;

function nextRiverEra() {
  if (!slider.hidden)
    slider.value = 333 * ((Math.round(+slider.value / 333) + 1) % 4);
}
function eraDial(ages, move, chron) {
  const panel = $("#epochs");
  panel.replaceChildren();
  const select = (i) => {
    if (film || slider.hidden || !$("#book").hidden || !$("#options").hidden)
      return;
    slider.value = i * 333;
  };
  const buttons = ages.map((name, i) => {
    const b = document.createElement("button");
    b.textContent = name;
    b.onclick = () => select(i);
    panel.append(b);
    return b;
  });
  const jump = document.createElement("button");
  jump.textContent = "Jump";
  jump.onclick = () => {
    if (!film) move.jump();
  };
  panel.append(jump);
  const prior = extraKey;
  extraKey = (code) => {
    if (code === "KeyQ" && !sagaActive()) nextRiverEra();
    else prior?.(code);
  };
  let last = -1,
    marked = -2;
  return () => {
    panel.hidden = slider.hidden;
    jump.hidden = !!scene.userData.defending || !!chron.support;
    const now = Math.round(+slider.value / 333),
      hint = scene.userData.recommendedEra;
    if (now === last && marked === hint) return;
    buttons.forEach((b, i) => {
      b.setAttribute?.("aria-pressed", String(i === now));
      b.classList.toggle("sought", i === hint && hint !== now);
    });
    if (last !== -1 && last !== now) note(9 + now * 3);
    last = now;
    marked = hint;
  };
}

// The bell keepers rebuilt the same bridge in four different eras.
// The landings survive every flood. Each missing span has two possible paths.
function bellTower(state, ages) {
  const record = (state.bells ??= {
    checkpoint: 0,
    falls: 0,
    rescued: [],
    best: null,
  });
  const tints = [0xffba55, 0xff8453, 0x78e6a0, 0x76cfff];
  const spans = [
    [0, 2],
    [1, 3],
    [2, 0],
    [3, 1],
  ];
  const names = ["Omi", "Reva", "Tao", "Sia"];
  const lines = [
    "Omi lets go of the rope. “I thought if I held on, my mother could still hear me.”",
    "Reva presses a brass key into your palm. “The bell has a door. Look underneath.”",
    "Tao shakes rain from his hair. “We rang it for the king. Nobody warned the valley.”",
    "Sia lifts the latch. Inside the bell, a little boat hangs where the hammer should be.",
  ];
  const root = group();
  root.name = "The ninth bell";
  const decks = [],
    landings = [],
    keepers = [],
    gongs = [];
  let stage = record.checkpoint,
    branch = -1,
    passed = false,
    age = 1,
    elapsedRun = record.elapsed ?? 0,
    warning = 0,
    motor;
  const solid = [],
    trim = [],
    lights = [],
    timber = [],
    tiles = [];
  function deck(x, y, z, w, d, era, part, side) {
    const item = { x, y, z, w, d, era, part, side };
    decks.push(item);
    if (era == null) {
      landings.push(item);
      solid.push([x, y - 0.45, z, w, 0.81, d, 0x99715a]);
      for (let sx of [-1, 1])
        for (let sz of [-1, 1]) {
          const px = x + sx * 3.5,
            pz = z + sz * 1.75;
          solid.push([px, y / 2 - 0.6, pz, 1.24, y, 1.24, 0x956449]);
          for (let n = 0; n < 4; n++)
            trim.push([
              px,
              y - 1.04 - n * 0.22,
              pz,
              2.2 - n * 0.21,
              0.21,
              2.2 - n * 0.21,
              0xb98952,
            ]);
        }
      for (let i = 0; i < 9; i++)
        for (let k = 0; k < 6; k++)
          tiles.push([
            x + ((i - 4) * w) / 9,
            y - 0.058,
            z + ((k - 2.5) * d) / 6,
            w / 9 - 0.021,
            0.104,
            d / 6 - 0.02,
            (i + k) % 3 ? 0xba8c5a : 0xd6b680,
          ]);
      for (let side of [-1, 1])
        for (let dz of [-1, 1])
          timber.push([
            x + side * 1.7,
            y - 2.6,
            z + dz * 1.7,
            0.37,
            5.6,
            0.4,
            0x502619,
            0,
            0,
            -side * 0.75,
          ]);

      for (const s of [-1, 1]) {
        trim.push([
          x + s * (w / 2 - 0.19),
          y - 0.18,
          z,
          0.33,
          0.42,
          d,
          0xd89c54,
        ]);
        for (const end of [-1, 1]) {
          const u = x + s * (w / 2 - 0.5),
            v = z + end * (d / 2 - 0.45);
          solid.push([u, y / 2 - 0.5, v, 0.52, y + 1, 0.52, 0x4b3640]);
          lights.push([u, y + 0.81, v, 0.31, 0.62, 0.31, 0xffda85]);
        }
      }
    } else {
      const bridge = group(root, x, y, z);
      item.bridge = bridge;
      const planks = [];
      for (let i = 0; i < 11; i++)
        planks.push([
          0,
          -0.14,
          ((i - 5) * d) / 11,
          w,
          0.28,
          d / 11 - 0.026,
          i % 2 ? 0x6a4232 : 0x86573c,
        ]);
      for (const s of [-1, 1])
        planks.push([s * w * 0.4, -0.46, 0, 0.29, 0.45, d, 0x382729]);
      for (const s of [-1, 1]) {
        for (const a of [-1, 1])
          planks.push([
            s * (w * 0.5 - 0.15),
            0.24,
            a * (d * 0.5 - 0.23),
            0.19,
            1.38,
            0.19,
            0x664631,
          ]);
        planks.push([
          s * (w * 0.5 - 0.15),
          0.6,
          0,
          0.056,
          0.056,
          d - 0.46,
          0xd89e58,
        ]);
      }
      finishSurface(batch(bridge, cube, planks), "wood", 2, 1);
      const edge = group(root, x, y, z);
      item.edge = edge;
      for (const s of [-1, 1])
        mesh(
          edge,
          cube,
          tints[era],
          s * (w / 2 - 0.09),
          0,
          0,
          0.13,
          0.1,
          d,
          true,
        );
    }
  }
  for (let j = 0; j <= 4; j++) {
    const y = 13 + j * 2.6,
      z = 27 - j * 13;
    deck(0, y, z, 9, 5.9, null, j, -1);
    if (j === 0) continue;
    const keeper = ranger(j % 2 === 0);
    keeper.position.set(3.12, y, z);
    keeper.rotation.y = 1.5;
    keepers.push(keeper);
    const bell = group(root, -3.23, y, z);
    for (const s of [-1, 1])
      solid.push([-3.23 + s * 0.91, y + 1.7, z, 0.18, 3.4, 0.26, 0x843620]);
    trim.push([-3.23, y + 3.36, z, 2.5, 0.27, 0.48, 0xe2a156]);
    const casting = new T.LatheGeometry(
      [
        [0.02, 1.5],
        [0.38, 1.33],
        [0.54, 1.12],
        [0.62, 0.34],
        [0.81, 0.12],
        [0.79, 0],
        [0.64, 0.06],
        [0.46, 0.92],
        [0.02, 1.28],
      ].map(([x, y]) => new T.Vector2(x, y)),
      24,
    );
    const gong = mesh(bell, casting, 0xca8036, 0, 1.42, 0);
    mesh(gong, round, 0x6d3621, 0, -0.02, 0, 0.17, 0.24, 0.17);
    gongs.push(gong);
    for (let side = 0; side < 2; side++)
      deck(
        side ? 3.35 : -3.35,
        y - 1.3,
        z + 6.5,
        side ? 4.2 : 5,
        5.9,
        spans[j - 1][side],
        j - 1,
        side,
      );
  }
  finishSurface(batch(root, cube, solid), "limestone", 3, 5);
  finishSurface(batch(root, cube, tiles), "paving");
  finishSurface(batch(root, cube, timber), "wood", 1, 2);
  finishSurface(batch(root, cube, trim), "bronze");
  batch(root, cube, lights, false, new T.MeshBasicMaterial());
  const surge = mesh(
    root,
    new T.PlaneGeometry(115, 127, 40, 40),
    lakeMaterial(0x197c87, false),
    0,
    0,
    0,
  );
  surge.rotation.x = -PI / 2;
  surge.castShadow = surge.receiveShadow = false;
  const foam = surge.geometry.attributes.position;
  const marker = gem(root, 0, 0, 0, 0xffe3a4);
  const finished = () => stage === 4;
  const next = () =>
    passed || finished()
      ? landings[min(4, stage + 1)]
      : decks.find((o) => o.part === stage && o.side === max(0, branch));
  const face = () => {
    const dest = next();
    pendingX = pendingY = 0;
    yaw = Math.atan2(p.x - dest.x, p.z - dest.z);
    pitch = -0.21;
  };
  function reset(fall = false) {
    branch = 0;
    passed = false;
    warning = 0;
    const home = landings[stage];
    p.set(home.x, home.y + 2.25, home.z);
    if (!finished()) slider.value = spans[stage][0] * 333;
    face();
    if (fall) {
      record.falls++;
      save();
      tell("The bell pulled you back. Try the other span.");
    }
  }
  reset();
  const leave = () => {
    bellRequested = false;
    start(0);
  };
  function end(gift) {
    if (!finished()) return;
    record.gift = gift;
    record.checkpoint = 0;
    record.elapsed = 0;
    record.rescued = [];
    save();
    leave();
    shot(
      "A warning for everyone",
      gift === 3
        ? "The last bell goes to the pilots. Every province gains a sail."
        : "The bell hangs over the mill. Every province gains a measure of grain.",
      V(0, 5, -14),
      6,
      7,
    );
  }
  const mill = tool("Warn the mill", () => end(0));
  const aimBridge = tool("Face landing", face);
  tool("Return to charter", leave);
  extraKey = (k) => {
    if (k === "KeyF") face();
    if (k === "KeyQ" && !finished())
      slider.value =
        333 *
        (spans[stage][0] === Math.round(+slider.value / 333)
          ? spans[stage][1]
          : spans[stage][0]);
  };
  journal = () =>
    "<h3>The ninth bell</h3><p>Rescue four keepers above the flood. Choose either glowing span by changing era. Jump from the stone landing to the bridge. Jump again to the next bell. The bridge vanishes if you leave its century. Every bell saves your climb.</p><p>Space jumps. F faces the next landing. Q switches paths. The left bridge is wider. The right bridge gives you five extra seconds.</p><p>Falls    " +
    record.falls +
    (record.best == null
      ? ""
      : "    Fastest crossing    " + record.best.toFixed(1) + " s") +
    "</p>";
  $("#keys").textContent =
    "WASD   Move    Space   Jump    F   Face landing    Q   Change bridge";
  $("#chapter").textContent = "The ninth bell";
  shot(
    "The ninth bell",
    finished()
      ? "Four hands on the rope. Who should hear the warning first?"
      : "Four keepers stayed behind to ring the flood warning. The bridges washed away. Find them in another century.",
    V(0, 21, -12),
    7,
    9,
  );
  film.rail = [V(-17, 32, -32), V(16, 25, 9), V(0, 17, 2)];
  const update = (v, _, dt) => {
    age = Math.round(v);
    const choice = finished() ? -1 : spans[stage].indexOf(age);
    if (choice >= 0) branch = choice;
    for (const o of decks)
      if (o.bridge) {
        o.bridge.visible = o.era === age;
        o.edge.visible = o.era === age || o.part === stage;
        o.edge.position.y = o.y + (o.bridge.visible ? 0 : 0.08 * sin(time * 3));
      }
    keepers.forEach((npc, i) => {
      npc.visible = i >= stage;
      if (npc.visible) {
        npc.tick(time + i, false);
        npc.wave(time, i === stage);
      }
      gongs[i].rotation.z = i < stage ? 0.3 * sin(time * 4 + i) : 0;
    });
    if (!finished()) {
      const home = landings[stage],
        dest = landings[stage + 1];
      const feet = p.y - 2.25;
      const standing = (o) =>
        abs(p.x - o.x) <= o.w / 2 &&
        abs(p.z - o.z) <= o.d / 2 &&
        abs(feet - o.y) < 0.1 &&
        !scene.userData.airborne;
      if (
        !passed &&
        decks.some((o) => o.part === stage && o.bridge?.visible && standing(o))
      ) {
        passed = true;
        note(24);
      }
      if (!standing(home) || warning > 0) {
        warning += dt;
        elapsedRun += dt;
      }
      if (passed && standing(dest)) {
        record.rescued.push(names[stage]);
        record.elapsed = elapsedRun;
        record.checkpoint = ++stage;
        if (finished()) record.best = min(record.best ?? Infinity, elapsedRun);
        save();
        note(24);
        note(31);
        reset();
        shot(
          names[stage - 1],
          lines[stage - 1],
          keepers[stage - 1].position.clone().add(V(0, 1.2, 0)),
          4.8,
          4,
        );
      } else if (feet < home.y - 2.6 || warning > 12 + branch * 5) reset(true);
    }
    const done = finished();
    aimBridge.hidden = done;
    mill.hidden = !done;
    slider.hidden = done;
    marker.visible = surge.visible = !done;
    if (!done) {
      const d = next();
      marker.position.set(d.x, d.y + 1.25 + 0.18 * sin(time * 3), d.z);
      marker.rotation.y = time;
      surge.position.y =
        landings[stage].y - 5 + (7.6 * warning) / (12 + branch * 5);
      for (let j = 0; j < foam.count; j++)
        foam.setZ(
          j,
          0.17 * sin(time * 3 + foam.getX(j)) +
            0.13 * cos(foam.getY(j) * 2 + time * 4),
        );
      foam.needsUpdate = true;
    }
    scene.userData.recommendedEra = done ? null : spans[stage][branch];
    goal(
      done
        ? "Choose who hears the bell first."
        : passed
          ? "Jump to the stone landing. Reach " + names[stage] + "."
          : "Reach " +
            names[stage] +
            ". Choose " +
            ages[spans[stage][0]] +
            " on the left or " +
            ages[spans[stage][1]] +
            " on the right.",
    );
    meter(
      done
        ? "All four keepers are safe"
        : stage +
            " of 4 rescued" +
            (warning > 0
              ? "    Flood in " +
                Math.ceil(max(0, 12 + branch * 5 - warning)) +
                " s"
              : ""),
    );
    info(
      done
        ? "The pilots need sails. The mill feeds the valley."
        : choice < 0
          ? "Select a bridge era below."
          : passed
            ? "Press F to face the bell. Jump from the far edge."
            : "Press F to aim. Start walking with W before you jump.",
    );
    action(
      done ? "Warn the pilots" : "Jump",
      done ? () => end(3) : () => motor.jump(),
    );
  };
  update.bindMotor = (m) => {
    motor = m;
  };
  update.support = (x, z, y) => {
    let floor = -Infinity;
    for (const o of decks)
      if (
        (o.era == null || o.era === age) &&
        abs(x - o.x) <= o.w / 2 &&
        abs(z - o.z) <= o.d / 2 &&
        y >= o.y - 0.23
      )
        floor = max(floor, o.y);
    return floor;
  };
  return update;
}
