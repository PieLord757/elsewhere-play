{
  for (const alternate of [false, true]) {
    frontierRequested = true;
    startSaga(1, true);
    const data = () => book.fleetSaga.choir;
    const verify = (ok, msg) => {
      if (!ok)
        throw Error(
          msg +
            " " +
            JSON.stringify(data()) +
            " " +
            btn.textContent +
            " " +
            $("#status").textContent,
        );
    };
    extraKey("KeyF");
    tick(2);
    extraKey("KeyF");
    if (alternate) extraKey("KeyC");
    function intercept(label) {
      for (let i = 0; i < 450; i++) {
        if (btn.textContent.startsWith(label)) {
          keys.KeyW = false;
          act();
          tick();
          return;
        }
        if (
          btn.textContent === "Shield required" ||
          $("#mission").textContent.includes("Solar surge")
        )
          extraKey("KeyQ");
        keys.KeyW = true;
        tick(0.08);
      }
      verify(false, "missed " + label);
    }
    for (let i = 0; i < 6; i++) {
      intercept("Rescue");
      verify(data().crew.length === i + 1, "rescue");
      if (i === 1) {
        frontierRequested = true;
        startSaga(1, false);
        verify(data().crew.length === 2, "resume");
      }
    }
    const dive = () => data().dive;
    const base = book.fleetSaga.credits;
    act();
    tick(5);
    verify(dive().breaks === 1, "missed gate");
    let resumed = false;
    for (let i = 0; i < 3200 && dive().gate < 12; i++) {
      if (dive().gate === 5 && !resumed) {
        frontierRequested = true;
        startSaga(1, false);
        verify(dive().gate === 5, "dive reload");
        resumed = true;
      }
      const msg = $("#status").textContent;
      const [x, y, z] = msg.match(/[0-9.]+/g).map(Number);
      keys.KeyA = msg.includes("Left") && x > 1;
      keys.KeyD = msg.includes("Right") && x > 1;
      keys.KeyW = msg.includes("Up") && y > 1;
      keys.KeyS = msg.includes("Down") && y > 1;
      if (
        btn.textContent === "Launch" ||
        (!alternate && z < 12 && btn.textContent === "Brake") ||
        (z > 26 && btn.textContent === "Release brake")
      )
        act();
      if (
        z < 11 &&
        (dive().gate !== 5 || dive().breaks > 1) &&
        [5, 7, 8, 10].includes(dive().gate)
      )
        extraKey("KeyQ");
      tick(0.05);
    }
    keys.KeyA = keys.KeyD = keys.KeyW = keys.KeyS = false;
    verify(dive().gate === 12 && resumed && dive().breaks >= 2, "passage");
    const harvest = dive().pods;
    if (alternate) {
      delete data().dive;
      save();
      frontierRequested = true;
      startSaga(1, false);
      verify(btn.textContent === "Save Jade", "legacy vote");
    }
    verify(book.fleetSaga.credits === base + 30 + harvest * 8, "credits");
    verify(alternate ? harvest === 0 : harvest > 4, "vault recoveries");
    if (alternate)
      tools()
        .find((b) => b.textContent === "Save the fleet")
        .onclick();
    else act();
    tick();
    intercept("Transmit");
    verify(
      book.fleetSaga.choirGift === (alternate ? "Caravan" : "Jade"),
      "bonus",
    );
    act();
    tick();
    verify(!frontierRequested, "return");
  }
  console.log(
    "Gravity Choir passed both routes, free coast, six rescues, 12 greenhouses, heat brakes, plasma retry, vault payouts, midflight reload, legacy vote, spindle and both gifts",
  );
}
