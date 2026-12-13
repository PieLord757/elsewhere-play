// Positions are sampled in world space. Pulses carry their own origin and
// timestamp so an echo can still hit on a device with a slower frame rate.
function glassOrchard(state, ground, lake, ages) {
  const s = (state.orchard ??= { records: [], perks: [], losses: 0 });
  const sites = [
    [-5, 20],
    [6, 13],
    [-6, 5],
    [4, -4],
  ];
  const colors = [0xffbe5a, 0xff8979, 0x84ffaf, 0x65eafa];
  const stories = [
    "You buried the last pear here with your mother. The next morning the sand was full of footprints. Every pair was yours.",
    "Your younger self is still in the orchard. Watch her repeat your last watch. Protect the second tree while she guards the first.",
    "The woman under the trees is your mother. She knew how to leave a day behind. She never learned how to come back.",
    "The tide is rising. Four centuries of fruit hang from the same branch. Keep the last tree alive until dawn.",
  ];
  const floor = (x, z) => max(ground(x, z), lake.position.y);
  const rand = seeded(6849),
    trees = [],
    replays = [],
    trails = [];
  let roundIndex = s.records.length,
    live = false,
    failed = false,
    clock = 0,
    cool = 0,
    hits = 0,
    shield = 4,
    record,
    perktime = false;
  // Completed version 46 saves keep their harvest until the player opts in.
  const escorting = () =>
    roundIndex === 4 && !s.crossing?.home && (s.legacy == null || !!s.crossing);
  let rescue;
  const origin = () => sites[min(roundIndex, 3)];
  const distance = (a, x, z) => Math.hypot(a.x - x, a.z - z);
  const pulseRadius = () =>
    5.6 + s.perks.filter((v) => v === "Reach").length * 0.85;
  const watch = () => 19 + 3 * roundIndex;
  const ghostColor = 0x79fff3;
  const recall = tool("Recall echoes", () => {
    if (!live || roundIndex < 1 || record.recalled) return;
    record.recalled = true;
    // A missed defense in an earlier life can be changed once per watch.
    for (let i = 0; i < roundIndex; i++) {
      const [x, z] = sites[i];
      burst(x, z, 12, trails[i]);
    }
    shield = min(4, shield + 1);
    note(32);
  });
  const petals = [],
    inlay = [],
    flowers = [];
  const detailed = typeof window !== "undefined" && !isSoftware;
  // Low stone terraces follow the slope. Leave the actual walking surface open.
  for (const [x, z] of sites) {
    for (let n = 0; n < 72; n++) {
      const a = (n * tau) / 72,
        dx = x + cos(a) * 3.2,
        dz = z + sin(a) * 3.2;
      inlay.push([
        dx,
        ground(dx, dz) - 0.145,
        dz,
        0.52,
        0.37,
        0.24,
        n % 3 ? 0x824332 : 0xe2bc70,
        0,
        -a,
        0,
      ]);
      for (let u = 0; u < 6; u++) {
        const r = 3.7 + rand(3.8),
          cx = x + cos(a) * r,
          cz = z + sin(a) * r;
        flowers.push([
          cx,
          ground(cx, cz) + 0.18,
          cz,
          0.62,
          0.63,
          0.62,
          u % 3 ? 0xffca64 : 0xff947c,
          -0.72,
          a,
          0,
        ]);
      }
    }
  }
  finishSurface(batch(scene, cube, inlay), "limestone");
  if (detailed)
    batch(scene, woodlandCross(1, 1), flowers, false, woodlandMat("flower"));

  for (const [i, [x, z]] of sites.entries()) {
    const root = group(scene, x, floor(x, z), z),
      limbs = woodlandLimbs(),
      fruit = [],
      leaves = [],
      cords = [];
    const trunk = (a, b, w) => limbs.grow(a, b, w, 0x733a25, w < 0.06);
    trunk(V(0, -1, 0), V(0.12, 3.85, 0), 0.51);
    for (let j = 0; j < 14; j++) {
      const a = j * 2.4 + i,
        dx = cos(a) * 1.67,
        dz = sin(a) * 1.67;
      trunk(
        V(0.14, 0.7, 0),
        V(dx, ground(x + dx, z + dz) - ground(x, z) - 0.18, dz),
        0.15,
      );
    }
    for (let j = 0; j < 17; j++) {
      const a = j * 2.4 + i,
        r = 1.2 + rand(2.6),
        tip = V(cos(a) * r, 4 + rand(2.9), sin(a) * r);
      const bend = V(tip.x * 0.69, 2.8 + rand(1.4), tip.z * 0.69);
      trunk(V(0.12, 1.73 + rand(1.73), 0), bend, 0.19);
      trunk(bend, tip, 0.09);
      for (let k = 0; k < 7; k++) {
        const q = tip
          .clone()
          .add(V(rand(1.8) - 0.9, rand(0.9) - 0.45, rand(1.8) - 0.9));
        trunk(bend, q, 0.037);
        leaves.push([
          q.x,
          q.y,
          q.z,
          1.24,
          1.04,
          1.12,
          k % 3 ? colors[i] : 0xffefbc,
          rand(0.6),
          rand(6),
          rand(0.4),
        ]);
        if (k % 2 === 0) {
          const drop = 0.68 + rand(1.33);
          fruit.push([
            q.x,
            q.y - drop,
            q.z,
            0.085,
            0.17,
            0.085,
            colors[i],
            0,
            0,
            0.22,
          ]);
          cords.push([
            q.x,
            q.y - drop * 0.5,
            q.z,
            0.014,
            drop,
            0.014,
            0xe2b481,
          ]);
        }
      }
    }
    limbs.plant(root);
    batch(root, cube, cords, false);
    if (detailed) woodlandCrowns(root, leaves, [], "maple", 5);
    else batch(root, ball, leaves);
    const bulbs = batch(
      root,
      new T.OctahedronGeometry(1),
      fruit,
      false,
      new T.MeshBasicMaterial(),
    );
    const ward = ring(scene, x, 0, z, 2.1, colors[i]);
    ward.rotation.x = PI / 2;
    const obstacle = new T.Group();
    solidTrunk([x, ground(x, z) + 2, z, 0.42, 5, 0.42], obstacle);
    trees.push({ root, bulbs, ward, obstacle });
    const echo = riverPilot(i);
    echo.visible = false;
    echo.traverse((m) => {
      if (m.isMesh) {
        m.material = new T.MeshBasicMaterial({
          color: ghostColor,
          transparent: true,
          opacity: 0.38,
          depthWrite: false,
        });
        m.castShadow = false;
      }
    });
    replays.push(echo);
    const trail = ring(scene, 0, 0, 0, 1, ghostColor);
    trail.rotation.x = PI / 2;
    trail.visible = false;
    trails.push(trail);
  }
  for (let i = 0; i < 640; i++)
    petals.push(rand(26) - 13, rand(10), rand(36) - 10);
  const dustGeo = new T.BufferGeometry();
  dustGeo.setAttribute("position", new T.Float32BufferAttribute(petals, 3));
  const dust = new T.Points(
    dustGeo,
    new T.PointsMaterial({
      color: 0xffdfa2,
      size: 0.082,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
    }),
  );
  scene.add(dust);
  const guide = riverPilot(1);

  const flash = ring(scene, 0, 0, 0, 1, 0xffe8a4);
  flash.rotation.x = PI / 2;
  flash.visible = false;
  const bugs = [];
  const ruby = new T.MeshStandardMaterial({
    color: 0x461333,
    emissive: 0x55031b,
  });
  for (let j = 0; j < 18; j++) {
    const shell = group();
    shell.visible = false;
    mesh(shell, round, ruby, 0, 0, 0, 0.34, 0.34, 0.74);
    const wings = [-1, 1].map((sign) =>
      mesh(
        shell,
        new T.OctahedronGeometry(1),
        0xff5936,
        sign * 0.41,
        0.09,
        0,
        0.62,
        0.13,
        0.36,
        true,
      ),
    );
    bugs.push({ shell, wings, dead: true });
  }
  function face() {
    const [x, z] = origin();
    yaw = Math.atan2(p.x - x, p.z - z);
    pitch = 0.036;
    pendingX = pendingY = 0;
  }
  function reset() {
    const [x, z] = origin();
    p.set(x, ground(x, z) + 2.25, z + 8.25);
    slider.value = min(3, roundIndex) * 333;
    guide.position.set(x + 2, ground(x + 2, z), z);
    face();
    for (const bug of bugs) {
      bug.dead = true;
      bug.shell.visible = false;
    }
    for (const obj of [...replays, ...trails, flash]) obj.visible = false;
    live = false;
    cool = 0;
    clock = 0;
  }
  reset();
  function begin() {
    if (live || roundIndex === 4 || perktime) return;
    if (Math.round(+slider.value / 333) !== roundIndex) {
      slider.value = 333 * roundIndex;
      return;
    }
    live = true;
    failed = false;
    shield = 4;
    hits = 0;
    clock = 0;
    record = { poses: [], pulses: [] };
    for (const old of replays) old.userData.cursor = 0;
    for (const b of bugs) b.dead = true;
  }
  function burst(x, z, r, ringMesh) {
    ringMesh.position.set(x, floor(x, z) + 0.34, z);
    ringMesh.visible = true;
    ringMesh.userData.until = clock + 0.55;
    ringMesh.userData.size = r;
    for (const b of bugs)
      if (!b.dead && distance(b.shell.position, x, z) <= r) {
        b.dead = true;
        b.shell.visible = false;
        hits++;
      }
  }
  function pulse() {
    if (!live || cool > 0) return;
    cool = 1.15 - 0.17 * s.perks.filter((v) => v === "Tempo").length;
    const r = pulseRadius();
    record.pulses.push([clock, p.x, p.z, r]);
    burst(p.x, p.z, r, flash);
    note(14);
    note(26);
  }
  function choose(perk) {
    if (!perktime) return;
    s.perks.push(perk);
    perktime = false;
    save();
    reset();
    intro();
  }
  function finish(k) {
    if (roundIndex !== 4 || escorting()) return;
    s.legacy = k;
    save();
    requestFrontier(false);
    shot(
      "The last pear",
      (s.crossing?.songs?.length === 3
        ? "Your mother sings the whole planting song. "
        : "") +
        (k === 0
          ? "You divide the fruit among the hungry. A child returns the seeds. Every province gains grain."
          : "You plant the last pear. Its roots find a buried spring beneath each province. Every province gains water."),
      V(0, 4, 4),
      6,
      6,
    );
  }
  const revisit = tool("Find Mother", () => {
    if (roundIndex !== 4 || s.crossing || film) return;
    s.crossing = { gate: 0, songs: [], breaks: 0 };
    save();
    intro();
  });
  const alternate = tool("", () =>
    roundIndex === 4 ? finish(2) : choose("Tempo"),
  );
  const aimTree = tool("Face tree", face);
  const restart = tool("Retry watch", () => {
    if (live) {
      reset();
      failed = true;
    }
  });
  tool("Return to charter", () => requestFrontier(false));
  extraKey = (k) => {
    if (escorting()) return rescue?.key(k);
    if (k === "KeyF") face();
    if (k === "KeyC") recall.onclick();
    if (k === "KeyQ" && !live) nextRiverEra();
  };
  function intro() {
    if (escorting()) {
      s.crossing ??= { gate: 0, songs: [], breaks: 0 };
      save();
      rescue = orchardPassage(s.crossing, guide, floor, () => {
        intro();
      });
      return;
    }
    const [x, z] = s.crossing?.home ? [-3, 20] : origin();
    if (s.crossing?.home) {
      $("#keys").textContent = "Space   Share harvest    J   Journal";
      guide.position.set(x, floor(x, z), z);
      p.set(x + 2, floor(x + 2, z + 4) + 2.25, z + 4);
      yaw = Math.atan2(2, 4);
      pitch = -0.1;
      pendingX = pendingY = 0;
    }
    shot(
      roundIndex === 4 ? "The last pear" : ages[roundIndex],
      roundIndex === 4
        ? "Your mother opens her hand. One pear remains. Feed the city or give it roots?"
        : stories[roundIndex],
      V(x, floor(x, z) + 3, z),
      6.5,
      5,
    );
  }
  intro();
  if (!escorting() && !s.crossing?.home)
    film.rail = [V(16, 18, 28), V(-11, 12, 14), V(0, 4, 8)];
  $("#chapter").textContent = "The Glass Orchard";
  if (!s.crossing?.home)
    $("#keys").textContent =
      "WASD   Move    Shift   Run    Space   Pulse    F   Face tree    G   Jump    C   Recall echoes";
  journal = () =>
    (rescue?.journal() || "") +
    "<h3>The Glass Orchard</h3><p>Defend the tree in each era. Run close to red moths and pulse before they strike. The tree survives three hits. Your successful path and pulses play back in the next watch. Leave your echoes a good route.</p><p>Recall echoes once per watch to clear the older trees and heal one hit. Each reach upgrade adds 0.85 m. Tempo cuts recovery by 0.17 seconds. Retry restarts this watch and leaves your earlier recordings intact.</p><p>Watches completed    " +
    roundIndex +
    "    Lost    " +
    s.losses +
    "</p>";
  function spawn(lane, index) {
    const b = bugs.find((q) => q.dead);
    if (!b) return;
    const [x, z] = sites[lane],
      angle = lane * 1.7 + index * 2.4;
    Object.assign(b, { dead: false, lane, x, z, angle, born: clock });
    b.shell.visible = true;
  }
  function watchTick(dt) {
    const prev = clock;
    clock += dt;
    cool = max(0, cool - dt);
    if (record.poses.length <= Math.floor(clock * 10))
      record.poses.push([+p.x.toFixed(2), +p.z.toFixed(2), +yaw.toFixed(2)]);
    for (let i = 0; i <= roundIndex; i++) {
      const n = Math.floor((clock - 1) / 2.35);
      if (n >= 0 && n > Math.floor((prev - 1) / 2.35) && clock < 19 + 3 * i - 3)
        spawn(i, n);
    }
    for (const b of bugs)
      if (!b.dead) {
        const f = (clock - b.born) / 3.25,
          r = 10 * (1 - f),
          a = b.angle + 0.32 * sin(f * 6);
        const x = b.x + r * cos(a),
          z = b.z + r * sin(a);
        b.shell.position.set(x, floor(x, z) + 1.6 + 0.5 * sin(a + time * 4), z);
        b.shell.rotation.y = PI / 2 - a;
        b.wings.forEach(
          (wing, j) => (wing.rotation.z = (j ? 1 : -1) * sin(time * 23) * 0.86),
        );
      }
    for (let i = 0; i < roundIndex; i++) {
      const old = s.records[i],
        ghost = replays[i],
        frame = old.poses[Math.floor(clock * 10)];
      ghost.visible = !!frame;
      if (frame) {
        const [x, z, angle] = frame;
        const future = old.poses[Math.floor(clock * 10) + 1] || frame;
        const fraction = clock * 10 - Math.floor(clock * 10);
        const gx = mix(x, future[0], fraction),
          gz = mix(z, future[1], fraction);
        ghost.position.set(gx, floor(gx, gz), gz);
        ghost.rotation.y = angle;
        ghost.tick(clock, true);
      }
      while (
        ghost.userData.cursor < old.pulses.length &&
        old.pulses[ghost.userData.cursor][0] <= clock
      ) {
        const [, x, z, r] = old.pulses[ghost.userData.cursor++];
        burst(x, z, r, trails[i]);
      }
    }
    for (const b of bugs)
      if (!b.dead && clock - b.born >= 3.25) {
        shield--;
        note(1);
        b.dead = true;
        b.shell.visible = false;
      }
    for (const wave of [...trails, flash])
      if (wave.visible) {
        const f = (wave.userData.until - clock) / 0.55;
        wave.visible = f > 0;
        wave.scale.setScalar(0.12 + clamp(1 - f) * wave.userData.size);
      }
    if (shield <= 0) {
      s.losses++;
      save();
      reset();
      failed = true;
      tell("The glass broke. Keep your pulse until the moths are close.");
    } else if (clock >= watch()) {
      s.records.push(record);
      roundIndex++;
      live = false;
      perktime = roundIndex < 4;
      save();
      reset();
      if (!perktime) intro();
      else tell("Your past self will repeat these pulses.");
    }
  }
  perktime = s.records.length > s.perks.length && roundIndex < 4;
  return (v, age, dt) => {
    const [x, z] = origin();
    const done = roundIndex === 4;
    const near = distance(p, x, z) < 5;
    const correct = Math.round(v) === roundIndex;
    trees.forEach(({ root, bulbs, ward, obstacle }, i) => {
      root.position.y = floor(root.position.x, root.position.z);
      root.scale.setScalar(i < roundIndex ? 1 : i === roundIndex ? 0.94 : 0.28);
      bulbs.position.y = 0.22 * sin(i + time * 1.6);
      ward.position.y = root.position.y + 0.19;
      ward.visible = i === roundIndex;
      obstacle.visible = i <= roundIndex;
    });
    guide.position.y = floor(guide.position.x, guide.position.z);
    guide.rotation.y = Math.atan2(
      guide.position.x - p.x,
      guide.position.z - p.z,
    );
    guide.tick(time, false);
    guide.wave(time, !live);
    dust.position.y = lake.position.y * 0.5 + sin(time * 0.75);
    dust.rotation.y = sin(time * 0.1) * 0.18;
    slider.hidden = live || perktime || done;
    scene.userData.recommendedEra = done ? null : roundIndex;
    revisit.hidden = !done || !!s.crossing;
    if (escorting()) {
      alternate.hidden = aimTree.hidden = restart.hidden = recall.hidden = true;
      rescue.tick(dt);
      return;
    }
    alternate.hidden = !perktime && !done;
    alternate.textContent = done ? "Plant the pear" : "Faster pulse";
    aimTree.hidden = perktime || done;
    restart.hidden = !live;
    if (live) {
      watchTick(dt);
      if (!live) return;
    }
    recall.hidden = !live || !roundIndex || !!record?.recalled;
    if (film) return;
    action(
      done
        ? "Share the harvest"
        : perktime
          ? "Wider pulse"
          : live
            ? "Pulse"
            : !correct
              ? "Travel to " + ages[roundIndex]
              : near
                ? "Start watch"
                : "Face tree",
      done
        ? () => finish(0)
        : perktime
          ? () => choose("Reach")
          : live
            ? pulse
            : !correct
              ? () => (slider.value = 333 * roundIndex)
              : near
                ? begin
                : face,
    );
    goal(
      done
        ? "Give each province grain or restore its springs."
        : perktime
          ? "Your echo is ready. Choose your next ability."
          : live
            ? "Pulse near red moths before they reach the tree."
            : "Walk to the glowing tree. Press Space to defend it.",
    );
    meter(
      live
        ? "Tree health " +
            max(0, shield) +
            " of 4    " +
            Math.ceil(max(0, watch() - clock)) +
            " s    " +
            (cool ? cool.toFixed(1) + " s" : "Pulse ready")
        : roundIndex + " of 4 watches    " + s.losses + " lost",
    );
    info(
      done
        ? "Grain or water"
        : perktime
          ? "Reach or tempo"
          : headingTo(V(x, 0, z)) +
            "    " +
            ages[min(roundIndex, 3)] +
            (failed ? "    Try again" : ""),
    );
  };
}

