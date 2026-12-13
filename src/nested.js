// The Escape Artist. Each globe is the same place from every approach.
// Tipping the glass changes the physical rules in that world.
function nestedWorlds() {
  if (book.escape?.watchOpen) return hourOfGlass(book.escape);
  const { rooms, titles, hues, lows, sparks, portals, districts } =
    glassStage();
  const b = (book.escape ??= { path: [0], tide: 1, rescued: [], ice: 0 });
  let stage = b.path.at(-1),
    dive,
    target,
    escort,
    alarm = 0,
    angle = 0,
    safe = 0;
  const velocity = V(),
    gold = 0xffda77,
    blue = 0x74edff;
  const distance = (a) => Math.hypot(a.position.x - p.x, a.position.z - p.z);
  const inside = (n) => b.path.includes(n);
  const home = () => {
    stage = b.path.at(-1);
    p.set(0, 2.3, 7);
    velocity.set(0, 0, 0);
    yaw = pitch = alarm = angle = safe = 0;
    escort = dive = null;
    look(p);
    save();
  };
  home();
  function emerge() {
    if (dive || !stage || film) return;
    b.path.pop();
    home();
    veil = 1;
    note(12);
  }
  function enter(q) {
    if (dive || film || q.from !== stage || inside(q.to)) return;
    if (q.to === 3 && b.ice < 3)
      return tell("Find the ice lens in Glass winter before you enter.");
    if (q.to === 4 && !b.smith)
      return tell("Ivo holds the key. Find him across the sweep of light.");
    dive = { q, from: cam.position.clone(), t: 0 };
    note(16);
  }
  for (const q of portals) {
    q.tag = tag(q.a, titles[q.to], () => enter(q), -1.35);
  }
  const gate = (n) =>
    !inside(n) && portals.find((q) => q.from === stage && q.to === n)?.a;
  const tilt = tool("Tilt garden", () => {
    if (!gate(1) || dive || film) return;
    b.tide *= -1;
    save();
    shot(
      "A sea in a bottle",
      "The water slides " +
        (b.tide > 0
          ? "east. The west bank is dry."
          : "west. The east bank is dry."),
      gate(1).position,
      3.2,
      1.2,
    );
  });
  const lamp = tool("Light furnace", () => {
    if (!gate(3) || dive || film) return;
    b.lamp = !b.lamp;
    save();
    tell(
      b.lamp
        ? "The light slows the sentry. Its beam grows wider."
        : "The sentry spins faster with a narrow beam.",
    );
  });
  journal = () =>
    "<h3>The Escape Artist</h3><p>The glassmaker said he rescued these towns from a fire. Why did he lock every door from outside?</p>" +
    "<p>Click a globe to enter. Space takes you back one level. Tilt the garden from outside to move its river. Enter again to visit the other bank.</p>" +
    "<h3>Passengers</h3><p>" +
    (b.rescued.join(" and ") || "No passengers yet") +
    ". One passenger can guide you through the gate. Both together can cut another door.</p>" +
    "<p>In winter, release movement to coast. Hold Q to brake. Skate through all three gold hoops in order. In Ember city, shelter in blue circles. Keep Ivo close on your way back.</p>" +
    "<p>" +
    (b.ending || "Look inside the smallest star.") +
    "</p>";
  const archive = meridianWorkshop(rooms);
  const people = [];
  function person(world, x, z, hat) {
    const a = ranger(hat);
    rooms[world].add(a);
    a.position.set(x, 0, z);
    people.push(a);
    return a;
  }
  const banks = [-1, 1].map((sign, i) => {
    const x = sign * 9,
      name = i ? "Kit" : "Ada";
    const a = person(1, x, -6, !!i);
    const pier = group(rooms[1], x, 0, -6);
    for (let j = -3; j <= 3; j++)
      box(pier, 0x92573c, 0, 0.15, j * 0.47, 3.6, 0.27, 0.44);
    for (let k of [-1, 1]) {
      mesh(pier, rod, 0x422933, k * 1.5, 0.6, 1.3, 0.1, 1.5, 0.1);
      mesh(pier, round, gold, k * 1.5, 1.45, 1.3, 0.14, 0.18, 0.14, true);
    }
    const rescue = tag(
      a,
      "Free " + name,
      () => {
        if (stage !== 1 || b.rescued.includes(name)) return;
        if (b.tide === sign)
          return tell("Go back and tilt the garden to drain this bank.");
        if (distance(a) > 2.7)
          return tell("Walk to the pier to lift the latch.");
        b.rescued.push(name);
        save();
        shot(
          name + " is free",
          i
            ? "“He calls it an observatory. We call it the fourth jar. Ada and I can cut through its lid.”"
            : "“I watched him shrink the town. My brother Kit was still on the east pier. Please go back for him.”",
          a.position.clone().add(V(0, 1, 0)),
          5,
          1.5,
        );
      },
      2.8,
    );
    return { a, rescue, sign, name, pier };
  });
  const river = mesh(
    rooms[1],
    rod,
    new T.MeshStandardMaterial({
      color: 0x188a9a,
      transparent: true,
      opacity: 0.74,
      roughness: 0.14,
    }),
    0,
    -0.24,
    0,
    16,
    0.25,
    16,
  );
  const ripples = [4, 7, 10, 13].map((radius) =>
    annulus(rooms[1], radius, 0, 0.022, blue),
  );
  // The skater can coast, counter-steer or brake. Leaving a world preserves checkpoints.
  const slalom = [
    [-8, 1],
    [0, -10],
    [9, 1],
  ].map(([x, z], i) => {
    const arch = group(rooms[2], x, 1.9, z);
    arch.rotation.y = [0.84, -0.62, 0.7][i];
    ring(arch, 0, 0, 0, 1.98, gold);
    ring(arch, 0, 0, 0, 2.13, blue);
    return arch;
  });
  const wake = new T.InstancedMesh(
    round,
    new T.MeshBasicMaterial({ color: 0xe4ffff }),
    56,
  );
  wake.frustumCulled = false;
  rooms[2].add(wake);
  const trail = Array.from({ length: wake.count }, () => V()),
    fleck = new T.Object3D();
  function iceWake() {
    const tip = trail[0];
    if (Math.hypot(tip.x - p.x, tip.z - p.z) > 0.22) {
      trail.unshift(trail.pop().set(p.x, 0.08, p.z));
    }
    for (const [j, v] of trail.entries()) {
      fleck.position.copy(v);
      fleck.scale
        .set(0.093, 0.042, 0.093)
        .multiplyScalar(
          (1 - j / wake.count) * min(1, velocity.length() * 0.34),
        );
      fleck.updateMatrix();
      wake.setMatrixAt(j, fleck.matrix);
    }
    wake.instanceMatrix.needsUpdate = true;
  }
  const brake = tool("Brake", () => velocity.setScalar(0));
  const keeper = person(2, -4, 4, false);
  const smith = person(3, -8, -8, true);
  const shelters = [
    [0, 7],
    [-8, 2],
    [-8, -8],
    [7, -8],
    [7, 2],
  ].map(([x, z]) => {
    const pad = group(rooms[3], x, 0, z);
    annulus(pad, 2.35, 0.1, 0.07, blue);
    annulus(pad, 2.1, 0.11, 0.027, blue);
    return pad;
  });
  const watch = group(rooms[3]);
  mesh(watch, rod, 0x433533, 0, 2, 0, 0.45, 4, 0.45);
  mesh(watch, round, 0xff764b, 0, 4, 0, 0.69, 0.69, 0.69, true);
  const rayMat = new T.MeshBasicMaterial({
    color: 0xff5934,
    transparent: true,
    opacity: 0.43,
    depthWrite: false,
  });
  const beam = box(watch, rayMat, 0, 1, 7.5, 2, 2, 15);
  const hire = tag(
    smith,
    "Call Ivo",
    () => {
      if (stage !== 3 || escort || b.smith) return;
      if (distance(smith) > 2.7)
        return tell("Get closer. Keep to blue circles when the beam passes.");
      escort = true;
      tell("Lead Ivo back to the south circle. Stay near him.");
    },
    2.6,
  );
  const star = gem(rooms[4], 0, 2, -8);
  const exits = [
    [
      "Break the glass",
      "Open sky",
      "You catch the towns in your coat. Dawn reaches them all at once. Behind you, the observatory splinters into a thousand empty bottles.",
      -7,
    ],
    [
      "Keep the key",
      "The new keeper",
      "The towns survive another winter. A child on the pier taps the glass. You pretend you cannot hear her.",
      7,
    ],
    [
      "Cut a door",
      "Two way passage",
      "Kit cuts a doorway. Ada fits a hinge. The first person to pass through is Grandfather, carrying his own tiny copy of you.",
      0,
    ],
  ].map(([name, title, line, x], i) => {
    const door = group(rooms[4], x, 1.96, x ? -2 : -8);
    ring(door, 0, 0, 0, 2, i === 2 ? gold : blue);
    const t = tag(
      door,
      name,
      () => {
        if (
          stage !== 4 ||
          !b.star ||
          b.ending ||
          (i === 2 && b.rescued.length < 2)
        )
          return;
        if (distance(door) > 2.8)
          return tell("Walk to this doorway to choose.");
        b.ending = title;
        save();
        shot(title, line, door.position, 8, 3);
      },
      0.4,
    );
    return { door, t };
  });
  // At arm’s length the camera can no longer frame an actor's feet.
  // Expose the nearby action independently of screen projection.
  const closeActions = [
    ...banks.map((o) => o.rescue),
    hire,
    ...exits.map((o) => o.t),
  ];
  let nearest;
  const interact = tool("Interact", () => nearest?.fn());
  const follow = tool("Enter the watch", () => {
    if (!b.ending || film || dive) return;
    b.watchOpen = true;
    save();
    start(3);
  });
  // A watch drops from the nursery ceiling once the last door closes.
  const relic = group(rooms[4], 0, 3, -6);
  const faceplate = mesh(
    relic,
    new T.CylinderGeometry(1, 1, 0.18, 40),
    new T.MeshStandardMaterial({
      color: 0x193b41,
      metalness: 0.48,
      roughness: 0.31,
    }),
  );
  faceplate.rotation.x = PI / 2;
  ring(relic, 0, 0, 0.12, 1, gold);
  ring(relic, 0, 0, 0.12, 0.92, gold);
  for (let n = 0; n < 12; n++) {
    const a = (n * PI) / 6;
    box(
      relic,
      gold,
      0.78 * sin(a),
      0.78 * cos(a),
      0.14,
      0.028,
      0.14,
      0.035,
      true,
    ).rotation.z = -a;
  }
  const minute = group(relic);
  box(minute, gold, 0, 0.39, 0.17, 0.044, 0.78, 0.033, true);
  box(relic, blue, -0.19, 0.19, 0.19, 0.06, 0.54, 0.03, true).rotation.z =
    PI / 4;
  mesh(relic, rod, 0xc27836, 0, 1.04, 0, 0.15, 0.14, 0.15);
  for (let n = 0; n < 28; n++)
    ring(relic, 0, 1.2 + n * 0.145, 0, 0.103, gold).rotation.y =
      n % 2 ? 1.2 : 0.1;
  const relicTag = tag(relic, "Enter the watch", () => follow.onclick(), -1.34);
  const rewind = tool("Try another ending", () => {
    if (!b.ending || film) return;
    delete b.ending;
    save();
  });
  const face = () => {
    if (!target || film || dive) return;
    yaw = Math.atan2(p.x - target.position.x, p.z - target.position.z);
    pitch = 0;
  };
  const point = tool("Face trail", face);
  extraKey = (code) => {
    if (code === "KeyF") face();
  };
  $("#keys").textContent =
    "WASD   Move    Drag   Look    Click   Interact    Space   Leave globe    F   Face trail    Q   Brake on ice";
  function mission() {
    target = null;
    if (b.ending)
      return b.ending + ". Grandfather’s watch is ticking. Enter the watch.";
    if (!stage) {
      target = gate(b.rescued.length ? 2 : 1);
      return b.rescued.length
        ? "Enter Glass winter. A second rescue unlocks another ending."
        : "Enter Rain garden. Find the stranded twins.";
    }
    if (stage === 1) {
      const bank = banks.find(
        (o) => o.sign !== b.tide && !b.rescued.includes(o.name),
      );
      if (bank) {
        target = bank.a;
        return "Walk to " + bank.name + " on the dry pier. Click to free them.";
      }
      if (b.rescued.length === 1) {
        target = gate(b.ice === 3 ? 3 : 2);
        return target
          ? "Return and tilt for the other twin, or enter " +
              titles[b.ice === 3 ? 3 : 2] +
              "."
          : "Return to Glass winter. Tilt the garden there for the other twin.";
      }
      target = gate(b.ice === 3 ? 3 : 2);
      return target
        ? "Enter " + titles[b.ice === 3 ? 3 : 2] + "."
        : "Return to the previous globe.";
    }
    if (stage === 2) {
      if (!b.rescued.length)
        return "Rescue a twin in Rain garden before you skate.";
      if (b.ice < 3) {
        target = slalom[b.ice];
        return "Skate through the gold hoop. Hold Q to brake.";
      }
      target = gate(3);
      return target
        ? "Take the ice lens into Ember city."
        : "Return to Ember city with the lens.";
    }
    if (stage === 3) {
      if (b.ice < 3) return "Return to Glass winter for the ice lens.";
      target = b.smith
        ? gate(4)
        : escort && distance(smith) < 7
          ? shelters[0]
          : smith;
      return b.smith
        ? "Enter the Star nursery."
        : escort
          ? "Guide Ivo to the starting circle. Wait for him."
          : "Reach Ivo. Hide in blue circles when the beam passes.";
    }
    if (!b.star) {
      target = star;
      return "Walk into the star to open the doors.";
    }
    return "Approach a door. Click to choose your ending.";
  }
  function move(dt) {
    const input = inputs();
    if (stage === 2) {
      velocity
        .addScaledVector(input, dt * 13)
        .multiplyScalar(exp(-dt * (keys.KeyQ ? 9 : 0.67)))
        .clampLength(0, 10);
      p.addScaledVector(velocity, dt);
      iceWake();
    } else p.addScaledVector(input, dt * (keys.ShiftLeft ? 8 : 5));
    const radius = Math.hypot(p.x, p.z);
    if (radius > 14) {
      p.x *= 14 / radius;
      p.z *= 14 / radius;
      velocity.multiplyScalar(0.55);
    }
    if (stage === 1 && p.x * b.tide > 2) {
      p.x = 2 * b.tide;
      if (safe <= 0) {
        tell("The water is too deep. Return and tilt the garden.");
        safe = 4;
      }
    }
    look(p);
    if (
      stage === 2 &&
      b.rescued.length &&
      b.ice < 3 &&
      distance(slalom[b.ice]) < 1.95
    ) {
      b.ice++;
      save();
      note(20 + b.ice * 3);
      if (b.ice === 3)
        shot(
          "The ice lens",
          "A message appears in the glass. “Ivo here. The light is hunting me. Bring this lens to Ember city.”",
          gate(3)?.position || keeper.position,
          5,
          2,
        );
    }
    if (stage === 4 && !b.star && distance(star) < 2.2) {
      b.star = true;
      save();
      shot(
        "A crack in the sky",
        b.rescued.length === 2
          ? "“Grandfather is outside the glass,” Ada whispers. “We can cut a door. Or leave him there.”"
          : "Break the glass and risk the towns, or take Grandfather’s place. Both twins together might know a third way.",
        star.position,
        6,
        2,
      );
    }
  }
  function patrol(dt) {
    angle += dt * (b.lamp ? 0.58 : 1.18);
    watch.rotation.y = angle;
    const width = b.lamp ? 1.85 : 0.87;
    beam.scale.x = width * 2;
    const covered = (pos) =>
      shelters.some(
        (o) => Math.hypot(o.position.x - pos.x, o.position.z - pos.z) < 2.35,
      );
    const lit = (pos) =>
      !covered(pos) &&
      pos.x * sin(angle) + pos.z * cos(angle) > 0 &&
      abs(pos.x * cos(angle) - pos.z * sin(angle)) < width;
    if (escort) {
      let delta = V(p.x, 0, p.z).sub(smith.position);
      if (delta.length() > 1 && delta.length() < 7) {
        smith.position.addScaledVector(delta.normalize(), dt * 4.1);
        smith.rotation.y = Math.atan2(-delta.x, -delta.z);
      }
      if (
        distance(shelters[0]) < 2.35 &&
        smith.position.distanceTo(shelters[0].position) < 2.35
      ) {
        escort = false;
        b.smith = true;
        save();
        shot(
          "Ivo’s confession",
          "“I forged the locks. Your grandfather paid me in years. I’d give every one back for one night under a real sky.”",
          smith.position.clone().add(V(0, 1.5, 0)),
          6,
          1.5,
        );
        return;
      }
    }
    if (!b.smith && b.ice === 3) {
      alarm = clamp(
        alarm + dt * (lit(p) || (escort && lit(smith.position)) ? 1.2 : -0.75),
      );
      if (alarm >= 1) {
        home();
        veil = 0.85;
        tell("The watch found you. Move after the beam passes.");
      }
    }
  }
  update = (dt) => {
    safe -= dt;
    sky.material.uniforms.high.value.set(hues[stage]);
    sky.material.uniforms.low.value.set(lows[stage]);
    scene.fog.color.set(lows[stage]);
    sky.material.uniforms.night.value = stage === 0 || stage === 4 ? 0.95 : 0.1;
    rooms.forEach((o, i) => (o.visible = i === stage));
    sparks.rotation.y = time * 0.03;
    districts(elapsed);
    archive(dt, stage, dive);
    for (const q of portals) {
      q.a.visible = q.from === stage && !inside(q.to);
      q.tag.enabled = q.a.visible && !dive;
      q.a.position.y = 3 + 0.14 * sin(time);
      q.a.rotation.y = 0.48 * sin(time * 0.45);
      q.a.rotation.z = q.to === 1 ? -0.31 * b.tide : 0.06 * cos(time * 0.52);
    }
    tilt.hidden = !!dive || !gate(1) || inside(1);
    lamp.hidden = !!dive || !gate(3) || inside(3);
    lamp.textContent = b.lamp ? "Dim furnace" : "Light furnace";
    brake.hidden = !!dive || stage !== 2;
    follow.hidden = rewind.hidden = !b.ending || !!dive;
    action(stage && !dive ? "Return to " + titles[b.path.at(-2)] : "", emerge);
    if (!dive) move(dt);
    if (stage === 3 && !dive) patrol(dt);
    if (b.smith) watch.visible = false;
    river.rotation.z = 0.15 * b.tide;
    ripples.forEach((o, i) => {
      o.rotation.z = river.rotation.z;
      o.position.y = -0.09 + 0.04 * sin(time * 3 + i);
    });
    for (const { a, rescue, sign, name, pier } of banks) {
      const free = b.rescued.includes(name);
      if (free && a.parent !== rooms[0]) rooms[0].add(a);
      a.position.set(
        free ? sign * 5 : sign * 9,
        free ? 0 : sign === b.tide ? 1.55 : 0.31,
        free ? 1 : -6,
      );
      pier.position.y = sign === b.tide ? 1.24 : 0;
      rescue.enabled = stage === 1 && !dive && !free;
    }
    slalom.forEach((a, i) => {
      a.visible = i === b.ice;
      a.rotation.z = 0.15 * sin(time);
    });
    if (!escort) smith.position.set(b.smith ? 2 : -8, 0, b.smith ? 7 : -8);
    hire.enabled = !dive && stage === 3 && b.ice === 3 && !b.smith && !escort;
    for (const a of people) {
      if (!a.parent.visible) continue;
      if (a !== smith || !escort)
        a.rotation.y = Math.atan2(a.position.x - p.x, a.position.z - p.z);
      a.tick(time, a === smith && escort && distance(a) > 1 && distance(a) < 7);
      a.wave(time, a !== smith || !escort);
    }
    relic.visible = relicTag.enabled = !!b.ending && stage === 4 && !dive;
    if (relic.visible) {
      relic.rotation.y = Math.atan2(
        p.x - relic.position.x,
        p.z - relic.position.z,
      );
      relic.position.y = 2.52 + 0.17 * cos(1.45 * time);
      minute.rotation.z = (-Math.floor(time * 2) * PI) / 30;
    }
    star.rotation.y = time;
    star.visible = !b.star;
    exits.forEach(({ door, t }, i) => {
      t.enabled = door.visible =
        stage === 4 &&
        !!b.star &&
        !b.ending &&
        (i !== 2 || b.rescued.length === 2);
    });
    nearest = closeActions.find((t) => t.enabled && distance(t.obj) <= 2.7);
    interact.hidden = !nearest;
    if (nearest) interact.textContent = nearest.el.textContent;
    goal(mission());
    point.hidden = !target || !!dive;
    meter(
      titles[stage] +
        "    " +
        (target ? headingTo(target.position) : "") +
        "    " +
        b.rescued.length +
        " of 2 twins",
    );
    info(
      stage === 3 && escort && distance(smith) >= 7
        ? "Go back for Ivo    " + headingTo(smith.position)
        : stage === 3 && alarm > 0 && !b.smith
          ? "Exposure " + Math.round(100 * alarm) + "%"
          : stage === 2
            ? b.ice + " of 3 hoops"
            : stage === 1 || !stage
              ? b.tide > 0
                ? "West bank dry"
                : "East bank dry"
              : b.path.map((i) => titles[i]).join("   "),
    );
    if (dive) {
      dive.t += dt * 0.86;
      const q = dive.q;
      cam.position.lerpVectors(dive.from, q.a.position, smooth(0, 1, dive.t));
      cam.lookAt(q.a.position);
      if (dive.t > 0.76) veil = clamp((dive.t - 0.76) * 5);
      if (dive.t >= 1) {
        b.path.push(q.to);
        home();
        veil = 1;
        note(24);
      }
    }
  };
}

