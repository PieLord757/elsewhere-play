let floodRequested = false;
function floodline(state, lake) {
  const log = (state.flood ??= { safe: [], aboard: [], pumps: [], wrecks: 0 });
  const night = !!log.night;
  if (night) {
    sky.material.uniforms.high.value.set(0x121336);
    sky.material.uniforms.low.value.set(0xad5479);
    sky.material.uniforms.night.value = 0.92;
    scene.fog.color.set(0x574c7c);
    sun.color.set(0x99c5ff);
    sun.intensity = 1.1;
    ambient.intensity = 1.08;
    for (const side of [-1, 1]) {
      const glow = new T.PointLight(0xff9233, 85, 15, 1.6);
      glow.position.set(side * 14, 8, side * 16);
      scene.add(glow);
    }
  }
  const points = [
    [-19, -19],
    [19, -17],
    [-19, 12],
    [19, 14],
  ];
  const names = ["Ina", "Tavi", "Kesh", "Mara"];
  const skills = [
    "Repairs the hull",
    "Doubles stopping power",
    "Extends the time freeze",
    "Adds a second rower",
  ];
  const voices = [
    "I patched this boat when it belonged to my father. See that nail? He let me put it in.",
    "The papers said the locks were empty. I could hear the gardeners knocking underneath.",
    "I counted six seconds between the lightning and the thunder. Then I counted the same six again.",
    "My mother worked the furnace. Her sister grew the food. Who gets the last dry street?",
  ];
  const surface = 5.14;
  lake.position.y = surface;
  slider.hidden = true;
  slider.value = 999;
  const port = tidePort(lake);
  const hull = rescueSkiff();
  const master = riverPilot(2);
  hull.add(master);
  master.position.set(0, 0.35, 1.03);
  master.scale.setScalar(0.85);
  const actors = points.map((_, i) => riverPilot(i));
  const buoys = points.map(([x, z]) => V(Math.sign(x) * 11.8, surface, z));
  const refuge = V(0, surface, 26),
    wheels = [V(-6, surface, -6), V(7, surface, 5), V(0, surface, -25)];
  const tower = group(scene, 0, surface, 30);
  const brass = 0xd89940;
  for (const side of [-1, 1]) {
    box(tower, 0x583224, side * 3, 2, 0, 0.48, 6, 0.48);
    for (let j = 0; j < 3; j++)
      box(tower, brass, side * 3, 3 + j * 0.65, 0, 0.65, 0.22, 0.65);
    mesh(tower, round, 0xffed99, side * 3, 5.65, 0, 0.45, 0.8, 0.45, true);
  }
  box(tower, 0x72372a, 0, 5, 0, 8, 0.4, 0.9);
  box(tower, 0x5d3830, 0, 0.04, 1.6, 9, 0.6, 3);
  const flags = buoys.map((q, i) => {
    const g = gem(scene, q.x, surface + 1.7, q.z, 0xfadc78);
    tag(
      g,
      names[i],
      () => {
        if (stage() === 0 && log.aboard.length < 2 && waiting(i)) {
          target = i;
          face();
        }
      },
      1,
      65,
    );
    return g;
  });
  const rotors = wheels.map((q) => {
    const g = group(scene, q.x, q.y, q.z),
      rotor = group(g, 0, 1.8, 0);
    mesh(g, rod, 0x583e35, 0, 0.15, 0, 0.72, 1, 0.72);
    ring(rotor, 0, 0, 0, 1.35, brass);
    for (let i = 0; i < 4; i++)
      box(rotor, 0x973d26, 0, 0, 0, 0.15, 2.6, 0.16).rotation.z = (i * PI) / 4;
    mesh(rotor, round, 0xdf9c42, 0, 0, 0, 0.33, 0.33, 0.33);
    const hand = mesh(
      rotor,
      round,
      0xffeb9a,
      0,
      1.35,
      0.15,
      0.24,
      0.24,
      0.24,
      true,
    );
    const crown = mesh(g, cone, 0x94ffe9, 0, 3.7, 0, 0.23, 0.48, 0.23, true);
    crown.rotation.z = PI;
    return { g, rotor, hand, crown };
  });
  const lamp = gem(scene, 0, 0, 0, 0x91ffe1);
  const currents = (night ? [-22, -12, 1, 10, 18] : [-12, 1, 18]).map(
    (z, i) => {
      const obj = group(scene, 0, surface + 0.17, z);
      for (let n = 0; n < 3; n++) {
        const hoop = ring(
          obj,
          0,
          0,
          0,
          1.4 + n * 0.6,
          n === 2 ? 0xff673a : 0xffb969,
        );
        hoop.rotation.x = PI / 2;
      }
      for (let j = 0; j < 7; j++) {
        const a = (j * tau) / 7;
        mesh(
          obj,
          round,
          0xffc395,
          2 * sin(a),
          0.12,
          2 * cos(a),
          0.23,
          0.08,
          0.36,
          true,
        );
      }
      return obj;
    },
  );
  const rainGeo = new T.BufferGeometry(),
    rand = seeded(5581);
  const rainData = new Float32Array(3 * 950);
  for (let i = 0; i < rainData.length; i += 3) {
    rainData[i] = rand(60) - 30;
    rainData[i + 1] = rand(18);
    rainData[i + 2] = rand(68) - 34;
  }
  rainGeo.setAttribute("position", new T.BufferAttribute(rainData, 3));
  const rain = new T.Points(
    rainGeo,
    new T.PointsMaterial({
      color: 0xd4f6ff,
      size: 0.048,
      transparent: true,
      opacity: 0.6,
      depthWrite: false,
    }),
  );
  scene.add(rain);
  const speed = V();
  let cameraRange = 8,
    life = 3,
    charge = 1,
    frozen = 0,
    immune = 0,
    clock = 0,
    alarm = 0,
    turn = 0,
    target = 2;
  const stage = () =>
    log.ending ? 3 : log.safe.length < 4 ? 0 : log.pumps.length < 3 ? 1 : 2;
  const has = (i) => log.aboard.includes(i);
  const dist = (q) => Math.hypot(p.x - q.x, p.z - q.z);
  const waiting = (i) => !has(i) && !log.safe.includes(i);
  function choose() {
    target =
      log.aboard.length >= 2 || !points.some((_, i) => waiting(i))
        ? 4
        : buoys
            .map((_, i) => i)
            .filter(waiting)
            .sort((a, b) => dist(buoys[a]) - dist(buoys[b]))[0];
  }
  const dest = () =>
    stage() === 0
      ? buoys[target] || refuge
      : stage() === 1
        ? wheels[log.pumps.length]
        : refuge;
  function face() {
    const q = dest();
    pendingX = pendingY = 0;
    yaw = Math.atan2(p.x - q.x, p.z - q.z);
    pitch = -0.22;
  }
  function launch() {
    p.copy(refuge);
    p.z -= 6;
    speed.setScalar(0);
    life = 3;
    immune = 2;
    charge = 1;
    frozen = 0;
    choose();
    face();
  }
  launch();
  const leave = () => {
    floodRequested = false;
    start(0);
  };
  function finish(ending) {
    if (stage() !== 2 || dist(refuge) > 4.5 || speed.length() > 2.5) return;
    log.ending = ending;
    save();
    note(24);
    note(31);
    shot(
      "The last dry street",
      ending === "Gardens"
        ? "The garden walls hold. Mara brings her aunt the first pear in six years. The foundry closes. Every province gains water."
        : "The furnace lights the quay. Ina casts a new bell from the garden gates. Every province gains iron.",
      tower.position.clone().add(V(0, 3, 0)),
      7,
      5,
    );
  }
  const replay = tool("Sail the night tide", () => {
    if (stage() !== 3) return;
    state.flood = {
      night: true,
      legacy: log.ending,
      safe: [],
      aboard: [],
      pumps: [],
      wrecks: 0,
    };
    save();
    start(0);
  });
  const second = tool("Save the foundry", () => finish("Foundry"));
  const navigate = tool("Face beacon", face);
  const route = tool("Change pier", () => {
    const list = [0, 1, 2, 3].filter(waiting);
    if (log.aboard.length) list.push(4);
    if (!list.length) return;
    target = list[(list.indexOf(target) + 1) % list.length];
    face();
  });
  const hold = tool("Still time", () => {
    if (charge < 1 || frozen > 0 || stage() > 1) return;
    frozen = has(2) ? 6 : 3.5;
    charge = 0;
    note(15);
  });
  const exit = tool("Return to charter", leave);
  extraKey = (k) => {
    if (k === "KeyF") face();
    if (k === "KeyC" && !route.hidden) route.onclick();
    if (k === "KeyQ") hold.onclick();
  };
  const aligned = () =>
    cos(rotors[log.pumps.length]?.rotor.rotation.z || 0) > 0.79;
  function interact() {
    if (stage() === 3) return leave();
    if (speed.length() > 2.5) {
      speed.multiplyScalar(0.08);
      return;
    }
    if (stage() === 2) {
      if (dist(refuge) > 4.5) face();
      else finish("Gardens");
      return;
    }
    if (stage() === 1) {
      if (dist(dest()) > 5) return face();
      if (!aligned()) {
        tell("Wait for the gold pin to reach the top.");
        return;
      }
      log.pumps.push(log.pumps.length);
      save();
      note(28);
      face();
      if (stage() === 2)
        shot(
          "One lock left",
          "Water is pouring under the last gate. Return to the red arch. You can save the gardens or the foundry.",
          tower.position,
          5,
          4,
        );
      return;
    }
    if (log.aboard.length && dist(refuge) < 4.5) {
      log.safe.push(...log.aboard);
      log.aboard = [];
      life = 3;
      save();
      choose();
      face();
      if (stage() === 1)
        shot(
          "The second tide",
          "All four pilots are safe. Lock the three flood wheels. Stop beside each one and catch the gold pin at the top.",
          wheels[0],
          6,
          6,
        );
      else tell("Crew safe. The hull is repaired.");
      return;
    }
    const i = buoys.findIndex((q, i) => waiting(i) && dist(q) < 4.7);
    if (i < 0 || log.aboard.length >= 2) return face();
    log.aboard.push(i);
    if (i === 0) life = 3;
    save();
    choose();
    face();
    shot(
      names[i],
      voices[i] + " " + skills[i] + ".",
      p.clone().add(V(0, 1, 0)),
      5,
      4,
    );
  }
  function damage() {
    if (immune > 0 || frozen > 0 || stage() > 1) return;
    immune = 2;
    alarm = 0.6;
    if (--life > 0) {
      tell("Hull struck. Steer clear of orange water.");
      return;
    }
    log.wrecks++;
    log.aboard = [];
    save();
    launch();
    tell("Back at the arch. Your last delivery is safe.");
  }
  function block(x, z, w, d) {
    const dx = p.x - x,
      dz = p.z - z,
      ox = w + 1.65 - abs(dx),
      oz = d + 1.65 - abs(dz);
    if (ox <= 0 || oz <= 0) return;
    const axis = ox < oz ? "x" : "z",
      sign = Math.sign((axis === "x" ? dx : dz) || 1);
    p[axis] += sign * min(ox, oz);
    if (speed[axis] * sign < 0) speed[axis] = 0;
  }
  function row(dt) {
    const input = inputs(),
      power = has(3) ? 13 : 10;
    speed.lerp(
      input.multiplyScalar(power),
      1 - exp(-dt * (input.lengthSq() ? 3.2 : has(1) ? 10 : 5)),
    );
    if (!frozen && stage() < 2)
      speed.x += sin(clock * 1.5 + p.z * 0.15) * dt * (stage() ? 5 : 2);
    p.addScaledVector(speed, dt);
    p.x = clamp(p.x, -27, 27);
    p.z = clamp(p.z, -32, 28);
    for (const [x, z] of points) block(x, z, 4, 4);
    if (stage() > 0) for (const q of wheels) block(q.x, q.z, 0.8, 0.8);
    for (const whirl of currents) if (dist(whirl.position) < 2.6) damage();
  }
  function update(v, age, dt) {
    frozen = max(0, frozen - dt);
    immune = max(0, immune - dt);
    alarm = max(0, alarm - dt);
    if (!frozen) {
      clock += dt;
      charge = min(1, charge + dt / 9);
    }
    const phase = stage();
    replay.hidden = phase !== 3;
    currents.forEach((o, j) => {
      o.visible = phase < 2;
      o.position.x = sin(clock * (0.55 + 0.1 * j) + j * 1.7) * 9;
      o.rotation.y = clock * (j + 1);
      o.scale.y = frozen ? 0.2 : 1;
    });
    rotors.forEach(({ g, rotor, hand, crown }, i) => {
      g.visible = phase > 0;
      if (!g.visible) return;
      g.rotation.y = Math.atan2(p.x - g.position.x, p.z - g.position.z);
      rotor.rotation.z = log.pumps.includes(i)
        ? 0
        : clock * (1.8 + i * 0.55) + i;
      crown.visible = log.pumps.length === i;
      hand.scale.setScalar(cos(rotor.rotation.z) > 0.79 ? 0.37 : 0.22);
    });
    for (let n = 0; n < Math.ceil(dt * 60); n++) row(dt / Math.ceil(dt * 60));
    port(frozen ? 0 : dt, phase, log.safe.length);
    rain.visible = phase < 2;
    rain.position.y = surface;
    if (!frozen && rain.visible) {
      for (let i = 1; i < rainData.length; i += 3)
        rainData[i] = (rainData[i] + 18 - dt * 12) % 18;
      rainGeo.attributes.position.needsUpdate = true;
    }
    const bearing = speed.lengthSq() > 1 ? Math.atan2(-speed.x, -speed.z) : yaw;
    turn = clamp(
      Math.atan2(
        sin(bearing - hull.rotation.y),
        cos(bearing - hull.rotation.y),
      ),
      -1,
      1,
    );
    hull.position.copy(p);
    hull.rotation.y += turn * dt * 5;
    hull.tick(time, speed.length(), turn);
    master.tick(time, false);
    master.sit(hull.stroke);
    actors.forEach((npc, i) => {
      const j = log.aboard.indexOf(i),
        [x, z] = points[i];
      if (j >= 0) {
        if (npc.parent !== hull) hull.add(npc);
        npc.position.set(j ? 0.43 : -0.43, 0.35, -0.65);
        npc.scale.setScalar(0.77);
        npc.rotation.y = PI;
      } else {
        if (npc.parent !== scene) scene.add(npc);
        npc.scale.setScalar(1);
        if (waiting(i)) npc.position.set(Math.sign(x) * 16.1, surface + 0.6, z);
        else
          npc.position.set(
            (log.safe.indexOf(i) - 1.5) * 1.3,
            surface + 0.36,
            30.6,
          );
        npc.rotation.y = Math.atan2(npc.position.x - p.x, npc.position.z - p.z);
      }
      npc.tick(clock + i, false);
      if (j >= 0) npc.sit();
      npc.wave(clock + i, waiting(i) && target === i);
      flags[i].visible = waiting(i) && log.aboard.length < 2;
      flags[i].rotation.y = clock;
    });
    const q = dest(),
      distance = dist(q),
      slow = speed.length() <= 2.5;
    lamp.position.copy(q);
    lamp.position.y += 2.8 + 0.24 * sin(time * 3);
    lamp.visible = phase !== 3 && (phase !== 0 || target === 4);
    lamp.rotation.y = time;
    let zoom = 8 + speed.length() * 0.17;
    // A camera over a dock can put a stall between the player and the boat.
    const cameraBlocked =
      points.some(([x, z]) => {
        const reach = clamp(
          (x - p.x) * sin(yaw) + (z - p.z) * cos(yaw),
          0,
          zoom,
        );
        return (
          abs(p.x + sin(yaw) * reach - x) < 4.5 &&
          abs(p.z + cos(yaw) * reach - z) < 4.5
        );
      }) || p.z + cos(yaw) * zoom > 28;
    if (cameraBlocked) zoom = 3.2;
    cameraRange =
      zoom < cameraRange ? zoom : mix(cameraRange, zoom, 1 - exp(-dt * 4));
    zoom = cameraRange;
    cam.position.set(
      p.x + sin(yaw) * zoom,
      surface + 5.1 + clamp(-pitch, -0.2, 0.9) * 4,
      p.z + cos(yaw) * zoom,
    );
    cam.lookAt(p.x - sin(yaw) * 3, surface + 0.9, p.z - cos(yaw) * 3);
    const dock = dist(refuge) < 4.5;
    const i = buoys.findIndex((b, i) => waiting(i) && dist(b) < 4.7);
    route.hidden = phase !== 0 || log.aboard.length >= 2;
    second.hidden = phase !== 2 || !dock || !slow;
    hold.hidden = phase > 1;
    hold.textContent = frozen
      ? "Still for " + Math.ceil(frozen) + " s"
      : charge < 1
        ? "Recharge " + Math.ceil((1 - charge) * 9) + " s"
        : "Still time";
    navigate.hidden = exit.hidden = phase === 3;
    const label =
      phase === 3
        ? "Return to charter"
        : !slow
          ? "Brake"
          : phase === 2
            ? dock
              ? "Save the gardens"
              : "Face arch"
            : phase === 1
              ? distance < 5
                ? aligned()
                  ? "Lock now"
                  : "Wait for gold"
                : "Face wheel"
              : dock && log.aboard.length
                ? "Land crew"
                : i >= 0 && log.aboard.length < 2
                  ? "Board " + names[i]
                  : "Face beacon";
    action(label, interact);
    goal(
      phase === 3
        ? log.ending + " saved. See the new quay in the Sun dynasty."
        : phase === 2
          ? dock
            ? "Save the gardens for water or the foundry for iron."
            : "Bring the skiff to the red arch."
          : phase === 1
            ? "Stop by the wheel. Lock the gold pin at the top."
            : target === 4
              ? "Return to the red arch to land your crew."
              : "Pick up " + names[target] + ". " + skills[target] + ".",
    );
    meter(
      "Hull " +
        life +
        " of 3    Aboard " +
        log.aboard.length +
        " of 2    Safe " +
        log.safe.length +
        " of 4",
    );
    info(
      phase === 3
        ? "The water is still."
        : headingTo(q) +
            "    " +
            Math.round(speed.length()) +
            " m/s    " +
            (alarm
              ? "Hull struck"
              : phase === 1
                ? "Wheel " + (log.pumps.length + 1) + " of 3"
                : "F to aim    W to row    Space to brake"),
    );
  }
  $("#chapter").textContent = night ? "The night tide" : "Floodline";
  $("#keys").textContent =
    "WASD   Row    Drag   Look    Space   Brake or interact    F   Aim    C   Change pier    Q   Still time";
  journal = () =>
    "<h3>Floodline</h3><p>Take two pilots at a time. Stop at the red arch to land your passengers and repair the hull. Orange currents damage the boat. Still time to cross safely or catch a flood wheel.</p>" +
    names
      .map(
        (n, i) =>
          "<p>" +
          n +
          "    " +
          skills[i] +
          "    " +
          (has(i) ? "Aboard" : waiting(i) ? "Waiting" : "Safe") +
          "</p>",
      )
      .join("") +
    "<p>Wrecks    " +
    log.wrecks +
    "</p>";
  update(3, 1, 0);
  shot(
    night ? "The night tide" : "Floodline",
    log.ending
      ? "The pilots light their lanterns every year on the night the river stopped."
      : night
        ? "Five whirlpools move in the dark. The pilots have one lantern each. Follow the lights."
        : "The flood has cut the market loose. Four pilots are stranded. Your boat has two empty seats. Bring them back to the red arch.",
    V(0, 6, 0),
    7,
    9,
  );
  film.rail = [V(-26, 21, -25), V(14, 15, 12), V(0, 6, 0)];
  return update;
}