// The flooded river runs backwards. The current meets the guide at a known
// distance along each passage. Test the sweep, not a narrow frame of overlap.
function orchardPassage(s, guide, floor, end) {
  const banks = [
    [-2, -4],
    [-12, -9],
    [-4, 5],
    [13, -2],
    [4, 13],
    [-11, 11],
    [-3, 20],
  ];
  const tides = [[1], [0, 1], [1, 0], [0, 0, 1], [1, 0, 1], [0, 1, 0, 1]];
  const lines = [
    "She has followed your footsteps for four lifetimes. Walk beside her. Press Space to match her shield to each approaching wave.",
    "She points at a glint on the bank. There’s a verse of our planting song in there. Can you still hear it?",
    "I remember a cradle on a raft. I pulled it through this bend with a string tied to my wrist.",
    "I had to cut the string. You drifted out of sight. That was the day I learned to turn back time.",
    "Once I got you home I kept coming back here. I wanted to save the other children too.",
    "One last bend. If you hear me singing on the far shore, you’ll know we made it.",
  ];
  const colors = [0xffab38, 0x68edff],
    names = ["Gold", "Blue"];
  const root = group(),
    arch = group(root),
    ward = group(root),
    relic = group(root);
  const bead = new T.OctahedronGeometry(1);
  const jewels = [];
  for (let i = 0; i < 144; i++) {
    const a = (tau * i) / 144,
      r = i % 4 ? 2.75 : 3.03;
    jewels.push([
      cos(a) * r,
      sin(a) * r,
      0,
      0.08,
      i % 4 ? 0.16 : 0.49,
      0.12,
      i % 4 ? 0xffce79 : 0xfffce1,
      0,
      0,
      a - PI / 2,
    ]);
  }
  batch(arch, bead, jewels, false, new T.MeshBasicMaterial());
  ring(arch, 0, 0, 0, 2.55, 0xffebbe);
  const voice = mesh(relic, bead, 0xfff0b4, 0, 0, 0, 0.31, 0.88, 0.31, true);
  ring(relic, 0, 0, 0, 0.86, 0xffd470);
  const fields = colors.map((col, i) => {
    const side = group(ward);
    ring(side, 0, 0, 0, 1.54, col);
    ring(side, 0, 0, 0, 1.42, col).rotation.x = PI / 2;
    mesh(
      side,
      new T.SphereGeometry(1.48, 24, 12),
      new T.MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.12,
        depthWrite: false,
      }),
    );
    mesh(side, bead, col, 0, 1.64, 0, i ? 0.18 : 0.33, 0.29, 0.18, true);
    return side;
  });
  const crest = group(root);
  const curtain = new T.ShaderMaterial({
    uniforms: { clock: { value: 0 }, tint: { value: C(colors[0]) } },
    vertexShader: `uniform float clock; varying vec2 st;
      void main(){
        st=uv;vec3 q=position;
        q.y+=uv.y*(.45*sin(q.x*2.+clock*4.)+.18*sin(q.x*5.-clock*3.));
        q.z+=.42*sin(uv.y*4.+clock*1.2)+.15*cos(q.x*2.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
      }`,
    fragmentShader: `uniform vec3 tint; uniform float clock; varying vec2 st;
      void main(){
        float ridge=pow(st.y,6.);
        float light=pow(abs(sin(st.x*99.+3.*sin(6.*st.y+clock)+clock)),12.);
        gl_FragColor=vec4(mix(tint,vec3(1.),ridge),(.22+ridge+.34*light)*smoothstep(0.,.24,min(st.x,1.-st.x)));
        #include <colorspace_fragment>
      }`,
    side: T.DoubleSide,
    transparent: true,
    depthWrite: false,
  });
  mesh(crest, new T.PlaneGeometry(16, 3.1, 96, 12), curtain, 0, 1.05, 0);
  const particles = [];
  const rand = seeded(951);
  for (let n = 0; n < 190; n++)
    particles.push([
      rand(14) - 7,
      2.5 + rand(1.03),
      rand(0.75),
      0.025,
      0.1,
      0.025,
      0xfff8d4,
    ]);
  const spray = batch(crest, bead, particles, false, new T.MeshBasicMaterial());
  const stop = tool("Still the tide", freeze),
    focus = tool("Face crossing", face);
  let start,
    dest,
    span,
    ax,
    az,
    progress,
    index,
    charge,
    shield,
    slow,
    paused,
    guard,
    inside,
    tide,
    opening;
  const near = (v) => Math.hypot(p.x - v.x, p.z - v.z);
  const pos = (v, d, off = 0) => {
    const x = start.x + ax * d - az * off,
      z = start.z + az * d + ax * off;
    v.set(x, floor(x, z), z);
  };
  function face() {
    const target = near(guide.position) > 6 ? guide.position : dest;
    yaw = Math.atan2(p.x - target.x, p.z - target.z);
    pitch = -0.074;
    pendingX = pendingY = 0;
  }
  function freeze() {
    if (film || s.home || !charge || index >= tides[s.gate].length) return;
    charge = false;
    slow = 3;
    note(22);
  }
  function next() {
    const [x, z] = banks[s.gate],
      [u, w] = banks[s.gate + 1];
    start = V(x, 0, z);
    dest = V(u, 0, w);
    span = start.distanceTo(dest);
    ax = (u - x) / span;
    az = (w - z) / span;
    progress = index = slow = shield = 0;
    guard = 2;
    charge = true;
    opening = 1.1;
    tide = span;
    pos(guide.position, 0);
    pos(p, -4.9, 0.7);
    p.y += 2.25;
    face();
    arch.rotation.y = crest.rotation.y = Math.atan2(ax, az);
    guide.rotation.y = Math.atan2(-ax, -az);
    pos(arch.position, span);
    arch.position.y += 1.75;
    relic.visible = s.gate % 2 === 1 && !s.songs.includes(s.gate);
    pos(relic.position, span * 0.55, 3.55);
    crest.visible = false;
  }
  function story() {
    shot(
      "The return current",
      lines[s.gate],
      guide.position.clone().add(V(0, 1, 0)),
      7,
      6,
    );
    film.rail = [
      V(start.x + 9, 15, start.z - 5),
      V(dest.x - 5, 10, dest.z + 8),
      V(start.x - 4, 8, start.z + 3),
    ];
  }
  next();
  story();
  function swap() {
    if (s.home || film) return;
    shield = 1 - shield;
    note(shield ? 19 : 10);
  }
  function tick(dt) {
    const waves = tides[s.gate];
    const prompt =
      "WASD   Move    Space   Change shield    C   Still tide    F   Face crossing";
    if ($("#keys").textContent !== prompt) $("#keys").textContent = prompt;
    slider.value = 999;
    const gap = near(guide.position);
    paused = gap > 6;
    inside = near(dest) < 3.5;
    const pace = paused || film || opening > 0 || slow > 0 ? 0 : dt;
    if (!film) {
      opening = max(0, opening - dt);
      slow = max(0, slow - dt);
    }
    progress = min(span, progress + pace * 2.3);
    pos(guide.position, progress);
    guide.rotation.y = Math.atan2(-ax, -az);
    guide.tick(time, !paused && progress < span && pace > 0);
    guide.wave(time, paused);
    ward.position.copy(guide.position);
    ward.position.y += 1.22;
    ward.rotation.y = arch.rotation.y + sin(time) * 0.25;
    fields[0].visible = !shield;
    fields[1].visible = !!shield;
    pos(arch.position, span);
    arch.position.y += 1.75;
    if (relic.visible) {
      pos(relic.position, span * 0.55, 3.55);
      relic.position.y += 1.74 + 0.14 * sin(time * 2);
      relic.rotation.y = time * 1.4;
      voice.rotation.z = 0.28 * sin(time);
      if (!film && near(relic.position) < 1.8) {
        s.songs.push(s.gate);
        relic.visible = false;
        save();
        note(31);
        tell(
          [
            "We buried a seed in a teacup.",
            "We gave it a spoonful of rain.",
            "We grew a ladder back home.",
          ][s.gate >> 1],
        );
      }
    }
    crest.visible = index < waves.length;
    if (crest.visible) {
      // Each new front starts beyond the arch and crosses at the next mark.
      // The speed follows the remaining distance so the warning is predictable.
      const mark = (span * (index + 1)) / (waves.length + 1);
      const previous = (span * index) / (waves.length + 1);
      const f = clamp((progress - previous) / (mark - previous));
      tide = mix(span, mark, f);
      pos(crest.position, tide);
      curtain.uniforms.clock.value = time;
      curtain.uniforms.tint.value.copy(C(colors[waves[index]]));
      spray.position.y = 0.26 * sin(time * 5);
      if (progress >= mark) {
        if (shield !== waves[index]) {
          guard--;
          note(1);
          if (!guard) {
            s.breaks++;
            save();
            next();
            tell(
              "The river pulled her back. Match the shield to each wave. C gives you three seconds.",
            );
            return;
          }
          tell("The shield cracked. Match the next wave to survive.");
        } else note(27);
        index++;
      }
    }
    if (progress >= span && inside && !film) {
      s.gate++;
      if (s.gate === 6) {
        s.home = true;
        save();
        root.visible = false;
        stop.hidden = focus.hidden = true;
        guide.position.copy(arch.position);
        guide.position.y -= 1.75;
        end();
      } else {
        save();
        next();
        story();
      }
      return;
    }
    stop.hidden = !charge || index >= waves.length;
    if (film) return;
    const warning = index < waves.length;
    action("Switch to " + names[1 - shield], swap);
    goal(
      paused
        ? "Return to Mother. Press F to face her."
        : warning
          ? (shield === waves[index]
              ? "Hold the " + names[shield] + " shield."
              : "Press Space for a " + names[waves[index]] + " shield.") +
            " Stay within 6 m of Mother."
          : "Walk through the golden arch with Mother.",
    );
    info(
      headingTo(paused ? guide.position : dest) +
        "    Crossing " +
        (s.gate + 1) +
        " of 6    Verses " +
        s.songs.length +
        " of 3",
    );
    meter(
      "Shield " +
        names[shield] +
        "    Strength " +
        guard +
        "    " +
        (warning
          ? "Wave " +
            names[waves[index]] +
            "    " +
            (
              ((span * (index + 1)) / (waves.length + 1) - progress) / 2.3 +
              slow +
              opening
            ).toFixed(1) +
            " s"
          : "Clear"),
    );
  }
  return {
    tick,
    key(k) {
      if (k === "KeyF") face();
      if (k === "KeyC") freeze();
    },
    journal: () =>
      "<h3>The return current</h3><p>Walk with Mother to each arch. Her shield must match the incoming wave when it touches her. Press Space to change it. Press C once per crossing to freeze the current and Mother for three seconds. Walk near the floating crystals for the verses of her song.</p><p>Crossings " +
      s.gate +
      " of 6    Verses " +
      s.songs.length +
      " of 3    Resets " +
      s.breaks +
      "</p>",
  };
}
