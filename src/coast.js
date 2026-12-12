let chambersMode = false;
const onCoast = () => mode === 4 && !expedition && !skyChapter && !chambersMode;
$("#shore").onclick = () => {
  chambersMode = !chambersMode;
  start(4);
};
const coastLines = [
  "My brother held the gate. I ran for the boat.",
  "I jumped overboard when I heard him calling.",
  "The drowned gave me their wings. Now I can go back.",
];
const shores = [
  [0, 0, 64, 13, "The ferry landing"],
  [-48, -105, 47, 22, "The windmill"],
  [106, -68, 62, 34, "Cinder village"],
  [-138, 36, 58, 16, "The lavender grove"],
  [76, 143, 64, 26, "The observatory"],
  [0, -236, 51, 28, "The gate"],
  [-166, -187, 46, 47, "West crag"],
  [182, 32, 40, 14, "The shallows"],
];
function coastGround(x, z) {
  let y = -4;
  for (let [a, b, w, h] of shores) {
    let u = (x - a) / w,
      v = (z - b) / w,
      d = u * u + v * v;
    if (d < 1.4) y = max(y, h * (1 - smooth(0.04, 1.18, d)) - 4);
  }
  return (
    y +
    (0.48 * sin(x * 0.24 + z * 0.09) +
      0.34 * cos(z * 0.38) +
      1.2 * sin(x * 0.1) * cos(z * 0.13)) *
      smooth(0, 10, Math.hypot(x, z))
  );
}
function archipelago(solids) {
  setup(0x183f74, 0xffc495, 0.0046);
  let land = terrain(
    coastGround,
    (x, z, y) =>
      y < 1.5
        ? 0xf3ce94
        : y > 36
          ? 0xccced6
          : y > 24
            ? 0x797273
            : x < -80
              ? 0x926788
              : z < -175
                ? 0x497677
                : 0x93a049,
    650,
    352,
  );
  land.material.flatShading = false;
  const sea = mesh(
    scene,
    new T.PlaneGeometry(1480, 1480).rotateX(-PI / 2),
    lakeMaterial(0x086e83),
  );
  sea.castShadow = sea.receiveShadow = false;
  const needles = [],
    rock = [],
    tile = [],
    light = [],
    pine = [],
    bark = [],
    flowers = [],
    orchard = [];
  // Offset ridges leave a low saddle behind the eclipse.
  const ridge = [];
  for (let j = 0; j < 240; j++) {
    let a = j * 2.4,
      d = r(313, 474),
      h = r(40, 174);
    ridge.push([
      d * sin(a),
      -14,
      d * cos(a),
      r(30, 89),
      h *
        (0.6 + 0.4 * sin(5 * a)) *
        (0.26 + 0.74 * smooth(0.04, 0.5, abs(sin(a)))),
      r(34, 82),
      0x3c4966,
      0.08,
      a,
      r(-0.26, 0.26),
    ]);
  }
  for (let [cx, cz, w, h] of shores) {
    for (let j = 0; j < 490; j++) {
      let a = r(0, tau),
        d = w * sqrt(r(0.05, 1.16)),
        x = cx + d * sin(a),
        z = cz + d * cos(a),
        y = coastGround(x, z);
      let l = r(0.25, 2.5);
      if (y < 2)
        rock.push([
          x,
          y - 0.64,
          z,
          l,
          l * 0.72,
          l * 0.89,
          0x545166,
          a,
          j,
          0.16,
        ]);
      else if (j % 4 === 0 && abs(x) > 7) {
        let s = r(0.65, 1.6);
        if (cx === -138 && j % 16 === 0) orchard.push([x, y, z, s]);
        else {
          bark.push([x, y + s, z, 0.2 * s, 4 * s, 0.2 * s, 0x493038]);
          for (let k = 0; k < 21; k++) {
            let a = k * 2.4,
              l = s * (1.25 - k * 0.043);
            needles.push([
              x + l * 0.72 * cos(a),
              y + (1.8 + k * 0.18) * s,
              z + l * 0.72 * sin(a),
              l * 0.54,
              s * 0.63,
              l * 0.86,
              [0x1f4945, 0x2d6056, 0x437969][k % 3],
              0.54,
              -a + PI / 2,
              0.12,
            ]);
          }
          for (let k = 0; k < 4; k++)
            pine.push([
              x,
              y + (2.1 + k) * s,
              z,
              (1.7 - 0.29 * k) * s,
              3 * s,
              (1.7 - 0.29 * k) * s,
              [0x143f43, 0x265656, 0x387265, 0x628657][k],
            ]);
        }
      } else if (y > 2)
        for (let k = 0; k < 7; k++)
          flowers.push([
            x + r(-0.8, 0.8),
            y + r(0.01, 0.26),
            z + r(-0.8, 0.8),
            0.13,
            0.17,
            0.12,
            j % 3 ? 0xffbf63 : 0xfff4cd,
          ]);
    }
  }
  grass(scene, coastGround, (x, z) => coastGround(x, z) > 1, 19000);
  trees(scene, orchard, [0xe8778e, 0xe6a4c7, 0xa766a0]);
  // A broken aqueduct points at the last island. Each span has a navigable arch.
  for (let i = 0; i < 12; i++) {
    let x = 25,
      z = -29 - i * 16,
      h = 32 + i * 0.68;
    if (i === 5 || i === 8) continue;
    solids.push({ x, z, w: 2.5, d: 2, top: h + 0.75 });
    tile.push(
      [x, h / 2 - 3, z, 5, h + 6, 4, 0x554858],
      [x, h, z, 6, 1.5, 6, 0xb07a53],
    );
    if ([4, 7, 11].includes(i)) continue;
    solids.push({ x, z: z - 8, w: 2.5, d: 8.05, top: h + 1.6, low: h - 0.2 });
    for (let j = 0; j < 18; j++) {
      let a = (PI * (j + 0.5)) / 18;
      tile.push([
        x,
        h - 9 + 8 * sin(a),
        z - 8 + 8 * cos(a),
        4.6,
        2.1,
        1.48,
        j % 3 ? 0x966851 : 0xe6ba82,
        -a + PI / 2,
      ]);
    }
    tile.push([x, h + 1, z - 8, 5, 1.2, 16.1, 0x483c51]);
    light.push([x - 2.52, h + 1, z - 8, 0.12, 0.16, 16, 0xffc467]);
  }
  for (let i = 0; i < 24; i++) {
    let a = i * 2.4,
      d = r(12, 41),
      x = 106 + sin(a) * d,
      z = -68 + cos(a) * d,
      y = coastGround(x, z),
      h = r(4, 10);
    solids.push({ x, z, w: 2.5, d: 2.5, top: y + h + 0.35 });
    tile.push(
      [x, y + h / 2 - 3, z, 5, h + 6, 5, 0xb65b43],
      [x, y + h, z, 6, 0.65, 6, 0x442a45],
    );
    pine.push([x, y + h + 2, z, 4, 4, 4, 0x513451]);
    for (let j = 0; j < 3; j++)
      for (let k of [-1, 1])
        light.push([
          x + k * 1.22,
          y + h - 1.5 - j * 2,
          z + 2.52,
          0.68,
          1.1,
          0.09,
          0xffcb65,
        ]);
  }
  const mill = group(scene, -55, coastGround(-55, -105), -105);
  mesh(mill, new T.CylinderGeometry(2.3, 4, 16, 18), 0xecd4ac, 0, 6, 0);
  mesh(mill, cone, 0x9e4042, 0, 16, 0, 3.7, 5, 3.7);
  const blades = group(mill, 0, 12, 3.5);
  for (let i = 0; i < 4; i++) {
    let arm = group(blades);
    arm.rotation.z = (i * PI) / 2;
    box(arm, 0x473742, 0, 5, 0, 0.27, 10, 0.3);
    box(arm, 0xffddae, 1, 6, 0, 1.8, 7, 0.1);
    for (let j = 3; j < 10; j++) box(arm, 0x824931, 1, j, 0.1, 2, 0.11, 0.1);
  }
  let sphere = group(scene, 84, coastGround(84, 143) + 9, 143);
  for (let i = 0; i < 7; i++)
    ring(sphere, 0, 0, 0, 8 + i * 0.2, 0xffbb63).rotation.y = i * 0.46;
  for (let side of [-1, 1]) {
    for (let j = 0; j < 5; j++) {
      let x = side * (13 + j * 4),
        h = 60 - j * 9;
      tile.push([x, h / 2, -242, 4, h, 9, 0x293248]);
      pine.push([x, h + 5, -242, 3, 12, 4, 0xdca766]);
    }
  }
  const eclipse = group(scene, 0, 56, -246);
  mesh(eclipse, round, 0x160f27, 0, 0, 0, 19, 19, 3, true);
  for (let j = 0; j < 5; j++)
    ring(eclipse, 0, 0, 0, 19 + j * 0.8, 0xffbb68).rotation.x = 0.06 * j;
  for (let j = 0; j < 70; j++) {
    let a = (j * tau) / 70;
    box(
      eclipse,
      0xffd598,
      25 * sin(a),
      25 * cos(a),
      0,
      0.14,
      j % 5 ? 2 : 7,
      0.2,
      true,
    ).rotation.z = -a;
  }
  batch(scene, new T.CylinderGeometry(0.13, 1, 2, 7), ridge, false);
  groundCover(
    scene,
    ball,
    needles,
    new T.MeshStandardMaterial({ flatShading: true }),
    120,
  );
  if (!isSoftware) batch(scene, ball, rock, false);
  dress(batch(scene, cube, tile), 1, 1.5, 2, 0.065);
  // One continuous canopy retains the full silhouette in software.
  if (isSoftware) {
    const crowns = bark.map(([x, y, z, w]) => {
      const scale = w * 5;
      return [
        x,
        y + 2.6 * scale,
        z,
        1.85 * scale,
        6 * scale,
        1.85 * scale,
        0x265656,
      ];
    });
    batch(scene, cone, crowns);
  } else batch(scene, cone, pine);
  batch(scene, rod, bark);
  groundCover(
    scene,
    ball,
    flowers,
    new T.MeshStandardMaterial({ flatShading: true }),
    75,
  );
  batch(scene, cube, light, false, new T.MeshBasicMaterial());
  return (t) => {
    blades.rotation.z = t * 0.47;
    sphere.rotation.y = t * 0.34;
    eclipse.rotation.z = t * 0.06;
  };
}

