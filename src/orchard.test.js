{
  const startOrchard = (fresh) => {
    frontierRequested = true;
    startSaga(0, fresh);
    tick(1.3);
  };
  const verifyO = (ok, label) => {
    if (!ok)
      throw Error(
        label +
          " " +
          btn.textContent +
          " " +
          $("#meter").textContent +
          " " +
          p.toArray(),
      );
  };
  for (const alternate of [false, true]) {
    startOrchard(true);
    const state = () => book.kingdom.orchard;
    for (let i = 0; i < 4; i++) {
      const walkTree = () => {
        tick(1.5);
        extraKey("KeyF");
        for (let n = 0; n < 25; n++) {
          if (btn.textContent === "Start watch") break;
          keys.KeyW = true;
          tick(0.08);
          keys.KeyW = false;
        }
        verifyO(btn.textContent === "Start watch", "Approach");
        keys.KeyW = true;
        tick(0.39);
        keys.KeyW = false;
        tick(0.2);
        act();
        tick();
        verifyO(btn.textContent === "Pulse", "Start watch");
      };
      walkTree();
      if (i === 0 && !alternate) {
        tick(14);
        verifyO(state().losses === 1, "loss");
        walkTree();
      }
      for (let j = 0; j < 350 && state().records.length === i; j++) {
        if ($("#meter").textContent.includes("Pulse ready")) act();
        tick(0.08);
      }
      verifyO(state().records.length === i + 1, "defense " + i);
      tick();
      if (i < 3) {
        if (i === 1) startOrchard(false);
        if (alternate)
          tools()
            .find((b) => b.textContent === "Faster pulse")
            .onclick();
        else act();
        tick();
      }
    }
    const ride = () => state().crossing;
    verifyO(ride()?.gate === 0, "return crossing");
    extraKey("KeyC");
    tick(2.3);
    verifyO($("#meter").textContent.includes("Strength 2"), "freeze");
    const banks = [
      [-2, -4],
      [-12, -9],
      [-4, 5],
      [13, -2],
      [4, 13],
      [-11, 11],
      [-3, 20],
    ];
    let reloaded = false;
    for (let j = 0; j < 1800 && !ride().home; j++) {
      const i = ride().gate;
      if (i === 2 && !reloaded) {
        startOrchard(false);
        reloaded = true;
        verifyO(ride().gate === 2, "gate save");
      }
      const [x, z] = banks[i + 1];
      const hint = $("#meter").textContent;
      const shouldFail = !alternate && i === 3 && !ride().breaks;
      if (
        hint.includes("Wave") &&
        (hint.includes("Shield Blue") === hint.includes("Wave Blue")) ===
          shouldFail
      )
        act();
      extraKey("KeyF");
      const meters = Math.hypot(x - p.x, z - p.z);
      keys.KeyW =
        meters > 2.1 &&
        (j % 3 === 0 ||
          $("#mission").textContent.includes("Return to Mother") ||
          hint.includes("Clear"));
      tick(0.06);
      keys.KeyW = false;
    }
    verifyO(ride().home && ride().gate === 6, "river");
    verifyO(
      alternate ? ride().breaks === 0 : ride().breaks === 1,
      "shield break",
    );
    tick();
    if (alternate)
      tools()
        .find((b) => b.textContent === "Plant the pear")
        .onclick();
    else act();
    tick();
    verifyO(
      !frontierRequested && state().legacy === (alternate ? 2 : 0),
      "Legacy",
    );
  }
  delete book.kingdom.orchard.crossing;
  save();
  startOrchard(false);
  verifyO(
    btn.textContent === "Share the harvest" &&
      book.kingdom.orchard.legacy === 2,
    "legacy version 46",
  );
  tools()
    .find((b) => b.textContent === "Find Mother")
    .onclick();
  tick();
  verifyO(
    book.kingdom.orchard.crossing?.gate === 0 &&
      book.kingdom.orchard.legacy === 2,
    "start rescue on completed save",
  );
  console.log(
    "Six crossings, 15 waves, shield break, version 46 saves. Four watches with echoes, both upgrades, loss, reload and both legacies passed",
  );
}