// Second act. The player stands on an actual rotating bridge. Stopping
// the minute hand does not stop the storm sweeping under the dial.
function hourOfGlass(b) {
  const tracks = (b.watches ??= {});
  const w = (tracks[b.ending] ??= { saved: [], falls: 0 });
  const open = b.ending === "Open sky",
    paired = b.ending === "Two way passage";
  const gold = 0xffdf83,
    blue = 0x78ebff,
    brass = 0xab632d,
    dark = 0x18303e;
  setup(open ? 0x5e317e : 0x1e1645, open ? 0xff9859 : 0xbe8787, 0.012);
  sky.material.uniforms.night.value = open ? 0.23 : 0.82;
  const stars = mote(2000);
  const radial = (a, r, y = 0) => V(-sin(a) * r, y, -cos(a) * r);
  const under = group();
  const walls = [],
    lights = [];
  // A brass escapement the size of a city. Each arch carries a smaller dial.
  for (let j = 0; j < 60; j++) {
    const a = (tau * j) / 60,
      pillar = j % 5 === 0;
    const column = (r, y, x, h, z, col, arr = walls) => {
      const v = radial(a, r, y);
      arr.push([v.x, y, v.z, x, h, z, col, 0, a]);
    };
    column(22, -1, 0.3, pillar ? 6 : 1.5, 0.75, pillar ? gold : brass, lights);
    column(20, -5, 2.22, 1, 2, brass);
    column(23, -7, 1.8, 6, 3, dark);
    column(32, -16, 2, 24 + 9 * cos(a * 3), 3, 0x382a44);
    if (pillar) {
      column(25, 1, 1.54, 35, 1.6, dark);
      column(24.1, 6, 0.24, 18, 0.3, gold, lights);
      for (const y of [-3, 12, 15, 16]) column(25, y, 2.2, 0.55, 2.2, brass);
      const d = radial(a + PI / 12, 24, 12);
      ring(under, d.x, d.y, d.z, 5.75, gold).rotation.y = a + PI / 12;
    }
  }
  batch(under, cube, walls);
  batch(under, cube, lights, false, new T.MeshBasicMaterial());
  for (const [r, y] of [
    [20, -4],
    [22, -1],
    [25, 15],
    [25, 16],
    [16, -9],
    [11, -14],
    [6, -19],
  ]) {
    annulus(under, r, y, 0.18, brass);
    ring(under, 0, y + 0.14, 0, r, gold).rotation.x = PI / 2;
  }
  const gears = [6, 11, 16].map((r, i) => {
    const disk = group(under, 0, -19 + i * 5, 0);
    const teeth = [];
    for (let j = 0; j < 12 * (i + 2); j++) {
      const a = (tau * j) / (12 * (i + 2)),
        v = radial(a, r);
      teeth.push([v.x, 0, v.z, 0.68, 1.5, 1.2, brass, 0, a]);
      if (j % (i + 2) === 0)
        teeth.push([v.x / 2, 0, v.z / 2, 0.4, 0.8, r, dark, 0, a]);
    }
    batch(disk, cube, teeth, false);
    return disk;
  });
  const core = group();
  function terrace(g, r) {
    mesh(g, rod, dark, 0, -0.5, 0, r, 1, r);
    mesh(g, rod, brass, 0, -1.1, 0, r * 0.9, 0.25, r * 0.9);
    mesh(g, cone, 0x425464, 0, -4, 0, r * 0.81, 6, r * 0.81).rotation.z = PI;
    annulus(g, r - 0.16, 0.04, 0.079, gold);
    annulus(g, r - 0.42, 0.04, 0.031, blue);
  }
  terrace(core, 3.35);
  const arm = group(),
    sweep = group();
  const width = paired ? 4.8 : 3.6;
  box(arm, dark, 0, -0.32, -8, width, 0.59, 13);
  for (const sign of [-1, 1]) {
    box(arm, brass, sign * width * 0.5, -0.28, -8, 0.19, 0.65, 13);
    box(arm, blue, sign * width * 0.5, 0.05, -8, 0.09, 0.08, 13, true);
  }
  for (let i = 0; i < 22; i++)
    box(arm, 0x9a6b49, 0, -0.025, -3.23 - i * 0.5, width - 0.16, 0.09, 0.46);
  box(sweep, 0xff5632, 0, 0.34, -8, 0.46, 0.52, 9, true);
  box(sweep, 0xffaf53, 0, 0.62, -8, 0.53, 0.06, 9, true);
  for (let i = 0; i < 11; i++)
    mesh(sweep, cone, 0xff4e26, 0, 0.85, -4 - i * 0.8, 0.15, 0.68, 0.15, true);
  const pendulum = group(scene, 0, 21, 0);
  mesh(pendulum, rod, brass, 0, -7, 0, 0.14, 14, 0.14);
  mesh(pendulum, round, gold, 0, -14, 0, 1.25, 1.25, 0.64, true);
  ring(pendulum, 0, -14, 0, 1.6);
  const lines = [
    [
      "Morning",
      "I was the first person he shrank. I asked for a smaller house. He never listened.",
    ],
    [
      "Noon",
      "Each time you opened a globe, we saw daylight for a second. We planted wheat.",
    ],
    [
      "Midnight",
      "He never grew old. He paid the clock with our birthdays. Take his hand. Make him count.",
    ],
  ];
  const islands = lines.map(([name], i) => {
    const a = (i * tau) / 3;
    const base = group();
    base.position.copy(radial(a, 15));
    base.rotation.y = a;
    terrace(base, 3);
    const dial = group(base, 0, 3, -1.8);
    ring(dial, 0, 0, 0, 2.4);
    ring(dial, 0, 0, 0, 2.14, blue);
    for (let j = 0; j < 12; j++) {
      const k = (j * PI) / 6;
      box(
        dial,
        gold,
        1.9 * sin(k),
        1.9 * cos(k),
        0,
        0.1,
        0.45,
        0.12,
        true,
      ).rotation.z = -k;
    }
    for (const sign of [-1, 1]) {
      mesh(base, rod, brass, sign * 2, 2, -1.5, 0.17, 4, 0.17);
      mesh(base, round, gold, sign * 2, 4, -1.5, 0.29, 0.4, 0.29, true);
    }
    const figure = ranger(i === 1);
    const beacon = gem(base, 0, 5.95, -1.8);
    return { base, figure, a, beacon, dial, name };
  });
  let cameraSwing = 0;
  let borrowed = 0,
    used = false,
    angle = 0,
    sweepAngle = PI,
    y = 0,
    vy = 0,
    stopped = true,
    direction = 1,
    carrying = -1,
    grace = 0,
    walk = 0;
  const atHub = () => Math.hypot(p.x, p.z) < 3.35;
  const onIsland = () =>
    islands.findIndex(
      ({ base }) =>
        Math.hypot(p.x - base.position.x, p.z - base.position.z) < 3,
    );
  const next = () => islands.findIndex((_, i) => !w.saved.includes(i));
  const actor = ranger(true);
  const halo = group(scene, 0, 3.5, 2);
  for (let i = 0; i < 5; i++) {
    const hoop = ring(halo, 0, 0, 0, 0.73 + i * 0.11, i % 2 ? blue : gold);
    hoop.rotation.y = (i * PI) / 5;
  }

  const beard = mesh(
    actor.children[0],
    round,
    0xd5d1c2,
    0,
    0.74,
    -0.189,
    0.234,
    0.23,
    0.154,
  );
  actor.position.set(0, 0, 2);
  const end = (w) =>
    w === "restore" ? "The years come home" : "Keeper of hours";
  const destination = () =>
    w.saved.length === 3
      ? actor.position
      : carrying >= 0
        ? core.position
        : islands[next()].base.position;
  function aimNow() {
    const t = destination();
    yaw = Math.atan2(p.x - t.x, p.z - t.z);
    pitch = -0.23;
  }
  function reset() {
    carrying = -1;
    angle = w.dock ?? 0;
    borrowed = 0;
    used = false;
    cameraSwing = 0;
    stopped = true;
    sweepAngle = angle + PI;
    y = vy = 0;
    grace = 0.8;
    p.set(0, 2, 0);
    aimNow();
    look(p);
  }
  reset();
  const change = () => {
    if (film || w.finish) return;
    stopped = !stopped;
    if (stopped) {
      // Mechanical detents catch the bridge just before a landing.
      const snap = (Math.round((angle * 3) / tau) * tau) / 3;
      if (abs(snap - angle) < 0.165) {
        if (!atHub() && onIsland() < 0 && onBeam()) {
          p.applyAxisAngle(V(0, 1, 0), snap - angle);
          yaw += snap - angle;
        }
        angle = snap;
        note(24);
      }
    }
    note(stopped ? 8 : 18);
  };
  const toggle = tool("Move bridge", change);
  const reverse = tool("Reverse", () => {
    direction *= -1;
    stopped = false;
  });
  const face = tool("Face trail", aimNow);
  function jump() {
    if (y <= 0 && !vy) {
      vy = 7.8;
      note(14);
    }
  }
  const hour = tool("Borrow time", () => {
    if (!w.saved.length || used || film) return;
    borrowed = 2.5;
    used = true;
    note(16);
  });
  tool("Back to globes", () => {
    b.watchOpen = false;
    save();
    start(3);
  });
  function resolve(outcome) {
    if (w.finish || w.saved.length !== 3 || !atHub()) return;
    w.finish = outcome;
    save();
    shot(
      end(outcome),
      outcome === "restore"
        ? "He gives back every stolen birthday. His coat slides from his shoulders. There is a little boy inside it."
        : "He takes the night shift. You take the day. For the first time, all five clocks agree.",
      actor.position.clone().add(V(0, 1, 0)),
      7,
      2,
    );
  }
  const restore = tool("Return the years", () => resolve("restore"));
  const keep = tool("Share the watch", () => resolve("keep"));
  $("#chapter").textContent = "The stolen hours";
  $("#keys").textContent =
    "WASD   Walk    Space   Jump    Q   Stop or move bridge    C   Borrow time after a rescue    F   Face destination    Shift   Run";
  extraKey = (code) => {
    if (code === "KeyQ") change();
    if (code === "KeyF") aimNow();
    if (code === "KeyC") hour.onclick();
  };
  journal = () =>
    "<h3>The stolen hours</h3><p>" +
    b.ending +
    ". " +
    (paired
      ? "The twins widened the bridge."
      : open
        ? "The broken glass let the storm in. The red hand turns faster."
        : "Your key slows the red hand.") +
    "</p><p>Walk onto the clock hand. Press Q to turn it, then again to stop at a dial. A passenger joins you at each island. Walk them back to the hub. Jump over the red hand with Space. Falls return you to the hub. Saved passengers stay there. After the first rescue press C once per crossing to let the red hand pass through you for 2.5 seconds.</p>" +
    w.saved
      .map((i) => "<h3>" + lines[i][0] + "</h3><p>" + lines[i][1] + "</p>")
      .join("") +
    (w.finish ? "<h3>" + end(w.finish) + "</h3>" : "");
  const speed = () => (open ? 1.24 : paired ? 1.01 : 0.84);
  function onBeam() {
    const across = p.x * cos(angle) - p.z * sin(angle);
    const along = -p.x * sin(angle) - p.z * cos(angle);
    return abs(across) < width * 0.5 && along >= 1.5 && along <= 14.5;
  }
  function step(dt) {
    const delta = stopped ? 0 : direction * 0.68 * dt;
    if (!atHub() && onIsland() < 0 && onBeam() && y === 0) {
      p.applyAxisAngle(V(0, 1, 0), delta);
      yaw += delta;
    }
    angle += delta;
    sweepAngle -= dt * (speed() + w.saved.length * 0.08);
    grace -= dt;
    borrowed = max(0, borrowed - dt);
    const v = inputs();
    walk = v.length();
    p.addScaledVector(v, dt * (keys.ShiftLeft ? 8 : 5.7));
    vy -= 18 * dt;
    y = max(0, y + dt * vy);
    if (!y) vy = 0;
    p.y = 2 + y;
    const dock = onIsland();
    const along = -p.x * sin(sweepAngle) - p.z * cos(sweepAngle);
    const hit =
      along > 3.5 &&
      along < 12.5 &&
      abs(p.x * cos(sweepAngle) - p.z * sin(sweepAngle)) < 0.49 &&
      y < 0.92 &&
      grace < 0 &&
      !borrowed;
    if (!atHub() && dock < 0 && ((!onBeam() && !y) || hit)) {
      reset();
      w.falls++;
      save();
      veil = 0.9;
      tell(
        hit
          ? "Jump before the red hand reaches you."
          : "Stay between the blue rails. Press Q to stop the bridge.",
      );
    } else if (dock >= 0 && carrying < 0 && !w.saved.includes(dock)) {
      carrying = dock;
      note(20);
      const previous = yaw;
      aimNow();
      cameraSwing = Math.atan2(sin(previous - yaw), cos(previous - yaw));
      tell(lines[dock][0] + " follows. Bring them back to the hub.");
    } else if (atHub() && carrying >= 0) {
      const i = carrying;
      w.saved.push(i);
      w.dock = angle;
      borrowed = 0;
      used = false;
      p.set(0, 2, 0);
      stopped = true;
      vy = y = 0;
      carrying = -1;
      save();
      note(24);
      aimNow();
      shot(
        ...lines[i],
        islands[i].base.position.clone().add(V(0, 2, 0)),
        5,
        1.5,
      );
    }
    look(p);
    cameraSwing *= exp(-dt * 10);
    cam.rotation.y += cameraSwing;
  }
  update = (dt) => {
    if (!w.finish) step(dt);
    else {
      p.addScaledVector(inputs(), dt * 4);
      p.y = 0;
      p.clampLength(0, 3);
      p.y = 2;
      look(p);
    }
    arm.rotation.y = angle;
    sweep.rotation.y = sweepAngle;
    sweep.visible = !borrowed && w.saved.length < 3;
    gears.forEach((g, i) => (g.rotation.y = elapsed * (i % 2 ? -0.08 : 0.1)));
    hour.hidden = !w.saved.length || used || w.saved.length === 3;
    pendulum.rotation.z = 0.52 * sin(elapsed * 1.25);
    stars.rotation.y = elapsed * 0.018;
    halo.visible = w.saved.length === 3;
    halo.rotation.y = elapsed * 0.6;
    halo.rotation.z = elapsed * 0.28;
    if (w.finish) {
      const dawn = w.finish === "restore";
      sky.material.uniforms.night.value = dawn ? 0.03 : 1;
      sky.material.uniforms.high.value.set(dawn ? 0xff9559 : 0x241553);
      sky.material.uniforms.low.value.set(dawn ? 0xffea9b : 0x7652ab);
    }
    actor.rotation.y = Math.atan2(
      actor.position.x - p.x,
      actor.position.z - p.z,
    );
    actor.tick(elapsed, false);
    actor.wave(elapsed, w.saved.length === 3 && !w.finish);
    actor.children[0].rotation.x = 0.13 * sin(elapsed * 1.5);
    beard.visible = w.finish !== "restore";
    actor.scale.setScalar(w.finish === "restore" ? 0.56 : 0.94);
    islands.forEach(({ base, beacon, dial, figure, a }, i) => {
      dial.rotation.z = elapsed * (i + 1) * 0.12;
      const saved = w.saved.includes(i);
      beacon.visible = !saved && i !== carrying;
      const follow = carrying === i;
      if (follow)
        figure.position.copy(p).add(V(1.1 * sin(yaw), 0, 1.1 * cos(yaw)));
      else if (saved) figure.position.copy(radial(a, 2.55));
      else
        figure.position
          .copy(base.position)
          .addScaledVector(radial(a + PI / 2, 1), 0.5 * sin(elapsed));
      figure.position.y = follow ? y : 0;
      figure.children[0].rotation.x = follow
        ? clamp(-vy * 0.045, -0.25, 0.25)
        : 0;
      figure.rotation.y = follow
        ? yaw
        : Math.atan2(figure.position.x - p.x, figure.position.z - p.z);
      figure.tick(elapsed + i, follow ? walk > 0.2 : !saved);
      figure.wave(elapsed + i, !follow && !saved);
    });
    const done = w.saved.length === 3;
    restore.hidden = keep.hidden = !done || !!w.finish;
    toggle.hidden = reverse.hidden = !!w.finish || done;
    toggle.textContent = stopped ? "Move bridge" : "Stop bridge";
    face.hidden = !!w.finish;
    action(done ? "" : "Jump", done ? null : jump);
    goal(
      w.finish
        ? end(w.finish)
        : done
          ? "Grandfather owes them a lifetime. Decide who pays."
          : carrying >= 0
            ? "Return " + lines[carrying][0] + " to the hub. Jump over red."
            : onIsland() < 0 &&
                abs(sin((angle - islands[next()].a) / 2)) < 0.069
              ? "Cross to " + lines[next()][0] + ". Jump over red."
              : "Turn the bridge with Q. Stop beside " + lines[next()][0] + ".",
    );
    meter(w.saved.length + " of 3 aboard    " + headingTo(destination()));
    const redTime =
      ((((sweepAngle - Math.atan2(-p.x, -p.z)) % tau) + tau) % tau) /
      (speed() + w.saved.length * 0.08);
    const warning = !atHub() && onIsland() < 0 && redTime < 0.57;
    info(
      done
        ? ""
        : borrowed
          ? "Borrowed time    " + borrowed.toFixed(1)
          : warning
            ? "Jump now"
            : (stopped ? "Bridge stopped" : "Turning") +
              "    " +
              w.falls +
              " falls",
    );
  };
  if (!w.seen) {
    w.seen = true;
    save();
    shot(
      "The stolen hours",
      "Three children live in Grandfather’s pocket watch. Each one has carried an hour of his life since the fire.",
      islands[0].base.position.clone().add(V(0, 1, 0)),
      6,
      2,
    );
  }
}
