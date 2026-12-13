// The procession moves with the migrating lamps, even during close-ups.
// One instanced draw animates all the ribbed paper shells and candlelight.
function nameProcession() {
  const random = seeded(43285),
    n = isSoftware ? 240 : 780;
  const geom = new T.CylinderGeometry(0.36, 0.27, 0.94, 8, 3, true);
  const phase = { value: 0 },
    release = { value: 0 };
  const lights = new T.InstancedMesh(
    geom,
    new T.ShaderMaterial({
      uniforms: { phase, release },
      side: T.DoubleSide,
      vertexShader: `
    uniform float phase,release;
    varying vec2 st;varying float seed;
    void main(){
      seed=instanceMatrix[3].x;st=uv;
      vec3 p=(instanceMatrix * vec4(position,1.)).xyz;
      p.x+=sin(phase*.51+seed)*1.5;
      p.z+=cos(phase*.27+seed)*2.;
      p.y+=sin(phase*.8+seed)+release*(7.+mod(seed,43.));
      gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
    }`,
      fragmentShader: `
    uniform float phase;
    varying vec2 st;varying float seed;
    void main(){
      float ribs=smoothstep(.02,.08,abs(fract(st.x*8.)-.5));
      float f=.86+.14*sin(phase*6.+seed);
      vec3 c=mix(vec3(.94,.125,.03),vec3(1.,.86,.37),max(0.,1.-abs(st.y-.34)*2.1)*f);
      if(mod(seed,7.)<1.)c=c.bgr;
      c*=mix(.56,1.,ribs)*smoothstep(0.,.065,min(st.y,1.-st.y));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`,
    }),
    n,
  );
  const m = new T.Object3D();
  for (let i = 0; i < n; i++) {
    const a = random(tau),
      r = 27 + random(198);
    m.position.set(
      sin(a) * r,
      21 + random(30) + sin(a * 4 + r * 0.03) * 13,
      cos(a) * r - 25,
    );
    m.scale.setScalar(0.57 + random(1.15));
    m.rotation.set(0.11 * sin(a), a, 0.21 * cos(a));
    m.updateMatrix();
    lights.setMatrixAt(i, m.matrix);
  }
  lights.frustumCulled = false;
  scene.add(lights);
  return (clock, rise) => {
    phase.value = clock;
    release.value = rise;
    lights.rotation.y = clock * 0.018;
  };
}

