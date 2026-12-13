// The Gravity Choir. Integrate the pilot in Jade-relative coordinates. The
// disabled observatories follow circular orbits under the same gravity law.
function gravityChoir(fleet, planets) {
  const run = (fleet.choir ??= { crew: [], charge: 0, losses: 0, blocks: 0 });
  const center = V(0, 0, -385),
    mu = 9700,
    crust = 34;
  const jade = planets[2];
  jade.position.copy(center);
  jade.scale.setScalar(1.7);
  planets.forEach((a, i) => {
    if (i === 2) return;
    a.position
      .copy(center)
      .add(V(175 * cos(i * 2.4), 75 * sin(i * 2.1) - 27, 170 * sin(i * 2.4)));
    a.scale.setScalar(i === 1 ? 3.7 : 1.4);
  });
  tags.forEach((t) => (t.enabled = false));
  scene.fog.density = 0.0013;
  scene.fog.color.set(0x352559);
  sky.material.uniforms.night.value = 0.95;
  const system = group(scene, 0, 0, center.z);
  const lantern = 0xffbb56,
    ice = 0x63f7ff;
  const rng = seeded(9831);
  // Fragmented equatorial mirror. Blue service windows sweep below the ship.
  const array = group(system),
    metal = [],
    windows = [],
    slats = [];
  array.rotation.z = 0.21;
  for (let j = 0; j < 300; j++) {
    const a = (j * tau) / 300;
    if (sin(8 * a) > 0.78 || rng() < 0.091) continue;
    const x = sin(a),
      z = cos(a);
    metal.push([31 * x, 0, 31 * z, 0.62, 0.58, 2.9, 0x847579, 0, a]);
    windows.push([
      32.47 * x,
      0.06,
      32.47 * z,
      0.54,
      0.2,
      0.08,
      j % 7 ? ice : lantern,
      0,
      a,
    ]);
    if (j % 5 === 0)
      metal.push([30 * x, 0.3, 30 * z, 0.36, 1.7, 0.65, 0xebd6b7, 0, a]);
    for (const k of [-1, 1])
      slats.push([
        31 * x,
        k * 0.37,
        31 * z,
        0.56,
        0.18,
        2.5,
        j % 3 ? 0x274566 : 0xb97744,
        0,
        a,
      ]);
  }
  finishSurface(batch(array, cube, metal, false), "metal");
  batch(array, cube, slats, false);
  batch(array, cube, windows, false, new T.MeshBasicMaterial());
  const shell = new T.ShaderMaterial({
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    side: T.BackSide,
    vertexShader: `varying float edge;void main(){vec4 q=modelViewMatrix*vec4(position,1.);edge=abs(dot(normalize(q.xyz),normalize(normalMatrix*normal)));gl_Position=projectionMatrix*q;}`,
    fragmentShader: `varying float edge;void main(){gl_FragColor=vec4(.11,.68,1.,smoothstep(.02,.36,edge)*.56);}`,
  });
  const air = mesh(system, new T.SphereGeometry(29.5, 64, 36), shell);
  air.castShadow = false;
  const wave = mesh(
    system,
    new T.SphereGeometry(1, 48, 28),
    new T.MeshBasicMaterial({
      color: 0xff6231,
      transparent: true,
      opacity: 0.095,
      depthWrite: false,
      side: T.DoubleSide,
    }),
  );
  wave.castShadow = false;
  const craft = group(system),
    body = group(craft);
  body.rotation.y = PI / 2;
  body.scale.set(0.62, 0.8, 0.53);
  ferryHull(body, 0x12687a);
  const jets = [];
  for (const side of [-1, 1]) {
    mesh(
      craft,
      rod,
      0x9c613b,
      side * 1.31,
      0.06,
      0.1,
      0.21,
      1.48,
      0.21,
    ).rotation.x = PI / 2;
    ring(craft, side * 1.31, 0.06, 0.85, 0.21, ice);
    const flame = mesh(
      craft,
      cone,
      ice,
      side * 1.31,
      0.06,
      1.15,
      0.19,
      0.58,
      0.19,
      true,
    );
    flame.rotation.x = PI / 2;
    jets.push(flame);
  }
  const bubble = mesh(
    craft,
    new T.IcosahedronGeometry(2.7, 1),
    new T.MeshBasicMaterial({
      color: ice,
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    }),
  );
  bubble.castShadow = false;
  const lineGeo = new T.BufferGeometry(),
    samples = new T.BufferAttribute(new Float32Array(3 * 54), 3);
  lineGeo.setAttribute("position", samples);
  const path = new T.Points(
    lineGeo,
    new T.PointsMaterial({
      color: ice,
      size: 0.23,
      transparent: true,
      opacity: 0.84,
      depthWrite: false,
    }),
  );
  path.frustumCulled = false;
  system.add(path);
  const crew = [
    [
      "Pia",
      56,
      0.61,
      0.2,
      "My sister was singing down the pipe. The air ran out before the last verse.",
    ],
    [
      "Jun",
      67,
      -0.81,
      -0.39,
      "You came for us. The council said our stations were empty.",
    ],
    [
      "Mira",
      48,
      1.63,
      0.58,
      "The solar mirror broke into eight pieces. We turned each one into a sail.",
    ],
    [
      "Orin",
      78,
      3.83,
      -0.56,
      "Listen to that low note. It is the hull bending under the tides.",
    ],
    [
      "Reed",
      45,
      2.12,
      0.91,
      "We could tow the towns away, but the forests would stay.",
    ],
    [
      "Vela",
      85,
      5.28,
      -0.76,
      "I found the original survey. The planet can heal if we leave the mirror here.",
    ],
    ["The spindle", 59, PI, 0.14, ""],
  ];
  const nodes = crew.map(([name, r, a, tilt], i) => {
    const g = group(system),
      drum = group(g),
      color = i === 6 ? 0xeb81ff : i % 2 ? 0xff9846 : ice;
    const track = ring(system, 0, 0, 0, r, color);
    track.rotation.x = PI / 2 + tilt;
    track.material = new T.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.15,
      depthWrite: false,
    });
    // Thin orbital traces use a line rather than the default wide ring tube.
    track.geometry.dispose();
    track.geometry = new T.TorusGeometry(r, 0.052, 4, 120);
    const ribs = [],
      lamps = [];
    for (let j = 0; j < 18; j++) {
      const b = (j * tau) / 18;
      ribs.push([
        1.43 * sin(b),
        1.43 * cos(b),
        0,
        0.39,
        0.24,
        1.4,
        0x9b776a,
        0,
        0,
        -b,
      ]);
      lamps.push([
        1.59 * sin(b),
        1.59 * cos(b),
        0.67,
        0.32,
        0.12,
        0.13,
        color,
        0,
        0,
        -b,
      ]);
    }
    batch(drum, cube, ribs, false);
    batch(drum, cube, lamps, false, new T.MeshBasicMaterial());
    mesh(g, round, 0xe0dace, 0, 0, 0, 1.2, 1.22, 1.9);
    for (const side of [-1, 1]) {
      box(g, 0xeeecca, side * 2.65, 0, 0, 3, 0.21, 0.21);
      for (let j = 0; j < 3; j++)
        box(g, 0x235379, side * (2.3 + j * 0.79), 0, 0, 0.72, 2.15, 0.1);
    }
    const beacon = ring(g, 0, 0, 0, 5, color);
    const latch = group(beacon);
    mesh(latch, round, lantern, 0, 5, 0, 0.47, 0.47, 0.47, true);
    const notch = mesh(beacon, cone, ice, 0, 5.82, 0, 0.52, 0.9, 0.52, true);
    notch.rotation.z = PI;
    const marker = tag(g, name, () => aim(i), 3, 230);
    const omega = sqrt(mu / (r * r * r));
    const point = V(),
      speed = V();
    function sample(t) {
      const theta = a + omega * t;
      point.set(
        r * sin(theta),
        -r * cos(theta) * sin(tilt),
        r * cos(theta) * cos(tilt),
      );
      speed.set(
        r * omega * cos(theta),
        r * omega * sin(theta) * sin(tilt),
        -r * omega * sin(theta) * cos(tilt),
      );
      g.position.copy(point);
      drum.rotation.z = t * 0.71;
      g.rotation.y = theta;
    }
    return { g, track, beacon, latch, notch, marker, sample, point, speed };
  });
  let target = 0,
    clock = 0,
    cool = 0,
    shield = 0,
    integrity = 3,
    thrust = false,
    auto = true,
    cycle = 0,
    reserved = false;
  const pos = V(),
    vel = V(),
    vector = V(),
    steering = V(),
    lead = V(),
    tmp = V();
  const voting = () => run.crew.length === 6 && !run.course;
  const complete = () => !!run.result;
  const open = (i) =>
    i < 6 &&
    i < 2 + 2 * Math.floor(run.crew.length / 2) &&
    !run.crew.includes(i);
  const phase = () => Math.floor(run.crew.length / 2);
  function aim(i) {
    if (i !== 6 && !open(i)) return;
    target = i;
    auto = true;
    pendingX = pendingY = 0;
  }
  function next() {
    const index = crew.findIndex((q, i) => open(i));
    aim(index < 0 ? 6 : index);
  }
  function respawn() {
    pos.set(0, 4, 63);
    vel.set(sqrt(mu / 63), 0, 0);
    cool = shield = cycle = 0;
    integrity = 3;
    reserved = false;
    next();
    run.charge = 0;
  }
  respawn();
  function saveProgress() {
    save();
    note(19);
    note(26);
  }
  function hurt(reason) {
    if (shield > 0) return;
    if (--integrity <= 0 || pos.length() > 163) {
      run.losses++;
      respawn();
      save();
      tell("Orbit restored. Your crew is safe.");
    } else {
      shield = 0.92;
      tell(reason);
    }
  }
  const shieldBtn = tool("Shield", () => {
    if (cool > 0 || voting() || complete()) return;
    shield = run.crew[0] === 1 ? 3.2 : 2.6;
    cool = 6;
    note(9);
  });
  const trackBtn = tool("Free flight", () => {
    auto = !auto;
    pendingX = pendingY = 0;
  });
  const swap = tool("Other signal", () => {
    if (open(target ^ 1)) aim(target ^ 1);
  });
  const recall = tool("Reset orbit", respawn);
  const exit = tool("Return to fleet", () => requestFrontier(false));
  const caravan = tool("Save the fleet", () => vote("Caravan"));
  const replay = tool("Fly again", () => {
    delete fleet.choir;
    requestFrontier(true);
  });
  extraKey = (key) => {
    if (key === "KeyQ") shieldBtn.onclick();
    if (key === "KeyF") trackBtn.onclick();
    if (key === "KeyC") swap.onclick();
  };
  function vote(choice) {
    if (!voting()) return;
    run.course = choice;
    next();
    saveProgress();
    shot(
      choice === "Jade" ? "Keep the mirror" : "Launch the caravan",
      choice === "Jade"
        ? "Reach the spindle. Hold its orbit to restart the rain. The workshops will repair your ships."
        : "Reach the spindle. Hold formation to unfurl the sails. The convoy will pay a share of every delivery.",
      nodes[6].g.getWorldPosition(V()),
      6,
      8,
    );
  }
  const distance = () => pos.distanceTo(nodes[target].point);
  const drift = () => vel.distanceTo(nodes[target].speed);
  const ready = () => distance() <= 7.4 && drift() <= 5;
  const locked = () => cos(clock * 2.45 + target) > 0.72;
  const challenge = () =>
    phase() === 1 && !locked()
      ? "Wait for alignment"
      : phase() === 2 && !shield
        ? "Shield required"
        : "";
  const hint = () =>
    phase() === 1
      ? "Catch the gold latch at the blue arrow. Press Space."
      : phase() === 2 && !shield
        ? "Raise the shield with Q before extracting the crew."
        : "Press Space to bring " + crew[target][0] + " aboard.";
  function actOnSignal() {
    if (complete()) return requestFrontier(false);
    if (voting()) return vote("Jade");
    if (!ready()) {
      auto = true;
      return tell("Hold W to intercept. Match speed inside the ring.");
    }
    if (challenge()) return tell(hint());
    if (target === 6) {
      if (run.charge < 1)
        return tell("Stay in formation while the mirror wakes.");
      run.result = run.course;
      fleet.choirGift = run.result;
      saveProgress();
      shot(
        "A voice for every light",
        run.result === "Jade"
          ? "For the first time in forty years, rain hits the windows on Jade. Your ships recover 20 extra hull at every dock."
          : "The stars begin to move. Each town has its own sail. The convoy pays 12 extra credits on every delivery.",
        center,
        7,
        8,
      );
      return;
    }
    const i = target;
    run.crew.push(i);
    saveProgress();
    next();
    shot(crew[i][0], crew[i][4], nodes[i].g.getWorldPosition(V()), 4.7, 5);
  }
  // Velocity Verlet keeps the unpowered orbit stable across frame rates.
  function gravity(at, out) {
    const r = max(30, at.length());
    return out.copy(at).multiplyScalar(-mu / (r * r * r));
  }
  function integrate(at, speed, h, engine) {
    speed.addScaledVector(gravity(at, tmp), h * 0.5);
    if (engine) speed.addScaledVector(engine, h);
    at.addScaledVector(speed, h);
    speed.addScaledVector(gravity(at, tmp), h * 0.5);
  }
  const pulseTime = () => 14 - phase();
  function step(h) {
    const q = nodes[target];
    clock += h;
    cycle += h;
    for (const n of nodes) n.sample(clock);
    cool = max(0, cool - h);
    shield = max(0, shield - h);
    const forward =
      Number(!!(keys.KeyW || keys.ArrowUp)) -
      Number(!!(keys.KeyS || keys.ArrowDown)) -
      joy[1];
    const right =
      Number(!!(keys.KeyD || keys.ArrowRight)) -
      Number(!!(keys.KeyA || keys.ArrowLeft)) +
      joy[0];
    thrust = forward > 0.08;
    const response = run.crew[0] === 0 ? 29 : 26;
    steering.set(0, 0, 0);
    if (auto && thrust) {
      // A tangential detour avoids aiming through Jade. The pilot can
      // disengage at any point and coast along the plotted ballistic arc.
      // Match the transfer port five metres behind the instrument.
      lead
        .subVectors(q.point, pos)
        .addScaledVector(q.speed, -5 / q.speed.length());
      const u = clamp(-pos.dot(lead) / max(0.01, lead.lengthSq()));
      if (tmp.copy(pos).addScaledVector(lead, u).length() < 39) {
        const radial = vector.copy(pos).normalize();
        lead.addScaledVector(radial, -radial.dot(lead));
        if (lead.length() < 1) lead.crossVectors(V(0, 1, 0), radial);
        lead
          .normalize()
          .multiplyScalar(19)
          .addScaledVector(radial, clamp(53 - pos.length(), -10, 11));
      } else lead.multiplyScalar(1.8).clampLength(0, 21).add(q.speed);
      steering
        .subVectors(lead, vel)
        .multiplyScalar(3.5)
        .sub(gravity(pos, tmp))
        .clampLength(0, response);
    } else if (forward < -0.08)
      steering.copy(vel).multiplyScalar(-3).clampLength(0, response);
    else if (thrust)
      steering
        .set(-sin(yaw) * cos(pitch), sin(pitch), -cos(yaw) * cos(pitch))
        .multiplyScalar(response * forward);
    steering.addScaledVector(
      vector.set(cos(yaw), 0, -sin(yaw)),
      right * response,
    );
    integrate(pos, vel, h, steering.clampLength(0, response));
    if (pos.length() < crust) {
      const normal = vector.copy(pos).normalize();
      pos.copy(normal).multiplyScalar(crust + 0.05);
      vel.addScaledVector(normal, -1.65 * min(0, vel.dot(normal)));
      hurt("Mirror strike. Climb away from Jade.");
    }
    if (pos.length() > 163) {
      respawn();
      tell("Outside the array. Orbit restored.");
    }
    if (cycle >= pulseTime()) {
      if (!reserved) {
        if (shield > 0) {
          run.blocks++;
          note(23);
        } else hurt("Solar surge. Use Q before the next flash.");
        reserved = true;
      }
      if (cycle > pulseTime() + 1.1) {
        cycle = 0;
        reserved = false;
      }
    }
    if (target === 6)
      run.charge = clamp(run.charge + h * (ready() ? 0.22 : -0.13));
  }
  const forecast = V(),
    future = V();
  function frame(dt) {
    if (!complete() && !voting()) {
      const count = max(1, Math.ceil(dt * 90));
      for (let k = 0; k < count; k++) step(dt / count);
    } else for (const n of nodes) n.sample(clock);
    const q = nodes[target];
    if (auto) {
      const d = vector.subVectors(q.point, pos);
      if (d.length() < 2) d.copy(q.speed);
      const turn = Math.atan2(-d.x, -d.z) - yaw;
      const k = dt ? 1 - exp(-dt * 5.5) : 1;
      yaw += Math.atan2(sin(turn), cos(turn)) * k;
      pitch = mix(pitch, Math.atan2(d.y, Math.hypot(d.x, d.z)), k);
    }
    p.copy(center).add(pos);
    craft.position.copy(pos);
    craft.rotation.set(
      pitch,
      yaw,
      (-0.15 * steering.dot(vector.set(cos(yaw), 0, -sin(yaw)))) / 26,
      "YXZ",
    );
    bubble.visible = shield > 0;
    for (const jet of jets) {
      jet.scale.y = (thrust ? 1.6 : 0.43) + 0.1 * sin(time * 53);
      jet.position.z = 0.85 + jet.scale.y / 2;
    }
    array.rotation.y = 0.024 * clock;
    jade.rotation.y = 0.014 * clock;
    forecast.copy(pos);
    future.copy(vel);
    for (let k = 0; k < samples.count; k++) {
      integrate(forecast, future, 0.095);
      samples.setXYZ(k, forecast.x, forecast.y, forecast.z);
    }
    samples.needsUpdate = true;
    const danger = pulseTime() - cycle;
    wave.visible = danger < 2 && !complete() && !voting();
    wave.scale.setScalar(34 + max(0, 2 - danger) * 19);
    for (const [i, n] of nodes.entries()) {
      n.g.visible =
        n.track.visible =
        n.marker.enabled =
          !complete() && (open(i) || (i === 6 && target === 6));
      n.beacon.visible = i === target;
      n.latch.visible = n.notch.visible = phase() === 1;
      n.latch.rotation.z = clock * 2.45 + target;
      n.beacon.material.color.set(
        phase() === 1 && locked()
          ? 0x81ff9b
          : phase() === 2 && !shield
            ? 0xff6040
            : i === 6
              ? 0xeb81ff
              : i % 2
                ? lantern
                : ice,
      );
      n.beacon.quaternion
        .copy(n.g.quaternion)
        .invert()
        .multiply(cam.quaternion);
      n.marker.el.textContent =
        crew[i][0] +
        (i === target ? "    " + Math.round(distance()) + " m" : "");
    }
    const dir = vector.set(
      -sin(yaw) * cos(pitch),
      sin(pitch),
      -cos(yaw) * cos(pitch),
    );
    cam.position
      .copy(p)
      .addScaledVector(dir, -9)
      .addScaledVector(
        tmp.set(-sin(yaw) * sin(pitch), -cos(pitch), -cos(yaw) * sin(pitch)),
        -2.9,
      );
    cam.up.set(0, 1, 0);
    cam.lookAt(tmp.copy(p).addScaledVector(dir, 9));
    scene.userData.airborne = true;
    caravan.hidden = !voting();
    replay.hidden = !complete();
    exit.hidden = complete();
    trackBtn.hidden = shieldBtn.hidden = recall.hidden = voting() || complete();
    swap.hidden = trackBtn.hidden || !open(target ^ 1);
    trackBtn.textContent = auto ? "Free flight" : "Guide me";
    shieldBtn.textContent = shield
      ? "Shield active"
      : cool
        ? "Shield in " + Math.ceil(cool) + " s"
        : "Shield";
    const label = complete()
      ? "Return to fleet"
      : voting()
        ? "Save Jade"
        : ready()
          ? target === 6
            ? run.charge >= 1
              ? "Transmit"
              : "Synchronizing"
            : challenge() || "Rescue " + crew[target][0]
          : "Lock signal";
    action(label, actOnSignal);
    goal(
      complete()
        ? run.result === "Jade"
          ? "Jade is healing. Repairs improved."
          : "The convoy is free. Delivery income increased."
        : voting()
          ? "The array can shelter Jade or launch the fleet. Who gets the sun?"
          : danger < 2 && !shield
            ? "Solar surge. Press Q to raise the shield."
            : target === 6
              ? "Match the spindle for five seconds. Transmit with Space."
              : ready()
                ? hint()
                : auto
                  ? "Hold W to intercept " +
                    crew[target][0] +
                    ". Use Q before a surge."
                  : "Drag to steer. W thrusts. S brakes. F restores guidance.",
    );
    meter(
      "Crew " +
        run.crew.length +
        " of 6    Hull " +
        integrity +
        " of 3" +
        (target === 6 ? "    Sync " + Math.round(run.charge * 100) + "%" : ""),
    );
    info(
      complete() || voting()
        ? ""
        : headingTo(q.point.clone().add(center)) +
            "    Drift " +
            drift().toFixed(1) +
            " m/s    Surge " +
            max(0, danger).toFixed(1) +
            " s",
    );
  }
  $("#chapter").textContent = "The Gravity Choir";
  $("#keys").textContent =
    "W    Thrust    S    Brake    A and D    Strafe    F    Toggle intercept    Q    Shield    C    Other signal    Space    Rescue";
  journal = () =>
    "<h3>The Gravity Choir</h3><p>Six voices remain on the silent side of Jade. Each pair travels on a different orbit. Choose who comes aboard first. Pia tunes your engines. Jun extends your shield. The second pair has a rotating seal. Catch the gold latch under the blue arrow. The last two labs leak plasma. Raise your shield before bringing the crew aboard.</p><p>Hold W with guidance to match an orbit. Press Space within 7 metres at less than 5 metres per second relative speed. In free flight, drag to turn. The dotted line predicts your next five seconds without thrust. Use Q just before a solar surge. Reset orbit keeps everyone aboard.</p><p>" +
    run.crew.map((i) => crew[i][0]).join(", ") +
    "</p><p>Shields held    " +
    run.blocks +
    "    Ships lost    " +
    run.losses +
    "</p>";
  frame(0);
  shot(
    "The Gravity Choir",
    complete()
      ? "The relay still plays six voices."
      : "Mara hears six people counting down on the weather channel. The mirrors over Jade are coming apart. Match each orbit before the next surge.",
    center,
    7,
    7,
  );
  film.rail = [
    center.clone().add(V(-74, 35, 88)),
    center.clone().add(V(34, 22, 54)),
    center.clone(),
  ];
  return frame;
}
