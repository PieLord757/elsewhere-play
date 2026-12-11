{
  expedition = 0;
  skyChapter = false;
  chambersMode = false;
  const resetEncounter = (i) => {
    delete store["elsewhere.story.2." + (i === 4 ? "coast" : i)];
    start(i);
    tick();
  };
  const checkSide = (yes, what) => {
    if (!yes) throw Error("Encounter " + what);
  };
  const useSide = (label) => {
    const b = tools().find((b) => !b.hidden && b.textContent.startsWith(label));
    checkSide(b, label);
    b.onclick();
    tick();
  };
  resetEncounter(3);
  keys.KeyW = true;
  tick(0.54);
  keys.KeyW = false;
  checkSide(p.z < 4, "gallery walk");
  tap("timetable");
  tick();
  for (let [portal, task] of [
    ["rain", "prime"],
    ["glass", "heater"],
    ["ember", "engine"],
  ]) {
    tap(portal);
    tick(1.6);
    if (marble) {
      marble.leave(false);
      tick();
    }
    tap(task);
    tick();
  }
  for (let i = 0; i < 3; i++) {
    act();
    tick();
  }
  tap("station bell");
  tick();
  start(3);
  tick();
  checkSide(book.rail === 5, "train");
  useSide("Ride the train");
  let station = p.clone();
  tick(1);
  checkSide(
    station.distanceTo(p) > 3 && !tags.some((t) => t.enabled),
    "train ride",
  );
  useSide("Leave train");
  for (let branch of ["square", "fields"]) {
    resetEncounter(0);
    tap("meet nara");
    tick();
    slider.value = 0;
    tick(2);
    tap("flood the " + branch);
    tick();
    slider.value = 1000;
    tick(2);
    tap("read the sail");
    tick();
    start(0);
    tick();
    checkSide(book.sluice === branch && book.sail, "flood");
  }
  resetEncounter(1);
  useSide("Hail the shuttle");
  useSide("Catch line");
  useSide("Tow to Jade");
  tick(2.3);
  useSide("Open airlock");
  useSide("Return home");
  tick(2.3);
  useSide("Release tow");
  start(1);
  tick();
  checkSide(book.pilot === 4, "pilot");
  resetEncounter(2);
  tap("call the cub");
  tick();
  checkSide(!book.cub, "human call");
  tap("fox");
  tick(2);
  useSide("Whistle");
  checkSide(book.cub === 1, "cub trust");
  p.x = -39;
  p.z = -46;
  tick(7);
  tap("untie the ribbon");
  tick();
  start(2);
  tick();
  checkSide(book.cub === 2, "den");
  resetEncounter(4);
  tap("take the ferry");
  tick();
  keys.KeyW = true;
  tick(0.8);
  keys.KeyW = false;
  checkSide(p.z < -62, "sail");
  useSide("Follow channel");
  tick(17);
  checkSide(book.ferry === 2, "passenger");
  tick();
  act();
  tick();
  start(4);
  tick();
  checkSide(book.ferry === 2, "landing");
  console.log("Five side stories, both sluice routes and reloads passed");
}