function coast() {
  const solids = [],
    animate = archipelago(solids),
    player = ranger(),
    brother = ranger(true),
    speed = V();
  const pos = (i) => {
    let [x, z] = shores[i];
    return V(x, coastGround(x, z), z);
  };
  const target = pos(5);
  brother.position.copy(target);
  brother.rotation.y = PI;
  const held = (book.rescues ??= []);
  let collected = new Set(book.caught || []),
    fly = false,
    wing = 0,
    focus = null,
    ending = false,
    point = collected.size;
  p.copy(pos(0));
  pitch = -0.065;
  $("#chapter").textContent = "The drowned coast";
  // A closed migration path doubles as a hands-free trip around the coast.
  const route = new T.CatmullRomCurve3(
    [
      [-10, 15, -13],
      [-68, 37, -96],
      [-153, 68, -184],
      [0, 75, -224],
      [92, 58, -80],
      [164, 45, 32],
      [70, 51, 141],
      [-125, 36, 48],
    ].map((a) => V(...a)),
    true,
  );
  const rayfish = flightCreature(scene, crossings[4].colors, true);
  rayfish.scale.setScalar(3.2);
  let riding = false,
    along = 0,
    assist = false;
  function board() {
    if (film || ending || riding || p.distanceTo(rayfish.position) > 46) return;
    riding = true;
    fly = false;
    assist = false;
    speed.set(0, 0, 0);
    note(26);
    tell("Space to jump off and fly");
  }
  const ride = tag(rayfish, "Ride the sky ray", board, 2.9, 52);
  const wings = [-1, 1].map((side) => {
    let g = group(player, 0, 1.48, 0);
    for (let j = 0; j < 16; j++) {
      let f = j / 15;
      const feather = mesh(
        g,
        round,
        j % 3 ? 0xffeaba : 0x80f7ff,
        side * (0.32 + f * 3.1),
        0.8 * sin(f * 2.55),
        0.5 + 0.3 * f,
        0.163,
        0.105,
        1.36 - 0.74 * f,
        true,
      );
      feather.rotation.y = side * (0.08 + 0.56 * f);
    }
    return g;
  });
  const calls = [
    [
      "Neri",
      "The wind tore my letters out of my hands. Will you catch them?",
      "One envelope has your name on it. Ivo paid for two tickets.",
    ],
    [
      "Sol",
      "The fire took our roofs. I can still hear the swifts under the tiles.",
      "Three small hearts beat inside your coat. Ivo opened the cages before the fire.",
    ],
    [
      "Ona",
      "I planted a tree for each of my daughters. Follow the blooms to find them.",
      "They’re taller than I am now. Tell Ivo I kept his scarf.",
    ],
    [
      "Tavi",
      "My constellations drifted out to sea. Bring me the brightest three.",
      "I watched your brother turn the ferry around. He was looking for you.",
    ],
  ];
  // Flocks move through distinct habitats. A call starts pursuit, but never locks travel.
  const homes = calls.map(([name, line, finish], i) => {
    const origin = pos(i + 1),
      host = ranger();
    host.position.copy(origin);
    const lamp = group(scene, origin.x, origin.y + 4, origin.z);
    mesh(lamp, round, 0xffc766, 0, 0, 0, 0.64, 1, 0.64, true);
    ring(lamp, 0, 0, 0, 1.55, 0xffd577);
    const motes = Array.from({ length: 3 }, (_, j) => {
      let a = group();
      a.name = "voice";
      let col = [0xffebac, 0x9dfdff, 0xff88bd, 0xffdc54][i];
      mesh(a, round, col, 0, 0, 0, 0.43, 0.43, 0.43, true);
      for (let s of [-1, 1])
        mesh(a, round, col, s * 0.72, 0, 0, 0.87, 0.09, 0.37, true);
      return a;
    });
    let mark = tag(
      host,
      "Hear " + name,
      () => {
        if (film || p.distanceTo(origin) > 17) return;
        assist = false;
        focus = i;
        point = 0;
        collected.clear();
        book.caught = [];
        book.focus = i;
        save();
        shot(name, line, origin.clone().add(V(0, 1.7, 0)), 5, 4);
      },
      3,
      24,
    );
    return { origin, host, lamp, motes, mark, name, finish };
  });
  if (Number.isInteger(book.focus) && !held.includes(book.focus))
    focus = book.focus;
  const talk = tag(
    brother,
    "Talk to Ivo",
    () => {
      if (film || p.distanceTo(target) > 18) return;
      ending = true;
      shot(
        "Ivo",
        held.length === 4
          ? "Every light is back. We can leave the gate open for whoever comes next."
          : "I stayed so the others could cross. Will you stay with me, or take me home?",
        target.clone().add(V(0, 1.5, 0)),
        5,
        4,
      );
    },
    3,
    26,
  );
  function end(choice) {
    if (!ending) return;
    ending = false;
    book.fate = choice;
    save();
    shot(
      "The last ferry",
      book.passages?.length === 3
        ? choice === "stay"
          ? book.passages.includes(0)
            ? "Ada, Sol and Kit marked a new route between the lamps. Ivo and I take the first watch."
            : "All three travelers sailed. Ivo and I keep the lamps burning in the empty harbor."
          : book.passages.includes(1)
            ? "Our friends kept two seats on the ferry. Ivo falls asleep before the shore disappears."
            : "Three households wave us off. For once Ivo lets the islanders tend the lighthouse."
        : choice === "stay"
          ? "We light two lanterns on the pier. In the dark, a third answers."
          : held.length === 4
            ? "The ferry is full of familiar voices. For the first time in years, my brother sleeps."
            : "Ivo steps aboard. For miles we hear the wind calling out the names of those still lost.",
      brother.position.clone(),
      7,
      10,
    );
  }
  const stay = tool("Keep the lighthouse", () => end("stay")),
    home = tool("Sail together", () => end("sail"));
  const leave = tool("Keep exploring", () => (ending = false));
  let objective = target;
  function face() {
    assist = focus !== null;
    if (riding) return;
    aimCall();
  }
  function aimCall() {
    let d = objective.clone().sub(p);
    yaw = Math.atan2(-d.x, -d.z);
    pitch = clamp(Math.atan2(d.y, Math.hypot(d.x, d.z)) - 0.065, -0.7, 0.55);
  }
  const guide = tool("Face call", face);
  extraKey = (k) => {
    if (k === "KeyF") face();
  };
  function change() {
    if (riding) {
      riding = false;
      p.y += 3;
      speed.set(0, 0, 0);
    }
    fly = !fly;
    speed.y = fly ? 9 : -5;
    note(fly ? 24 : 12);
  }
  journal = () =>
    "<p>Find Ivo beneath the eclipse. You can fly straight to him or help the islanders first. Return to him whenever you like.</p><p>Spread your wings and move forward. Look up to climb or down to dive. Fold your wings to land. Skim the sea on foot. Select Face call to track a flying light as you move. Drag to steer freely. Click the passing sky ray for a ride. Jump off above any island.</p>" +
    calls
      .map(
        ([n, , line], i) =>
          "<h3>" +
          shores[i + 1][4] +
          "</h3><p>" +
          n +
          ". " +
          (held.includes(i) ? line : "Listen for a call near the lantern.") +
          "</p>",
      )
      .join("") +
    (book.fate
      ? "<p>" +
        (book.fate === "stay"
          ? "You keep the lighthouse with Ivo."
          : "Ivo sails with you.") +
        "</p>"
      : "");
  const trail = Array.from({ length: 36 }, () =>
    mesh(scene, ball, 0xffdfa1, 0, 0, 0, 0.08, 0.08, 0.08, true),
  );
  const forward = V();
  const harbor = harborWatch();
  const watch = nightWatch(pos);
  update = (dt) => {
    let t = elapsed;
    animate(t);
    if (harbor(dt, riding || ending)) {
      watch(dt, true);
      guide.hidden = true;
      ride.enabled = false;
      talk.enabled = false;
      stay.hidden = leave.hidden = home.hidden = true;
      for (let h of homes) h.mark.enabled = false;
      fly = false;
      assist = false;
      speed.set(0, 0, 0);
      player.position.copy(p).add(V(0, 0, -2).applyAxisAngle(V(0, 1, 0), yaw));
      player.rotation.set(0, yaw, 0);
      player.tick(t, false);
      for (let a of [...wings, ...trail]) a.visible = false;
      return;
    }
    for (let a of wings) a.visible = true;

    // Wait by the landing until the player leaves or boards.
    if (riding || along > 0 || p.lengthSq() > 245)
      along = (along + dt / 82) % 1;
    rayfish.position.copy(route.getPointAt(along));
    const heading = route.getTangentAt(along);
    rayfish.rotation.y = Math.atan2(-heading.x, -heading.z);
    rayfish.flap(t * 0.55, false, 0.2);
    rayfish.rotation.z = 0.08 * sin(t * 0.7);
    ride.enabled = !riding && !ending && p.distanceTo(rayfish.position) < 46;
    if (
      assist &&
      focus !== null &&
      !drag &&
      abs(pendingX) + abs(pendingY) < 0.005
    )
      aimCall();
    else if (drag || abs(pendingX) + abs(pendingY) > 0.005) assist = false;
    if (riding) {
      yaw = rayfish.rotation.y;
      pitch = -0.24;
    }

    let input = riding ? V() : inputs(),
      moving = input.lengthSq() > 0.01,
      fast = keys.ShiftLeft || keys.ShiftRight;
    if (ending && moving) ending = false;
    let floor = (x, z) => max(0.08, coastGround(x, z));
    let pace = fly
      ? fast
        ? 41
        : 23
      : floor(p.x, p.z) < 0.2
        ? 16
        : fast
          ? 12
          : 7;
    forward.set(-sin(yaw), 0, -cos(yaw));
    let lift = fly ? input.dot(forward) * sin(pitch + 0.065) * pace : 0;
    speed.x = mix(speed.x, input.x * pace, 1 - exp(-dt * 8));
    speed.z = mix(speed.z, input.z * pace, 1 - exp(-dt * 8));
    speed.y = fly
      ? mix(speed.y, lift, 1 - exp(-dt * 3))
      : max(-36, speed.y - dt * 32);
    p.addScaledVector(speed, dt);
    p.x = clamp(p.x, -277, 277);
    p.z = clamp(p.z, -277, 277);
    let y = floor(p.x, p.z);
    if (!riding)
      for (const s of solids) {
        const dx = p.x - s.x,
          dz = p.z - s.z,
          ox = s.w + 0.35 - abs(dx),
          oz = s.d + 0.35 - abs(dz);
        if (ox <= 0 || oz <= 0 || p.y + 2 < (s.low ?? -Infinity)) continue;
        if (p.y - speed.y * dt >= s.top - 1.1) y = max(y, s.top);
        else if (ox < oz) {
          p.x += Math.sign(dx || 1) * ox;
          speed.x = 0;
        } else {
          p.z += Math.sign(dz || 1) * oz;
          speed.z = 0;
        }
      }
    if (p.y < y + (fly ? 2.2 : 0)) {
      p.y = y + (fly ? 2.2 : 0);
      speed.y = max(speed.y, 0);
    }
    p.y = min(p.y, 126);
    if (riding) {
      p.copy(rayfish.position);
      p.y += 1.32;
      speed.set(0, 0, 0);
      player.rotation.y = yaw;
    }
    player.position.copy(p);
    player.tick(t, moving && !fly);
    if (moving) {
      const delta = Math.atan2(-input.x, -input.z) - player.rotation.y;
      player.rotation.y +=
        Math.atan2(sin(delta), cos(delta)) * (1 - exp(-dt * 12));
    }
    player.rotation.x = mix(
      player.rotation.x,
      fly && moving ? -0.62 : 0,
      1 - exp(-dt * 7),
    );
    player.rotation.z = mix(
      player.rotation.z,
      fly ? 0.35 * (input.z * sin(yaw) - input.x * cos(yaw)) : 0,
      1 - exp(-dt * 6),
    );
    wing = mix(wing, fly ? 1 : 0.001, 1 - exp(-dt * 8));
    wings.forEach((a, j) => {
      a.scale.setScalar(wing);
      a.rotation.z = (j ? 1 : -1) * sin(t * 5) * 0.28;
    });
    trail.forEach((a, j) => {
      let b = j < 2 ? p : trail[j - 2].position;
      if (j < 2)
        a.position.copy(
          player.localToWorld(V((j ? 1 : -1) * wing * 3.1, 1.5, 0.6)),
        );
      else a.position.lerp(b, 1 - exp(-dt * 22));
      a.visible = moving && (fly || y < 0.2);
      a.scale.setScalar((1 - j / 36) * 0.16);
    });
    sun.target.position.copy(p);
    sun.target.updateMatrixWorld();
    sun.position.copy(p).add(V(45, 38, -65));
    sky.material.uniforms.night.value = 0.18 + 0.13 * sin(t * 0.017);
    if (book.fate === "stay") {
      sky.material.uniforms.night.value = 0.72;
      sun.intensity = 1.6;
    } else sun.intensity = 3.15;
    if (book.fate === "sail") {
      brother.position.lerp(p.clone().add(V(2, 0, 1)), 1 - exp(-dt * 3));
      brother.rotation.y = player.rotation.y;
    } else brother.position.copy(target);
    brother.tick(t, book.fate === "sail" && moving);
    brother.wave(t, book.fate !== "sail");
    talk.enabled =
      !watch.active && !riding && !ending && p.distanceTo(target) < 18;
    let near = talk.enabled ? talk : null,
      nearest = Infinity;
    objective = target;
    for (let [i, h] of homes.entries()) {
      let d = p.distanceTo(h.origin),
        done = held.includes(i),
        active = !watch.active && focus === i;
      h.host.tick(t, false);
      h.host.wave(t, !done);
      h.host.rotation.y = Math.atan2(h.origin.x - p.x, h.origin.z - p.z);
      h.lamp.rotation.y = t;
      h.lamp.position.y = h.origin.y + 4 + 0.35 * sin(t * 2);
      h.lamp.visible = !done;
      h.mark.enabled = !watch.active && !riding && !done && !active && d < 17;
      if (h.mark.enabled) near = h.mark;
      if (!done && focus === null && d < nearest) {
        objective = h.origin;
        nearest = d;
      }
      h.motes.forEach((a, j) => {
        a.visible = active && !collected.has(j);
        if (!a.visible) return;
        let angle = j * 2.1 + t * [0.17, 0.38, 0.13, 0.24][i],
          radius = [21, 31, 17, 46][i] + j * 3;
        a.position
          .copy(h.origin)
          .add(
            V(
              radius * cos(angle),
              [6, 13, 3, 22][i] + j * 2 + sin(angle * 3) * 2,
              radius * sin(angle),
            ),
          );
        a.rotation.y = -angle;
        a.rotation.z = sin(t * 7) * 0.26;
        if (!riding && p.distanceTo(a.position) < 6) {
          assist = false;
          a.visible = false;
          collected.add(j);
          point = collected.size;
          book.caught = [...collected];
          save();
          note(21 + point * 4);
          if (point === 3) {
            held.push(i);
            focus = null;
            delete book.focus;
            delete book.caught;
            save();
            shot(h.name, h.finish, h.origin, 5, 7);
          } else tell(point + " of 3 voices");
        }
      });
    }
    if (focus !== null) {
      let h = homes[focus];
      objective = h.motes.find((a) => a.visible)?.position || h.origin;
    }
    if (focus === null && p.distanceTo(target) < 45) objective = target;
    let local = shores.find(([x, z, w]) => Math.hypot(x - p.x, z - p.z) < w);
    info(local?.[4] || "The open sea");
    goal(
      riding
        ? "Jump off above any island. Your wings open automatically."
        : ending
          ? "What do we do now?"
          : near
            ? near.el.textContent
            : focus !== null
              ? "Fly through the lights for " +
                homes[focus].name +
                ".  " +
                point +
                " of 3"
              : book.fate
                ? "Explore the coast."
                : held.length === 4
                  ? "Return to Ivo beneath the eclipse."
                  : "Find Ivo beneath the eclipse or follow a call.",
    );
    meter(
      ending
        ? ""
        : headingTo(objective) + "    " + held.length + " of 4 stories",
    );
    stay.hidden = home.hidden = leave.hidden = !ending;
    guide.hidden = ending || riding || watch.active;
    if (watch.active) {
      assist = false;
      meter("");
    }
    action(
      riding
        ? "Jump off"
        : ending
          ? ""
          : near
            ? near.el.textContent
            : fly
              ? "Fold wings"
              : "Spread wings",
      near ? near.fn : change,
    );
    watch(dt, ending || riding);
    let distance = (riding ? 19 : fly ? 10 : 6) * zoom;
    cam.position.copy(p).addScaledVector(forward, -distance * cos(pitch));
    cam.position.y += 2.3 - distance * sin(pitch);
    cam.position.y = max(
      cam.position.y,
      floor(cam.position.x, cam.position.z) + 1.12,
    );
    cam.lookAt(p.clone().add(V(0, 1.5, 0)));
  };
}
