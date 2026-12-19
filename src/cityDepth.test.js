{
  const state = () => book.citySaga.railway;
  const assertRail = (ok, msg) => {
    if (!ok)
      throw Error(
        msg +
          " " +
          JSON.stringify(state()) +
          " " +
          $("#mission").textContent +
          " " +
          $("#meter").textContent +
          " " +
          $("#status").textContent +
          " " +
          p.toArray(),
      );
  };
  const clickRail = (label) => {
    const b = tools().find((b) => !b.hidden && b.textContent === label);
    assertRail(b, label);
    b.onclick();
    tick();
  };
  for (const share of [true, false]) {
    const begin = simulatedFrames;
    startSaga(3, true);
    const initial = book.citySaga.coins;
    clickRail("The Rainmaker Line");
    let reloaded = false,
      restored = false;
    for (let leg = 0; leg < 6; leg++) {
      assertRail(state().leg === leg && state().stage === "drive", "drive");
      if (!leg && !share) {
        act();
        tick(60);
        assertRail(state().breaks === 1, "failure recovery");
      }
      for (let n = 0; n < 2200 && state().stage === "drive"; n++) {
        const hint = $("#mission").textContent;
        const m = Number($("#status").textContent.match(/Signal (\d+)/)[1]);
        const speed = parseFloat($("#meter").textContent.slice(6));
        if (hint.includes("right")) extraKey("KeyD");
        if (hint.includes("left")) extraKey("KeyA");
        if (hint.includes("Sound") && m <= 21) extraKey("KeyQ");
        if (btn.textContent === "Dock") {
          act();
          tick();
          break;
        }
        keys.KeyS =
          hint.startsWith("Brake") &&
          (hint.includes("Dock") ? m < 21 : m < 15) &&
          speed > 5;
        keys.KeyW = !keys.KeyS;
        tick(0.065);
        keys.KeyW = keys.KeyS = false;
        if (leg === 1 && !reloaded && state().checkpoint) {
          const stop = state().checkpoint;
          startSaga(3);
          assertRail(
            state().checkpoint === stop && state().leg === leg,
            "signal reload",
          );
          reloaded = true;
        }
      }
      assertRail(state().stage === "yard", "station");
      for (let n = 0; n < 2200 && state().stage === "yard"; n++) {
        if (btn.textContent !== "Face target") {
          act();
          tick();
        } else {
          extraKey("KeyF");
          if (state().work % 2) extraKey("KeyQ");
          keys.KeyW = keys.ShiftLeft = true;
          tick(0.08);
          keys.KeyW = keys.ShiftLeft = false;
        }
        if (leg === 2 && !restored && state().work === 2) {
          extraKey("KeyB");
          tick();
          assertRail(!state().active, "leave");
          clickRail("Resume the Rainmaker Line");
          assertRail(
            state().stage === "yard" && state().work === 2,
            "cargo restored",
          );
          restored = true;
        }
      }
      assertRail(state().stage === "ballot", "ballot");
      clickRail(share ? "Share rain" : "Feed foundry");
    }
    assertRail(
      !journal().includes("undefined") && state().votes.length === 6,
      "station record",
    );
    assertRail(
      reloaded &&
        restored &&
        state().ending === (share ? "The traveling rain" : "The common roof"),
      "ending",
    );
    act();
    tick();
    startSaga(3);
    assertRail(
      !state().active &&
        book.citySaga.coins === initial + (share ? 12 : 24) &&
        book.citySaga.homes.filter(Boolean).length === 6,
      "campaign inheritance",
    );
    console.log(
      state().ending,
      Math.round((simulatedFrames - begin) / 30),
      "simulated seconds including retries, skipping films",
      state().hits,
      "hits",
      state().breaks,
      "stops",
    );
  }
}
