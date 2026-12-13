{
  const startFire = (fresh) => {
    frontierRequested = true;
    startSaga(2, fresh);
  };
  const state = () => book.migration;
  const verify = (ok, label) => {
    if (!ok)
      throw Error(
        label +
          " " +
          JSON.stringify(state()) +
          " " +
          p.toArray() +
          " " +
          $("#mission").textContent +
          " " +
          $("#status").textContent +
          " " +
          $("#meter").textContent,
      );
  };
  const shift = (name) => {
    extraKey("KeyC");
    tick(0.5);
    tap(name);
    tick(1.56);
    verify(
      $("#meter").textContent.toLowerCase().startsWith(name),
      "lost shift",
    );
  };
  const advanceFire = (phase, index) => {
    for (
      let j = 0;
      j < 180 && state().phase === phase && state().index === index;
      j++
    ) {
      extraKey("KeyF");
      const d = Number($("#status").textContent.match(/(\d+) m/)?.[1]);
      keys.KeyW = d > 3;
      if ((phase === 2 && j % 16 === 0) || (phase < 2 && d <= 4)) act();
      tick(0.07);
      keys.KeyW = false;
    }
    verify(state().phase !== phase || state().index !== index, "stalled");
    tick(0.4);
  };
  for (const end of ["Village", "Grove"]) {
    startFire(true);
    shift("fox");
    for (let i = 0; i < 3; i++) advanceFire(0, i);
    startFire(false);
    shift("bear");
    for (let i = 0; i < 2; i++) advanceFire(1, i);
    shift("wolf");
    act();
    tick(19);
    verify(state().losses === 1, "fire retry");
    for (let i = 0; i < 3; i++) advanceFire(2, i);
    for (let j = 0; j < 300 && state().phase === 3; j++) {
      extraKey("KeyF");
      keys.KeyW =
        btn.textContent !== "Howl now" &&
        $("#mission").textContent.startsWith("Approach");
      if (btn.textContent === "Howl now") act();
      tick(0.055);
      keys.KeyW = false;
    }
    verify(state().phase === 4, "boss");
    tick();
    extraKey("KeyH");
    tick(1.5);
    const choose = tools().find(
      (t) => t.textContent === "Save the " + end.toLowerCase(),
    );
    for (let j = 0; j < 80 && choose.hidden; j++) {
      extraKey("KeyF");
      keys.KeyW = true;
      tick(0.08);
      keys.KeyW = false;
    }
    verify(!choose.hidden, "choice");
    choose.onclick();
    tick();
    verify(state().gift === end, "ending");
    const button = (name) => tools().find((t) => t.textContent === name);
    button("Night Watch").onclick();
    tick();
    shift("owl");
    tick(10);
    verify(book.redAshNight.falls === 1, "raven retry");
    if (end === "Village") extraKey("KeyC");
    for (let i = 0; i < 4; i++) {
      for (
        let n = 0;
        n < 420 && state().phase === 6 && book.redAshNight.route.length === i;
        n++
      ) {
        extraKey("KeyF");
        keys.KeyW =
          Number($("#meter").textContent.match(/(\d+) m away/)?.[1]) > 7;
        if (btn.textContent === "Sing now" || btn.textContent === "Repel now")
          act();
        tick(0.07);
        keys.KeyW = false;
      }
      verify(
        i === 3
          ? book.redAshNight.done
          : book.redAshNight.route.length === i + 1,
        "flight stalled",
      );
      if (i === 3) break;
      if (i === 0) {
        verify(
          book.redAshNight.route[0] === (end === "Village" ? 1 : 0),
          "route selection",
        );
        startFire(false);
        shift("owl");
      }
      button(i === 1 ? "Extra heart" : "Faster song").onclick();
      tick();
    }
    verify(state().phase === 5 && state().gift === end, "warmer nest");
    requestFrontier(false);
    tick();
    verify(
      state().gift === end && journal().includes("The Ember Migration"),
      "campaign gift",
    );
  }
  console.log(
    "Ember Migration passed three shifts, fire recovery, gates, guardian, both gifts and Night Watch with aerial defense, upgrade reload and both routes",
  );
}
