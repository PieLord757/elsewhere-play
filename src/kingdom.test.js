{
  const verify = (ok, why) => {
    if (!ok)
      throw Error(
        why +
          " " +
          JSON.stringify(book.kingdom) +
          " " +
          btn.textContent +
          " " +
          $("#status").textContent,
      );
  };
  const state = () => book.kingdom.states[book.kingdom.province];
  simulatedFrames = 0;
  startSaga(0, true);
  const playTurn = () => {
    extraKey("KeyF");
    tick(0.4);
    let n = 0;
    while (n++ < 75 && /^(Visit |Face )/.test(btn.textContent)) {
      extraKey("KeyF");
      keys.KeyW = true;
      tick(0.105);
      keys.KeyW = false;
    }
    verify(n < 75, "Out of reach");
    act();
    tick();
  };
  for (let i = 0; i < 8; i++) {
    let n = 0;
    while (n++ < 35 && state().act < 3) {
      playTurn();
      if (i === 0 && state().act === 1 && state().caches.length === 0) {
        tools()
          .find((v) => v.textContent === "Trace a letter" && !v.hidden)
          .onclick();
        tick();
        for (let j = 0; j < 3; j++) {
          extraKey("KeyF");
          tick(0.5);
          for (
            let k = 0;
            k < 75 && btn.textContent === "Track the letter";
            k++
          ) {
            extraKey("KeyF");
            keys.KeyW = true;
            tick(0.1);
            keys.KeyW = false;
          }
          for (let k = 0; k < 160 && btn.textContent !== "Seal now"; k++)
            tick(0.035);
          verify(btn.textContent === "Seal now", "Courier missed");
          act();
          tick();
          startSaga(0, false);
          verify(state().caches.length === j + 1, "Letter lost");
        }
      }
      if (i === 0 && state().shipment === 2) {
        startSaga(0, false);
        verify(state().shipment === 2, "Manifest lost");
      }
    }
    verify(state().act === 3, "Could not reach council");
    if (i % 2) {
      extraKey("KeyF");
      tick(0.5);
      for (
        let j = 0;
        j < 100 && btn.textContent !== crownProvinces[i][6];
        j++
      ) {
        extraKey("KeyF");
        keys.KeyW = true;
        tick(0.1);
        keys.KeyW = false;
      }
      const alt = tools().find(
        (a) => !a.hidden && a.textContent === crownProvinces[i][7],
      );
      verify(alt, "Missing second treaty");
      alt.onclick();
      tick();
    } else playTurn();
    verify(state().choice === 1 + (i % 2), "Vote lost");
    act();
    tick();
  }
  verify(
    book.kingdom.year === 1 && book.kingdom.legacy === "A crown in two hands",
    "Lost dynasty",
  );
  reportRoute("River Crown including a courier quest");
  console.log(
    "River Crown passed all eight provinces, three courier seals, 32 shipments, treaty split, save and second dynasty",
  );
}

