{
  simulatedFrames = 0;
  startSaga(4, true);
  const state = () => book.tides;
  function press(name) {
    const option = tools().find(
      (b) => !b.hidden && b.textContent.startsWith(name),
    );
    if (!option)
      throw Error(
        "Tide missing " +
          name +
          "    " +
          tools()
            .filter((b) => !b.hidden)
            .map((b) => b.textContent),
      );
    option.onclick();
    tick();
  }
  function approach() {
    const run = state().run,
      leg = run?.leg,
      point = run?.path[leg];
    if (btn.textContent === "Spread wings") {
      act();
      tick();
    }
    for (let step = 0; step < 550; step++) {
      if (point && leg !== run.leg) break;
      if (
        !point &&
        btn.textContent !== "Fold wings" &&
        btn.textContent !== "Spread wings"
      )
        break;
      extraKey("KeyF");
      keys.KeyW = true;
      keys.ShiftLeft = point?.kind === "S";
      if (
        point?.kind === "B" &&
        tools().some((b) => b.textContent === "Chime" && !b.hidden)
      ) {
        keys.KeyW = false;
        if ($("#mission").textContent.includes("Ring now")) extraKey("KeyC");
      }
      tick(0.033);
    }
    keys.KeyW = keys.ShiftLeft = false;
    if (
      (point && leg === run.leg) ||
      (!point && btn.textContent === "Fold wings")
    )
      throw Error(
        "Tide stuck " +
          run?.title +
          " " +
          leg +
          JSON.stringify(point) +
          " " +
          p.toArray() +
          " " +
          $("#mission").textContent,
      );
  }
  for (let i = 0; i < 7; i++) {
    for (let k = 0; k < (i === 6 ? 1 : 4); k++) {
      approach();
      if (btn.textContent.startsWith("Hear")) {
        act();
        tick();
      }
      act();
      tick();
      if (!state().run) throw Error("Tide departure failed " + btn.textContent);
      for (let j = 0; j < 50 && state().run.leg < state().run.path.length; j++)
        approach();
      approach();
      act();
      tick();
      if (state().chapters[i] !== k + 1) throw Error("Tide landing failed");
    }
    press(
      [
        "Plant the ring",
        "Return the clay",
        "Call them back",
        "Take the watch",
        "Build a bridge",
        "Give him a name",
        "Go home together",
      ][i],
    );
    if (!i) press("Build for 4");
    startSaga(4, false);
    if (state().choices[0] !== 0) throw Error("Tide lost decision");
    console.log("Tide island", i, state().flights);
  }
  reportRoute("Lantern Union story");
  if (state().ending !== "home") throw Error("Tide finale");
  if (state().buildings[0] !== 1 || state().flights !== 25)
    throw Error("Tide construction");
  approach();
  act();
  tick();
  if (!state().run?.repeat) throw Error("Dispatch did not launch");
  approach();
  const leg = state().run.leg;
  startSaga(4, false);
  if (state().run.leg !== leg) throw Error("Lost dispatch progress");
  for (let j = 0; j < 50 && state().run.leg < state().run.path.length; j++)
    approach();
  approach();
  act();
  tick();
  if (state().flights !== 26 || state().selected !== 0)
    throw Error("Dispatch incomplete");
  console.log(
    "Tide saga passed all 25 flights, construction, finale, cargo and reload",
  );
}
{
  startSaga(4, true);
  const active = () => book.tides.strait.fight;
  function use(name) {
    const b = tools().find((b) => !b.hidden && b.textContent.startsWith(name));
    if (!b) throw Error("Serpent missing " + name);
    b.onclick();
    tick();
  }
  use("Challenge");
  for (let i = 0; i < 60 && !active().lost; i++) tick(0.5);
  if (!active().lost) throw Error("Serpent did not catch idle player");
  tick();
  use("Retry serpent");
  for (let n = 0; n < 3; n++) {
    if (n) use("Challenge");
    let landed = false;
    for (let k = 0; k < 2800 && active().phase < 3 && !active().lost; k++) {
      if (btn.textContent === "Spread wings") {
        act();
        tick();
      }
      extraKey("KeyF");
      keys.KeyW = true;
      keys.ShiftLeft = active().phase !== 2;
      if (tools().some((b) => !b.hidden && b.textContent === "Chime now"))
        extraKey("KeyC");
      tick(0.033);
      if (!landed && active().phase === 1) {
        startSaga(4, false);
        landed = true;
        if (active().phase !== 1) throw Error("Lost serpent checkpoint");
      }
    }
    keys.KeyW = keys.ShiftLeft = false;
    if (active().phase !== 3)
      throw Error(
        "Serpent stalled " +
          JSON.stringify(active()) +
          " at " +
          p.toArray() +
          " " +
          $("#mission").textContent,
      );
    tick();
    use(n === 1 ? "Release the serpent" : "Shelter the serpent");
    startSaga(4, false);
    if (book.tides.strait.wins !== n + 1) throw Error("Lost serpent victory");
    console.log("Serpent round", n + 1);
  }
  if (
    book.tides.strait.embers !== 1 ||
    book.tides.strait.bonds !== 2 ||
    book.tides.amber !== 42
  )
    throw Error("Serpent boon");
}
{
  bossRequested = sagaRequested = featureRequested = true;
  delete store[sagaKey(4)];
  start(4);
  if (!film?.rail || !book.tides.strait.fight)
    throw Error("Direct sky serpent launch");
  skyMotion();
  direct(1 / 30);
  tick();
  if (!Number.isFinite(cam.position.length()) || !book.tides.strait.fight)
    throw Error("Serpent cinematic");
  tools()
    .find((b) => b.textContent === "Return to coast")
    .onclick();
  tick();
  if (book.tides.strait.fight || book.tides.flights)
    throw Error("Coast restore");
  console.log("Direct sky serpent launch passed");
}
{
  for (const [label, choice] of [
    ["Guard the harbor", "Harbor watch"],
    ["Carry letters", "Sky post"],
  ]) {
    startLesson(4, true);
    let resumed = false,
      sawChime = false;
    for (let i = 0; i < 1200 && learning; i++) {
      const step = book.paperFleet.step;
      if (step === 3 && !resumed) {
        startLesson(4);
        if (book.paperFleet.step !== 3) throw Error("Lost paper boat");
        resumed = true;
      }
      const option = (name) =>
        tools().find((b) => !b.hidden && b.textContent === name);
      keys.KeyW = false;
      keys.ShiftLeft = false;
      if (step === 4) option(label).onclick();
      else if (
        btn.textContent === "Ask Ivo" ||
        btn.textContent === "Bring Mara ashore" ||
        (step > 0 && btn.textContent === "Spread wings")
      )
        act();
      else if (option("Chime now")) {
        extraKey("KeyC");
        sawChime = true;
      } else if (!option("Wait for white")) {
        extraKey("KeyF");
        keys.KeyW = true;
        keys.ShiftLeft = step === 2;
      }
      tick(0.033);
    }
    keys.KeyW = keys.ShiftLeft = false;
    if (learning || !sawChime || book.origin?.choice !== choice)
      throw Error(
        "Paper fleet stalled " +
          JSON.stringify(book.paperFleet) +
          " " +
          p.toArray() +
          " " +
          $("#practice").textContent,
      );
    startSaga(4);
    if (book.origin?.choice !== choice || !journal().includes("Mara"))
      throw Error("Lost Mara");
    let checkedCover = false;
    for (let i = 0; i < 1250 && !book.tides.flights; i++) {
      if (book.tides.run && !checkedCover) {
        if (book.tides.run.cover !== Number(choice === "Harbor watch"))
          throw Error("Wrong fleet protection");
        checkedCover = true;
      }
      keys.KeyW = false;
      if (btn.textContent === "Fold wings") {
        extraKey("KeyF");
        keys.KeyW = true;
      } else act();
      tick(0.033);
    }
    keys.KeyW = false;
    const pay = 5 + 2 * book.tides.close + (choice === "Sky post" ? 2 : 0);
    if (!checkedCover || book.tides.amber !== pay)
      throw Error("Lost fleet reward " + book.tides.amber + " of " + pay);
    console.log("The Paper Fleet passed", choice);
  }
}
