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
    "Gravity Choir passed both routes, free coast, six rescues, reload, spindle and both gifts",
  );
}