{
  startSaga(0, true);
  const mother = () => book.kingdom.serpent;
  const press = (label) => {
    const t = tools().find((t) => !t.hidden && t.textContent.startsWith(label));
    if (!t) throw Error("Missing action " + label);
    t.onclick();
    tick();
  };
  const checkMother = (value, reason) => {
    if (!value)
      throw Error(
        reason +
          " " +
          btn.textContent +
          " " +
          $("#mission").textContent +
          " " +
          $("#status").textContent,
      );
  };
  press("Confront");
  checkMother(mother().active, "No river dragon");
  press("Difficulty");
  press("Difficulty");
  act();
  tick(2.5);
  const before = clash.danger;
  extraKey("KeyC");
  tick();
  checkMother(clash.danger < before, "Failed rewind");
  tick(15);
  checkMother(btn.textContent === "Retry chapter", "Missed levee");
  const route = (hard) => {
    for (let stage = 0; stage < 3; stage++) {
      if (stage === 1) startSaga(0, false);
      checkMother((mother().stage || 0) === stage, "Stage lost on reload");
      act();
      tick();
      for (let wave = 0; wave < 3 + stage + (hard ? 2 : 0); wave++) {
        for (
          let step = 0;
          step < 120 && btn.textContent !== "Seal now";
          step++
        ) {
          const hint = $("#mission").textContent,
            status = $("#status").textContent;
          if (hint.includes("Q to")) {
            const desired = [
              "Dune sea",
              "Sun dynasty",
              "Wildwood",
              "Inland sea",
            ].findIndex((a) => hint.includes(a));
            if (Math.round(+slider.value / 333) !== desired) extraKey("KeyQ");
            const lanes = ["Left", "Center", "Right"];
            const x = lanes.findIndex((a) => hint.includes(a));
            const y = lanes.findIndex((a) => status.startsWith(a));
            if (x >= 0 && x !== y) extraKey(x > y ? "KeyD" : "KeyA");
          }
          tick(0.04);
        }
        checkMother(btn.textContent === "Seal now", "Missed crossing");
        act();
        tick();
      }
    }
    checkMother(mother().stage === 3, "Final offer missing");
  };
  route(true);
  press("Protect the boats");
  press("Replay dragon");
  press("Difficulty");
  route(false);
  act();
  tick();
  press("Return to charter");
  startSaga(0, false);
  checkMother(
    !mother().active &&
      mother().wins === 2 &&
      mother().gifts.includes("Rain") &&
      mother().gifts.includes("Scales"),
    "Gifts lost",
  );
  bossRequested = true;
  startSaga(0, true);
  checkMother(mother()?.active && clash.live, "Direct river dragon route");
  press("Return to charter");
  console.log(
    "The drowned mother passed three phases, retry, rewind, two difficulties, replay and both civic gifts",
  );
}
{
  for (const choice of ["Pear orchards", "Pilot school"]) {
    startSaga(0, true);
    startLesson(0, true);
    for (let beat = 0; beat < 8; beat++) {
      if (book.ferryLesson?.beat !== beat)
        throw Error("Lost ferry stage " + beat);
      if (beat === 2 || beat === 3) {
        extraKey("KeyQ");
        tick(0.9);
      }
      if (beat === 5) startLesson(0);
      for (let j = 0; j < 65 && /^(Face |Visit )/.test(btn.textContent); j++) {
        act();
        tick(0.2);
        keys.KeyW = true;
        tick(0.095);
        keys.KeyW = false;
      }
      if (/^(Face |Visit )/.test(btn.textContent))
        throw Error("Ferry unreachable " + btn.textContent);
      if (beat === 4 && choice === "Pilot school")
        tools()
          .find((t) => !t.hidden && t.textContent === choice)
          .onclick();
      else act();
      tick();
    }
    if (
      learning ||
      book.origin?.choice !== choice ||
      !journal().includes(choice)
    )
      throw Error("Ferry legacy " + choice);
    startSaga(0);
    if (book.origin?.choice !== choice) throw Error("Lost ferry legacy");
    if (
      !journal().includes(
        choice === "Pear orchards" ? "Grain 1 of 5" : "Grain 0 of 5",
      )
    )
      throw Error("Incorrect starting grain");
    if (choice === "Pilot school") {
      for (let step = 0; step < 10 && !book.kingdom.states[0].act; step++) {
        for (
          let j = 0;
          j < 70 && /^(Face |Visit )/.test(btn.textContent);
          j++
        ) {
          act();
          tick(0.2);
          keys.KeyW = true;
          tick(0.095);
          keys.KeyW = false;
        }
        act();
        tick();
      }
      if (!journal().includes("Sails 1 of 5"))
        throw Error("Missing inherited sail");
    }
  }
  console.log(
    "The Last Ferry passed both legacies, era changes, navigation, construction and reload.",
  );
}
