// Optional objectives change the world and the final scene without overwriting story progress.
const orchardPlan = [
  [
    0,
    22,
    21,
    "Bury the pear seeds",
    "The children packed their last lunch in this tin. A note inside asks for shade.",
  ],
  [
    2,
    22,
    21,
    "Graft a branch",
    "A bee lands on your thumb. Its wings are dusted with blue pollen.",
  ],
  [
    1,
    -23,
    23,
    "Give pollen to the mason",
    "She presses the pollen into wet clay. The bricks will bloom underwater.",
  ],
  [
    3,
    -23,
    23,
    "Dive for the clay hive",
    "The bees have learned to breathe in silver bubbles.",
  ],
  [
    0,
    -25,
    -19,
    "Hide the hive in the cliff",
    "The cliff starts to hum. Even the keeper can hear it.",
  ],
  [
    2,
    -25,
    -19,
    "Release the river bees",
    "The first white flower opens on the roof of the archive.",
  ],
];
function orchard(ground, lake, ages) {
  let on = false,
    k = book.orchard || 0;
  const guide = gem(scene, 0, 0, 0, 0x81fff1),
    treesHere = group();
  const beds = seq(3, (i) => {
    const [, x, z] = orchardPlan[i * 2],
      a = group(treesHere, x, ground(x, z), z);
    trees(
      a,
      [
        [0, 0, 0, 1.32],
        [4, 0, 3, 0.86],
        [-5, 0, -3, 1.04],
      ],
      [0xffbcad, 0xffdfc6, 0xf693a9],
    );
    return a;
  });
  const swarm = seq(32, () =>
    mesh(treesHere, ball, 0xffda49, 0, 0, 0, 0.066, 0.058, 0.11, true),
  );
  const toggle = tool("River bees", () => {
    on = !on;
    toggle.textContent = on ? "Main story" : "River bees";
    face();
  });
  function face() {
    if (!on) return;
    let [, x, z] = orchardPlan[k];
    yaw = Math.atan2(p.x - x, p.z - z);
    pitch = -0.1;
  }
  function use(era) {
    if (!on) return false;
    const [age, x, z, job, line] = orchardPlan[k];
    if (era !== age) {
      tell("Set time to " + ages[age]);
      return true;
    }
    if (Math.hypot(p.x - x, p.z - z) > 5) {
      face();
      return true;
    }
    book.orchard = ++k;
    save();
    shot(job, line, guide.position.clone(), 4, 4);
    if (k === orchardPlan.length) {
      on = false;
      toggle.hidden = true;
    } else face();
    return true;
  }
  function tick(era) {
    toggle.hidden = k === orchardPlan.length || !!book.ending;
    beds.forEach((g, j) => {
      g.visible = k >= j * 2 + 1;
      g.scale.y = 0.24 + era * 0.43;
      g.position.y = max(
        ground(g.position.x, g.position.z),
        lake.position.y - 0.5,
      );
    });
    swarm.forEach((a, i) => {
      a.visible = k >= 2;
      const center = beds[i % Math.floor(max(k, 2) / 2)].position;
      a.position.set(
        center.x + sin(time + i * 7) * 4,
        center.y + 2 + sin(time * 3 + i),
        center.z + cos(time * 0.73 + i) * 3,
      );
    });
    guide.visible = on;
    if (!on) return false;
    const [age, x, z, job] = orchardPlan[k];
    guide.position.set(x, max(ground(x, z), lake.position.y) + 1.8, z);
    guide.rotation.y = elapsed;
    goal(job + " in " + ages[age] + ".");
    info("River bees    " + (k + 1) + " of 6    " + headingTo(guide.position));
    meter(ages[era]);
    btn.hidden = false;
    btn.textContent =
      era !== age
        ? "Find " + ages[age]
        : Math.hypot(p.x - x, p.z - z) > 5
          ? "Face the grove"
          : job;
    return true;
  }
  return { use, tick };
}
const distress = [
  "A gardener whistles the tune he taught his daughter before launch.",
  "An engineer taps the hull. Three knocks mean the air still holds.",
  "A nursery sends the sound of rain to children born in orbit.",
  "The pilot asks you to leave one light burning on the landing strip.",
  "A small voice answers the gardener. She knows the second verse.",
];
function receivers(planets, loc) {
  let enabled = false,
    phase = 0,
    progress = 0,
    station = -1;
  const heard = new Set(book.signals || []);
  const toggle = tool("Search radio", () => {
    enabled = !enabled;
    progress = phase = 0;
  });
  let relays = planets.map((a, i) => {
    let g = group(a);
    for (let k = 0; k < 4; k++) {
      let b = group(g);
      b.rotation.y = (k * PI) / 2;
      const ship = group(b, loc[i][3] + 5, 0, 0);
      mesh(ship, round, 0xffebc7, 0, 0, 0, 0.36, 0.44, 1);
      box(ship, 0x96ffff, 0, 0, 0, 1.78, 0.075, 0.42, true);
    }
    return g;
  });
  return function (dt, here, moving) {
    relays.forEach((a, i) => {
      a.visible = heard.has(i);
      a.rotation.set(i * 0.53, elapsed * 0.23, i * 1.13);
    });
    if (station !== here || moving) {
      enabled = false;
      progress = phase = 0;
      station = here;
    }
    toggle.hidden = moving || heard.has(here);
    toggle.textContent = enabled ? "Cancel search" : "Search radio";
    if (!enabled) return false;
    const target = sin(phase * 1.27 + here) * 0.76;
    phase += dt * (0.65 + 0.08 * here);
    const error = abs(sin(phase * 2.3) - target);
    const good = error < 0.29;
    goal(
      "Hold Space or press the dial while the needle is inside the band. Release outside it.",
    );
    meter("Reception    " + Math.floor(progress * 100) + "%");
    info(loc[here][5] + "    " + heard.size + " of 5 recordings");
    tuner(sin(phase * 2.3), target, 0.29);
    btn.hidden = true;
    if (keys.Space || holdingRadio)
      progress = clamp(progress + dt * (good ? 0.46 : -0.32));
    if (progress >= 1) {
      heard.add(here);
      book.signals = [...heard];
      save();
      enabled = false;
      shot("A voice from " + loc[here][5], distress[here], null, 5);
    }
    return true;
  };
}
let holdingRadio = false;
function tuner(value, center = 0, radius = 0.43) {
  let ui = $("#tuner");
  ui.hidden = false;
  ui.style.left = "50%";
  $("#band").style.width = radius * 100 + "%";
  $("#band").style.left = 50 * (1 + center - radius) + "%";
  $("#needle").style.left = 50 * (value + 1) + "%";
  $("#needle").style.background =
    abs(value - center) < radius ? "#8dffcf" : "white";
}
$("#tuner").onpointerdown = (e) => {
  e.currentTarget.setPointerCapture(e.pointerId);
  holdingRadio = true;
};
$("#tuner").onpointerup = $("#tuner").onpointercancel = () =>
  (holdingRadio = false);
