{
  const state = () => book.kingdom.manifest;
  function verify(ok, msg) {
    if (!ok) throw Error(msg + " " + JSON.stringify(state()));
  }
  function click(name) {
    const b = tools().find(b => !b.hidden && b.textContent === name);
    verify(b, name);
    b.onclick();
    tick();
  }
  function approach() {
    for (let j = 0; j < 180; j++) {
      if (/^Rescue /.test(btn.textContent)) {
        act();
        tick();
        return;
      }
      extraKey("KeyF");
      keys.KeyW = keys.ShiftLeft = true;
      tick(0.05);
      keys.KeyW = keys.ShiftLeft = false;
    }
    throw Error("Could not reach survivor");
  }
  for (let recall of [true,false]) {
    startSaga(0,true);
    click("The Missing Forty");
    extraKey("KeyT");
    verify(!state().hour, "Cannot spend before rescue");
    approach();
    verify(state().party.length === 1,"rescue");
    if (recall) {
      click("H   Recall crew");
      tick(0.6);
      verify(btn.textContent === "Land crew","rewind");
      act();
      tick();
      verify(state().home.length === 1,"dock");
    } else {
      extraKey("KeyT");
      verify(state().still > 0,"freeze");
      const before = state().health;
      slider.value = 999;
      approach();
      approach();
      verify(state().party.length === 3 && !state().party.includes(4),"extra berth");
      tick(state().still);
      verify(!state().still && state().health === before && state().aim === 5,"expiry");
    }
    click("Return to charter");
    startSaga(0);
    click("Resume the Forty");
    extraKey("KeyH");
    extraKey("KeyT");
    verify(!state().still && state().hour === (recall ? "Return" : "Stillness"),"persistence");
    console.log(state().hour,"passed");
  }
}
