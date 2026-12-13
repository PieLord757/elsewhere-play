{
  const nightAssert = (v, msg) => {
    if (!v)
      throw Error(
        "Night Post " +
          msg +
          " " +
          $("#mission").textContent +
          " " +
          btn.textContent +
          " " +
          p.toArray() +
          " " +
          $("#status").textContent,
      );
  };
  const press = (n) => {
    const button = tools().find(
      (a) => !a.hidden && a.textContent.startsWith(n),
    );
    nightAssert(button, n);
    button.onclick();
    tick();
  };
  for (let volume = 0; volume < 3; volume++) {
    simulatedFrames = 0;
    startSaga(3, true);
    const state = () => book.citySaga;
    for (let j = 0; j < 16; j++) {
      if (j === 2 && volume !== 2) press("Wide satchel");
      if (j === 5 && volume === 0) press("Take express");
      for (let i = 0; i < 700; i++) {
        if (
          btn.textContent === "Take letter" ||
          btn.textContent.startsWith("Enter ")
        ) {
          act();
          tick(1.1);
          continue;
        }
        if (!btn.textContent && state().taken) {
          let index = volume === 0 ? 0 : volume === 1 ? 1 : j % 2;
          const button = tools()[index];
          nightAssert(!button.hidden, "Choice");
          button.onclick();
          tick();
          break;
        }
        if (j === 4 && i === 12) {
          startSaga(3);
          nightAssert(state().sent === 4, "reload");
        }
        extraKey("KeyF");
        keys.KeyW = true;
        if (state().world === 3) extraKey("KeyQ");
        keys.KeyQ = state().world === 2;
        tick(0.066);
        keys.KeyQ = keys.KeyW = false;
      }
      nightAssert(state().sent === j + 1, "delivery " + j);
      if (j < 4 && volume === 0) {
        const w = state().world;
        press("Enter relay");
        for (let turn = 0; turn < 360 && !state().medals[w]; turn++) {
          extraKey("KeyF");
          keys.ShiftLeft = keys.KeyW = true;
          keys.KeyQ = w === 2;
          if (w === 3) extraKey("KeyQ");
          tick(0.066);
          keys.ShiftLeft = keys.KeyW = keys.KeyQ = false;
        }
        nightAssert(state().medals[w]?.wins === 1, "relay " + w);
        press("Develop streets");
        press("Next street");
        for (
          let step = 0;
          step < 75 &&
          !tools().some((t) => !t.hidden && t.textContent.startsWith("Home"));
          step++
        ) {
          extraKey("KeyF");
          keys.KeyW = true;
          keys.KeyQ = w === 2;
          tick(0.066);
          keys.KeyW = keys.KeyQ = false;
        }
        const coins = state().coins;
        press("Home");
        nightAssert(coins > state().coins, "public works");
        press("Finish building");
        if (j === 0) {
          press("Night watch");
          tick(10);
          tick();
          nightAssert(!state().watches[w], "Timeout");
        }
        for (let rank = 1; rank <= 3; rank++) {
          press("Night watch");
          if (rank === 3) press("Send boat");
          for (let k = 0; k < 350 && state().watches[w] < rank; k++) {
            extraKey("KeyF");
            keys.KeyW = keys.ShiftLeft = true;
            keys.KeyQ = w === 2;
            tick(0.066);
            keys.KeyW = keys.ShiftLeft = keys.KeyQ = false;
          }
          nightAssert(state().watches[w] === rank, "Flood " + w + " " + rank);
          tick();
        }
        startSaga(3);
        nightAssert(state().watches[w] === 3, "Watch save");
      }
      act();
      tick();
    }
    nightAssert(
      state().records[0] ===
        ["The free road", "The night train", "Two keys"][volume],
      "charter",
    );
    reportRoute("Night Post charter " + volume);
    startSaga(3);
    nightAssert(
      state().round === 1 && state().log.length === 16,
      "completed circuit",
    );
  }
  nightAssert(book.citySaga.previous.length === 16, "past choices");
  for (let i = 0; i < 50 && btn.textContent !== "Take letter"; i++) {
    extraKey("KeyF");
    keys.KeyW = true;
    tick(0.066);
    keys.KeyW = false;
  }
  act();
  tick();
  nightAssert(
    journal().includes("Autumn in an envelope") &&
      journal().includes("fruit shaped like letters"),
    "reply from the previous season",
  );
  console.log(
    "Night Post passed 3 charters, 48 deliveries, four relays, civic works, express, upgrades, return letters and reload",
  );
}
{
  const assertWyrm = (test, name) => {
    if (!test)
      throw Error(
        "Wyrm " +
          name +
          " " +
          $("#mission").textContent +
          " " +
          $("#status").textContent +
          " " +
          JSON.stringify(book.citySaga.wyrm),
      );
  };
  const enter = () => {
    const launch = tools().find(
      (t) => !t.hidden && t.textContent.startsWith("Challenge"),
    );
    assertWyrm(launch, "challenge tool");
    launch.onclick();
    tick();
  };
  const duel = () => book.citySaga.wyrm;
  const run = () => {
    extraKey("KeyF");
    extraKey("KeyQ");
    keys.KeyW = keys.ShiftLeft =
      !btn.textContent.startsWith("Wait") && btn.textContent !== "Ring now";
    if (btn.textContent === "Ring now") act();
    tick(0.05);
    keys.KeyW = keys.ShiftLeft = false;
  };
  startSaga(3, true);
  enter();
  tick(55);
  assertWyrm(duel().deaths === 1, "timeout");
  tick();
  extraKey("KeyB");
  tick();
  assertWyrm(!duel().active && !book.citySaga.sent, "non destructive return");
  for (let i = 0; i < 3; i++) {
    enter();
    let checkpoint = false;
    for (let n = 0; n < 1100 && duel().active; n++) {
      run();
      if (!checkpoint && duel().phase === 1) {
        startSaga(3);
        assertWyrm(duel().active && duel().phase === 1, "saved chime");
        checkpoint = true;
      }
    }
    assertWyrm(duel().wins === i + 1 && !duel().active, "win " + i);
    startSaga(3);
  }
  assertWyrm(
    book.citySaga.coins === 21 && duel().wins === 3,
    "persistent rewards",
  );
  for (let i = 0; i < 50 && btn.textContent !== "Take letter"; i++) {
    extraKey("KeyF");
    keys.KeyW = true;
    tick(0.066);
    keys.KeyW = false;
  }
  act();
  tick();
  assertWyrm(book.citySaga.taken, "take before direct");
  bossRequested = true;
  startSaga(3);
  assertWyrm(duel().active && book.citySaga.taken, "direct entry");
  extraKey("KeyB");
  tick();
  startSaga(3);
  assertWyrm(!duel().active && book.citySaga.taken, "direct return");
  console.log(
    "Night Post beast passed three battles, six rescues, failure, phase resume and direct entry with mail",
  );
}
{
  const verify = (value, msg) => {
    if (!value)
      throw Error(
        "First light " +
          msg +
          " " +
          $("#mission").textContent +
          " " +
          btn.textContent +
          " " +
          p.toArray(),
      );
  };
  for (const [name, address, bonus] of [
    ["Orchard refuge", 1, "0.6 seconds"],
    ["Harbor mill", 2, "0.35 metres"],
  ]) {
    startLesson(3, true);
    function walkUntil(label) {
      for (let j = 0; j < 80 && btn.textContent !== label; j++) {
        extraKey("KeyF");
        keys.KeyW = true;
        tick(0.066);
        keys.KeyW = false;
      }
      verify(btn.textContent === label, label);
    }
    walkUntil("Take letter");
    act();
    tick();
    walkUntil("Enter Rain garden");
    act();
    tick(1.2);
    keys.KeyW = true;
    tick(1.4);
    keys.KeyW = false;
    verify(p.z >= 1.8 && btn.textContent === "Face seal", "blocked by flood");
    extraKey("KeyQ");
    walkUntil("Open window");
    act();
    tick();
    startLesson(3);
    verify(btn.textContent === "Face dock", "saved passenger");
    walkUntil("");
    tick();
    const choose = tools().find((b) => !b.hidden && b.textContent === name);
    verify(choose, "choose street");
    choose.onclick();
    tick();
    startLesson(3);
    walkUntil("Deliver plans");
    act();
    tick(2.5);
    verify(btn.textContent === "Join Night Post", "construction");
    act();
    tick();
    verify(!learning && book.origin.choice === name, "campaign");
    startSaga(3);
    verify(
      book.citySaga.homes[address] === (address === 1 ? 1 : -1) &&
        journal().includes(bonus),
      "origin",
    );
  }
  console.log(
    "Window in the Rain passed both choices, flood, rescue, two checkpoint reloads and permanent benefits",
  );
}
