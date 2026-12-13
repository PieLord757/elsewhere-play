// Red Ash Pass. Only the last safe crossing and the permanent gift are saved.
// A reloaded player starts in human form, with the next animal close by.
function emberMigration(floor, spawn, arch, shifting) {
  const s = (book.migration ??= { phase: 0, index: 0, losses: 0 });
  const at = (x, z, h = 0) => V(x - 360, floor(x - 360, z) + h, z);
  const trails = [
    [at(-17, 383), at(21, 367), at(-14, 347)],
    [at(-26, 332), at(23, 322)],
    [at(0, 300), at(-23, 277), at(9, 254)],
    [at(0, 233)],
    [at(0, 223)],
  ];
  const base = [
    at(0, 401),
    trails[0][2],
    trails[1][1],
    trails[2][2],
    trails[3][0],
    at(0, 223),
  ];
  const checkpoint = () =>
    s.index && s.phase < 3 ? trails[s.phase][s.index - 1] : base[s.phase];
  const dest = () => trails[s.phase]?.[s.index] || base[5];
  const distance = (q) => Math.hypot(p.x - q.x, p.z - q.z);
  const species = () => [1, 5, 7, 7, 0, 0][s.phase];
  let id = 0,
    animal,
    scent = 0,
    howl = 0,
    beat = 0,
    life = 3,
    reflected = 0,
    lock = 0,
    fireZ = 431,
    running = false;
  const needs = () => s.phase < 5 && family(id) !== species();
  const ready = () => !film && !shifting();
  const root = group();
  root.name = "Red Ash Pass";
  const rand = seeded(33449);
  const marker = gem(root, 0, 0, 0, 0x8bfff6);
  const herd = seq(3, (i) => {
    const fawn = creature(2);
    root.add(fawn);
    fawn.scale.multiplyScalar(0.56 + i * 0.065);
    return fawn;
  });
  const heart = group(root);
  const rig = crownBeast(heart, 5);
  heart.position.copy(trails[3][0]);
  const pulse = ring(root, 0, 0, 0, 1);
  pulse.rotation.x = PI / 2;
  pulse.material = new T.MeshBasicMaterial({
    color: 0xff6924,
    depthTest: false,
    transparent: true,
    opacity: 0.86,
  });
  const reflection = ring(root, 0, 0, 0, 1, 0x8dfdfa);
  reflection.rotation.x = PI / 2;
  const tracks = seq(16, () =>
    mesh(root, round, 0xffed95, 0, 0, 0, 0.13, 0.075, 0.24, true),
  );
  const dams = trails[1].map((q, i) => {
    const dam = group(root);
    dam.position.copy(q);
    const logs = [];
    for (let j = 0; j < 7; j++)
      logs.push([
        0,
        0.24 + j * 0.48,
        0,
        0.31,
        7,
        0.31,
        j % 2 ? 0x633221 : 0x864828,
        0,
        0,
        PI / 2 + 0.04 * sin(j),
      ]);
    for (const side of [-1, 1])
      logs.push([side * 2.53, 1.41, 0.36, 0.33, 5, 0.33, 0x352422]);
    finishSurface(batch(dam, rod, logs), "wood", 1, 4);
    solidRock([q.x, q.y + 1.65, q.z, 6.9, 3.45, 1.25], cube, dam);
    const star = mesh(
      dam,
      new T.OctahedronGeometry(0.7),
      0x80f5ff,
      0,
      1.9,
      1,
      1,
      1,
      1,
      true,
    );
    const pool = mesh(
      root,
      new T.CircleGeometry(4, 36),
      lakeMaterial(0x2e9fb9, false),
      q.x,
      q.y + 0.36,
      q.z,
    );
    pool.rotation.x = -PI / 2;
    return { dam, star, pool };
  });
  trails[2].forEach((q) => {
    const frame = group(root);
    frame.position.copy(q);
    const posts = [];
    for (const k of [-1, 1]) {
      posts.push([k * 5, 2.8, 0, 0.46, 7, 0.46, 0x843120]);
      solidTrunk([q.x + k * 5, q.y + 2.8, q.z, 0.36, 7, 0.36]);
      mesh(frame, round, 0xffba50, k * 4, 4.8, 0, 0.43, 0.75, 0.43, true);
    }
    posts.push(
      [0, 6.4, 0, 13, 0.6, 1, 0x441e24],
      [0, 5.5, 0, 12, 0.28, 0.6, 0xd69855],
    );
    finishSurface(batch(frame, cube, posts), "wood", 2, 2);
  });
  const smoke = emberFront(root, floor, rand);
  const grove = group(root),
    village = group(root);
  for (const side of [-1, 1]) {
    const trunks = [],
      tops = [],
      stones = [],
      roof = [];
    for (let i = 0; i < 95; i++) {
      const z = 416 - i * 2.1,
        x = -360 + side * (36 + rand(10)),
        y = floor(x, z),
        h = 8 + rand(14);
      trunks.push([
        x,
        y + h * 0.39,
        z,
        0.15 + h * 0.017,
        h * 0.82,
        0.15 + h * 0.017,
        0x37232b,
      ]);
      for (let k = 0; k < 3; k++)
        tops.push([
          x,
          y + h * (0.55 + k * 0.2),
          z,
          h * (0.26 - k * 0.048),
          h * 0.69,
          h * (0.26 - k * 0.048),
          [0x182837, 0x254141, 0x344e3f][k],
        ]);
    }
    for (const t of trunks) solidTrunk(t);
    finishSurface(batch(root, rod, trunks), "bark");
    if (typeof window !== "undefined" && !isSoftware)
      batch(root, woodlandCross(2.5, 1.35), tops, true, woodlandMat("pine"));
    else batch(root, cone, tops);
    for (let j = 0; j < 5; j++) {
      const v = at(side * (10 + j * 4), 211 + rand(5));
      if (side < 0) {
        stones.push([v.x, v.y + 2, v.z, 3.8, 5, 5, 0xa25735]);
        roof.push([v.x, v.y + 6, v.z, 3.6, 4, 4, 0x453753]);
        box(village, 0xffd779, v.x, v.y + 2, v.z + 2.51, 1, 1.4, 0.1, true);
      } else {
        mesh(grove, rod, 0x4f2a23, v.x, v.y + 4, v.z, 0.65, 10, 0.65);
        mesh(grove, round, 0xe5a522, v.x, v.y + 9, v.z, 4.3, 5, 4.3);
      }
    }
    if (stones.length) {
      batch(village, cube, stones);
      batch(village, cone, roof);
    }
  }
  const chooseVillage = tool("Save the village", () => finish("Village"));
  const chooseGrove = tool("Save the grove", () => finish("Grove"));
  const summon = tool("", call);
  const replay = tool("Another crossing", () => {
    const gift = s.gift;
    book.migration = { phase: 0, index: 0, losses: 0, gift };
    save();
    requestFrontier(true);
  });
  tool("Return to valley", () => requestFrontier(false));
  function call() {
    if (!ready()) return;
    if (!needs()) {
      face();
      return;
    }
    if (!species()) return tell("Return to human form with H.");
    const x = p.x - 9 * sin(yaw) + 4 * cos(yaw),
      z = p.z - 9 * cos(yaw) - 4 * sin(yaw);
    if (!animal || animal.id !== species() || !animal.model)
      animal = spawn(species(), x, z);
    else {
      animal.x = x;
      animal.z = z;
    }
  }
  function face() {
    const q = needs() && animal?.model ? animal.model.position : dest();
    yaw = trailBearing(q, floor);
    pitch = -0.18;
    pendingX = pendingY = 0;
  }
  function reset() {
    p.copy(checkpoint());
    life = 3;
    reflected = beat = lock = howl = scent = 0;
    running = false;
    fireZ = s.phase < 2 ? 428 : checkpoint().z + 29;
    herd.forEach((f, i) =>
      f.position.copy(at(p.x + 360 + (i - 1) * 2, p.z + 4 + i)),
    );
    face();
    if (needs() && species()) call();
  }
  function lose() {
    s.losses++;
    save();
    reset();
    tell("The smoke drove you back. Your last crossing is safe.");
  }
  function advance(title, line) {
    s.phase++;
    s.index = 0;
    save();
    reset();
    shot(
      title,
      line,
      dest()
        .clone()
        .add(V(0, 2, 0)),
      5,
      7,
    );
  }
  function finish(gift) {
    if (!ready() || s.phase !== 4 || id !== 0 || distance(dest()) > 6) return;
    const fresh = s.gift !== "Grove";
    s.gift = gift;
    if (fresh && gift === "Grove" && book.packs) book.packs.heart += 2;
    if (gift === "Village" && book.packs)
      book.packs.heart = min(book.packs.heart, 6 + book.packs.hide * 2);
    advance(
      gift === "Grove" ? "The orchard lives" : "Lanterns in the rain",
      gift === "Grove"
        ? "The village burns. Its people move under the pear trees. Carry two extra hearts into the valley."
        : "The grove becomes a firebreak. The smiths save their tools. Your strikes gain one damage.",
    );
  }
  const gold = () => beat >= 1.55 && beat < 2.25;
  function skill(form) {
    id = form;
    if (!ready()) return false;
    if (needs()) {
      call();
      return false;
    }
    const near = distance(dest());
    if (s.phase === 0) {
      scent = 12;
      if (near < 5.6) {
        note(24);
        if (++s.index === 3)
          advance(
            "The broken mill",
            "Three calves. Two locks. Borrow a bear and break the mill gates to flood a path through the fire.",
          );
        else {
          save();
          face();
          tell("A calf joins you. Follow the warm prints.");
        }
      }
    } else if (s.phase === 1) {
      if (near >= 6.2) {
        face();
        return false;
      }
      if (++s.index === 2)
        advance(
          "Run with us",
          "The water is rising. Become a wolf. Howl to gather the herd, then guide them through the three gates before the flames catch up.",
        );
      else {
        save();
        face();
        tell("One lock left. Listen for the second spring.");
      }
    } else if (s.phase === 2) {
      howl = 5;
      running = true;
    } else if (s.phase === 3) {
      if (near > 12) {
        face();
        return false;
      }
      if (lock > 0) return false;
      if (!gold()) {
        lock = 0.38;
        tell("Wait for the ring to turn gold.");
        return false;
      }
      reflected++;
      beat = 0;
      lock = 0.7;
      note(30);
      if (reflected === 3)
        advance(
          "One last breath",
          "The guardian was holding the fire inside its chest. You have one channel of water left. Take human form at the fork.",
        );
    } else return false;
    return false;
  }
  function tick(dt, form, transfer) {
    id = form;
    const t = elapsed;
    const active = ready() && !transfer && !needs();
    const q = dest();
    const near = distance(q);
    const still = s.phase === 5;
    scene.fog.color.set(still ? 0xfed5a9 : 0xe88e63);
    sky.material.uniforms.high.value.set(still ? 0x4268a3 : 0x39273d);
    sky.material.uniforms.low.value.copy(scene.fog.color);
    sun.color.set(still ? 0xfff8dc : 0xffb87a);
    arch.visible = false;
    lock = max(0, lock - dt);
    scent = max(0, scent - dt);
    if (active && s.phase === 2 && running) {
      howl = max(0, howl - dt);
      fireZ -= dt * 2.9;
      if (fireZ < p.z || herd.some((a) => a.position.z > fireZ)) lose();
    }
    if (s.phase < 2) fireZ = 428;
    smoke(dt, fireZ, s.phase);
    dams.forEach(({ dam, pool, star }, i) => {
      dam.visible = s.phase < 1 || (s.phase === 1 && i >= s.index);
      star.rotation.y = t;
      pool.visible = !dam.visible;
    });

    for (const [i, a] of herd.entries()) {
      a.visible = s.phase === 0 ? i <= s.index : true;
      if (!a.visible) continue;
      let walking = false;
      if (s.phase === 0 && i === s.index) a.position.copy(trails[0][i]);
      else if (s.phase >= 3) a.position.copy(at(8 + i * 2, 244 + i));
      else if (!transfer) {
        const d = distance(a.position);
        const moving = s.phase !== 2 || howl > 0;
        if (d > 3 + i * 0.6 && moving) {
          walking = true;
          const target = p.clone().add(V((i - 1) * 1.5, 0, 0));
          a.position.lerp(target, min(0.5, (dt * 13) / d));
          a.position.y = floor(a.position.x, a.position.z);
          a.rotation.y = Math.atan2(p.x - a.position.x, p.z - a.position.z);
        }
      }
      a.tick(t + i, walking);
    }
    if (
      s.phase === 2 &&
      active &&
      running &&
      near < 6.2 &&
      herd.every((a) => distance(a.position) < 9)
    ) {
      if (++s.index === 3)
        advance(
          "The coal stag",
          "The guardian blocks the last gate. Stand close. Howl as each ring turns gold to send its heartbeat back.",
        );
      else {
        save();
        face();
        note(30);
        tell("Herd safe. Howl for the next gate.");
      }
    }
    heart.visible = s.phase === 3;
    pulse.visible = heart.visible && near < 13;
    if (heart.visible) {
      heart.rotation.y = Math.atan2(
        p.x - heart.position.x,
        p.z - heart.position.z,
      );
      if (active && near < 12) beat += dt * (1 + reflected * 0.1);
      if (beat >= 2.25) {
        beat = 0;
        life--;
        note(1);
        if (life === 0) lose();
      }
      rig.tick(t, beat / 2.25, lock);
      pulse.position.copy(heart.position);
      pulse.position.y += 0.8;
      pulse.scale.setScalar(0.8 + beat * 5.1);
      pulse.material.color.set(gold() ? 0xffdf73 : 0xff5321);
    }
    reflection.visible = howl > 0 || lock > 0;
    reflection.position.copy(p).y += 0.52;
    reflection.scale.setScalar(howl ? 1 + (5 - howl) * 1.6 : 1 + lock * 6);
    for (const [i, o] of tracks.entries()) {
      o.visible = s.phase === 0 && scent > 0 && !needs();
      if (!o.visible) continue;
      o.position.lerpVectors(p, q, (i + 1) / 17);
      o.position.y = floor(o.position.x, o.position.z) + 0.21;
      o.position.x += (i % 2 ? 1 : -1) * 0.24;
      o.rotation.y = yaw;
    }
    village.visible = !still || s.gift === "Village";
    grove.visible = !still || s.gift === "Grove";
    marker.visible = !needs() && !still && s.phase !== 3;
    marker.position.copy(q).y += 2.6 + 0.28 * sin(t * 2);
    marker.rotation.y = t;
    const choosing = s.phase === 4 && !needs() && near <= 6;
    chooseVillage.hidden = chooseGrove.hidden = !choosing;
    replay.hidden = !still;
    summon.hidden = !needs() || !species();
    summon.textContent = "Call " + wildlife[species()];
    btn.hidden = needs() || s.phase >= 4;
    btn.textContent =
      s.phase === 0
        ? near < 5.6
          ? "Gather calf"
          : "Read scent"
        : s.phase === 1
          ? "Smash lock"
          : s.phase === 2
            ? "Howl"
            : gold()
              ? "Howl now"
              : "Wait for gold";
    const label = needs()
      ? "Click a nearby " +
        wildlife[species()].toLowerCase() +
        ". Press C if none are close."
      : s.phase === 0
        ? "Find calf " + (s.index + 1) + " of 3. Read its scent with Space."
        : s.phase === 1
          ? "Break lock " +
            (s.index + 1) +
            " of 2. Use Space within six metres."
          : s.phase === 2
            ? running
              ? "Lead all three calves through gate " + (s.index + 1) + "."
              : "Howl to start the crossing. Stay close to your herd."
            : s.phase === 3
              ? near > 12
                ? "Approach the guardian."
                : gold()
                  ? "Howl now."
                  : "Wait for the gold ring."
              : choosing
                ? "Send water to the grove for health or the village for strength."
                : "Reach the last sluice.";
    goal(
      still
        ? "The " + s.gift.toLowerCase() + " survives. Return to the valley."
        : needs() && !species()
          ? "Press H to return to human form."
          : label,
    );
    meter(
      wildlife[id] +
        (s.phase === 2
          ? "    " +
            (howl ? "Call " + howl.toFixed(1) + " s" : "Howl again") +
            "    Fire " +
            Math.round(fireZ - p.z) +
            " m"
          : s.phase === 3
            ? "    Hearts " + life + "    Echoes " + reflected + " of 3"
            : ""),
    );
    info(
      still ? "The Ember Migration" : headingTo(q) + "    F to face the trail",
    );
    $("#chapter").textContent = "The Ember Migration";
  }
  journal = () =>
    "<h3>The Ember Migration</h3><p>Use F to face your next stop. Click an animal to shift. C calls the form you need. Use Space for scent, strength or a howl. Each howl keeps the calves moving for five seconds. Wait for them at each arch.</p><p>Crossings lost    " +
    s.losses +
    "</p>";
  reset();
  shot(
    "The Ember Migration",
    s.phase === 0
      ? "The herd went north. Three small tracks turn back into the smoke. Borrow the fox and find them."
      : "Smoke still hangs over Red Ash Pass. Your last crossing is marked.",
    dest(),
    6,
    6,
  );
  return {
    tick,
    face,
    call,
    skill,
    get species() {
      return species();
    },
    get rivalRange() {
      return s.phase === 3 ? distance(heart.position) : Infinity;
    },
  };
}
function emberFront(root, floor, rand) {
  const line = group(root, -360, 15, 428);
  const geo = new T.PlaneGeometry(100, 22, 60, 8);
  const clock = { value: 0 };
  const material = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
    uniforms: { clock },
    vertexShader: `varying vec2 st;uniform float clock;
 void main(){
 st=uv;
 vec3 q=position;
 q.z+=sin(uv.x*32.+clock)*1.5+uv.y*3.;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);
 }`,
    fragmentShader: `varying vec2 st;uniform float clock;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),f.x),f.y);}
 void main(){
 vec2 q=vec2(st.x*27.,st.y*4.-clock*2.2);
 q.x+=.8*sin(st.y*9.-clock+st.x*22.);
 float tongues=noise(q)*.62+.28*noise(q*2.7)+.18*noise(q*7.);
 float heat=clamp(tongues+.29-st.y*1.2,0.,1.);
 vec3 tint=mix(vec3(.48,.048,.02),vec3(1.,.36,.04),smoothstep(.16,.46,heat));
 tint=mix(tint,vec3(1.,.92,.5),smoothstep(.43,.84,heat));
 gl_FragColor=vec4(tint,smoothstep(.0,.25,heat)*smoothstep(0.,.05,min(st.x,1.-st.x)));
 }`,
  });
  for (const x of [0, -1, 1]) {
    const flame = mesh(
      x ? root : line,
      geo,
      material,
      x ? -360 + 34 * x : 0,
      x ? 22 : 9,
      x ? 335 : 0,
    );
    flame.castShadow = flame.receiveShadow = false;
    if (x) {
      flame.rotation.y = PI * 0.5;
      flame.scale.x = 1.75;
    }
  }
  const dust = seq(700, () => [rand(64), rand(21), rand(60)]);
  const pos = new T.Float32BufferAttribute(
    new Float32Array(3 * dust.length),
    3,
  );
  const embers = new T.Points(
    new T.BufferGeometry().setAttribute("position", pos),
    new T.PointsMaterial({ color: 0xffb24a, size: 0.083, depthWrite: false }),
  );
  embers.frustumCulled = false;
  root.add(embers);
  const glow = new T.PointLight(0xff6132, 80, 30);
  line.add(glow);
  glow.position.y = 3;
  return (dt, z, phase) => {
    const t = (clock.value += dt);
    line.position.set(-360, floor(-360, z), z);
    material.visible = embers.visible = glow.visible = phase < 5;
    if (phase === 5) return;
    dust.forEach(([x, y, z], i) =>
      pos.setXYZ(
        i,
        p.x + ((x + 2 * t) % 64) - 32,
        p.y + ((y + 3 * t) % 21) - 2,
        p.z + z - 35,
      ),
    );
    pos.needsUpdate = true;
  };
}
