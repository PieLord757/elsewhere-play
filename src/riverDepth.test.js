{
  const state = () => book.kingdom.manifest;
  function verify(ok, msg) {
    if (!ok)
      throw Error(
        msg +
          " " +
          JSON.stringify(state()) +
          " " +
          p.toArray() +
          " " +
          $("#mission").textContent +
          " " +
          btn.textContent,
      );
  }
  function click(label) {
    const b = tools().find((b) => !b.hidden && b.textContent.startsWith(label));
    verify(b, "No button " + label);
    b.onclick();
    tick();
  }
  function dial(n) {
    for (let i = 0; i < 4 && Math.round(+slider.value / 333) !== n; i++)
      extraKey("KeyQ");
    verify(Math.round(+slider.value / 333) === n, "era");
  }
  for (let branch = 0; branch < 3; branch++) {
    simulatedFrames = 0;
    startSaga(0, true);
    click("The Missing Forty");
    if (branch === 1) {
      extraKey("KeyC");
      verify(state().aim === 1, "cycle");
    }
    let reloaded = false;
    for (let n = 0; n < 160 && !state().ending; n++) {
      const s = state();
      if (s.home.length === 5) {
        if (branch === 1 || (branch === 2 && s.votes.length % 2))
          tools()
            .find(
              (b) =>
                !b.hidden &&
                b.textContent.includes("    ") &&
                /Grain|Iron|Sails|Water/.test(b.textContent),
            )
            .onclick();
        else act();
        tick();
        continue;
      }
      const era = scene.userData.recommendedEra;
      dial(era);
      for (
        let j = 0;
        j < 180 && !/^(Rescue |Land crew)/.test(btn.textContent);
        j++
      ) {
        extraKey("KeyF");
        if ($("#mission").textContent.includes("shadow")) extraKey("KeyE");
        keys.KeyW = true;
        if (j === 40) dial(0);
        if (j === 70) dial(era);
        tick(0.11);
        keys.KeyW = false;
      }
      verify(/^(Rescue |Land crew)/.test(btn.textContent), "reach " + s.aim);
      act();
      tick();
      if (!branch && !s.losses && s.party.length) {
        tick(45);
        verify(s.losses === 1 && !s.party.length, "loss");
      }
      if (!reloaded && s.party.length && s.home.length) {
        const saved = [...s.party];
        click("Return to charter");
        startSaga(0);
        click("Resume the Forty");
        verify(
          state().party.join() === saved.join() && state().home.length,
          "reload",
        );
        reloaded = true;
      }
    }
    const outcome = [
      "A town without a king",
      "The open river",
      "The two harbors",
    ][branch];
    verify(
      state().ending === outcome && state().votes.length === 8 && reloaded,
      "end",
    );
    startSaga(0);
    verify(state().ending === outcome && journal().includes(outcome), "legacy");
    verify(
      [0, 1, 2, 3].reduce((n, k) => n + missingImports(state(), k, 1), 0) === 5,
      "supplies",
    );
    const bonus = [0, 3, 1][branch];
    const withoutEnding = { ...state(), ending: null };
    verify(
      missingImports(state(), bonus, 1) ===
        1 + missingImports(withoutEnding, bonus, 1),
      "ending bonus",
    );
    reportRoute("Missing Forty " + outcome);
  }
}
