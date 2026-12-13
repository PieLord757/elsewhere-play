{
  const verify = (ok, line) => {
    if (!ok) throw Error("First Seed " + line);
  };
  const walkSeed = (i, era) => {
    p.x = seedBends[i][1];
    p.z = seedBends[i][2] + 2;
    slider.value = era * 333;
    tick(2);
  };
  function choose(i, age, name) {
    walkSeed(i, age);
    if (btn.textContent === name) act();
    else {
      const b = tools().find((t) => !t.hidden && t.textContent === name);
      verify(b, name + " at " + i + " got " + btn.textContent);
      b.onclick();
    }
    tick(0.1);
  }
  startFeature(0, true);
  choose(0, 1, "Read the watch");
  choose(0, 0, "Plant pear");
  choose(1, 0, "Plant cedar");
  choose(0, 1, "Build mill");
  choose(1, 1, "Build shipyard");
  choose(2, 0, "Plant pear");
  choose(2, 1, "Build bell tower");
  choose(2, 2, "Sound the bell");
  choose(0, 3, "Rescue Nara");
  verify(book.seed.fate.total === 120 && book.seed.fate.nara, "save keeper");
  act();
  tick();
  choose(2, 2, "Sound the bell");
  choose(0, 3, "Send 60 more seats");
  verify(book.seed.fate.total === 137 && !book.seed.fate.nara, "lifeboat");
  act();
  tick();
  choose(1, 0, "Uproot");
  verify(
    !book.seed.rung && !book.seed.plans[1] && book.seed.plans[2] === 3,
    "erasure",
  );
  startFeature(0, false);
  verify(!book.seed.seeds[1], "reload");
  choose(4, 0, "Plant pear");
  for (const i of [1, 3, 5]) {
    choose(i, 0, "Plant cedar");
    choose(i, 1, "Build shipyard");
  }
  choose(4, 1, "Build mill");
  choose(2, 2, "Sound the bell");
  choose(0, 3, "Rescue Nara");
  verify(
    book.seed.fate.title === "A city under sail" &&
      book.seed.fate.total === 329,
    "capital",
  );
  startFeature(0, false);
  verify(
    book.seed.endings.length === 3 && book.seed.heard.length === 3,
    "archive",
  );
  console.log("First Seed", book.seed.endings);
}
{
  const clickLock = (name) => {
    const b = tools().find((v) => v.textContent === name && !v.hidden);
    if (!b) throw Error("Missing " + name);
    b.onclick();
    tick();
  };
  clickLock("Sail after the flood");
  const state = () => book.seed.lock;
  if (!state() || !slider.hidden) throw Error("Lock launch");
  // Verify a collision and repair on an already damaged boat before the clean run.
  const launchSave = JSON.stringify(book);
  Object.assign(state(), { damage: 2, x: 10, z: 2 });
  save();
  startFeature(0, false);
  if (state().repairs !== 1 || state().damage !== 0) throw Error("Lock repair");
  store[featureKey(0)] = launchSave;
  startFeature(0, false);
  // Pilot with normal input, always aligning to a moving target.
  for (let k = 0; k < 3; k++) {
    for (const deliver of [false, true]) {
      // Cross each wheel line via the safe channel east of the centre.
      const path =
        k === 0
          ? [[-3, 5]]
          : k === 1
            ? [
                [3, 1],
                [5, -5],
                [7, -11],
              ]
            : [
                [3, 1],
                [-7, -6],
                [-9, -14],
              ];
      if (deliver) path.reverse();
      for (let n = 0; n < 1350; n++) {
        const tagTarget = tags.find(
          (t) =>
            t.enabled &&
            ["Ona", "Tam", "Kiri", "The lock"].includes(t.el.textContent),
        );
        if (!tagTarget) throw Error("Missing keeper");
        const q = tagTarget.obj.position;
        const d = Math.hypot(q.x - p.x, q.z - p.z);
        if (path.length) {
          const [x, z] = path[0];
          if (Math.hypot(x - p.x, z - p.z) < 1.75) path.shift();
          yaw = Math.atan2(p.x - x, p.z - z);
          keys.KeyW = true;
          tick();
          continue;
        }
        if (d < 3.5) {
          keys.KeyW = false;
          clickLock("Anchor");
          act();
          tick();
          break;
        }
        yaw = Math.atan2(p.x - q.x, p.z - q.z);
        keys.KeyW = true;
        tick();
      }
      keys.KeyW = false;
      if (deliver ? state().crew.length !== k + 1 : state().passenger < 0)
        throw Error(
          "Lock route " + k + " " + deliver + " " + JSON.stringify(state()),
        );
      if (!deliver && k === 0) {
        startFeature(0, false);
        if (state().passenger !== 0) throw Error("Lock passenger lost");
      }
    }
  }
  const snapshot = JSON.stringify(book);
  for (const name of ["Open the gates", "Seal the gates"]) {
    store[featureKey(0)] = snapshot;
    startFeature(0, false);
    clickLock(name);
    tick(5);
    if (!Number.isFinite(cam.position.y)) throw Error("Lock panorama");
    startFeature(0, false);
    if (!state().outcome) throw Error("Lock choice lost");
    clickLock("Return to the census");
    if (state() || !book.seed.fate) throw Error("Census lost");
  }
  console.log(
    "The Last Lock passed steering, 3 moving keepers, passenger reload, 2 choices and return",
  );
}
