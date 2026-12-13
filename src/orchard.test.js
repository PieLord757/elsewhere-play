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
  console.log(
    "Four watches with echoes, both upgrades, loss, reload and both legacies passed",
  );
}
