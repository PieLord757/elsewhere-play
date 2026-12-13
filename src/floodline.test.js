{
  const launchFlood = (fresh) => {
    floodRequested = true;
    startSaga(0, fresh);
  };
  for (const alternate of [false, true]) {
    launchFlood(true);
    for (const night of [false, true]) {
      if (night) {
        tools()
          .find((t) => t.textContent === "Sail the night tide")
          .onclick();
        tick();
        if (!book.kingdom.flood.legacy) throw Error("Lost previous gift");
      }
      const record = () => book.kingdom.flood;
      const checkFlood = (ok, label) => {
        if (!ok)
          throw Error(
            label +
              JSON.stringify(record()) +
              p.toArray() +
              btn.textContent +
              $("#status").textContent,
          );
      };
      const rowToBeacon = () => {
        for (let i = 0; i < 120; i++) {
          const d = Number($("#status").textContent.match(/(\d+) m/)?.[1]);
          if (d <= 3) {
            keys.KeyW = false;
            tick(0.5);
            return;
          }
          extraKey("KeyF");
          if (i === 6) extraKey("KeyQ");
          keys.KeyW = true;
          tick(0.08);
          keys.KeyW = false;
        }
        checkFlood(false, "cannot reach beacon");
      };
      if (alternate) extraKey("KeyC");
      for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 2; j++) {
          rowToBeacon();
          act();
          tick(0.4);
          checkFlood(record().aboard.length === j + 1, "boarding");
          if (!i && !j) {
            launchFlood(false);
            checkFlood(record().aboard.length === 1, "reload");
          }
        }
        rowToBeacon();
        act();
        tick(0.4);
        checkFlood(record().safe.length === 2 * (i + 1), "landing");
        tick(9);
      }
      for (let i = 0; i < 3; i++) {
        rowToBeacon();
        for (let n = 0; n < 200 && btn.textContent !== "Lock now"; n++)
          tick(0.02);
        act();
        tick(0.25);
        checkFlood(record().pumps.length === i + 1, "wheel");
      }
      rowToBeacon();
      if (alternate)
        tools()
          .find((t) => t.textContent === "Save the foundry")
          .onclick();
      else act();
      tick();
      checkFlood(
        record().ending === (alternate ? "Foundry" : "Gardens"),
        "end",
      );
      if (!night) continue;
      act();
      tick();
      checkFlood(!floodRequested && record().ending, "return");
    }
  }
  console.log(
    "Floodline day and night passed crew order, 4 rescues, reload, three wheels and both legacies",
  );
}
// Place the hull in the path of each successive surge. A freeze must protect
// the passenger. A wreck must undo only the unfinished delivery.
{
  floodRequested = true;
  startSaga(0, true);
  const log = book.kingdom.flood;
  log.safe.push(0, 1);
  log.aboard.push(2);
  extraKey("KeyQ");
  p.set(0, 5.14, -12);
  tick(4);
  if (!$("#meter").textContent.startsWith("Hull 3"))
    throw Error("Freeze failed");
  for (let n = 0; n < 500 && !log.wrecks; n++) {
    p.set(0, 5.14, -12);
    tick(0.06);
  }
  if (log.wrecks !== 1 || log.aboard.length || log.safe.length !== 2)
    throw Error("Wreck rollback");
  floodRequested = true;
  startSaga(0, false);
  if (
    book.kingdom.flood.safe.join() !== "0,1" ||
    book.kingdom.flood.aboard.length
  )
    throw Error("Wreck save");
  console.log("Freeze protection, wreck and saved crew verified");
}
