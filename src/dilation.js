// Navigation uses local great circles. Time at Home is the common clock for
// the four failing cryostats, even when their worlds are out of sight.
function dilation(planets, loc, go) {
  const log = (book.returnTrip ??= {
    years: 0,
    steps: [0, 0, 0, 0, 0],
    crew: {},
    cells: 1,
    frozen: 0,
    heat: 0,
    letter: 0,
    fate: "",
    destination: 0,
  });
  const names = ["Mira", "Sol", "Anik", "Ren", "Yue"];
  const limit = [0, 14, 32, 23, 42];
  const rates = [0, 0.24, 0.16, 0.31, 0.45];
  const gifts = [
    "",
    "Shorter jumps",
    "Two stasis cells",
    "Slower ageing",
    "A second sunrise",
  ];
  const lines = [
    "",
    "Sol cuts the jump drive in half. “The other half was ballast. Who signed off on that?”",
    "Anik cracks two seeds and hands you the bright cores. “Plant them in the engine. They grow us time.”",
    "Ren has slept through three wars. She adjusts your clock until the hands turn at half speed.",
    "Yue opens a door in the mirror. Through it you can see Mira blowing out eight candles. “One of us could go back.”",
  ];
  const relics = [
    "",
    "A brass ring, still hot. Inside it someone scratched two names.",
    "An apple wrapped in a map of the orchard.",
    "A pair of gloves. One holds the other.",
    "A photograph of you at the launch. You look so young.",
  ];
  const letters = [
    [0, "I saved your seat. I’ll be eight when you get home, right?"],
    [5, "Dad put wheels on your chair. Now it’s my moon buggy."],
    [
      14,
      "I got the job. I’m building a landing field where our kitchen used to be.",
    ],
    [
      30,
      "You have a grandson. He wants to be a gardener. I can live with that.",
    ],
    [56, "I retired the beacon. Come in low and follow the lamps."],
    [
      81,
      "This is Mira’s son. She made me promise to keep a chair by the window.",
    ],
  ];
  const rescued = () =>
    Object.values(log.crew).filter((v) => v === "alive").length;
  const total = () => Object.keys(log.crew).length;
  const left = (i) => limit[i] - log.years;
  const alive = (i) => log.crew[i] === "alive";
  const title = (i) => loc[i][5];
  const age = () => 7 + Math.floor(log.years);
  const stamp = (i) =>
    log.crew[i]
      ? alive(i)
        ? "aboard"
        : "record recovered"
      : left(i) > 0
        ? left(i).toFixed(1) + " years left"
        : "signal lost";
  const lettersNow = () =>
    letters.reduce((a, [t], i) => (log.years >= t ? i : a), 0);
  const mission = [
    [],
    ["Vent the west stack", "Vent the east stack", "Open the furnace"],
    ["Catch the gold seed", "Intercept the blue seed", "Grow the air garden"],
    ["Take a hot cell", "Reheat at the spring", "Thaw the capsule"],
    ["Power the moon lens", "Turn the mirror", "Catch the reflected ship"],
  ];
  const axis = V(0, 1, 0),
    gold = 0xffc966,
    blue = 0x8cffec,
    iron = 0x34445a,
    ivory = 0xe3daca;
  const coords = [
    [],
    [
      [0.4, 0.26, 1],
      [1, 0.6, -0.48],
      [-0.34, 1, -0.2],
    ],
    [
      [-0.35, -0.2, 1],
      [0.7, 0.65, 0.4],
      [0, 1, -0.55],
    ],
    [
      [-1, 0.12, 0.36],
      [0.25, 1, 0.4],
      [0.36, -0.25, -1],
    ],
    [
      [1, -0.45, 0.13],
      [0.12, 0.88, -0.8],
      [-1, 0.4, 0.3],
    ],
  ];
  const sites = coords.map((list, i) =>
    list.map((pos, j) => {
      const normal = V(...pos).normalize(),
        node = group(planets[i]);
      const tint = [0, 0xff8152, j ? blue : gold, 0xb8eaff, 0xffaded][i];
      function align() {
        node.position.copy(normal).multiplyScalar(loc[i][3]);
        node.quaternion.setFromUnitVectors(axis, normal);
      }
      align();
      const rotor = group(node, 0, 1.5),
        base = group(node);
      const last = j === 2;
      if (last) {
        // Pressure vessel with ribbed collar and an amber observation port.
        mesh(base, round, ivory, 0, 1.17, 0, 0.82, 1.52, 0.82);
        mesh(base, rod, iron, 0, 1.36, 0, 0.81, 0.62, 0.81);
        mesh(base, rod, tint, 0, 1.37, 0, 0.82, 0.22, 0.82, true);
        for (const x of [-1, 1])
          box(base, iron, x * 0.79, 0.38, 0, 0.22, 1.45, 0.6).rotation.z =
            x * 0.34;
        rotor.position.y = 3.05;
      } else if (i === 1) {
        mesh(base, rod, iron, 0, 0.6, 0, 0.77, 2, 0.77);
        mesh(base, rod, ivory, 0, 1.5, 0, 0.97, 0.22, 0.97);
        rotor.position.y = 1.66;
        mesh(rotor, cone, tint, 0, 0.9, 0, 0.56, 2, 0.56, true);
      } else if (i === 2) {
        mesh(rotor, round, tint, 0, 0, 0, 0.33, 0.48, 0.33, true);
        for (const x of [-1, 1])
          mesh(
            rotor,
            round,
            ivory,
            x * 0.62,
            0.15,
            0,
            0.55,
            0.06,
            0.19,
          ).rotation.z = x * 0.34;
      } else if (i === 3) {
        for (let k = -1; k <= 1; k++)
          mesh(
            base,
            cone,
            tint,
            k * 0.78,
            0.84,
            0,
            0.55,
            2.7 + k * 0.5,
            0.56,
          ).rotation.z = -k * 0.3;
        mesh(rotor, round, gold, 0, 0.6, 0, 0.34, 0.34, 0.34, true);
      } else {
        mesh(base, rod, iron, 0, 0.5, 0, 0.24, 2.2, 0.24);
        mesh(rotor, rod, ivory, 0, 0, 0, 1.12, 0.12, 1.12).rotation.x = PI / 2;
        ring(rotor, 0, 0, 0, 1.2, tint);
      }
      const halo = ring(rotor, 0, 0, 0, last ? 0.55 : 1, tint);
      halo.rotation.x = PI * 0.42;
      const marker = tag(rotor, mission[i][j], use, 0.7, 18);
      return { node, normal, rotor, base, marker, align };
    }),
  );
  // The settlement rises around Mira's landing lamps as years pass.
  const home = group(planets[0], 0, loc[0][3], 0);
  const stages = letters.map((_, i) => {
    const block = group(home),
      parts = [];
    for (let k = 0; k < 8; k++) {
      const a = ((k + i * 0.32) * tau) / 8,
        d = 3 + i * 0.65,
        h = 0.65 + i * 0.66 + (k % 3) * 0.44;
      const x = sin(a) * d,
        z = cos(a) * d,
        y = (-d * d) / 23;
      parts.push([
        x,
        y + h * 0.5 - 0.28,
        z,
        1,
        h + 0.55,
        0.91,
        k % 2 ? ivory : iron,
        0,
        a,
      ]);
      parts.push([x, y + h, z, 1.06, 0.14, 1, i === 5 ? iron : gold, 0, a]);
      for (let f = 1; f < h * 2; f++)
        parts.push([
          x,
          y + f * 0.5 - 0.12,
          z,
          1.02,
          0.088,
          0.92,
          0xbedbea,
          0,
          a,
        ]);
    }
    batch(block, cube, parts, false);
    return block;
  });
  const beacon = group(home, 0, 0, -2.5);
  mesh(beacon, rod, iron, 0, 1, 0, 0.09, 2.6, 0.09);
  const lamp = ring(beacon, 0, 2.2, 0, 0.64, gold);
  const family = names.map((n, i) => {
    if (!i) {
      const child = ranger();
      home.add(child);
      child.position.set(-0.46, -0.12, -1.78);
      return child;
    }
    const a = group(home, [0, -2, -1.25, 0.66, 1.52][i], -0.19, -1.95);
    mesh(a, rod, i ? ivory : gold, 0, 0.81, 0, 0.25, 0.68, 0.23);
    mesh(a, round, iron, 0, 1.37, 0, 0.28, 0.3, 0.28);
    for (const x of [-1, 1]) box(a, iron, x * 0.14, 0.28, 0, 0.18, 0.61, 0.19);
    return a;
  });
  let here = 0,
    surface = axis.clone(),
    heading = V(0, 0, -1),
    moving = false,
    choice = 1,
    sinceSave = 0,
    pending = "",
    mirror = 0,
    tracking = false,
    pulse = false,
    restoring = !log.fate && !!log.destination,
    lastLook = yaw;
  // Re-enter the saved world using the normal flight transition. Do not
  // charge for the transfer a second time or consume a timed item.
  if (restoring) go(log.destination);
  const active = () => sites[here][log.steps[here]];
  const arc = () =>
    active() ? surface.angleTo(active().normal) * loc[here][3] : Infinity;
  const range = () => (here === 2 || here === 4 ? 3.5 : 3);
  function face() {
    if (!active() || moving) return;
    const dir = active().normal.clone().projectOnPlane(surface);
    if (dir.lengthSq() > 1e-6) heading.copy(dir.normalize());
    pitch = -0.1;
  }
  function next() {
    if (moving || log.fate) return;
    if (pending) {
      pending = "";
      return;
    }
    do choice = (choice + 1) % 5;
    while (choice === here || (choice && log.crew[choice] && total() < 4));
    tell("Set course for " + title(choice));
  }
  function freeze() {
    if (!here || moving || log.fate || log.frozen > 0 || !log.cells) return;
    log.cells--;
    log.frozen = 18;
    tell("Stasis holds every clock at Home for 18 seconds.");
    save();
  }
  function decide(fate) {
    if (here || moving || log.fate || !total()) return;
    if (pending !== fate) {
      pending = fate;
      return;
    }
    log.fate = fate;
    const count = rescued();
    log.final =
      fate === "return"
        ? (age() < 88
            ? "Mira is " +
              age() +
              ". She opens the door. “I stopped waiting. I never stopped setting the table.”"
            : "Mira’s son shows you her room. The lamp in the window is still warm.") +
          " You bring " +
          count +
          " survivors home. " +
          (4 - total()) +
          " capsules remain out there."
        : "The crew lands without you. In another kitchen you catch Mira before she blows out the candles. She asks why you’re crying.";
    save();
    shot(
      fate === "return" ? "The empty chair" : "Eight again",
      log.final,
      beacon.getWorldPosition(V()),
      8,
    );
  }
  function resolve(i) {
    const live = left(i) > 0;
    log.crew[i] = live ? "alive" : "lost";
    if (live && i === 2) log.cells += 2;
    log.heat = 0;
    choice = 0;
    save();
    shot(
      live ? names[i] + " aboard" : names[i] + "’s last log",
      live ? lines[i] : relics[i],
      sites[i][2].rotor.getWorldPosition(V()),
      6,
      3,
    );
  }
  function use() {
    if (log.fate || moving || film) return;
    if (pending) return decide(pending);
    const node = active();
    if (!node) return go(choice);
    if (arc() > range()) {
      tracking = true;
      lastLook = yaw;
      return face();
    }
    const j = log.steps[here];
    if (here === 1 && j < 2 && !pulse) {
      log.years += 0.6;
      save();
      return tell(
        "Pressure spike. Six tenths of a year lost. Try at low flame.",
      );
    }
    if (here === 4 && j === 1 && mirror < 1)
      return tell("Keep facing the lens until the beam holds.");
    if (here === 3) log.heat = j === 0 ? 7 : 6;
    log.steps[here]++;
    tracking = false;
    if (j === 2) return resolve(here);
    note(24);
    save();
    face();
  }
  const cycle = tool("Change course", next),
    cold = tool("Stasis", freeze),
    homeward = tool("Land for good", () => decide("return")),
    past = tool("Enter mirror", () => decide("mirror"));
  extraKey = (code) => {
    if (code === "KeyF") {
      tracking = true;
      lastLook = yaw;
      face();
    }
    if (code === "KeyQ") next();
    if (code === "KeyC") freeze();
  };
  $("#chapter").textContent = "The Long Return";
  $("#keys").textContent =
    "WASD   Walk    Space   Aim or use    Q   Change course    C   Stasis";
  journal = () =>
    "<h3>Mira, age " +
    age() +
    "</h3>" +
    letters
      .slice(0, lettersNow() + 1)
      .map(([t, line]) => "<p>Age " + (7 + t) + ". " + line + "</p>")
      .join("") +
    "<h3>Flight manifest</h3><p>Every jump costs " +
    (alive(1) ? "half a year" : "one year") +
    ". Clock rates differ by world. Save a crew member to earn their gift. After a signal dies you can still recover the log.</p>" +
    names
      .slice(1)
      .map(
        (n, k) =>
          "<p>" +
          title(k + 1) +
          ". " +
          n +
          ", " +
          stamp(k + 1) +
          ". " +
          gifts[k + 1] +
          ".</p>",
      )
      .join("") +
    "<p>Press Space to aim, then walk forward. Press C away from Home to freeze ageing for 18 seconds. Click another world to leave early. The hot cell cools even in stasis. At Home, choose a final landing or use Yue’s mirror to leave the crew behind.</p><p>" +
    (log.final || "") +
    "</p>";
  return (dt, i, up, forward, flying) => {
    surface = up;
    heading = forward;
    if (flying && !moving) {
      pending = "";
      tracking = false;
      log.destination = flying.i;
      if (!restoring && !log.fate && log.frozen <= 0)
        log.years += alive(1) ? 0.5 : 1;
      save();
    }
    moving = !!flying;
    if (i !== here) {
      here = i;
      restoring = false;
      mirror = 0;
      choice = 0;
      if (!i) choice = [1, 3, 2, 4].find((x) => !log.crew[x]) || 1;
      if (!i && lettersNow() > log.letter) {
        log.letter = lettersNow();
        shot(
          "Letter from Home",
          letters[log.letter][1],
          beacon.getWorldPosition(V()),
        );
      }
      if (active()) {
        tracking = true;
        lastLook = yaw;
        face();
      }
      save();
    }
    const rate = rates[i] * (alive(3) ? 0.5 : 1);
    if (!log.fate && !restoring) {
      if (log.frozen > 0) log.frozen = max(0, log.frozen - dt);
      else if (!moving) log.years += dt * rate;
      if (log.heat > 0 && (log.heat = max(0, log.heat - dt)) === 0) {
        log.steps[3] = 0;
        tell("The cell went cold. Collect another at Frost.");
        save();
      }
      sinceSave += dt;
      if (sinceSave > 1) {
        sinceSave = 0;
        save();
      }
    }
    stages.forEach((a, j) => {
      a.visible = j <= lettersNow();
    });
    family.forEach((a, j) => {
      a.visible = j ? alive(j) : age() < 88;
      a.rotation.y = (j ? 0 : PI) + sin(time + j) * 0.26;
      if (!j && a.visible) {
        a.tick(time, false);
        a.wave(time, here === 0);
      }
      if (!j) a.scale.setScalar(min(1, age() / 16));
    });
    lamp.rotation.y = time;
    const node = active(),
      j = log.steps[i];
    const flame = 0.5 + 0.5 * sin(time * 2.5);
    pulse = flame < 0.32;
    sites.forEach((list, k) =>
      list.forEach((a, n) => {
        a.marker.enabled = !moving && a === node && !log.fate;
        a.node.visible = n >= log.steps[k];
        if (!a.node.visible || k !== i) return;
        a.rotor.rotation.y = time;
        if ((k === 2 && n < 2) || (k === 4 && n === 2)) {
          a.normal.applyAxisAngle(
            axis,
            dt * (k === 4 ? 0.41 : n ? -0.28 : 0.21),
          );
          a.align();
          a.rotor.position.y = (n === 2 ? 3 : 1.5) + 0.32 * sin(time * 3);
        }
        if (k === 1 && n < 2) a.rotor.scale.y = 0.08 + flame * 2;
      }),
    );
    cycle.hidden = moving || !!log.fate || !!node;
    cycle.textContent = pending ? "Cancel" : "Change course";
    cold.hidden = moving || !i || !log.cells || log.frozen > 0 || !!log.fate;
    cold.textContent = "Stasis (" + log.cells + ")";
    homeward.hidden = moving || !!i || !!pending || !total() || !!log.fate;
    past.hidden = homeward.hidden || !alive(4);
    $("#tuner").hidden = true;
    info(
      "Mira " +
        (age() < 88 ? "age " + age() : "remembered") +
        "    " +
        rescued() +
        " aboard    " +
        (log.frozen > 0 ? "Stasis " + Math.ceil(log.frozen) + " s" : title(i)),
    );
    if (log.fate) {
      tags.slice(0, 5).forEach((t) => (t.enabled = false));
      goal(log.final);
      meter("Journey complete");
      return action("", null);
    }
    if (moving) {
      meter("In transit");
      goal("Falling toward " + title(flying.i));
      return action("", null);
    }
    if (pending) {
      goal(
        pending === "return"
          ? "End the search and stay here? " +
              (4 - total()) +
              " capsules remain."
          : "Leave everyone behind and return to Mira’s eighth birthday?",
      );
      meter("This choice is permanent");
      return action("Confirm", use);
    }
    if (!node) {
      if (total() === 4 && !i) {
        cycle.hidden = true;
        goal("All four capsules recovered. Choose your future.");
        meter(rescued() + " lives saved");
        return action("", null);
      }
      goal(
        choice
          ? names[choice] +
              " on " +
              title(choice) +
              ". " +
              stamp(choice) +
              ". " +
              (left(choice) > 0 ? gifts[choice] : "Recover the flight log") +
              "."
          : "Return to Mira or change course to another rescue.",
      );
      meter(
        "Jump costs " +
          (log.frozen > 0 ? "no time" : alive(1) ? "half a year" : "one year"),
      );
      return action("Jump to " + title(choice), use);
    }
    const dist = arc(),
      close = dist <= range();
    if (tracking && abs(yaw - lastLook) > 0.025) tracking = false;
    lastLook = yaw;
    if (tracking && dist > 0.85) face();
    if (keys.KeyA || keys.KeyD || keys.KeyS || close) tracking = false;
    let hint = mission[i][j];
    if (i === 1 && j < 2 && close)
      hint = pulse ? "Low flame. Vent now." : "Wait for low flame.";
    if (i === 3 && log.heat) hint += " within " + log.heat.toFixed(1) + " s";
    if (i === 4 && j === 1) {
      const view = node.normal
        .clone()
        .projectOnPlane(up)
        .normalize()
        .dot(forward);
      if (mirror < 1)
        mirror = clamp(
          mirror + dt * (close && (view > 0.9 || dist < 0.8) ? 0.52 : -0.6),
        );
      node.rotor.rotation.y = mirror * PI;
      if (close && mirror < 1)
        hint = "Face the lens to focus. " + Math.floor(mirror * 100) + "%";
    }
    goal(
      hint + (close ? "" : "  " + Math.ceil(dist) + " m. Walk forward with W."),
    );
    meter(
      names[i] +
        "    " +
        stamp(i) +
        "    " +
        rate.toFixed(2) +
        " years per second",
    );
    action(
      close
        ? j === 2
          ? left(i) > 0
            ? "Rescue " + names[i]
            : "Take log"
          : i === 1
            ? "Vent"
            : i === 4
              ? "Link"
              : "Collect"
        : "Face signal",
      use,
    );
  };
}
