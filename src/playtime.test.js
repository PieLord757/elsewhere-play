{
  let now = 0;
  for (let i = 0; i < 5; i++) {
    frontierRequested = true;
    startSaga(i, true);
    const duration = (k) =>
      Number(store["elsewhere.active.1." + i + "." + k] || 0);
    const beat = (active = true, visible = true) =>
      localClock.frame((now += 0.25), active, visible);
    beat();
    beat(false);
    beat(true, false);
    now += 90;
    beat();
    for (let j = 0; j < 20; j++) beat();
    const next = [
      () => (book.kingdom.orchard.crossing = { gate: 0 }),
      () => (book.fleetSaga.choir.dive = { gate: 0 }),
      () => (book.migration.phase = 6),
      () => (book.watch.stage = 4),
      () => (book.letters.stage = "race"),
    ];
    next[i]();
    beat();
    for (let j = 0; j < 8; j++) beat();
    localClock.flush();
    if (duration(5) !== 5 || duration(6) !== 2 || duration(3) !== 0)
      throw Error("Incorrect foreground seconds " + i);
    if (!localClock.report().includes("7 s in "))
      throw Error("Incorrect total");
  }
  console.log(
    "Five act splits, paused time, background gaps and totals passed",
  );
}
