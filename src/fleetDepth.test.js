{
  const pressR = (title) => {
    const x = tools().find((o) => !o.hidden && o.textContent === title);
    if (!x)
      throw Error(
        "Missing " +
          title +
          " " +
          tools()
            .filter((x) => !x.hidden)
            .map((x) => x.textContent),
      );
    x.onclick();
    tick();
  };
  for (let route = 0; route < 3; route++) {
    simulatedFrames = 0;
    startSaga(1, true);
    pressR("The Last Reservoir");
    const state = () => book.fleetSaga.rain;
    let reloaded = false;
    if (route === 1) extraKey("KeyC");
    for (let i = 0; i < 5600 && !state().ending; i++) {
      const s = state();
      if (s.phase === "vote") {
        pressR(
          route === 1 || (route === 2 && s.routes.length % 2)
            ? "Supply convoy"
            : "Feed the cistern",
        );
        continue;
      }
      if (!reloaded && s.phase === "haul") {
        pressR("Return to port");
        pressR("Resume reservoir");
        startSaga(1);
        reloaded = true;
        continue;
      }
      if ($("#mission").textContent.includes("Shield now")) extraKey("KeyQ");
      if (btn.textContent === "Transfer" || btn.textContent === "Link dome") {
        act();
        tick();
        continue;
      }
      keys.KeyW = true;
      tick(0.08);
      keys.KeyW = false;
    }
    if (
      !state().ending ||
      state().routes.length !== 6 ||
      book.fleetSaga.credits !== 155 ||
      state().trade !== [0, 18, 12][route]
    )
      throw Error(
        JSON.stringify(state()) +
          $("#mission").textContent +
          " " +
          $("#meter").textContent,
      );
    reportRoute(state().ending);
    startSaga(1);
    if (!journal().includes(state().ending)) throw Error("No permanent bonus");
  }
}
