{
  startSaga(2, true);
  const press = (name) => {
    const tool = tools().find(
      (n) => !n.hidden && n.textContent.startsWith(name),
    );
    if (!tool)
      throw Error(
        "No tool " +
          name +
          " " +
          tools().map((a) => a.textContent) +
          " " +
          $("#mission").textContent,
      );
    tool.onclick();
    tick();
  };
  const pack = () => book.packs;
  const local = () => pack().wilds[pack().place];
  const checkWild = (b, msg) => {
    if (!b)
      throw Error(
        msg +
          " " +
          JSON.stringify(local()) +
          " " +
          $("#mission").textContent +
          " " +
          $("#status").textContent +
          " " +
          p.toArray(),
      );
  };
  const stepWild = (sprint = true) => {
    extraKey("KeyF");
    keys.KeyW = true;
    keys.ShiftLeft = sprint;
    tick(0.08);
    keys.KeyW = keys.ShiftLeft = false;
  };
  const callWild = () => {
    extraKey("KeyC");
    tick();
  };
  const walkNear = (d, sprint = true) => {
    for (let k = 0; k < 490; k++) {
      if (parseInt($("#status").textContent.match(/(\d+) m/)?.[1]) <= d) return;
      stepWild(sprint);
    }
    checkWild(false, "No target within " + d);
  };
  walkNear(4);
  callWild();
  tick(0.6);
  tap("fox");
  tick(1.6);
  checkWild(local().step === 0 && seenPack(), "Keeper");
  function seenPack() {
    return book.animals?.includes(1);
  }
  for (let i = 0; i < 3; i++) {
    walkNear(3);
    for (let j = 0; j < 12 && local().step === 0 && local().reach === i; j++) {
      act();
      tick(0.68);
      if (j > 3) stepWild();
    }
  }
  checkWild(local().step === 1 && pack().amber >= 4, "Amber");
  startSaga(2);
  tick(0.55);
  press("Equip");
  press("Claws");
  press("Close gear");
  checkWild(pack().power === 1, "Upgrade");
  tap("wolf");
  tick(1.55);
  walkNear(3);
  callWild();
  for (let k = 0; k < 4; k++) {
    walkNear(5, false);
    tick(11);
  }
  checkWild(local().step === 2, "Herd led home");
  tick(0.65);
  tap("bear");
  tick(1.55);
  for (let k = 0; k < 200 && local().step === 2; k++) {
    stepWild();
    if (k % 2 === 0) act();
  }
  checkWild(local().step === 3, "Boss");
  walkNear(4);
  press("Protect herd");
  checkWild(
    local().pledge === "wild" && pack().wilds[1].people === 7,
    "First pact",
  );
  press("Next valley");
  checkWild(pack().place === 1, "New destination");
  tick(0.55);
  tap("eagle");
  tick(1.6);
  walkNear(5);
  callWild();
  tick(0.5);
  for (let j = 0; j < 310 && local().step === 0; j++) stepWild(false);
  checkWild(local().step === 1, "High flight");
  tick(0.5);
  tap("hare");
  tick(1.56);
  for (let j = 0; j < 230 && local().step === 1; j++) {
    stepWild();
    if (j % 2 === 0) act();
  }
  checkWild(local().step === 2, "Cache");
  // Enter late territory checkpoints without replaying the entire season.
  function atChapter(i, step) {
    pack().place = i;
    local().step = step;
    local().reach = 0;
    local().beasts = [];
    save();
    startSaga(2);
    tick(0.58);
  }
  atChapter(2, 3);
  pack().heart = 1;
  const losses = pack().lost;
  walkNear(4);
  tick(5);
  checkWild(pack().lost === losses + 1 && pack().heart >= 6, "Pack recovery");
  atChapter(3, 0);
  tap("ibex");
  tick(1.55);
  for (let j = 0; j < 280 && local().step === 0; j++) {
    stepWild();
    if (j % 5 === 0) act();
  }
  checkWild(local().step === 1, "Ibex leap");
  atChapter(4, 0);
  tap("lynx");
  tick(1.55);
  for (let j = 0; j < 280 && local().step === 0; j++) {
    stepWild();
    act();
  }
  checkWild(local().step === 1, "Lynx pursuit");
  for (const [forest, ending] of [
    [0, "The last human"],
    [4, "The shared crown"],
    [8, "Queen of the wood"],
  ]) {
    startSaga(2, true);
    for (let i = 0; i < 8; i++)
      pack().wilds[i].pledge = i < forest ? "wild" : "village";
    pack().settlers = 8 - forest;
    pack().sanctuaries = forest;
    atChapter(8, 6);
    walkNear(4);
    press(forest ? "Protect herd" : "Build village");
    startSaga(2);
    checkWild(pack().history[0] === ending, "Verdict " + ending);
    press("Next winter");
    checkWild(
      pack().winter === 1 && local().step === -1 && !local().pledge,
      "New season",
    );
  }
  console.log(
    "Wild Accord passed tracking, escort, combat, flight, cache, leaps, pursuit, save and three verdicts",
  );
}
