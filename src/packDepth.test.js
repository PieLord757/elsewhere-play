{
  const state = () => book.antlers;
  const findButton = (name) =>
    tools().find((el) => !el.hidden && el.textContent === name);
  const verify = (ok, msg) => {
    if (!ok)
      throw Error(
        [
          msg,
          JSON.stringify(state()),
          $("#mission").textContent,
          $("#meter").textContent,
          $("#status").textContent,
          p.toArray(),
        ].join(" "),
      );
  };
  for (const moving of [true, false]) {
    const startTime = simulatedFrames;
    startSaga(2, true);
    const amber = book.packs.amber;
    findButton("The Walking City").onclick();
    tick();
    let resumed = false;
    const camps = moving
      ? [
          "Children",
          "Pilots",
          "Carpenters",
          "Wedding party",
          "Beekeepers",
          "Farmers",
          "Keep moving",
        ]
      : [
          "Wheat",
          "Salt",
          "Pine cones",
          "Apple trees",
          "The hive",
          "Rootstock",
          "Take root",
        ];
    for (let index = 0; index < 28; index++) {
      const leg = Math.floor(index / 4),
        step = index % 4;
      const here = () =>
        !state().ending && state().leg === leg && state().stage === step;
      verify(here(), "wrong stage");
      if (index === 10) {
        startSaga(2, false);
        verify(here(), "lost checkpoint");
        resumed = true;
      }
      if (film) tick();
      for (let j = 0; j < 1000 && here(); j++) {
        const msg = $("#mission").textContent;
        if (msg.startsWith("Press C to call")) {
          extraKey("KeyC");
          tick(0.35);
          tap(msg.split("call a ")[1].split(".")[0]);
          tick(1.5);
          continue;
        }
        if (step === 3 && findButton(camps[leg])) {
          findButton(camps[leg]).onclick();
          tick();
          break;
        }
        if (
          moving &&
          index === 1 &&
          !state().breaks &&
          msg.includes("Wait for gold")
        ) {
          tick(12);
          verify(state().breaks === 1, "failed retreat");
          continue;
        }
        extraKey("KeyF");
        keys.KeyW =
          msg.startsWith("Follow") ||
          msg.startsWith("Find") ||
          msg.startsWith("Step");
        keys.ShiftLeft = keys.KeyW;
        if (msg.startsWith("Gold!") || msg.includes("with Space")) act();
        tick(0.05);
        keys.ShiftLeft = keys.KeyW = false;
      }
      verify(!here(), "stalled at " + index);
    }
    verify(resumed && state().ending === (moving ? "Road" : "Roots"), "ending");
    verify(book.packs.amber === amber + (moving ? 6 : 12), "wrong payout");
    findButton("Return to valley").onclick();
    tick();
    startSaga(2, false);
    verify(
      !state().active && journal().includes("The Walking City"),
      "campaign bonus",
    );
    console.log(
      state().ending,
      ((simulatedFrames - startTime) / 30).toFixed(1),
      "simulated seconds",
      state().breaks,
      "retreats",
    );
  }
}
