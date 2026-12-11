// Each leg names a physical crossing. x is the next island's horizontal offset.
// Gates sit midway along the bridge. Solid landings are the safe places to turn.
let marble = null;
const crossingsGlass = [
  [
    "Dewfall",
    1,
    [0, "path"],
    [4, "low"],
    [-2, "path"],
    [-2, "wall"],
    [3, "jump"],
  ],
  [
    "The frozen lock",
    2,
    [0, "ice"],
    [-5, "low"],
    [0, "ice"],
    [5, "jump"],
    [1, "wall"],
  ],
  [
    "Kiln mouth",
    3,
    [0, "wall"],
    [4, "heat"],
    [0, "low"],
    [-4, "heat"],
    [0, "jump"],
  ],
  [
    "Coal tram",
    3,
    [-4, "heat"],
    [-4, "wall"],
    [2, "jump"],
    [5, "heat"],
    [0, "low"],
    [-3, "wall"],
  ],
  [
    "Blue hour",
    2,
    [4, "ice"],
    [0, "jump"],
    [-5, "ice"],
    [1, "low"],
    [-4, "wall"],
    [2, "ice"],
  ],
  [
    "Lantern marsh",
    1,
    [0, "wind"],
    [5, "wall"],
    [0, "low"],
    [-6, "wind"],
    [-1, "jump"],
    [4, "low"],
  ],
  [
    "The root bridge",
    1,
    [-5, "low"],
    [1, "wind"],
    [6, "jump"],
    [2, "wind"],
    [-4, "low"],
    [0, "wall"],
    [5, "jump"],
  ],
  [
    "Chimney road",
    3,
    [-5, "heat"],
    [0, "wall"],
    [5, "heat"],
    [-2, "low"],
    [4, "heat"],
    [0, "jump"],
    [-5, "heat"],
  ],
  [
    "Glacier tongue",
    2,
    [3, "wall"],
    [-3, "ice"],
    [3, "ice"],
    [6, "low"],
    [-1, "jump"],
    [-5, "wall"],
    [0, "ice"],
  ],
  [
    "Quartz fault",
    2,
    [-4, "jump"],
    [1, "low"],
    [6, "ice"],
    [0, "wall"],
    [-6, "jump"],
    [-1, "ice"],
    [4, "ice"],
    [1, "low"],
  ],
  [
    "The foundry",
    3,
    [3, "heat"],
    [-2, "heat"],
    [-6, "wall"],
    [0, "jump"],
    [6, "heat"],
    [2, "low"],
    [-5, "heat"],
    [-1, "jump"],
  ],
  [
    "Floodplain",
    1,
    [5, "wind"],
    [0, "low"],
    [-4, "jump"],
    [3, "wind"],
    [0, "wall"],
    [-6, "wind"],
    [0, "jump"],
    [6, "low"],
  ],
  [
    "Star nursery",
    4,
    [0, "orbit"],
    [6, "low"],
    [1, "orbit"],
    [-5, "wall"],
    [1, "orbit"],
    [6, "orbit"],
    [1, "jump"],
    [-4, "orbit"],
  ],
  [
    "The last winter",
    2,
    [4, "low"],
    [-3, "ice"],
    [3, "jump"],
    [-3, "ice"],
    [-6, "wall"],
    [0, "ice"],
    [6, "low"],
    [1, "ice"],
    [-5, "jump"],
  ],
  [
    "Daybreak",
    1,
    [0, "low"],
    [6, "wind"],
    [-1, "wall"],
    [-6, "jump"],
    [0, "wind"],
    [6, "jump"],
    [1, "low"],
    [-5, "wind"],
    [1, "wall"],
    [4, "jump"],
  ],
];
const glassHints = {
  path: "Roll forward or jump right for the pink memory.",
  low: "Shrink to roll beneath the blue arch.",
  wall: "Grow and roll into the red glass.",
  jump: "Jump from the striped edge. Keep moving.",
  ice: "Ice carries momentum. Hold Shift to brake.",
  heat: "Wait for the flame to sink, then cross.",
  wind: "Grow to resist the crosswind.",
  orbit: "Low gravity. Jump from the edge and steer.",
};
const courseNames = [
  "Observatory",
  "Rain garden",
  "Glass winter",
  "Ember city",
  "Star nursery",
];
function playMarble(world, id, win) {
  const [title, expected, ...layout] = crossingsGlass[id];
  if (world !== expected) throw Error("Course and recipe disagree");
  stopLook();
  const original = {
    q: cam.quaternion.clone(),
    eye: cam.position.clone(),
    yaw,
    pitch,
    fog: scene.fog,
    light: sun.position.clone(),
    target: sun.target.position.clone(),
    label: $("h1").textContent,
    chapter: $("#chapter").textContent,
  };
  const hidden = scene.children.filter(
    (a) => a.visible && a !== sky && !a.isLight,
  );
  hidden.forEach((a) => (a.visible = false));
  const root = group(),
    ink = [null, 0x17494a, 0x223957, 0x45243e, 0x342456][world],
    rim = [null, 0x64ebd5, 0xa3f2ff, 0xffad52, 0xe2aaff][world],
    floorColor = [null, 0x619783, 0x93cced, 0xac664a, 0x776199][world];
  scene.fog = new T.FogExp2(
    [0, 0x81c4ba, 0xb1d9f1, 0xd88366, 0x47356c][world],
    0.022,
  );
  const deck = [],
    edges = [],
    markers = [],
    decor = [],
    islets = [];
  const rand = seeded(400 + id),
    bridges = [],
    anchors = [V()],
    gems = [],
    found = new Set();
  const length = 11;
  let t = 0,
    small = false,
    grounded = true,
    coyote = 0.1,
    buffer = 0,
    fallen = 0;
  let checkpoint = 0;
  const practice = !win;
  let extra = false,
    elapsedRun = 0;
  const restored = () =>
    Object.values(book.prisms || {}).reduce((s, n) => s + n, 0);
  const permanent = restored() >= 3;
  const prior = practice ? null : book.crossing;
  if (prior?.id === id) {
    checkpoint = clamp(prior.checkpoint, 0, layout.length - 1);
    for (let i of prior.found) found.add(i);
    fallen = prior.fallen;
    elapsedRun = prior.elapsedRun || 0;
  }
  for (const [x] of layout) anchors.push(V(x, 0, -length * anchors.length));
  const orb = group(root),
    core = mesh(
      orb,
      new T.SphereGeometry(1, 32, 22),
      new T.MeshStandardMaterial({
        color: 0xffbf39,
        emissive: 0x8d3103,
        roughness: 0.21,
        metalness: 0.25,
      }),
    );
  for (let i = 0; i < 3; i++)
    mesh(
      orb,
      new T.TorusGeometry(1.003, 0.046, 6, 48),
      i === 0 ? 0xfff7be : 0x55351e,
    ).rotation.set((PI / 2) * i, (PI / 2) * (i === 2), 0.42);
  const shadow = mesh(
    root,
    new T.CircleGeometry(1, 32),
    new T.MeshBasicMaterial({
      color: 0x16152b,
      transparent: true,
      opacity: 0.43,
      depthWrite: false,
    }),
  );
  shadow.rotation.x = -PI / 2;
  shadow.castShadow = false;
  const pos = anchors[checkpoint].clone(),
    cameraPoint = pos.clone();
  const padRadius = 2.65;
  const candles = [];
  for (let [i, a] of anchors.entries()) {
    let [x, , z] = a.toArray();
    mesh(root, new T.CylinderGeometry(2.72, 2.3, 1.14, 24), ink, x, -0.7, z);
    mesh(
      root,
      new T.CylinderGeometry(padRadius, padRadius, 0.22, 32),
      floorColor,
      x,
      -0.116,
      z,
    );
    mesh(root, new T.CylinderGeometry(2.35, 0.45, 4.1, 12), ink, x, -3.29, z);
    const badge = group(root, x, 0.018, z);
    annulus(badge, 2.49, 0, 0.045, 0xeabc68);
    const lamp = annulus(badge, 1.04, 0.024, 0.055, 0xffc777);
    lamp.material = new T.MeshBasicMaterial({ color: rim });
    candles.push(lamp);
    for (let j = 0; j < 18; j++) {
      const b = (tau * j) / 18;
      decor.push([
        x + sin(b) * 2.51,
        -0.54,
        z + cos(b) * 2.51,
        0.18,
        0.81,
        0.24,
        0xc69351,
        0,
        b,
      ]);
    }
    if (!i) continue;
    const from = anchors[i - 1],
      kind = layout[i - 1][1],
      slope = (x - from.x) / length,
      cx = (from.x + x) * 0.5,
      cz = z + length * 0.5;
    const half = id < 3 ? 2.36 : id < 8 ? 2.05 : 1.83;
    const gap = kind === "orbit" ? 2.38 : kind === "jump" ? 1.44 : 0;
    const bridge = { kind, half, gap, cx, cz, slope, broken: false };
    bridges.push(bridge);
    const at = (dx, along) => [cx + dx + slope * along, cz - along];
    for (let j = 0; j < 22; j++) {
      const u = -5.25 + j * 0.5;
      if (abs(u) < gap) continue;
      let [bx, bz] = at(0, u);
      let color =
        kind === "ice" ? 0xb0e9ff : kind === "heat" ? 0x9d5847 : floorColor;
      deck.push([bx, -0.18, bz, half * 2, 0.34, 0.505, color]);
      for (let s of [-1, 1]) {
        const edge =
          kind === "ice" ? 0xa3faff : kind === "heat" ? 0xff782d : rim;
        edges.push([
          bx + s * (half - 0.08),
          -0.035,
          bz,
          0.13,
          0.104,
          0.51,
          edge,
        ]);
      }
      if (gap && abs(u) < gap + 1.1)
        markers.push([bx, 0.02, bz, half * 1.71, 0.035, 0.22, 0xffeb83]);
    }
    if (kind === "low") {
      for (let s of [-1, 1])
        decor.push([cx + s * half, 0.91, cz, 0.29, 1.82, 0.53, 0x2558a0]);
      box(root, 0x124b85, cx, 1.39, cz, half * 2 + 0.42, 0.79, 0.58);
      box(root, 0x65ecff, cx, 1.01, cz, half * 2, 0.092, 0.64, true);
      for (let s of [-1, 1])
        box(
          root,
          0x73eaff,
          cx + 0.23 * s,
          1.41,
          cz + 0.31,
          0.67,
          0.086,
          0.06,
          true,
        ).rotation.z = s * 0.51;
    }
    if (kind === "wall") {
      bridge.wall = group(root, cx, 0, cz);
      for (let j = 0; j < 7; j++) {
        let pane = box(
          bridge.wall,
          0xde493c,
          (j - 3) * half * 0.286,
          1,
          0,
          half * 0.27,
          2,
          0.34,
        );
        pane.userData.rest = pane.position.clone();
      }
      for (let s of [-1, 1])
        box(
          bridge.wall,
          0xffc76a,
          s * 0.22,
          1,
          0.19,
          0.63,
          0.12,
          0.07,
          true,
        ).rotation.z = -s * 0.6;
    }
    if (kind === "heat") {
      bridge.fire = group(root, cx, 0, cz);
      for (let j = 0; j < 10; j++) {
        const x = (j - 4.5) * half * 0.205;
        mesh(
          bridge.fire,
          cone,
          j % 2 ? 0xff6b18 : 0xffda4a,
          x,
          0.51,
          0,
          0.33,
          1,
          0.33,
          true,
        );
      }
      box(root, 0x6a2825, cx, 0.001, cz, half * 2, 0.055, 0.68);
    }
    if (kind === "wind") {
      bridge.stream = seq(9, () =>
        box(root, 0xaaefff, 0, 0, 0, 0.96, 0.038, 0.035, true),
      );
    }
    if ([1, Math.ceil(layout.length / 2), layout.length].includes(i)) {
      // A risky line around the obstacle. The two hops need a diagonal approach.
      const side = cx > 1 ? -1 : cx < -1 ? 1 : i % 2 ? 1 : -1;
      let xSide = cx + side * 5.55;
      for (let shift of [-1, 1]) {
        const ix = xSide + shift * slope * 2,
          iz = cz - shift * 2;
        islets.push({ x: ix, z: iz });
        mesh(
          root,
          new T.CylinderGeometry(2.01, 1.65, 0.54, 12),
          ink,
          ix,
          -0.31,
          iz,
        );
        mesh(
          root,
          new T.CylinderGeometry(1.98, 1.98, 0.13, 12),
          0x87587e,
          ix,
          -0.07,
          iz,
        );
        const plate = group(root, ix, 0, iz);
        annulus(plate, 1.84, 0.026, 0.052, 0xffb687);
      }
      let stone = group(root, xSide - slope * 2, 0.88, cz + 2);
      mesh(
        stone,
        new T.OctahedronGeometry(0.45),
        0xff62c7,
        0,
        0,
        0,
        0.82,
        1.52,
        0.82,
        true,
      );
      ring(stone, 0, 0, 0, 0.72, 0xffb8ea);
      gems.push({ stone, i });
    }
  }
  const end = anchors.at(-1);
  const crown = group(root, end.x, 1.83, end.z);
  for (let j = 0; j < 4; j++)
    ring(crown, 0, 0, -0.16 * j, 1.94 - j * 0.13, 0xffdb72);
  for (let j = 0; j < 16; j++) {
    let a = (tau * j) / 16;
    box(
      crown,
      0xffe89e,
      2.13 * cos(a),
      2.13 * sin(a),
      0,
      0.54,
      0.11,
      0.16,
      true,
    ).rotation.z = a;
  }
  batch(root, cube, deck);
  batch(root, cube, decor);
  batch(root, cube, [...edges, ...markers], false, new T.MeshBasicMaterial());
  const scenery = glassScenery(root, world, anchors, rand, ink, rim);
  const velocity = V();
  const label = $("#resizeGlass"),
    stats = $("#rollStats");
  function persist() {
    if (!practice)
      book.crossing = { id, checkpoint, found: [...found], fallen, elapsedRun };
    save();
  }
  function retry() {
    pos.copy(anchors[checkpoint]);
    velocity.set(0, 0, 0);
    grounded = true;
    buffer = 0;
    coyote = 0.1;
    cameraPoint.copy(pos);
    veil = 0.35;
  }
  function miss() {
    fallen++;
    note(-5, 0.6);
    retry();
  }
  function change() {
    if (
      small &&
      bridges.some(
        (b) =>
          b.kind === "low" &&
          abs(b.cz - pos.z) < 1.04 &&
          abs(pos.x - b.cx) < b.half + 0.7,
      )
    )
      return tell("Clear the arch first.");
    small = !small;
    note(small ? 31 : 16, 0.6);
  }
  function jump() {
    buffer = 0.19;
  }
  function leave(done, discard = false) {
    document.body.classList.remove("rolling");
    $("#rollHUD").hidden = true;
    for (let a of hidden) a.visible = true;
    const shared = new Set([
      ball,
      round,
      rod,
      cone,
      cube,
      ...Object.values(mats),
    ]);
    root.traverse((a) => {
      if (a.geometry && !shared.has(a.geometry)) a.geometry.dispose();
      if (a.material && !shared.has(a.material)) a.material.dispose();
      if (a.isInstancedMesh) a.dispose();
    });
    scene.remove(root);
    scene.fog = original.fog;
    sun.position.copy(original.light);
    sun.target.position.copy(original.target);
    sun.target.updateMatrixWorld();
    cam.position.copy(original.eye);
    cam.quaternion.copy(original.q);
    yaw = original.yaw;
    pitch = original.pitch;
    $("h1").textContent = original.label;
    $("#chapter").textContent = original.chapter;
    marble = null;
    joy = [0, 0];
    Object.keys(keys).forEach((k) => (keys[k] = false));
    if (!done) {
      if (!discard) persist();
      return;
    }
    if (!practice) delete book.crossing;
    book.prisms ??= {};
    book.prisms[id] = max(book.prisms[id] || 0, found.size);
    book.glassTimes ??= {};
    book.glassTimes[id] = min(book.glassTimes[id] || Infinity, elapsedRun);
    if (win) win();
    if (!permanent && restored() >= 3)
      shot(
        "A second breath",
        "You can now jump twice in every miniature. Land to recharge.",
        null,
        4,
      );
    else if (restored() === 45 && !book.glassFinal) {
      book.glassFinal = true;
      shot(
        "The window opens",
        "A knock came from our side of the glass. Grandfather waited in the garden, holding two cups of tea.",
        null,
        7,
      );
    }
    save();
    tell(
      title +
        "   " +
        elapsedRun.toFixed(1) +
        " s    " +
        found.size +
        (found.size === 1 ? " memory" : " memories"),
    );
  }
  function heat(i) {
    return 0.5 + 0.5 * sin(t * 2.55 + i * 2);
  }
  function simulate(dt, drive) {
    t += dt;
    elapsedRun += dt;
    const index = clamp(Math.floor(-pos.z / length), 0, bridges.length - 1);
    const b = bridges[index];
    const icy = b.kind === "ice" && abs(pos.z - b.cz) < 3.6;
    const brake = keys.ShiftLeft || keys.ShiftRight;
    let speed = brake ? 2.6 : small ? 8.75 : 8.1;
    let k = 1 - exp(-dt * (brake ? 24 : !grounded ? 6 : icy ? 2.55 : 11));
    velocity.x = mix(velocity.x, drive.x * speed, k);
    velocity.z = mix(velocity.z, drive.z * speed, k);
    if (b.kind === "wind" && abs(pos.z - b.cz) < 3.7)
      velocity.x += dt * (small ? 69 : 8) * (index % 2 ? 1 : -1);
    if (grounded) coyote = 0.11;
    else coyote -= dt;
    if (grounded) extra = permanent || found.size > 0;
    if (buffer > 0 && (coyote > 0 || extra)) {
      if (coyote <= 0) extra = false;
      velocity.y = 8.1;
      grounded = false;
      coyote = buffer = 0;
      note(22, 0.42);
    }
    buffer -= dt;
    const r = small ? 0.36 : 0.76;
    const prev = pos.clone();
    velocity.y -= dt * (world === 4 ? 15 : 23);
    pos.addScaledVector(velocity, dt);
    const u = b.cz - pos.z,
      dx = pos.x - b.cx - u * b.slope;
    let onPad = anchors.some(
      (a) => (a.x - pos.x) ** 2 + (a.z - pos.z) ** 2 < padRadius ** 2,
    );
    let support =
      onPad ||
      islets.some((a) => (a.x - pos.x) ** 2 + (a.z - pos.z) ** 2 < 3.96) ||
      (abs(u) <= 5.51 && abs(u) >= b.gap && abs(dx) < b.half);
    if (abs(u) < r + 0.24 && abs(dx) < b.half + r && pos.y > -0.28) {
      if (
        (b.kind === "low" && (!small || pos.y > 0.22)) ||
        (b.kind === "wall" && !b.broken && small)
      ) {
        pos.z = b.cz + (prev.z > b.cz ? 1 : -1) * (r + 0.25);
        velocity.z = 0;
      } else if (b.kind === "wall" && !b.broken) {
        b.broken = true;
        b.hit = t;
        note(9, 0.47);
      } else if (
        b.kind === "heat" &&
        heat(index) > 0.49 &&
        pos.y < heat(index) * 1.9
      ) {
        miss();
        return;
      }
    }
    grounded = support && prev.y >= -0.04 && pos.y <= 0 && velocity.y <= 0;
    if (grounded) {
      pos.y = 0;
      velocity.y = 0;
      if (onPad && checkpoint < anchors.length - 1) {
        const a = anchors[checkpoint + 1];
        if (Math.hypot(pos.x - a.x, pos.z - a.z) < 2.65) {
          checkpoint++;
          note(18 + checkpoint, 0.73);
          if (checkpoint === layout.length) {
            leave(true);
            return;
          }
          persist();
        }
      }
    }
    for (let { stone, i } of gems)
      if (
        !found.has(i) &&
        Math.hypot(pos.x - stone.position.x, pos.z - stone.position.z) < 1.04 &&
        abs(pos.y) < 1.6
      ) {
        found.add(i);
        extra = true;
        note(36, 1.3);
        persist();
        tell("Jump again in midair. Land to recharge.");
      }
    if (pos.y < -3.8 || pos.z < anchors[checkpoint].z - 16) miss();
  }
  function update(dt) {
    const drive = inputs();
    const n = max(1, Math.ceil(dt * 120));
    for (let j = 0; j < n && marble; j++) simulate(dt / n, drive);
    if (!marble) return;
    const r = small ? 0.36 : 0.76;
    orb.position.copy(pos);
    orb.position.y += r;
    orb.scale.setScalar(mix(orb.scale.x, r, 1 - exp(-dt * 24)));
    const axis = V(velocity.z, 0, -velocity.x);
    if (axis.lengthSq() > 0.001)
      orb.rotateOnWorldAxis(axis.clone().normalize(), (axis.length() * dt) / r);
    shadow.position.set(pos.x, 0.065, pos.z);
    shadow.scale.setScalar(r * 0.91);
    shadow.visible = pos.y >= -0.01;
    shadow.material.opacity = 0.5 / (1 + max(0, pos.y));
    core.material.color.set(small ? 0x7ef4ff : 0xffbb24);
    scenery(t, pos);
    for (let [i, b] of bridges.entries()) {
      if (b.fire) b.fire.scale.y = 0.04 + heat(i) * 1.9;
      if (b.wall && b.broken) {
        let f = t - b.hit;
        b.wall.visible = f < 0.75;
        for (let [k, pane] of b.wall.children.entries()) {
          if (pane.userData.rest) {
            pane.position
              .copy(pane.userData.rest)
              .add(V((k - 3) * f, 4 * f - 12 * f * f, -3 * f));
            pane.rotation.x = f * (k + 1);
          } else pane.visible = false;
        }
      }
      b.stream?.forEach((a, j) =>
        a.position.set(
          b.cx + (((t * 1.6 + j * 0.32) % 1) - 0.5) * 5 * (i % 2 ? 1 : -1),
          0.38 + 0.21 * (j % 3),
          b.cz + sin(j * 3) * 2.4,
        ),
      );
    }
    for (let { stone, i } of gems) {
      stone.rotation.y = t * 2;
      stone.visible = !found.has(i);
    }
    candles.forEach((a, i) =>
      a.material.color.set(i <= checkpoint ? 0xffbf4d : rim),
    );
    crown.rotation.z = t * 0.46;
    cameraPoint.lerp(pos, dt === 0 ? 1 : 1 - exp(-dt * 10));
    cam.position.set(cameraPoint.x * 0.82, 12.2, cameraPoint.z + 6.4);
    cam.lookAt(cameraPoint.x * 0.82, 0, cameraPoint.z - 3.55);
    sun.target.position.copy(cameraPoint);
    sun.target.updateMatrixWorld();
    sun.position.copy(cameraPoint).add(V(19, 36, -27));
    const next = bridges[checkpoint],
      passed = pos.z < next.cz - 1.1;
    let hint = glassHints[next.kind];
    if (pos.z < next.cz - 6.8)
      hint = "Return to the unlit circle or press R to retry.";
    else if (passed) hint = "Land on the next brass circle.";
    else if (next.kind === "low" && small) hint = "Roll through the blue arch.";
    else if (next.kind === "heat" && heat(checkpoint) < 0.31)
      hint = "The vent is cool. Cross now.";
    goal(hint);
    info("Checkpoint " + checkpoint + " of " + layout.length);
    const caption =
      (small ? "Small" : "Heavy") +
      "     " +
      found.size +
      " of 3 memories" +
      (extra ? "     Air jump" : "");
    if (stats.textContent !== caption) stats.textContent = caption;
    const msg = small ? "Grow" : "Shrink";
    if (label.textContent !== msg) label.textContent = msg;
  }
  marble = {
    update,
    jump,
    change,
    leave,
    retry,
    pos,
    bridges,
    anchors,
    get checkpoint() {
      return checkpoint;
    },
    get small() {
      return small;
    },
    get grounded() {
      return grounded;
    },
    get t() {
      return t;
    },
    get fallen() {
      return fallen;
    },
  };
  document.body.classList.add("rolling");
  $("#rollHUD").hidden = false;
  $("h1").textContent = title;
  $("#chapter").textContent = courseNames[world];
  label.onclick = change;
  $("#leapGlass").onclick = jump;
  $("#quitGlass").onclick = () => leave(false);
  yaw = pitch = 0;
  veil = 0.6;
  update(0);
}
function glassScenery(root, world, anchors, rand, ink, rim) {
  const pillars = [],
    caps = [],
    branches = [],
    lamps = [],
    leaves = [],
    dust = [];
  let deepZ = anchors.at(-1).z;
  const glow = new T.MeshBasicMaterial();
  const colors = [0, 0x2c7964, 0x8ac8da, 0x98443a, 0x633a88];
  for (let j = 0; j < anchors.length * 16; j++) {
    const side = j % 2 ? 1 : -1,
      x = side * (10 + rand(24)),
      z = 12 + rand(-deepZ + 33) * -1;
    const h = rand(15) + 1,
      w = 1 + rand(3.4);
    pillars.push([x, h / 2 - 12, z, w, h, w, ink, 0.02, j * 0.31, 0.05]);
    caps.push([
      x,
      h - 12,
      z,
      w * 1.14,
      0.43,
      w * 1.14,
      colors[world],
      0,
      j * 0.31,
    ]);
    if (world === 1) {
      for (let k = 0; k < 4; k++) {
        let a = rand(tau);
        branches.push([
          x + 0.86 * cos(a),
          h - 11,
          z + 0.86 * sin(a),
          0.28,
          3,
          0.24,
          0x624133,
          0.31,
          j,
          0.54,
        ]);
        leaves.push([
          x + 1.4 * cos(a),
          h - 10,
          z + 1.4 * sin(a),
          w * 0.73,
          0.97,
          w * 0.68,
          k % 2 ? 0x46733e : 0x479674,
          0,
          a,
          0.13,
        ]);
      }
    } else if (world === 2)
      branches.push([x, h - 11, z, w, 3 + rand(7), w, 0xc1f4ff, 0.25, j, 0.23]);
    else if (world === 3) {
      for (let l = 0; l < 7; l++)
        lamps.push([
          x,
          h - 13 - l * 1.21,
          z,
          w * 1.016,
          0.13,
          w * 1.016,
          0xff974a,
          0,
          j * 0.31,
        ]);
      branches.push([x, h - 11, z, 0.41, 5, 0.41, 0x382733]);
    } else
      leaves.push([
        x,
        h - 9,
        z,
        w * 0.73,
        w * 0.73,
        w * 0.73,
        j % 2 ? 0xc275be : 0x6764ac,
      ]);
  }
  for (let i = 0; i < 1500; i++)
    dust.push(rand(43) - 21, rand(19) - 10, rand(-deepZ + 27) + deepZ - 14);
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(dust, 3));
  const particle = new T.Points(
    g,
    glimmers(
      new T.PointsMaterial({
        size: world === 2 ? 0.16 : 0.09,
        color: world === 3 ? 0xffce72 : 0xffffff,
        transparent: true,
        opacity: 0.75,
      }),
    ),
  );
  root.add(particle);
  const under = mesh(
    root,
    new T.PlaneGeometry(150, -deepZ + 120).rotateX(-PI / 2),
    world === 4 ? 0x181532 : world === 3 ? 0xb94722 : 0x207c87,
    0,
    -10,
    deepZ * 0.5,
  );
  under.castShadow = false;
  batch(root, new T.CylinderGeometry(1, 1.1, 1, 7), pillars, false);
  batch(root, new T.CylinderGeometry(1, 1, 1, 7), caps, false);
  if (leaves.length) batch(root, round, leaves, false);
  if (branches.length) batch(root, world === 2 ? cone : rod, branches, false);
  if (lamps.length)
    batch(root, new T.CylinderGeometry(1, 1, 1, 7), lamps, false, glow);
  const floater = seq(15, (i) => {
    const a = group(root);
    mesh(a, round, colors[world], 0, 0, 0, 1.24, 0.8, 1.17);
    ring(a, 0, 0, 0, 1.67, rim).rotation.x = 1.12;
    return a;
  });
  return (t, pos) => {
    particle.position.y = sin(t * 0.73) * 2;
    floater.forEach((a, i) => {
      a.position.set(
        8 * sin(i * 1.78 + t * 0.17),
        -5.7 + sin(t + i),
        (deepZ * i) / 15,
      );
      a.rotation.y = t * 0.28 + i;
    });
  };
}

