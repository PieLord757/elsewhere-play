{
  simulatedFrames = 0;
  startSaga(1, true);
  const state = () => book.fleetSaga;
  const input = () => {
    act();
    tick();
  };
  const press = (title) => {
    const b = tools().find((b) => b.textContent.includes(title) && !b.hidden);
    if (!b)
      throw Error(
        "No fleet tool " +
          title +
          " " +
          tools()
            .filter((b) => !b.hidden)
            .map((b) => b.textContent),
      );
    b.onclick();
    tick();
  };
  function fly(reload = false) {
    input();
    for (let i = 0; i < 1800 && state().flight; i++) {
      const f = state().flight;
      const line = $("#mission").textContent;
      keys.KeyA = line.includes("Hold A");
      keys.KeyD = line.includes("Hold D");
      keys.KeyW = !line.includes("Hold S") && !line.includes("Scanning");
      keys.KeyS = !keys.KeyW;
      keys.ShiftLeft = line.includes("Boost through");
      if (line.includes("Press Space")) {
        keys.KeyW = keys.KeyS = keys.ShiftLeft = keys.KeyA = keys.KeyD = false;
        input();
      }
      if (reload && f.n === 1) {
        reload = false;
        const n = f.n;
        startSaga(1);
        if (state().flight.n !== n) throw Error("Flight checkpoint");
      }
      tick(0.0333);
    }
    keys.KeyW = keys.KeyS = keys.ShiftLeft = keys.KeyA = keys.KeyD = false;
    if (state().flight)
      throw Error(
        "Unfinished " +
          JSON.stringify(state().flight) +
          " " +
          p.toArray() +
          " " +
          $("#mission").textContent +
          " " +
          $("#status").textContent,
      );
  }
  press("Load");
  press("Load");
  for (let chapter = 0; chapter < 24; chapter++) {
    fly(chapter % 5 === 0);
    if (chapter === 0 && state().sales < 30) throw Error("Cargo income");
    if (state().council) {
      const opts = tools().filter((b) => !b.hidden);
      if (opts.length !== 2) throw Error("Fleet voting");
      opts[chapter % 8 === 3 ? 0 : 1].onclick();
      tick();
    }
  }
  if (state().choice.length !== 6) throw Error("Missing story vote");
  reportRoute("Lantern Fleet story");
  press("Shipyard");
  press("Expand port");
  press("Hire ship");
  press("Install");
  extraKey("KeyQ");
  tick();
  fly();
  startSaga(1);
  if (state().routes !== 25 || !state().rig[0] || !state().ships.length)
    throw Error("Courier save lost");
  press("Crosswind Cup");
  fly();
  startSaga(1);
  if (Object.keys(state().cups).length !== 1)
    throw Error("Race record not saved");
  console.log(
    "The Lantern Fleet passed 24 story contracts, 6 votes, ship upgrades, trade and independent charter",
  );
}
// Seed each launch port independently. Fly the whole course using HUD commands.
{
  startSaga(1, true);
  for (let a = 0; a < 10; a++)
    for (let b = 1; b < 10; b++) {
      Object.assign(book.fleetSaga, { port: a, selected: b, cup: true });
      save();
      startSaga(1);
      act();
      tick();
      for (let i = 0; i < 1700 && book.fleetSaga.flight; i++) {
        const line = $("#mission").textContent;
        keys.KeyA = line.includes("Hold A");
        keys.KeyD = line.includes("Hold D");
        keys.KeyW = !line.includes("Hold S") && !line.includes("Scanning");
        keys.KeyS = !keys.KeyW;
        keys.ShiftLeft = !line.includes("Dock at");
        if (line.includes("Press Space")) {
          act();
          tick();
          break;
        }
        tick(0.034);
      }
      const key = a + "." + ((a + b) % 10);
      if (book.fleetSaga.flight || !book.fleetSaga.cups[key]?.gold)
        throw Error("Race failed " + key);
    }
  keys.KeyA = keys.KeyD = keys.KeyW = keys.KeyS = keys.ShiftLeft = false;
  console.log("All 90 Crosswind Cup races cleared under par");
}
