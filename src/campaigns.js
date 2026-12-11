// Eons: carry the results of earlier eras into later ones.
function chronicle(ground, lake, city, grove, ages) {
  const route = [
    [
      1,
      1,
      15,
      "Read the flood letter",
      "The water reached the tower from below. Someone had sealed the old river.",
    ],
    [
      0,
      -12,
      5,
      "Excavate the buried spring",
      "In the dry sand a stone wheel still turns.",
    ],
    [
      1,
      -5,
      -13,
      "Open the temple sluice",
      "The river wakes under the market. A seed drifts to the shore.",
    ],
    [
      2,
      7,
      10,
      "Gather the last acorn",
      "The tree bears a copper tag. It carries your name.",
    ],
    [
      0,
      13,
      -17,
      "Plant the acorn before the city",
      "Roots grip the cliff where the east wall will stand.",
    ],
    [
      2,
      13,
      -17,
      "Climb the memory tree",
      "From its crown you see a roof above the coming flood.",
    ],
    [
      3,
      0,
      -24,
      "Salvage the brass bell",
      "A family of swifts is nesting in the bell.",
    ],
    [
      1,
      0,
      -9,
      "Warn the people",
      "The bell rings three thousand years early. Lanterns climb the hill.",
    ],
    [
      3,
      -21,
      16,
      "Count the survivors",
      "Everyone escaped except the keeper of the clock.",
    ],
    [
      0,
      -23,
      -17,
      "Uncover the keeper’s sundial",
      "A shadow points north, even at noon.",
    ],
    [
      2,
      3,
      -30,
      "Follow the shadow",
      "The keeper carved a choice into the bark. One city or a living sea.",
    ],
    [1, 0, -12, "Return to the sluice", "The river is yours to name."],
  ];
  let n = book.step || 0,
    item = gem(scene, 0, 0, 0),
    pin = group(),
    frozen = book.anchor,
    tree = group(),
    lanterns = [],
    era = 1,
    near = false;
  trees(
    tree,
    [[13, ground(13, -17), -17, 2.6]],
    [0xffad23, 0xcd582a, 0xffd873],
  );
  for (let i = 0; i < 60; i++)
    lanterns.push(
      mesh(
        scene,
        ball,
        0xffe09b,
        r(-24, 24),
        r(6, 13),
        r(10, 29),
        0.17,
        0.26,
        0.17,
        true,
      ),
    );
  let label = tag(item, "", use, 1.65, 15);
  function target() {
    let a = route[n];
    if (a) yaw = Math.atan2(p.x - a[1], p.z - a[2]);
    pitch = -0.15;
  }
  function finish(text, line) {
    book.ending = text;
    save();
    if (book.orchard === 6 && text !== "The orchard republic") {
      book.ending = "The living archive";
      save();
      text = book.ending;
      line =
        "The hive floats the archive above the water. At dawn the swifts return to the roof.";
    }
    slider.value = book.ending === "The high city" ? 333 : 1000;
    shot(text, line, item.position.clone(), 6);
    btn.hidden = other.hidden = true;
  }
  function use() {
    if (groves.use(era) || book.ending) return;
    if (n === route.length) {
      finish(
        "The high city",
        "You divert the river. The archive survives. The swifts never return.",
      );
      return;
    }
    if (!near) {
      target();
      return;
    }
    let q = route[n];
    if (era !== q[0]) return tell("Move time to " + ages[q[0]]);
    if (n === 5 && !frozen)
      return tell("Pin the oak in Wildwood before the flood.");
    book.step = ++n;
    save();
    note(26);
    if ([1, 3, 5, 6, 8, 11, 12].includes(n))
      shot(q[3], q[4], item.position.clone(), 4.7);
    else tell(q[4]);
    target();
  }
  action("Face the trail", use);
  let other = tool("Pin oak", () => {
    if (n === route.length)
      return finish(
        "The floating city",
        "You leave the gates open. The city sails on the branches of a tree you planted.",
      );
    if (n === 5 && era === 2 && near) {
      book.anchor = frozen = true;
      save();
      tell("This tree will survive the flood.");
    }
  });
  const republic = tool("Found the orchard republic", () => {
    if (
      n !== route.length ||
      book.ending ||
      !(book.basin?.groves >= 4 && book.basin?.villages >= 2)
    )
      return;
    finish(
      "The orchard republic",
      "The water stops below the school steps. The orchard keepers carry the books home by hand. The last ferry becomes a market stall.",
    );
  });
  const groves = orchard(ground, lake, ages);
  journal = () =>
    album(
      "River bees",
      orchardPlan.map((r, i) => (i < (book.orchard || 0) ? r[4] : r[3])),
      (i) => i < (book.orchard || 0),
    ) +
    album(
      "Letters from the flood",
      route.map(
        (q, i) => ages[q[0]] + "    " + q[3] + (i < n ? ". " + q[4] : ""),
      ),
      (i) => i < n,
    );
  if (n) {
    let q = route[n - 1];
    p.set(q[1], 0, q[2] + 4);
    slider.value = q[0] * 333;
    target();
  }
  return (v, age) => {
    era = Math.round(v);
    let q = route[n];
    tree.visible = n >= 5;
    tree.scale.y = frozen ? 1 : max(0.02, smooth(0, 2, v));
    lanterns.forEach((a, i) => {
      a.visible = n >= 8;
      a.position.y = 8 + sin(time * 0.6 + i) * 2 + (i % 9);
    });
    other.hidden = !(
      (n === 5 && near && era === 2 && !frozen) ||
      (!q && !book.ending)
    );
    republic.hidden =
      !!q ||
      !!book.ending ||
      !(book.basin?.groves >= 4 && book.basin?.villages >= 2);
    if (groves.tick(era)) {
      republic.hidden = true;
      other.hidden = label.enabled = item.visible = false;
      return;
    }
    if (!q) {
      item.visible = label.enabled = false;
      goal(book.ending || "Choose what survives when the water returns.");
      meter("The keeper’s choice");
      info("12 of 12    " + ages[era]);
      btn.hidden = !!book.ending;
      btn.textContent = "Save the archive";
      other.textContent = "Let the river run";

      return;
    }
    let [epoch, x, z, job] = q;
    item.position.set(
      x,
      max(ground(x, z), lake.position.y) + 1.7 + 0.23 * sin(time * 2),
      z,
    );
    item.rotation.y = time;
    near = Math.hypot(x - p.x, z - p.z) < 6;
    label.enabled = item.visible = epoch === era;
    label.el.textContent = near ? job : "Approach";
    btn.textContent = near
      ? epoch === era
        ? job
        : "Find " + ages[epoch]
      : "Face the trail";
    meter(
      ages[era] +
        "    " +
        Math.round(-5000 + v * 3000).toLocaleString("en-US") +
        " yr",
    );
    goal(
      job +
        ". " +
        (era === epoch
          ? "Approach the gold marker."
          : "Move time to " + ages[epoch] + "."),
    );
    info(
      headingTo(item.position) +
        "    " +
        n +
        " of 12    " +
        (n >= 7
          ? "Brass bell"
          : frozen
            ? "Oak pinned"
            : n >= 4
              ? "Acorn"
              : "Flood letter"),
    );
  };
}
// Traverse the spheres in local coordinates. Each new station is over a different horizon.
function broadcast(planets, loc, go) {
  let current = book.step || 0;
  const stops = [0, 1, 1, 2, 3, 3, 4, 2, 1, 4, 0, 0],
    logs = [
      "We stopped receiving weather reports before the stars went dark.",
      "The mine is intact. Someone stripped its transmitter.",
      "A child has scratched the frequency into a window.",
      "The signal points to a hospital ship trapped in orbit.",
      "The hull is cold. The flight recorder still has power.",
      "A voice says, “Do not bring us home until you find the cure.”",
      "A violet lichen grows on the sunless side of Rose.",
      "The greenhouses can grow enough for all five colonies.",
      "The furnace lights. The first capsules leave the surface.",
      "The ship has answered. Two hundred heartbeats.",
      "There is one last cable under the old observatory.",
      "The radio fills with voices. For the first time in years, nobody is alone.",
    ];
  let base = group(),
    target = gem(base, 0, 3, 0),
    mast = mesh(base, rod, 0xb47d4b, 0, 1, 0, 0.23, 2, 0.23),
    marker = tag(target, "Tune", use, 1.6, 18);
  let auto = false,
    here = 0,
    angle = 0,
    delta = 0,
    locked = false,
    charge = 0,
    needle = 0,
    dir = V(),
    moving = false;
  for (let k = 0; k < 3; k++)
    ring(base, 0, 3, 0, 1.4 + k * 0.23, 0xffcb83).rotation.x = PI / 2;

  const scan = receivers(planets, loc);
  const windowSize = () =>
    ["deep", "duet"].includes(book.deep?.fate) ? 0.7 : 0.43;
  const hasCrew = () => (book.fleet?.jobs.length || 0) > (book.crewUsed || 0);
  let searching = false;
  function use() {
    if (searching || current >= 12 || moving) return;
    if (here !== stops[current]) return go(stops[current]);
    if (angle > 0.28) {
      auto = !auto;
      return;
    }
    const help = hasCrew();
    if (help) {
      book.crewUsed = (book.crewUsed || 0) + 1;
      charge = 3;
    }
    if (!locked && !help) {
      locked = true;
      charge = 0;
      needle = 0;
      return;
    }
    let perfect = help || abs(sin(needle)) < windowSize();
    if (perfect) {
      charge++;
      note(17 + charge * 4);
      needle = PI * 0.5;
    } else {
      tell("Wait for the center");
      charge = max(0, charge - 1);
    }
    if (charge >= 1 + Math.floor(current / 4)) {
      let i = current++;
      locked = false;
      auto = false;
      book.step = current;
      save();
      shot(
        loc[here][5] + "    Transmission " + (i + 1),
        i === 11 && book.signals?.length === 5
          ? "Five rescue ships turn toward home. A gardener finally hears his daughter sing."
          : logs[i],
        target.getWorldPosition(V()),
        4.6,
        3,
      );
    }
  }
  action("Approach", use);
  journal = () =>
    "<p>Walk around the planet or use Follow bearing. Start tuning beside the station. Pulse when the cursor crosses the middle of the dial. Later transmitters need consecutive pulses.</p>" +
    album(
      "Passengers",
      distress.map((s, i) => (book.signals?.includes(i) ? s : loc[i][5])),
      (i) => book.signals?.includes(i),
    ) +
    album(
      "Radio log",
      logs.map((s, i) => (i < current ? s : loc[stops[i]][5])),
      (i) => i < current,
    );
  return (dt, index, up, forward, flight) => {
    moving = !!flight;
    here = index;
    let i = stops[current];
    base.visible = marker.enabled = false;
    $("#tuner").hidden = true;
    searching = scan(dt, here, moving);
    if (searching) {
      auto = locked = false;
      return;
    }
    btn.hidden = false;
    if (i === undefined) {
      goal("Radio link restored. Explore the five colonies.");
      info("12 of 12");
      meter(loc[here][5]);
      btn.hidden = true;
      return;
    }
    if (moving || i !== here) {
      locked = auto = false;
      goal("Take the signal to " + loc[i][5] + ".");
      info(current + " of 12");
      btn.textContent = "Fall to " + loc[i][5];
      meter(moving ? "Free fall" : loc[here][5]);
      return;
    }
    let targetDir = V(
      sin(current * 2.74 + 0.4),
      cos(current * 1.82 + 0.8),
      -cos(current * 2.12),
    ).normalize();
    angle = up.angleTo(targetDir);
    dir.copy(targetDir).projectOnPlane(up).normalize();
    if (angle < 0.23) auto = false;
    if (auto && dt > 0) {
      let nextUp = up
        .clone()
        .applyAxisAngle(
          up.clone().cross(dir).normalize(),
          min(dt * 0.48, angle),
        );
      up.copy(nextUp);
      forward.copy(targetDir).projectOnPlane(up).normalize();
      p.copy(planets[i].position).addScaledVector(up, loc[i][3] + 1.7);
    }
    base.visible = true;
    base.position
      .copy(planets[i].position)
      .addScaledVector(targetDir, loc[i][3]);
    base.quaternion.setFromUnitVectors(V(0, 1, 0), targetDir);
    target.rotation.y = time;
    marker.enabled = angle < 0.28;
    if (angle > 0.28) locked = false;
    let az = Math.atan2(dir.dot(forward.clone().cross(up)), dir.dot(forward));

    btn.textContent =
      hasCrew() && angle < 0.28
        ? "Call crew"
        : locked
          ? "Pulse"
          : angle < 0.28
            ? "Tune transmitter"
            : auto
              ? "Stop"
              : "Follow bearing";

    info(
      loc[i][5] +
        "    " +
        current +
        " of 12    " +
        Math.ceil(angle * loc[i][3]) +
        " m",
    );
    if (locked) {
      needle += dt * (1.63 + current * 0.09);
      tuner(sin(needle), 0, windowSize());
      meter("Pulses    " + charge + " of " + (1 + Math.floor(current / 4)));
      goal(
        abs(sin(needle)) < windowSize() ? "Pulse now!" : "Wait for the center.",
      );
    } else {
      goal(
        hasCrew() && angle < 0.28
          ? "Call a rescued crew to tune this station."
          : "Reach the transmitter or pilot the skiff to rescue a crew.",
      );
      meter(
        angle < 0.28
          ? "Signal locked"
          : abs(az) < 0.36
            ? "↑ Straight ahead"
            : az > 0
              ? "↻ Turn right"
              : "↺ Turn left",
      );
    }
  };
}
// A material changes according to where it travels, including the way back.
function glassworks(rooms, titles) {
  const recipes = [
    [
      "A lens for the blind",
      "Dew",
      "Ice",
      "Lens",
      [1, 2, 3, 0],
      "Through the lens, a tiny city appears in the ash.",
    ],
    [
      "A fire that can travel",
      "Cinder",
      "Coal",
      "Lantern",
      [3, 2, 1, 0],
      "Light returns to the glassmaker’s desk. A moth circles it.",
    ],
    [
      "A tree that remembers",
      "Pip",
      "Sprout",
      "Frost pine",
      [1, 3, 2, 0],
      "A tree grows a branch for each winter he spent alone.",
    ],
    [
      "A shell for the sun",
      "Quartz",
      "Glass",
      "Cradle",
      [2, 3, 1, 0],
      "The shell opens. It is just big enough for a star.",
    ],
    [
      "A new constellation",
      "Star",
      "Blue star",
      "Living sun",
      [4, 2, 1, 0],
      "The old man was building a morning. Now you can finish it.",
    ],
  ];
  let n = book.step || 0,
    step = book.craft || 0,
    globes = [],
    rot = 0;
  for (let [i, room] of rooms.entries()) {
    let pedestal = gem(
      room,
      0,
      2,
      -2.8,
      [0xffbf70, 0x9bf79c, 0xb7ecff, 0xff8359, 0xffe0a2][i],
    );
    pedestal.scale.setScalar(0.56);
    globes.push({ pedestal, t: tag(pedestal, "Work", craft, 0.04) });
  }
  let current = 0,
    lock = false;
  function beginRun() {
    if (
      outing ||
      lock ||
      garden.active ||
      step === 3 ||
      !recipes[n] ||
      recipes[n][4][step] !== current
    )
      return;
    floatCity(current, n * 3 + step, () => craft(true));
  }
  function craft(won = false) {
    if (garden.active) return;
    let r = recipes[n];
    if (lock) return;
    if (current && current !== r?.[4][step]) {
      return floatCity(current, localCourse(current), null);
    }
    if (!r || current !== r[4][step]) return;
    if (step < 3 && won !== true) return beginRun();
    step++;
    note(14 + step * 3);
    if (step === 4) {
      n++;
      step = 0;
      shot(
        r[0],
        n === 5 && book.garden === 4
          ? "Your grandfather steps out of the night garden. The sun rises for both of you."
          : r[5],
        globes[current].pedestal.position.clone(),
        4.6,
      );
    } else tell(r[step] + " acquired");
    book.step = n;
    book.craft = step;
    save();
  }
  function text() {
    let r = recipes[n];
    return !r
      ? "Dawn restored"
      : step === 0
        ? "Gather " + r[1]
        : step === 3
          ? "Install " + r[3]
          : "Make " + r[step + 1];
  }
  function localCourse(stage) {
    let first = crossingsGlass.findIndex((c) => c[1] === stage);
    const open = crossingsGlass.findIndex(
      (c, i) => c[1] === stage && (book.boroughs?.[i] || 0) < 3,
    );
    return open < 0 ? first : open;
  }
  const button = tool("Gather", craft);
  const garden = winterGarden(rooms[0], titles);
  const replay = tool("Town atlas", () => {
    showBook();
    $("#courseList")?.scrollIntoView?.({ block: "start" });
  });
  journal = () =>
    "<p>Walk on the mirror sea. Talk to the island keeper at human size. Grow into a giant with Q. Press Space to tow the island to a harbor. A gold harbor feeds the city. A blue harbor preserves the glass library. Rescue a second or third neighborhood for its letter. Install each finished piece at the observatory.</p>" +
    glassNotes() +
    album(
      "Winter garden",
      seedTours.map(([name, , line], i) =>
        i < (book.garden || 0) ? line : name,
      ),
      (i) => i < (book.garden || 0),
    ) +
    album(
      "Glassmaker’s notebook",
      recipes.map((r) => r[0] + ". " + r[4].map((i) => titles[i]).join(" → ")),
      (i) => i < n,
    );
  let display = group(rooms[0]);
  let artifacts = recipes.map((r, i) => {
    let a = gem(
      display,
      (i - 2) * 1.26,
      5.4,
      -3,
      [0x98faff, 0xffb459, 0xacf079, 0xff90bf, 0xffe18f][i],
    );
    a.scale.setScalar(0.31);
    return a;
  });
  return {
    next() {
      return garden.active ? null : recipes[n]?.[4][step];
    },
    enter: garden.enter,
    arrived(stage) {
      current = stage;
      lock = false;
      beginRun();
    },
    allowed: (q) => {
      if (q.to === 4 && n < 4) {
        tell("Build the cradle first");
        return false;
      }
      return true;
    },
    tick(dt, stage, path, anim) {
      current = stage;
      lock = !!anim;
      let r = recipes[n],
        target = r?.[4][step];
      artifacts.forEach((a, i) => {
        a.visible = i < n;
        a.rotation.y = time;
      });
      const visit = stage > 0 && stage !== target;
      const entry = visit
        ? "Visit " + crossingsGlass[localCourse(stage)][0]
        : step === 3
          ? text()
          : "Visit town";
      globes.forEach(({ pedestal, t }, i) => {
        pedestal.rotation.y = time;
        pedestal.visible = t.enabled =
          i === stage && (visit || i === target) && !lock;
        t.el.textContent = entry;
      });
      replay.hidden = lock || garden.active;
      button.hidden = lock || (!visit && current !== target);
      button.textContent = entry;
      goal(
        !r
          ? "The sun is home. Every world is open."
          : r[0] + "    " + text() + " in " + titles[target] + ".",
      );
      meter(titles[stage] + "    Depth " + path.length + "    " + n + " of 5");
      info(
        "Carrying " +
          (!r ? "sunlight" : step ? r[step].toLowerCase() : "nothing") +
          (path.length ? "    " + path.map((i) => titles[i]).join(" › ") : ""),
      );
      if (garden.tick(stage, path, anim, n)) {
        button.hidden = true;
        for (let g of globes) g.t.enabled = g.pedestal.visible = false;
      }
      if (n === 5) {
        sky.material.uniforms.low.value.set(0xffd98b);
        sky.material.uniforms.high.value.set(0x569be8);
      }
      return n === 5;
    },
  };
}
const chambers = [
  [
    "The bell",
    "My brother held the west door until his hands bled. This time I can hold it for him.",
    [-7, 2],
    [7, 2],
  ],
  [
    "The crossing",
    "The keeper stole a second from everyone who entered. Follow the cold light.",
    [-10, -3],
    [0, 4],
    [10, -3],
  ],
  [
    "The orchard",
    "I planted three bells here. The roots remember the order.",
    [9, 5],
    [-9, -3],
    [-3, 2],
  ],
  [
    "Low tide",
    "The tide recedes only when all four voices sing.",
    [-11, 3],
    [-5, -3],
    [5, -3],
    [11, 3],
  ],
  [
    "The choir",
    "The youngest voice always starts last. Cross the amber marks before the blue ones.",
    [10, -4],
    [-10, 4],
    [9, 5],
    [-7, -3],
  ],
  [
    "One more morning",
    "At last I hear his footsteps beyond the gate. He was holding it from the other side.",
    [-10, -3],
    [10, -3],
    [-5, 3],
    [5, 3],
    [0, -2],
  ],
];