// The rescue changes production and leaves a staffed, visible landmark in
// the province. Its position follows the bank as the player changes era.
function harborMemorial(log, ground, lake) {
  const outcome = log?.ending || log?.legacy;
  if (!outcome) return;
  const garden = outcome === "Gardens",
    x = 8,
    z = 20;
  const root = group(scene, x, ground(x, z), z);
  const keeper = riverPilot(garden ? 1 : 0);
  root.add(keeper);
  keeper.position.set(-2, 0, 0);
  box(root, 0x735337, 0, 0.22, 0, 2.9, 0.44, 2.9);
  const parts = [];
  const rand = seeded(327);
  if (garden) {
    mesh(root, rod, 0x583723, 0, 1.85, 0, 0.27, 3.3, 0.27);
    for (let i = 0; i < 36; i++) {
      const a = i * 2.4,
        r = 1.55 * rand(1);
      parts.push([
        r * cos(a),
        3.4 + rand(1.6),
        r * sin(a),
        0.96,
        0.84,
        0.95,
        i % 2 ? 0x668b42 : 0x829e51,
      ]);
      parts.push([
        1.7 * cos(a),
        2.98 + rand(0.7),
        1.7 * sin(a),
        0.16,
        0.22,
        0.16,
        0xffbd40,
      ]);
    }
    batch(root, ball, parts);
  } else {
    for (let i = 0; i < 9; i++)
      parts.push([
        0,
        0.7 + 0.47 * i,
        0,
        1.16 - 0.075 * i,
        0.51,
        1.16 - 0.075 * i,
        i % 2 ? 0x8c4124 : 0xa94a34,
      ]);
    batch(root, rod, parts);
    mesh(root, round, 0xff9d39, -0.45, 0.96, 0.65, 0.46, 0.46, 0.46, true);
  }
  const sign = tag(
    keeper,
    garden ? "Reed orchard" : "Ina’s foundry",
    () =>
      tell(
        garden
          ? "The orchard feeds the springs. Each province gains one water."
          : "Ina forges new locks. Each province gains one iron.",
      ),
    2.45,
    12,
  );
  solidTrunk([x, ground(x, z) + 1.9, z, 1.1, 3.8, 1.1], root);
  return (v) => {
    root.visible = sign.enabled = v > 0.66 && v < 2.65;
    if (!root.visible) return;
    root.position.y = max(ground(x, z), lake.position.y);
    keeper.tick(time, false);
    keeper.wave(time, p.distanceTo(root.position) < 9);
  };
}