const seedTours = [
  ["Rain fern", [1, 2, 3], "Cold dew wakes the fern. It feeds on cinders."],
  [
    "Glass orchid",
    [2, 1, 3, 1],
    "A flower grows a second window. You can see your grandfather waving.",
  ],
  [
    "Cinder vine",
    [1, 3, 1, 2, 3],
    "A vine stitches the crack in the ceiling. Warm rain falls on the desk.",
  ],
  [
    "Night fruit",
    [2, 3, 1, 2, 3, 4],
    "A tiny moon ripens in your hand. It will keep the sun company.",
  ],
];
function winterGarden(room, titles) {
  let k = book.garden || 0,
    on = false,
    index = 0;
  let plants = seedTours.map((r, i) => {
    const a = group(room, (i - 1.5) * 2, 0, -0.3);
    for (let j = 0; j < 12; j++) {
      let leaf = group(a, 0, 0.13 * j, 0);
      leaf.rotation.y = j * 2.4;
      mesh(leaf, rod, 0x547658, 0, 0, 0, 0.035, 0.19, 0.035);
      mesh(
        leaf,
        round,
        j < 6 ? 0x5baf79 : [0x61fff2, 0xff9ad5, 0xffbe78, 0xd6b5ff][i],
        0.24,
        0,
        0,
        0.29,
        0.056,
        0.1,
        j >= 6,
      ).rotation.z = 0.38;
    }
    return a;
  });
  let toggle = tool("Winter garden", () => {
    on = !on;
    index = 0;
  });
  return {
    enter(to) {
      if (!on) return;
      const tour = seedTours[k][1];
      if (index >= tour.length) return;
      if (tour[index] !== to) {
        index = 0;
        tell("The seed cooled. Return to the observatory.");
        return;
      }
      index++;
      note(18 + index * 2);
    },
    tick(stage, path, anim, n) {
      plants.forEach((a, i) => {
        a.visible = i < k;
        a.rotation.y = sin(time + i) * 0.34;
      });
      toggle.hidden =
        k === 4 || !!anim || (!on && (stage !== 0 || (k === 3 && n < 4)));
      toggle.textContent = on ? "Put seed away" : "Winter garden";
      if (!on) return false;
      const [name, tour, line] = seedTours[k];
      if (!anim && stage === 0 && index === tour.length) {
        book.garden = ++k;
        save();
        on = false;
        shot(name, line, plants[k - 1].position.clone(), 5, 3);
        return false;
      }
      if (!stage && index > 0 && index < tour.length && !anim) index = 0;
      goal(
        index === tour.length
          ? "Bring the seed back to the observatory."
          : index === 0 && stage !== 0
            ? "Return home to collect a new seed."
            : "Carry the seed through these worlds in order.",
      );
      info(
        index === tour.length
          ? "Return home"
          : tour
              .slice(index)
              .map((i) => titles[i])
              .join(" then "),
      );
      meter(name + "    " + index + " of " + tour.length);
      return true;
    },
    get active() {
      return on;
    },
  };
}
function bellSouls(level, move) {
  const rescued = new Set(book.rescued || []);
  let on = false,
    step = 0;
  const toggle = tool("Rescue a spirit", () => {
    on = !on;
    step = 0;
  });
  const souls = seq(3, (i) => {
    let x = [-8, 7, -5][i] * (level % 2 ? -1 : 1),
      z = [10, 6, -3][i];
    let a = gem(scene, x, 1.52, z, 0xff87d0);
    let label = tag(a, "Follow", () => move(V(x, 0, z)), 1.1);
    return { a, label };
  });
  return {
    reset() {
      step = 0;
    },
    tick(open, won) {
      toggle.hidden = won || !open || rescued.has(level);
      if (toggle.hidden) on = false;
      toggle.textContent = on ? "Leave the spirit" : "Rescue a spirit";
      souls.forEach(({ a, label }, i) => {
        a.visible = label.enabled = on && step === i;
        a.rotation.y = time;
        if (
          a.visible &&
          Math.hypot(a.position.x - p.x, a.position.z - p.z) < 1.8
        ) {
          a.visible = label.enabled = false;
          step++;
          note(17 + i * 5);
        }
      });
      if (!on) return;
      if (step === 3) {
        rescued.add(level);
        book.rescued = [...rescued];
        save();
        tell("A spirit follows you through the gate");
        on = false;
      } else {
        goal("Catch all three pink lights before the bell rings.");
        info(
          "Spirit " +
            (level + 1) +
            "    " +
            (step + 1) +
            " of 3    " +
            headingTo(souls[step].a.position),
        );
      }
    },
  };
}
