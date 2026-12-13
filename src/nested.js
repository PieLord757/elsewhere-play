// The Escape Artist. Each globe is the same place from every approach.
// Tipping the glass changes the physical rules in that world.
function nestedWorlds() {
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
    if (b.ending) return b.ending + ". Explore freely or try another ending.";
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
    rewind.hidden = !b.ending || !!dive;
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