const glassLetters = [
  "Grandfather taught me to blow glass with a straw and a bowl of soapy water.",
  "In winter we pressed the bubbles against the window. Some lasted until breakfast.",
  "The year I turned eight, he put a door in one.",
  "We had to keep the stove lit. The walls were only a breath thick.",
  "A boy tapped on the other side of the ice. I tapped back.",
  "He said their nights grew longer every time we turned down the lamp.",
  "I planted a plum stone beside his house. By supper it was a forest.",
  "Grandfather measured the rings. A minute here cost them a year.",
  "The boy had grown old before I could ask his name.",
  "I begged Grandfather to crack the glass. He asked what they would breathe.",
  "He built a furnace inside the city. They sent back a drawing of the sun.",
  "There was a little empty chair beside it, just my size.",
  "I know where he went now. Someone had to hold the sky up.",
  "I found the straw in his coat. There was still a bubble on the end.",
  "I opened my hand. Inside the bubble, a girl and her grandfather were making a door.",
];
function glassNotes() {
  const n = Object.values(book.prisms || {}).reduce((a, b) => a + b, 0);
  return (
    "<h3>The other side of the glass</h3><p>" +
    n +
    " of 45 memories. Jump to the rose islands to earn a second jump. Finish courses with three memories in total to keep it. Each course records your best count.</p>" +
    glassLetters
      .map((l, i) => (book.prisms?.[i] ? "<p>" + l + "</p>" : ""))
      .join("")
  );
}
function courseList() {
  const list = document.createElement("div");
  list.id = "courseList";
  list.innerHTML =
    "<h3>Practice</h3><p>Play any course. Practice improves your records and memories. Return to the story to earn materials.</p>";
  crossingsGlass.forEach(([title, world], id) => {
    const b = document.createElement("button"),
      record = book.glassTimes?.[id];
    b.innerHTML =
      "<span>" +
      title +
      "</span><small>" +
      courseNames[world] +
      "    " +
      (book.prisms?.[id] || 0) +
      " of 3" +
      (record ? "    " + record.toFixed(1) + " s" : "") +
      "</small>";
    b.onclick = () => {
      if (film || marble) return;
      $("#book").hidden = true;
      playMarble(world, id, null);
    };
    list.append(b);
  });
  $("#entries").append(list);
}
