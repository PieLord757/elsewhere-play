{
  const verify = (ok, name) => {
    if (!ok) throw Error("Discovery: " + name);
  };
  const freshWorld = (i) => {
    delete store["elsewhere.story.2." + (i === 4 ? "coast" : i)];
    start(i);
    tick();
  };
  freshWorld(0);
  p.set(-13.5, 0, 14);
  yaw = 0;
  keys.KeyW = true;
  tick(0.6);
  keys.KeyW = false;
  tap("listen to the clock");
  verify(film?.push === 0.23, "workshop cutscene");
  tick();
  keys.KeyS = true;
  tick(0.75);
  keys.KeyS = false;
  verify(p.z > 11, "workshop exit");
  start(0);
  tick();
  verify(book.atelier, "workshop reload");
  p.set(-5.2, 0, 23);
  tick();
  tap("empty nest");
  tick();
  tap("recall the next era");
  verify(book.swifts === 1, "wrong era");
  for (const [era, name] of [
    [0, "brace the foundation"],
    [666, "weave living roots"],
    [1000, "release the swifts"],
  ]) {
    slider.value = era;
    tick(2);
    tap(name);
    tick();
  }
  start(0);
  tick();
  verify(book.swifts === 4, "swift house reload");
  freshWorld(1);
  const brass = tags.find(
    (t) => t.el.textContent === "Light lens" && t.enabled,
  );
  p.copy(brass.obj.getWorldPosition(V()));
  brass.fn();
  brass.fn();
  start(1);
  tick();
  verify(book.lenses?.length === 1, "lens duplicate");
  freshWorld(2);
  const bell = tags.find((t) => t.el.textContent === "Ring the first bell");
  p.copy(bell.obj.position);
  tick();
  bell.fn();
  start(2);
  tick();
  verify(book.gateSong === 1, "human bell");
  freshWorld(3);
  tap("look through the telescope");
  tick();
  for (const [x, z] of [
    [7.3, -6.1],
    [-7.6, -6.35],
    [-1.15, 8.43],
  ]) {
    p.set(x, 0, z);
    tick();
  }
  start(3);
  tick();
  verify(book.meridian === 4, "telescope stars");
  freshWorld(4);
  tap("ring the departure bell");
  tick();
  act();
  tick();
  for (let i = 1; i <= 5; i++) {
    p.copy(scene.getObjectByName("Wind chime " + i).position);
    tick();
  }
  start(4);
  tick();
  verify(book.bellPassage === 6, "wind chimes");
  console.log("Discovery checks passed in all five games");
}
