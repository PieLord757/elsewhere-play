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
