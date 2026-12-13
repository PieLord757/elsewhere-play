{
  const assertBell = (ok, msg) => {
    if (!ok)
      throw Error(
        msg +
          " " +
          JSON.stringify({
            p: p.toArray(),
            a: slider.value,
            s: book.kingdom.bells,
            goal: $("#mission").textContent,
          }),
      );
  };
  for (const right of [false, true]) {
    bellRequested = true;
    startSaga(0, true);
    assertBell(btn.textContent === "Jump", "direct entry");
    let state = () => book.kingdom.bells;
    const old = slider.value;
    onwheel({ deltaY: 600 });
    assertBell(old === slider.value, "wheel changed time");
    keys.KeyW = true;
    tick(1.5);
    keys.KeyW = false;
    tick(0.5);
    assertBell(state().falls > 0, "fall recovery");
    bellRequested = true;
    startSaga(0, false);
    for (let i = 0; i < 4; i++) {
      if (right) extraKey("KeyQ");
      tick(0.75);
      for (let j = 0; j < 2; j++) {
        extraKey("KeyF");
        keys.KeyW = true;
        tick(0.13);
        act();
        tick(0.69);
        keys.KeyW = false;
        tick(0.3);
      }
      assertBell(state().checkpoint === i + 1, "landing " + i);
      if (i === 1) {
        bellRequested = true;
        startSaga(0, false);
        assertBell(state().checkpoint === 2, "reload");
      }
    }
    if (right)
      tools()
        .find((t) => t.textContent === "Warn the mill")
        .onclick();
    else act();
    tick();
    assertBell(!bellRequested && state().gift === (right ? 0 : 3), "ending");
  }
  console.log(
    "Bell tower passed both paths, falls, checkpoints, era input and both gifts",
  );
}
