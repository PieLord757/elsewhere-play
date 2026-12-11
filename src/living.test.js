{
  const verify = (ok, why) => {
    if (!ok) throw Error("Living " + why);
  };
  const reset = (i) => {
    delete store["elsewhere.story.2." + (i === 4 ? "coast" : i)];
    start(i);
    tick();
  };
  const press = (name) => {
    const button = tools().find(
      (b) => !b.hidden && b.textContent.startsWith(name),
    );
    verify(button, "button " + name);
    button.onclick();
    tick();
  };
  reset(0);
  press("Shape history");
  for (let x of [-16, -8, 0, 8, 16, 24]) {
    p.set(x, 0, 19);
    tick();
    press(x < 16 ? "Plant forest" : "Plant orchard");
  }
  verify(book.basin.groves === 4 && book.basin.villages === 1, "basin");
  press("See flood");
  tick(2);
  verify(book.basin.drop === 4.88, "height");
  start(0);
  tick();
  press("Shape history");
  p.set(8, 0, 19);
  tick();
  press("Clear plot");
  verify(book.basin.groves === 3 && !book.basin.villages, "cleared roots");
  // Exercise the optional final choice from a save at the last story fork.
  for (const [x, z, type] of [
    [8, 19, "forest"],
    [8, 27, "orchard"],
  ]) {
    p.set(x, 0, z);
    tick();
    press("Plant " + type);
  }
  book.step = 12;
  save();
  start(0);
  tick();
  press("Found the orchard republic");
  verify(book.ending === "The orchard republic", "fourth ending");
  reset(1);
  press("Pilot skiff");
  const m = outing;
  for (let i = 0; i < 1000 && !book.fleet.jobs.length; i++) {
    const dest = m.cargo < 0 ? m.pods[0].position : m.base;
    const v = dest
      .clone()
      .sub(m.pos)
      .multiplyScalar(1.7)
      .clampLength(0, 6)
      .sub(m.vel)
      .clampLength(0, 1);
    joy = [v.x, v.z];
    tick();
  }
  joy = [0, 0];
  verify(book.fleet.jobs.length === 1, "pod");
  m.leave(false);
  start(1);
  tick();
  verify(book.fleet.cells === 1, "engine cell");
  act();
  tick(3);
  verify(btn.textContent === "Call crew", "crew assistance");
  act();
  tick();
  verify(book.crewUsed === 1 && book.step === 1, "crew transmitted");
  reset(2);
  verify(new Set(wildlife).size === 57, "species");
  for (let i = 0; i < fauna.length; i++) {
    let zone = Math.floor(i / 5),
      x = ((zone % 3) - 1) * 600,
      z = (Math.floor(zone / 3) - 1) * 600;
    const theta = 1.257 * (i % 5);
    p.set(x + 42 * sin(theta), 0, z - 42 * cos(theta));
    tick(0.68);
    tap(fauna[i][0].toLowerCase());
    tick(1.56);
    verify(book.animals.includes(i + 12), fauna[i][0]);
  }
  reset(2);
  tap("tiger");
  tick(1.65);
  p.set(14, 5, -44);
  tick(0.25);
  for (let i = 0; i < 4; i++) {
    extraKey("KeyB");
    tick(0.34);
  }
  verify(
    book.hunt.cleared.length === 1 && book.hunt.amber === 1,
    "kill, pickup " + JSON.stringify(book.hunt),
  );
  press("Power");
  start(2);
  tick();
  verify(book.hunt.power === 1 && !book.hunt.amber, "purchase");
  reset(3);
  tap("rain");
  tick(1.6);
  driveCity();
  verify(book.craft === 1 && book.boroughs[0] === 1, "tow");
  start(3);
  tick();
  verify(book.harbors[0][0] === 0, "keeper saved");
  reset(4);
  book.focus = 0;
  save();
  start(4);
  tick();
  const land = (i) => {
    const [x, z] = shores[i];
    p.set(x, coastGround(x, z), z);
    tick();
    tick();
  };
  for (const [i, j] of [
    [1, 3],
    [7, 5],
    [6, 4],
  ]) {
    press("Night watch");
    land(i);
    if (j === 5) press("Take to gate");
    land(j);
  }
  verify(book.passages.join() === "0,1,0", "night watch");
  start(4);
  tick();
  verify(book.passages.length === 3, "remembered");
  console.log(
    "Linked drainage, skiff recovery, 45 transfers, shade loot, harbor and 3 crossings passed",
  );
}
