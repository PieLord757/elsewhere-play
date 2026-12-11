// A ray with a continuously deforming wing membrane and a trailing spine.
// Local forward is +X. The dorsal line lights up during a call.
function bellRay(parent, size) {
  const body = group(parent),
    wing = new T.PlaneGeometry(3.6, 6.4, 10, 32).rotateX(-PI / 2);
  body.scale.setScalar(size);
  const pos = wing.attributes.position,
    base = pos.array.slice();
  const mat = new T.MeshStandardMaterial({
    color: 0x1e859c,
    emissive: 0x053e52,
    side: T.DoubleSide,
    roughness: 0.46,
  });
  const skin = mesh(body, wing, mat);
  skin.frustumCulled = false;
  mesh(body, round, 0x123451, 0, 0, 0, 2.05, 0.53, 0.95);
  mesh(body, round, 0x99f9db, 0.26, -0.19, 0, 1.79, 0.4, 0.85);
  for (const s of [-1, 1]) {
    mesh(body, round, 0x09152b, 1.32, 0.13, s * 0.58, 0.31, 0.24, 0.21);
    mesh(body, round, 0xffed9c, 1.43, 0.16, s * 0.74, 0.121, 0.123, 0.09, true);
    mesh(
      body,
      round,
      0x51e3d3,
      1.66,
      -0.12,
      s * 0.51,
      0.7,
      0.13,
      0.17,
    ).rotation.z = -0.18;
  }
  const spine = seq(9, (i) =>
    mesh(
      body,
      round,
      0x55ffed,
      1.35 - i * 0.34,
      0.52 - 0.014 * (i - 4) ** 2,
      0,
      0.12,
      0.06,
      0.1,
      true,
    ),
  );
  const tail = seq(13, (i) =>
    mesh(
      body,
      round,
      0x51d4cd,
      0,
      0,
      0,
      0.3,
      0.17 - i * 0.011,
      0.17 - i * 0.011,
    ),
  );
  body.swim = (t, call = 0) => {
    for (let i = 0; i < pos.count; i++) {
      const z = base[3 * i + 2],
        k = abs(z) / 3.2,
        x = base[i * 3];
      pos.setXYZ(
        i,
        x * (1 - 0.96 * k ** 1.6) - 0.75 * k,
        0.18 + k ** 1.6 * (1.26 * sin(2.6 * t - k * 1.8 + x * 0.22) - 0.33),
        z,
      );
    }
    pos.needsUpdate = true;
    wing.computeVertexNormals();
    spine.forEach(
      (s, i) => (s.scale.y = 0.065 + 0.11 * call + 0.03 * sin(t * 4 - i)),
    );
    tail.forEach((a, i) =>
      a.position.set(
        -1.48 - i * 0.29,
        (i + 1) * 0.044 * sin(2.6 * t - 0.33 * i),
        0.041 * i * cos(2 * t - 0.25 * i),
      ),
    );
  };
  return body;
}
const deepTale = [
  [
    "The dry dock",
    "A tapping comes through the soles of your boots. The miners left this shaft forty years ago.",
  ],
  [
    "Sunken garden",
    "Something brushes your helmet. A young bell ray is copying the rhythm of your steps.",
  ],
  [
    "Glass lung",
    "The colony is using her mother's song to keep the air pumps turning. The little one knows the tune.",
  ],
  [
    "The foundry",
    "A mechanic scratched a message into the lift. We tried to move the mother. She kept coming back for her calf.",
  ],
  [
    "Two heartbeats",
    "The last lift has room for the calf. You can lead her into orbit or release her here with her mother.",
  ],
];
function hollowStory(planets) {
  const state = (book.deep ??= { stage: 0, notes: [] });
  const entry = tool("Follow the song", () => {
    if (!outing && !film && !entry.hidden) openHollow(state);
  });
  const resident = bellRay(scene, 1.08),
    partner = bellRay(scene, 1.9);
  fieldNote(
    "The bell below",
    () =>
      "Follow the song to enter the old mine. Move with A and D. Space reverses gravity. Q calls to the calf. R resets the current chamber. " +
      state.notes.length +
      " of 4 songs heard. " +
      deepTale
        .slice(0, state.stage + 1)
        .map((a) => a[1])
        .join(" ") +
      (state.fate
        ? state.fate === "duet"
          ? " The four notes let the family migrate together. Both the skiff and the receivers benefit."
          : state.fate === "sky"
            ? " The calf circles Home. Your skiff uses less fuel."
            : " The family sings below the pumps. Radio tuning is more forgiving."
        : ""),
  );
  return (here, flying) => {
    entry.hidden = !!flying;
    entry.textContent = state.fate
      ? "Visit the rays"
      : state.stage
        ? "Return below"
        : "Follow the song";
    resident.visible = state.fate === "sky" || state.fate === "duet";
    partner.visible = state.fate === "duet";
    if (resident.visible) {
      const t = elapsed * 0.18;
      resident.position
        .copy(planets[0].position)
        .add(V(20 * sin(t), 14 + 2 * cos(2 * t), 20 * cos(t)));
      resident.rotation.y = t;
      resident.swim(elapsed);
      if (partner.visible) {
        partner.position.copy(resident.position).add(V(0, 6, 0));
        partner.rotation.y = t;
        partner.swim(elapsed * 0.68);
      }
    }
  };
}
// Each barrier has a horizontal position, a contact surface or motion,
// and a half width. A call at the ceiling brake opens the third gallery.
const chambersBelow = [
  [
    [12, "floor", 2.3],
    [27, "roof", 3],
    [43, "floor", 3.5],
  ],
  [
    [10, "roof", 2],
    [20, "floor", 2],
    [32, "door", 1],
    [45, "roof", 3],
  ],
  [
    [11, "floor", 2],
    [26, "tide", 2],
    [40, "floor", 2],
    [50, "latch", 1],
  ],
  [
    [10, "tide", 1.6],
    [20, "roof", 2],
    [31, "door", 1],
    [40, "floor", 2],
    [50, "tide", 1.5],
  ],
  [],
];
function openHollow(state) {
  let stage = state.stage;
  const { root, close } = away(
    deepTale[stage][0],
    "The bell below",
    new T.FogExp2(0x09223a, 0.023),
  );
  const astronaut = ranger();
  root.add(astronaut);
  mesh(astronaut, round, 0xc6e4db, 0, 1.97, 0, 0.43, 0.44, 0.41);
  mesh(astronaut, round, 0x0c2843, 0, 1.97, -0.23, 0.39, 0.34, 0.27);
  mesh(astronaut, round, 0x8ff9ff, 0, 2.18, -0.412, 0.23, 0.036, 0.09, true);
  box(astronaut, 0xf0a433, 0, 1.33, 0.34, 0.59, 0.84, 0.32);
  const calf = bellRay(root, 0.64),
    mother = bellRay(root, 3.6);
  const pulse = ring(root, 0, 0, 0.4, 1, 0x86fff2);
  const lamp = new T.PointLight(0x90fff1, 17, 10);
  root.add(lamp);
  const pos = V(),
    hero = group(root);
  hero.add(astronaut);
  astronaut.position.y = -1.06;
  let map, obstacles, exit, song, switchPad, latch, arches;
  let drifting = [];
  let gx = 0,
    vy = 0,
    gravity = -1,
    grounded = true,
    t = 0,
    cool = 0,
    open = 0,
    armed = false,
    spin = 0,
    view = 5,
    failures = 0;
  const voices = [13, 20, 25, 32];
  function clearMap() {
    if (!map) return;
    const shared = new Set([
      round,
      ball,
      cone,
      cube,
      rod,
      ...Object.values(mats),
    ]);
    map.traverse((a) => {
      if (a.geometry && !shared.has(a.geometry)) a.geometry.dispose();
      if (a.material && !shared.has(a.material)) a.material.dispose();
      if (a.isInstancedMesh) a.dispose();
    });
    root.remove(map);
  }
  function restart() {
    pos.set(2, 1.06, 0);
    gx = vy = spin = cool = open = t = 0;
    gravity = -1;
    grounded = true;
    armed = false;
    view = 6;
    calf.position.set(-1, 3, 0);
  }
  function load() {
    clearMap();
    restart();
    $("h1").textContent = deepTale[stage][0];
    map = group(root);
    const rand = seeded(310 + stage);
    const c = [0x63e6ce, 0x92f693, 0x71bfff, 0xffb55d, 0xffdd91][stage];
    const haze = [0x103d4c, 0x103c33, 0x1b2a57, 0x49253b, 0x152848][stage];
    scene.fog.color.set(haze);
    drifting = seq(12, (i) => {
      const a = group(map);
      const x = i * 6 - 3,
        y = 1.8 + rand(8);
      const coral = stage === 1 || stage === 4;
      if (coral) {
        mesh(a, round, c, 0, 0, 0, 0.66, 0.44, 0.48, true);
        for (let j = -1; j <= 1; j++)
          mesh(a, rod, c, j * 0.28, -0.7, 0, 0.025, 1.2, 0.025, true);
      } else if (stage === 2) {
        mesh(a, cone, 0x84bccc, 0, 0, 0, 0.47, 3, 0.53);
        mesh(a, cone, 0x3166aa, 0, -1.92, 0, 0.47, 0.84, 0.53).rotation.x = PI;
      } else {
        mesh(a, rod, 0x263745, 0, 0, 0, 0.72, 2, 0.72);
        for (const k of [-1, 1])
          mesh(a, rod, c, 0, 0.68 * k, 0, 0.75, 0.08, 0.75, true);
      }
      return { a, x, y, coral };
    });
    const walls = [],
      teeth = [],
      blooms = [],
      lights = [],
      studs = [];
    box(map, haze, 32, 6, -49, 175, 95, 1);
    for (let i = 0; i < 190; i++) {
      const x = rand(125) - 32,
        z = -8 - rand(37),
        h = rand(37) + 9;
      walls.push([
        x,
        -9,
        z,
        rand(5) + 1,
        h,
        4,
        haze,
        0.1,
        rand(6),
        rand(0.42) - 0.21,
      ]);
      teeth.push([
        x,
        25,
        z,
        rand(4) + 1,
        rand(40) + 10,
        4,
        0x173144,
        PI,
        rand(6),
        rand(0.32) - 0.16,
      ]);
    }
    for (let i = 0; i < 320; i++) {
      const x = rand(104) - 22,
        z = -2 - rand(7),
        s = i % 2 ? 1 : -1,
        y = s > 0 ? 0 : 12,
        h = 0.5 + rand(5);
      teeth.push([
        x,
        y,
        z,
        0.3 + rand(1.35),
        h,
        1,
        i % 4 ? 0x235366 : 0x16354a,
        s > 0 ? 0 : PI,
        rand(4),
        rand(0.6) - 0.3,
      ]);
      if (i % 3 === 0) {
        const rise = rand(2) + 0.24;
        studs.push([x, y + s * rise * 0.5, z, 0.049, rise, 0.049, 0x246e70]);
        blooms.push([x, y + s * rise, z, 0.34, 0.22, 0.34, c]);
      }
    }
    for (let i = 0; i < 600; i++)
      lights.push([
        rand(105) - 22,
        rand(20) - 4,
        -rand(20) - 1,
        0.037,
        0.04,
        0.04,
        i % 3 ? c : 0xffb45b,
      ]);
    for (let s of [0, 12]) {
      const sign = s ? -1 : 1;
      box(map, 0x132836, 31, s - sign * 1.35, 0, 95, 2.7, 3);
      box(map, c, 31, s - sign * 0.09, 1.51, 95, 0.085, 0.1, true);
      for (let i = -5; i < 34; i++) {
        const x = i * 2.2;
        walls.push([x, s - sign * 0.57, 1.56, 2.12, 1, 0.28, 0x2a5161]);
        lights.push([x, s - sign * 0.53, 1.72, 0.41, 0.058, 0.08, c]);
      }
    }
    batch(map, cube, walls, false);
    batch(map, cone, teeth, false);
    batch(map, rod, studs, false);
    batch(map, round, blooms, false, new T.MeshBasicMaterial());
    batch(map, ball, lights, false, new T.MeshBasicMaterial());
    arches = seq(6, (i) => {
      const wheel = group(map, i * 13, 6, -5 - (i % 2) * 3);
      ring(wheel, 0, 0, 0, 6, 0x326574);
      ring(wheel, 0, 0, 0, 5.78, 0x254857);
      const spokes = [];
      for (let k = 0; k < 18; k++) {
        const a = (k * tau) / 18;
        spokes.push([
          5.85 * cos(a),
          5.85 * sin(a),
          0,
          0.76,
          0.18,
          0.3,
          0x426a70,
          0,
          0,
          a,
        ]);
      }
      batch(wheel, cube, spokes, false);
      return wheel;
    });
    obstacles = chambersBelow[stage].map(([x, kind, w]) => {
      const a = group(map, x, 6, 0);
      const gate = kind === "door" || kind === "latch";
      if (gate) {
        box(a, 0x19344f, 0, 0, 0, 1.4, 12, 0.74);
        for (let i = -5; i <= 5; i++)
          box(a, 0xff8667, 0, i, 0, 1.58, 0.13, 0.84, true);
      } else {
        const h = kind === "tide" ? 1.85 : 2.6;
        mesh(a, round, 0xa12c44, 0, 0, 0, w, h, 0.71);
        for (let i = 0; i < 14; i++) {
          const k = (tau * i) / 14;
          mesh(
            a,
            cone,
            0xff765d,
            w * 0.8 * cos(k),
            h * 0.8 * sin(k),
            0,
            0.29,
            1.34,
            0.32,
            true,
          ).rotation.z = k - PI / 2;
        }
      }
      return { x, kind, w, a };
    });
    latch = stage === 2;
    switchPad = group(map, 35, 11.66, 0);
    switchPad.visible = latch;
    box(switchPad, 0xffd263, 0, 0, 0, 3, 0.5, 1.2, true);
    ring(switchPad, 0, -1.7, 0, 0.77, 0xffd263);
    const where = [
      [20, 1],
      [15, 11],
      [19, 1],
      [25, 1],
      [0, 0],
    ][stage];
    song = gem(map, where[0], where[1], 0, c);
    exit = group(map, stage === 4 ? 25 : 58, 6, -0.4);
    for (const side of [-1, 1]) {
      ring(exit, 0, 4.4 * side, 0, 1.42, side > 0 ? 0xf3d275 : 0x93ffe9);
      box(exit, c, 1.6, 3 * side, 0, 0.11, 6, 0.16, true);
    }
    if (stage === 4) {
      mother.visible = state.fate !== "sky";
      mother.position.set(24, 6, -10);
    } else mother.visible = false;
  }
  function flip() {
    if (film || !grounded) return;
    gravity *= -1;
    grounded = false;
    vy = gravity * 3.2;
    note(gravity > 0 ? 26 : 14);
  }
  function harmony() {
    return stage === 4 && !state.fate && state.notes.length === 4 && pos.x > 14;
  }
  const missing = () =>
    stage === 4 && !state.fate && state.notes.length < 4 && pos.x < 6;
  function call() {
    if (missing() && !film) {
      stage = [0, 1, 2, 3].find((i) => !state.notes.includes(i));
      state.stage = stage;
      state.returnToLift = true;
      save();
      load();
      render(0);
      return;
    }
    if (harmony() && !film) {
      state.fate = "duet";
      save();
      note(25);
      note(32);
      note(41);
      shot(
        "An open sea",
        "Your helmet plays all four notes. The pumps keep turning without her. Two shadows pass over the colony windows.",
        V(21, 6, -6),
        7,
        4,
      );
      return;
    }
    if (film || cool > 0) return;
    cool = 2.6;
    pulse.position.copy(pos);
    pulse.position.z = 0.52;
    note(voices[stage % 4]);
    note(voices[stage % 4] + 7);
    if (song.visible && song.position.distanceTo(pos) < 3.3) {
      state.notes.push(stage);
      song.visible = false;
      save();
      tell("The calf learned a new note.");
    }
    if (stage === 2 && abs(pos.x - 35) < 2 && pos.y > 9.5) {
      armed = true;
      tell("The brass brake released.");
      note(35);
    }
    if (obstacles.some((b) => b.kind === "door" && abs(b.x - pos.x) < 9))
      open = 2.5 + state.notes.length * 0.42;
  }
  function advance() {
    if (stage === 4) {
      if (!state.fate) {
        state.fate = gravity > 0 ? "sky" : "deep";
        save();
        shot(
          state.fate === "sky" ? "A second moon" : "The reunion",
          state.fate === "sky"
            ? "She folds her fins and slips through the hatch. In orbit she pulls your lifeboat along in her wake."
            : "The calf answers her mother. Even the oldest receivers can hear both voices now.",
          pos.clone(),
          6,
          3,
        );
      }
      return;
    }
    stage = state.returnToLift ? 4 : stage + 1;
    delete state.returnToLift;
    state.stage = stage;
    save();
    load();
    render(0);
    shot(...deepTale[stage], V(6, 5, 0), 5, 3);
  }
  function step(dt, dx) {
    t += dt;
    cool = max(0, cool - dt);
    open = max(0, open - dt);
    gx = mix(gx, dx * 7.6, 1 - exp(-dt * 16));
    pos.x = clamp(pos.x + gx * dt, 0.5, stage === 4 ? 25 : 58);
    if (!grounded) {
      vy += gravity * 35 * dt;
      pos.y += vy * dt;
      if (pos.y >= 10.94 || pos.y <= 1.06) {
        grounded = true;
        pos.y = gravity > 0 ? 10.94 : 1.06;
        vy = 0;
      }
    }
    for (const { x, kind, w, a } of obstacles) {
      if (kind === "latch" || kind === "door") {
        const unlocked = kind === "latch" ? armed : open > 0;
        a.visible = !unlocked;
        if (!unlocked && abs(pos.x - x) < 1.23) {
          pos.x = x + (pos.x > x ? 1 : -1) * 1.23;
          gx = 0;
        }
        continue;
      }
      a.position.y =
        kind === "tide"
          ? 6 + 4.14 * sin(2.35 * t + x)
          : kind === "floor"
            ? 0
            : 12;
      if (
        abs(pos.x - x) < w + 0.36 &&
        abs(pos.y - a.position.y) < (kind === "tide" ? 2.56 : 3.34)
      ) {
        failures++;
        restart();
        veil = 0.35;
        note(-6);
        tell("Back at the lift. Flip before the coral.");
        return;
      }
    }
    if (grounded && pos.x >= (stage === 4 ? 24.6 : 57.6) && !state.fate)
      advance();
  }
  function render(dt) {
    spin = mix(spin, gravity > 0 ? PI : 0, 1 - exp(-dt * 10));
    hero.position.copy(pos);
    hero.rotation.z = spin;
    astronaut.rotation.y = ((gx < -0.1 ? 1 : -1) * -gravity * PI) / 2;
    astronaut.tick(t, abs(gx) > 0.25 && grounded);
    pulse.visible = cool > 1.6;
    pulse.scale.setScalar(0.14 + 9 * (2.6 - cool));
    lamp.position.copy(pos).add(V(0, 0, 2.5));
    drifting.forEach(({ a, x, y, coral }, i) => {
      a.position.set(x + sin(t * 0.5 + i), y + sin(t * 0.79 + i), -4 - (i % 3));
      a.rotation.z = 0.23 * sin(t + i);
      if (coral) a.scale.y = 0.96 + 0.26 * sin(t * 2 + i);
    });
    arches.forEach((a, i) => (a.rotation.z = sin(t * 0.25 + i) * 0.23));
    calf.visible = stage > 0 && state.fate !== "sky";
    if (calf.visible) {
      calf.position.lerp(
        state.fate === "deep"
          ? V(18, 6 + sin(t), -5)
          : V(pos.x - 2.6, pos.y * 0.63 + 2 + sin(t * 2) * 0.52, -1.25),
        1 - exp(-dt * 4),
      );
      calf.swim(t, cool);
    }
    if (mother.visible) {
      mother.swim(t * 0.52);
      mother.position.y = 6 + sin(0.65 * t);
    }
    song.visible = stage < 4 && !state.notes.includes(stage);
    song.rotation.y = t * 2;
    switchPad.visible = latch && !armed;
    const door = obstacles.find(
      (b) => b.kind === "door" && b.x > pos.x - 1 && abs(b.x - pos.x) < 9,
    );
    const hint = state.fate
      ? "Your journey is saved. Return to the surface."
      : missing()
        ? "Call here to revisit a missing song, or walk right to choose a lift."
        : harmony()
          ? "Call now to free both rays, or choose a lift."
          : stage === 4
            ? "Choose a lift. Ceiling leads to orbit. Floor reunites the family."
            : song.visible && song.position.distanceTo(pos) < 3.3
              ? "Call beside the crystal to learn its song."
              : door
                ? open > 0
                  ? "The gate is open. Cross now."
                  : "Call within nine meters of the striped gate."
                : latch && !armed
                  ? "Reach the gold ceiling switch. Call to unlock the far gate."
                  : stage === 0
                    ? "Move right with D. Flip gravity before red coral."
                    : "Wait for rising coral to pass. Flip from solid ground.";
    outingHUD(
      hint,
      "Chamber " +
        (stage + 1) +
        " of 5    Songs " +
        state.notes.length +
        " of 4",
      missing()
        ? "Revisit"
        : harmony()
          ? "Duet"
          : cool > 0
            ? cool.toFixed(1) + " s"
            : "Call",
      "Flip",
      "Surface",
    );
    view = mix(
      view,
      clamp(pos.x + 4, 6, stage === 4 ? 22 : 54),
      1 - exp(-dt * 8),
    );
    cam.position.set(view, 6, 15);
    cam.lookAt(view, 6, 0);
    sun.position.set(view - 7, 19, 9);
    sun.target.position.set(view, 5, 0);
    sun.target.updateMatrixWorld();
  }
  function update(dt) {
    const dx = inputs().x;
    const n = Math.ceil(dt * 90);
    for (let j = 0; j < n && !film; j++) step(dt / n, dx);
    render(dt);
  }
  load();
  outing = {
    update,
    use: flip,
    change: call,
    leave: close,
    retry: restart,
    pos,
    get grounded() {
      return grounded;
    },
    get failures() {
      return failures;
    },
    get t() {
      return t;
    },
    get gates() {
      return obstacles;
    },
  };
  render(0);
  if (!state.intro) {
    state.intro = true;
    save();
    shot(...deepTale[0], V(6, 6, 0), 5, 2);
  }
}