// A large moth carries a wax seal. Each pair of wings flexes about its
// own hinge. The markings follow the venation, independent of view angle.
function letterMoth(tint) {
  const root = group(),
    hinges = [];
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    transparent: true,
    depthWrite: false,
    uniforms: { hue: { value: C(tint) } },
    vertexShader: `varying vec2 st;
    void main(){st=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader: `varying vec2 st;uniform vec3 hue;
    void main(){
      float v=st.y+.18*st.x*st.x;
      float vein=smoothstep(.425,.49,abs(fract(10.*v)-.5));
      float edge=smoothstep(.91,.98,st.x)+smoothstep(.4,.49,abs(st.y-.5));
      float d=length((st-vec2(.69,.59))*vec2(1.,.69));
      vec3 c=mix(hue*.32,hue,st.x)+vec3(.65,.47,.19)*vein;
      c=mix(c,vec3(.08,.04,.19),1.-smoothstep(.08,.09,d));
      c+=vec3(.97,.84,.5)*(1.-smoothstep(.008,.019,abs(d-.065)));
      gl_FragColor=vec4(c+edge*.49,.92);
      #include <colorspace_fragment>
    }`,
  });
  for (const s of [-1, 1])
    for (const back of [false, true]) {
      const wing = group(root, s * 0.26, 0, back ? 0.3 : -0.44);
      const geo = new T.PlaneGeometry(1, 1, 20, 24),
        verts = geo.attributes.position,
        uv = geo.attributes.uv;
      for (let i = 0; i < verts.count; i++) {
        const u = uv.getX(i),
          v = uv.getY(i),
          w = 0.11 + 0.89 * Math.pow(sin(u * PI), 0.57);
        verts.setXYZ(
          i,
          s * u * (back ? 3.1 : 5.6),
          0.4 * sin(u * PI) + v * 0.23,
          (back ? 2.5 : -2.4) * u + (v - 0.5) * w * (back ? 3.5 : 4.6),
        );
      }
      wing.add(new T.Mesh(geo, material));
      hinges.push({ wing, s, back });
    }
  mesh(root, round, 0x261832, 0, 0, 0, 0.43, 0.54, 2.03);
  mesh(root, round, tint, 0, 0, -1.55, 0.54, 0.45, 0.6, true);
  for (const s of [-1, 1])
    mesh(
      root,
      rod,
      0xffd687,
      s * 0.36,
      0.4,
      -2,
      0.041,
      1.63,
      0.041,
      true,
    ).rotation.set(-1, 0, -s * 0.46);
  return {
    root,
    flap(t) {
      for (const { s, wing, back } of hinges)
        wing.rotation.z = s * (0.21 + 0.53 * sin(t * 4.4 + (back ? 0.55 : 0)));
      root.rotation.x = 0.12 * sin(4.4 * t);
    },
  };
}

function seaOfNames(pos, brother, face) {
  const state = (book.letters ??= { answers: [], stage: "follow", breaks: 0 });
  const letters = [
    [
      1,
      "Neri",
      0xffb755,
      [-105, 42, -26],
      "I picked your mother's pears the morning she died. I told you the storm took them. I was feeding the ferry children.",
      "She'd have packed them lunches. Come help me plant a second tree.",
      "Then I'll leave a basket at the gate in case someone comes hungry.",
    ],
    [
      3,
      "Ona",
      0x7ef4fd,
      [-39, 56, 128],
      "You asked who kept your scarf. I did. I was afraid I'd forget what home smelled like.",
      "Let him keep it. I'll stitch his name into the next one.",
      "I can't keep waiting by the window. I'll light it and go to bed.",
    ],
    [
      4,
      "Tavi",
      0xff89c1,
      [146, 68, -97],
      "When you saw me turn the ferry back, I was scared. I didn't want my sister to be the last one left on the dock.",
      "I thought he was fearless. That's a lonely thing to make someone be.",
      "I won't tell the story again. Some things belong to the two of you.",
    ],
  ];
  const launch = V(-106, 42, 4),
    gate = pos(5),
    point = V();
  const hosts = letters.map(([island], i) => {
    const host = riverPilot(i);
    host.position.copy(pos(island));
    return host;
  });
  const moths = letters.map((row) => letterMoth(row[2])),
    procession = nameProcession();
  const seal = gem(scene, 0, 0, 0, 0xffe9b0),
    flash = ring(scene, 0, 0, 0, 6, 0xff5141);
  flash.rotation.x = PI / 2;
  const shield = mesh(
    scene,
    round,
    new T.MeshBasicMaterial({
      color: 0x70fff0,
      transparent: true,
      opacity: 0.16,
      depthWrite: false,
      wireframe: true,
    }),
    0,
    0,
    0,
    3,
    3,
    3,
  );
  const thread = new T.BufferGeometry().setFromPoints(seq(25, () => V()));
  const strand = new T.Line(
    thread,
    new T.LineBasicMaterial({ color: 0xffe4a0 }),
  );
  strand.frustumCulled = false;
  scene.add(strand);
  let openWings = true,
    t = 0,
    charge = 0,
    guard = 0,
    cool = 0,
    ready = false,
    canRead = false,
    scare = 0,
    burst = 0,
    arrived = 0;
  const index = () => state.answers.length;
  const open = () => state.answers.reduce((n, a) => n + Number(a), 0);
  // Old saves retain their ending. Players at the gate can still take the flight.
  const calls = ["Moor", "Tide", "Star"],
    pitches = [9, 16, 21];
  const bays = [V(32, 69, 95), V(-172, 61, -86), V(159, 75, -104)];
  const winds = [
    V(102, 54, 50),
    V(-81, 69, 12),
    V(-119, 60, -151),
    V(13, 52, -194),
  ];
  const voyage = (state.voyage ??= { chords: [], misses: 0, pace: 0 });
  const inSong = () => state.stage === "sound" || state.stage === "echo";
  const racing = () => state.stage === "race";
  const lost = () => state.stage === "weather";
  const newAct = () => inSong() || racing() || lost();
  const nextCall = () => voyage.next ?? 0;
  const phrase = () => {
    const k = nextCall();
    const notes = [
      [0, 2, 1],
      [1, 0, 1, 2],
      [2, 1, 0, 2, 0],
    ][k];
    return state.answers[k] ? notes : notes.slice().reverse();
  };
  const whaler = soundingWhale();
  const beacons = bays.map((v, i) => {
    const node = group(scene, v.x, v.y, v.z);
    for (let j = 0; j < 3; j++)
      ring(node, 0, 0, 0, 7 + j * 0.48, letters[i][2]).rotation.y =
        (j * PI) / 3;
    gem(node, 0, 0, 0, letters[i][2]).scale.setScalar(3);
    return node;
  });
  const sails = winds.map((v, i) => {
    const node = group(scene, v.x, v.y, v.z);
    ring(node, 0, 0, 0, 14, 0x96ffe4);
    ring(node, 0, 0, 0, 14.4, 0xffbf73);
    const sparks = [];
    for (let j = 0; j < 76; j++) {
      const a = (j / 76) * tau;
      sparks.push([
        14 * sin(a),
        14 * cos(a),
        0,
        0.16,
        0.16,
        j % 4 === 0 ? 4 : 0.6,
        0xffefaa,
      ]);
    }
    batch(node, ball, sparks, false, new T.MeshBasicMaterial());
    return node;
  });
  let singTime = 0,
    heard = -1,
    sung = 0,
    errors = 0;
  let seconds = 0;
  const limit = () => 32 + open() * 2 + min(30, voyage.misses * 6);
  function wind(i) {
    const v = winds[i];
    return V(v.x + 8 * sin(t * 0.67 + i), v.y + 6 * cos(t * 0.8 + i), v.z);
  }
  function beginSong() {
    state.stage = "sound";
    state.voyage.next = 0;
    aim();
    face(point);
    saveHere();
  }
  function cycle() {
    if (state.stage !== "sound" || film) return;
    do voyage.next = (nextCall() + 1) % 3;
    while (voyage.chords.includes(nextCall()));
    aim();
    face(point);
    saveHere();
  }
  function demo() {
    singTime = 0;
    heard = -1;
    sung = 0;
  }
  function launchRace() {
    if (film) return;
    state.stage = "race";
    seconds = limit();
    aim();
    face(point);
    saveHere();
  }
  function echo(i) {
    if (state.stage !== "echo" || film || heard < phrase().length) return;
    const song = phrase();
    if (i !== song[sung]) {
      note(0, 1);
      errors++;
      demo();
      tell("She calls again. Listen for the order of her notes.");
      return;
    }
    note(pitches[i], 1.2);
    sung++;
    if (sung < song.length) return;
    const k = nextCall();
    voyage.chords.push(k);
    demo();
    errors = 0;
    if (voyage.chords.length < 3) {
      state.stage = "sound";
      cycle();
    } else {
      voyage.start = p.toArray();
      launchRace();
    }
    shot(
      "The " + calls[k] + " bell",
      [
        "The whales carried the lighthouse bells when the sea swallowed the tower.",
        "That answering voice isn't thunder. It's her calf.",
        "Her calf is lost in the storm. Fly through the four moving rings to lead her home. Hold Shift to dash.",
      ][voyage.chords.length - 1],
      bays[k].clone().add(V(0, 12, -33)),
      7,
      52,
    );
  }
  function retry() {
    if (!lost() || film) return;
    p.fromArray(voyage.start);
    voyage.pace = 0;
    launchRace();
  }
  const tones = calls.map((name, i) =>
    tool(i + 1 + "  " + name, () => echo(i)),
  );
  const replay = tool("Hear again", demo),
    nextBell = tool("Next bell", cycle);
  const oldSave = tool("The last sounding", beginSong);
  function displayAct() {
    oldSave.hidden = state.stage !== "home" || voyage.finished;
    replay.hidden = state.stage !== "echo";
    nextBell.hidden = state.stage !== "sound" || voyage.chords.length >= 2;
    tones.forEach((b) => (b.hidden = state.stage !== "echo"));
  }
  function soundTick(dt, ride, fly, change) {
    read.hidden =
      keep.hidden =
      watch.hidden =
      post.hidden =
      shelter.hidden =
        true;

    flash.visible = shield.visible = strand.visible = false;
    leave.hidden = false;
    seal.visible = state.stage === "sound";
    seal.position.copy(point).y += 9;
    seal.rotation.y = t;
    const singing = state.stage === "echo";
    if (singing) {
      const v = bays[nextCall()];
      point.set(v.x, v.y + 12, v.z - 33);
      face(point);
    }
    const d = p.distanceTo(point);
    if (singing) {
      const song = phrase();
      singTime += dt;
      if (heard < song.length && singTime > 0.45 + (heard + 1) * 0.87) {
        heard++;
        if (heard < song.length) note(pitches[song[heard]], 1.2);
      }
      const listening = heard < song.length;
      goal(
        listening
          ? "Listen to the " + calls[nextCall()] + " bell."
          : "Repeat her call with 1, 2 and 3.",
      );
      info(
        listening
          ? heard < 0
            ? "Listen"
            : song[heard] + 1 + "    " + calls[song[heard]]
          : errors >= 2
            ? "Her song    " + song.map((n) => n + 1).join("    ")
            : "Your turn",
      );
      meter(song.map((n, i) => (i < sung ? calls[n] : "◇")).join("    "));
      action("Hear again", demo);
    } else if (lost()) {
      goal("The storm closed in. The whale will wait for you.");
      info("Your next flight has " + limit() + " seconds.");
      action("Retry flight", retry);
      meter("");
    } else {
      action(ride ? "Jump off" : fly ? "Fold wings" : "Spread wings", change);
      goal(
        racing()
          ? "Lead the whale through the moving rings."
          : "Fly to the " + calls[nextCall()] + " bell to learn her song.",
      );
      info(headingTo(point) + "    F to steer    Shift to dash");
      meter(
        racing()
          ? voyage.pace + " of 4 rings    " + Math.ceil(seconds) + " seconds"
          : voyage.chords.length + " of 3 bells",
      );
      if (!film && dt > 0) {
        if (racing()) {
          seconds -= dt;
          if (seconds <= 0) {
            voyage.misses++;
            state.stage = "weather";
            saveHere();
          } else if (fly && !ride && d < 14) {
            voyage.pace++;
            note(12 + voyage.pace * 4);
            if (voyage.pace === 4) {
              state.stage = state.bond ? "home" : "follow";
              voyage.finished = true;
              aim();
              face(point);
              saveHere();
              shot(
                "Two voices",
                "The calf slips under her fin. Ivo answers them from the gate with the bell from our old front door.",
                gate,
                7,
                32,
              );
            } else {
              aim();
              face(point);
              saveHere();
            }
          }
        } else if (d < 12 && fly && !ride) {
          state.stage = "echo";
          demo();
          saveHere();
        }
      }
    }
    displayAct();
    return point;
  }
  const speaking = () =>
    state.stage === "answer" ||
    state.stage === "brother" ||
    state.stage === "echo" ||
    lost();
  const row = () => letters[index()];
  const target = (i, time) => {
    const [x, y, z] = letters[i][3],
      a = (0.34 + 0.061 * i) * time;
    return V(x + 25 * sin(a), y + (4 + i) * cos(a * 1.5), z + 19 * sin(2 * a));
  };
  function aim() {
    if (inSong()) point.copy(bays[nextCall()]);
    else if (racing()) point.copy(wind(voyage.pace));
    else if (!row()) point.copy(gate).y += 3;
    else if (state.stage === "follow") point.copy(target(index(), t));
    else point.copy(hosts[index()].position).y += 3;
  }
  if (racing()) seconds = voyage.remaining ?? limit();
  if (state.anchor) p.fromArray(state.anchor);
  else p.copy(launch);
  aim();
  face(point);
  function reset() {
    charge = guard = cool = ready = scare = 0;
    burst = 0;
    state.stage = "follow";
    aim();
    face(point);
  }
  function saveHere() {
    voyage.remaining = seconds;
    state.anchor = [p.x, p.y, p.z];
    save();
  }
  function defend() {
    if (film || cool > 0 || !row() || speaking()) return;
    if (!ready) {
      tell("Wait for the red wave to close in.");
      return;
    }
    guard = 1.4;
    cool = 2.2;
    note(29);
  }
  function answer(read) {
    if (state.stage !== "answer" || film) return;
    const r = row();
    state.answers.push(read);
    reset();
    if (!row()) beginSong();
    saveHere();
    shot(
      r[1],
      r[read ? 5 : 6] +
        (!row()
          ? " Listen. A mother whale just called for her calf. Can you answer her bells?"
          : ""),
      hosts[index() - 1].position.clone().add(V(0, 1, 0)),
      5,
      4,
    );
  }
  function reunion(stay) {
    if (state.stage !== "brother" || film) return;
    state.bond = stay ? "Watch" : "Post";
    state.stage = "home";
    saveHere();
    const address =
      open() > 1
        ? "I used to think I had to be brave for you. I can stop now."
        : "You kept my secrets. I wish I'd trusted you with them sooner.";
    shot(
      "Our names",
      address +
        (stay
          ? " Let's take the first watch together."
          : " I'll write again tomorrow. This time I'll sign it."),
      gate,
      8,
      10,
    );
  }
  const read = tool("Read it aloud", () => answer(true)),
    keep = tool("Keep his confidence", () => answer(false));
  const watch = tool("Stand watch together", () => reunion(true)),
    post = tool("Carry his letters", () => reunion(false));
  const shelter = tool("Shelter", defend);
  const leave = tool("Return to the Union", () => requestFrontier(false));
  const old = extraKey;
  extraKey = (k) => {
    if (state.stage === "echo" && /^Digit[123]$/.test(k))
      return echo(Number(k.at(-1)) - 1);
    if (state.stage === "sound" && k === "KeyC") return cycle();
    return k === "KeyC" ? defend() : old?.(k);
  };
  $("#keys").textContent +=
    "    F   Follow the moth    C   Shelter from a wave";
  $("#chapter").textContent = "The Sea of Names";
  journal = () =>
    "<h3>The Sea of Names</h3><p>Match the lantern moth's flight within 18 m. Shelter with C as the red wave closes. Escort the letter to shore. Each person you tell helps calm the next moth. Each secret you keep weakens the next wave.</p>" +
    state.answers
      .map(
        (a, i) =>
          "<p>" + letters[i][1] + "    " + letters[i][a ? 5 : 6] + "</p>",
      )
      .join("") +
    (newAct() || voyage.finished
      ? "<h3>The last sounding</h3><p>Visit the bells in any order. Repeat their call with keys 1, 2 and 3. Press Space to listen again. Each letter read aloud adds two seconds to the flight. Each secret reverses a call. Hold Shift while flying to sprint.</p>"
      : "") +
    (state.bond
      ? "<p>" +
        (state.bond === "Watch"
          ? "Ivo shields one mistake on each Union flight."
          : "Every Union delivery earns two extra amber.") +
        "</p>"
      : "");
  sky.material.uniforms.night.value = 0.8;
  sky.material.uniforms.high.value.set(0x1b164e);
  sky.material.uniforms.low.value.set(0xdb6995);
  let lastFilm = 0;
  const calf = soundingWhale(0.48);
  function motion(dt) {
    t += dt;
    beacons.forEach((node, i) => {
      node.visible = state.stage === "sound" && !voyage.chords.includes(i);
      if (!node.visible) return;
      node.rotation.y = t * 0.36;
    });
    sails.forEach((node, i) => {
      node.visible = racing() && i >= voyage.pace;
      if (!node.visible) return;
      node.position.copy(wind(i));
      node.lookAt(p);
      node.rotateZ(t * 0.41);
    });
    if (inSong()) {
      const v = bays[nextCall()];
      whaler(t, v.x + 16 * sin(t * 0.34), v.y + 12, v.z - 33, 0.12);
    } else if (racing()) {
      whaler(
        t,
        p.x + 27 * cos(yaw),
        p.y + 18,
        p.z - 27 * sin(yaw),
        PI * 1.5 + yaw,
      );
    } else if (voyage.finished) {
      whaler(
        t,
        54 * sin(t * 0.16),
        72,
        gate.z + 26 * cos(t * 0.16),
        PI - t * 0.16,
      );
    } else whaler(t);
    if (voyage.finished)
      calf(
        t + 0.7,
        54 * sin(t * 0.16),
        53,
        gate.z + 26 * cos(t * 0.16) + 8,
        PI - t * 0.16,
      );
    else calf(t);

    if (state.stage === "home") arrived = min(1, arrived + dt * 0.2);
    procession(t, smooth(0, 1, arrived));
    hosts.forEach((npc, i) => {
      const v = npc.position;
      npc.rotation.y = Math.atan2(v.x - p.x, v.z - p.z);
      npc.tick(t + i, false);
      npc.wave(t + i, i === index() && state.stage === "deliver");
    });
    brother.position.copy(gate);
    brother.tick(t, false);
    brother.wave(t, !row());
    brother.rotation.y = Math.atan2(gate.x - p.x, gate.z - p.z);
    moths.forEach(({ root, flap }, i) => {
      root.visible = i >= index() || state.stage === "home";
      if (!root.visible) return;
      const a = (0.34 + 0.061 * i) * t;
      if (i === index() && state.stage !== "follow") {
        root.position.copy(p).add(V(6 * cos(t), 4 + sin(t), 6 * sin(t)));
        root.rotation.y = PI - t;
      } else if (state.stage === "home") {
        const u = t * 0.46 + (i * tau) / 3;
        root.position
          .copy(gate)
          .add(V(17 * sin(u), 12 + 4 * cos(u * 2), 17 * cos(u)));
        root.rotation.y = u - PI / 2;
      } else {
        root.position.copy(target(i, t));
        root.rotation.y = Math.atan2(-25 * cos(a), -38 * cos(2 * a));
      }
      root.scale.setScalar(i === index() ? 1.9 : 1);
      flap(t + i);
    });
  }
  skyMotion = () => {
    if (film) {
      motion(clamp(film.t - lastFilm, 0, 0.08));
      lastFilm = film.t;
    }
  };
  function tick(dt, ride, fly, change) {
    if (openWings && !speaking()) {
      if (!ride && !fly) {
        change();
        fly = true;
      }
      openWings = false;
    }
    lastFilm = 0;
    motion(dt);
    aim();
    displayAct();
    if (newAct()) return soundTick(dt, ride, fly, change);
    guard = max(0, guard - dt);
    cool = max(0, cool - dt);
    scare = max(0, scare - dt);
    const d = p.distanceTo(point),
      near = d < 16 && !ride;
    const chasing = state.stage === "follow" && !!row();
    const bound = state.stage === "deliver";
    const linked = fly && !ride && chasing && d < 18;
    if (linked || (bound && !near && fly && !ride)) {
      burst += dt / (4.1 - 0.45 * index() + 0.24 * (index() - open()));
      if (burst >= 1) {
        burst = 0;
        if (!guard) {
          state.breaks++;
          scare = 1;
          charge = max(0, charge - 0.41);
          tell("The wave took some light. Shelter as the ring closes.");
          if (bound) {
            state.stage = "follow";
            charge = 0;
            aim();
            face(point);
            saveHere();
          }
        } else {
          note(33);
          charge += 0.16;
        }
      }
    }
    if (linked) charge += dt / (5.3 + index() * 0.61 - open() * 0.5);
    if (chasing && charge >= 1) {
      state.stage = "deliver";
      charge = 1;
      burst = 0;
      guard = cool = 0;
      aim();
      face(point);
      saveHere();
      shot("For " + row()[1], row()[4], point.clone(), 6, 5);
    }
    ready = burst > 0.7;
    flash.visible = (linked || bound) && burst > 0.45;
    flash.position.copy(p).y += 0.28;
    flash.scale.setScalar((2 + 18 * (1 - burst)) / 6);
    shield.position.copy(p).y += 1;
    shield.visible = guard > 0;
    seal.visible = !speaking() && state.stage !== "home";
    seal.position.copy(point).y += 3;
    seal.rotation.y = t * 1.5;
    strand.visible = linked || bound;
    if (strand.visible && row()) {
      const b = moths[index()].root.position,
        attr = thread.attributes.position;
      for (let j = 0; j < 25; j++) {
        const f = j / 24;
        attr.setXYZ(
          j,
          mix(p.x, b.x, f),
          mix(p.y + 1, b.y, f) - 1.5 * sin(f * PI),
          mix(p.z, b.z, f),
        );
      }
      attr.needsUpdate = true;
    }
    canRead = near && (bound || (!row() && state.stage === "follow"));
    if (canRead && !film && dt > 0) {
      state.stage = row() ? "answer" : "brother";
      saveHere();
      if (!row())
        shot(
          "Ivo",
          "I folded your letter first. I kept opening it to add one more thing. Do you want to stay until morning?",
          gate,
          6,
          5,
        );
    }
    const choosing = speaking(),
      done = state.stage === "home";
    read.hidden = keep.hidden = state.stage !== "answer";
    watch.hidden = post.hidden = state.stage !== "brother";
    shelter.hidden = choosing || !row() || ride || done;
    shelter.textContent = guard
      ? "Sheltered"
      : ready
        ? "Shelter now"
        : "Shelter";
    leave.hidden = done;
    action(
      done
        ? "Return to the Union"
        : choosing
          ? ""
          : ride
            ? "Jump off"
            : fly
              ? "Fold wings"
              : "Spread wings",
      done ? leave.onclick : choosing ? null : change,
    );
    goal(
      done
        ? state.bond === "Watch"
          ? "Ivo guards your mail flights."
          : "Ivo posts your letters. Earn extra amber on every flight."
        : state.stage === "brother"
          ? "Stay with Ivo to protect your flights or earn amber on deliveries."
          : state.stage === "answer"
            ? row()[1] + " waits. Read Ivo’s letter or leave it sealed?"
            : !row()
              ? "Meet Ivo at the gate."
              : bound
                ? "Bring the letter to " + row()[1] + "."
                : linked
                  ? "Match the moth’s flight."
                  : "Catch the lantern moth carrying " +
                    row()[1] +
                    "’s letter.",
    );
    info(
      done
        ? "The lamps are rising."
        : choosing
          ? ""
          : headingTo(point) +
            (ready && !guard
              ? "    C to shelter now"
              : guard
                ? "    Sheltered"
                : fly
                  ? "    F to follow    W to fly"
                  : "    Space to spread wings"),
    );
    meter(
      choosing
        ? ""
        : index() +
            " of 3 letters" +
            (chasing
              ? "    Trust " + Math.floor(clamp(charge) * 100) + "%"
              : "") +
            (burst > 0 && row()
              ? "    Wave " + Math.floor(100 * burst) + "%"
              : ""),
    );
    return point;
  }
  motion(0);
  shot(
    "The Sea of Names",
    newAct()
      ? "A whale is calling for her calf. Find the bells she carries."
      : state.stage === "home"
        ? "We watched the last lamp rise."
        : state.stage === "deliver" || state.stage === "answer"
          ? row()[4]
          : "Ivo wrote three letters before the ferry went down. When the postman opened his bag, the letters flew away.",
    point.clone(),
    8,
    9,
  );
  film.rail = [V(-21, 79, 24), V(-79, 57, 6), point.clone()];
  return { tick, choosing: speaking, procession: true };
}
// Each row of the skin follows a cross-section from the lip to the flukes.
// The flukes and long pectoral fins share the spine's swimming phase.
function soundingWhale(size = 1) {
  const root = group(),
    clock = { value: 0 };
  root.scale.setScalar(size);
  const skin = new T.ShaderMaterial({
    uniforms: { clock },
    side: T.DoubleSide,
    vertexShader: `
 uniform float clock;
 varying vec3 body,normalV;
 void main(){
 body=position;
 vec3 p=position;
 p.y+=sin(clock*1.65-p.x*.09)*(0.55+6.*smoothstep(0.,41.,p.x));
 p.y+=sin(clock*1.65-.4)*max(0.,abs(p.z)-10.)*.34;
 normalV=normalMatrix*normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
 }`,
    fragmentShader: `
 varying vec3 body,normalV;
 uniform float clock;
 void main(){
 vec3 n=normalize(normalV);
 float rib=sin(3.2*body.z+.025*body.x*body.x);
 float glow=pow(1.-abs(n.z),2.5);
 float speck=fract(sin(dot(floor(body.xy*2.),vec2(53.18,9.321)))*318.28);
 float pulse=pow(.5+.5*cos(body.x*.25-clock*2.),6.);
 vec3 c=mix(vec3(.43,.72,.78)+rib*.078,vec3(.012,.048,.14),smoothstep(-4.,.2,body.y+.27*sin(body.x*.4)));
 c+=vec3(.06,.26,.37)*max(n.y,0.);
 c+=vec3(.8,.55,.23)*step(.985,speck)*(.28+.7*pulse);
 c+=vec3(.28,.85,1.)*(glow*.74+pulse*.13);
 gl_FragColor=vec4(c,1.);
 #include <colorspace_fragment>
 }`,
  });
  function patch(fn) {
    const g = new T.PlaneGeometry(1, 1, 80, 32),
      a = g.attributes.position,
      u = g.attributes.uv;
    for (let i = 0; i < a.count; i++) a.setXYZ(i, ...fn(u.getX(i), u.getY(i)));
    g.computeVertexNormals();
    const m = mesh(root, g, skin);
    m.castShadow = m.receiveShadow = false;
    m.frustumCulled = false;
  }
  patch((u, v) => {
    const r = Math.pow(Math.max(0, sin(PI * u)), 0.4) * (1.42 - 1.18 * u),
      a = tau * v;
    return [
      -32 + 73 * u,
      10 * r * cos(a) - 1.1 * sin(u * tau),
      11.7 * r * sin(a),
    ];
  });
  for (const side of [-1, 1]) {
    patch((u, v) => [
      34 + 12 * u + sin(PI * u) * 10 * (v - 0.4),
      0.22 * sin(v * PI) + u * u * 3,
      side * u * 15,
    ]);
    patch((u, v) => [
      -14 + u * 24 + 9 * (v - 0.5) * (1 - u * u),
      -1 - 13 * sin(u * 1.78) + u * 2 + v,
      side * (6 + u * 25),
    ]);
    const mouth = [];
    for (let i = 0; i <= 35; i++) {
      const u = 0.004 + i * 0.0046;
      const radius = 11.7 * Math.pow(sin(PI * u), 0.4) * (1.42 - 1.18 * u);
      mouth.push(V(-32 + 73 * u, -1.1 * sin(u * tau) - 1.7, side * radius));
    }
    const line = new T.Line(
      new T.BufferGeometry().setFromPoints(mouth),
      new T.LineBasicMaterial({ color: 0x26394b }),
    );
    root.add(line);
    mesh(
      root,
      new T.SphereGeometry(0.8, 16, 10),
      0xffdf94,
      -20,
      -1.6,
      side * 10.55,
      1,
      1,
      1,
      true,
    );
  }
  return (a, x, y, z, rot) => {
    root.visible = x != null;
    if (!root.visible) return;
    clock.value = a;
    root.position.set(x, y + 2 * sin(a * 0.7), z);
    root.rotation.set(sin(a * 0.72) * 0.15, rot, 0.04 * cos(a));
  };
}
