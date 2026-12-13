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
{
  startSaga(1, true);
  const press = (name) => {
    const b = tools().find((t) => !t.hidden && t.textContent.startsWith(name));
    if (!b) throw Error("Missing hunt tool " + name);
    b.onclick();
    tick();
  };
  press("Load");
  press("Hunt");
  const hunt = () => book.fleetSaga.hunt;
  tick(20);
  if (!hunt().failures || btn.textContent !== "Retry")
    throw Error("Hunt failure not detected");
  act();
  tick();
  let turn = 0,
    prev = "",
    reload = false;
  const clear = () => {
    keys.KeyA = keys.KeyD = keys.KeyW = keys.KeyS = false;
  };
  const solve = (side) => {
    for (let i = 0; i < 6800; i++) {
      const b = hunt();
      const action = btn.textContent,
        echo = tags.find((t) => t.enabled && t.el.textContent === "Echo");
      clear();
      if (b.ending) return;
      if (!reload && b.round === 2) {
        startSaga(1);
        reload = true;
        if (hunt().round !== 2) throw Error("Hunt reload lost");
        continue;
      }
      if (action === "Retry")
        throw Error("Pilot lost the beat " + JSON.stringify(b));
      if (action === "Next giant") {
        act();
        tick();
        continue;
      }
      if (!action && tools().filter((t) => !t.hidden).length === 3) {
        tools()
          .filter((t) => !t.hidden)
          [side].onclick();
        tick();
        continue;
      }
      if (action === "Dash" && prev !== "Cooling" && prev !== "Dash") {
        keys.KeyD = p.x < 14;
        keys.KeyA = !keys.KeyD;
        keys.KeyW = p.y < 105;
        keys.KeyS = !keys.KeyW;
        act();
      } else if (echo) {
        const v = echo.obj.getWorldPosition(V()).sub(p);
        keys.KeyA = v.x < -0.27;
        keys.KeyD = v.x > 0.27;
        keys.KeyS = v.y < -0.27;
        keys.KeyW = v.y > 0.27;
        if ($("#mission").textContent.includes("Press Space")) act();
      }
      prev = action;
      tick(0.0333);
    }
    throw Error(
      "Leviathan route incomplete " +
        JSON.stringify(hunt()) +
        " " +
        btn.textContent,
    );
  };
  solve(0);
  clear();
  act();
  tick();
  if (book.fleetSaga.stock.length !== 1 || hunt().active)
    throw Error("Harbor cargo lost");
  bossRequested = true;
  startSaga(1);
  if (!hunt().active) throw Error("Direct hunt link missed");
  solve(1);
  clear();
  if (book.fleetSaga.huntEndings.length !== 2)
    throw Error("Missing giant finale");
  console.log(
    "Four giants, two routes, checkpoint, retry, both endings and harbor cargo passed",
  );
}
{
  for (const option of ["Night watch", "Air mail"]) {
    startLesson(1, true);
    const clear = () => (keys.KeyA = keys.KeyD = keys.KeyW = keys.KeyS = false);
    const press = (title) => {
      const button = tools().find((x) => !x.hidden && x.textContent === title);
      if (!button) throw Error("Missing practice tool " + title);
      button.onclick();
      tick();
    };
    if (btn.textContent !== "Launch") throw Error("Missing launch control");
    act();
    tick();
    keys.KeyW = true;
    tick(6);
    clear();
    if (
      !$("#practice").textContent.includes("Hold A") ||
      book.fleetSaga.hull !== 100
    )
      throw Error("Missed bank not safe");
    press("Last beacon");
    let resumed = false;
    for (let n = 0; learning && n < 1500; n++) {
      const line = $("#practice").textContent;
      clear();
      if (!resumed && line.includes("Choose")) {
        startLesson(1);
        resumed = true;
        if (book.fleetSaga.stock.length !== 1) throw Error("Lost first case");
        if (option === "Air mail") {
          extraKey("KeyF");
          tick();
        } else press(option);
        continue;
      }
      keys.KeyW = line.includes(" W");
      keys.KeyA = line.includes("Hold A");
      keys.KeyD = line.includes("Hold D");
      keys.KeyS = line.includes("Hold S");
      if (line.includes("Press Space")) act();
      tick();
    }
    clear();
    if (learning || !resumed || book.origin?.choice !== option)
      throw Error(
        "Flight lesson failed " +
          $("#practice").textContent +
          " " +
          JSON.stringify(book),
      );
    startSaga(1);
    if (book.fleetSaga.stock.length || book.fleetSaga.stage)
      throw Error("Training changed dispatch");
    if (
      option === "Air mail"
        ? !$("#meter").textContent.includes("0 of 3")
        : !journal().includes("4.4 m")
    )
      throw Error("Fleet inheritance missing");
  }
  console.log(
    "First Light passed both branches, bank recovery, cargo save and inherited kit",
  );
}
