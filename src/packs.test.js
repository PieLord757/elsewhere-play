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
{
  startSaga(2, true);
  function chooseHunt(name) {
    const tool = tools().find(
      (n) => !n.hidden && n.textContent.startsWith(name),
    );
    if (!tool) throw Error("Missing " + name + " " + $("#mission").textContent);
    tool.onclick();
    tick(0.6);
  }
  const original = JSON.stringify(book.packs);
  chooseHunt("Hunt");
  // An early parry against the Imitator must still leave a stationary player exposed.
  for (
    let k = 0;
    k < 60 && !$("#mission").textContent.includes("Parry on gold");
    k++
  ) {
    extraKey("KeyF");
    keys.KeyW = parseInt($("#status").textContent.match(/(\d+) m/)?.[1]) > 5;
    tick(0.08);
    keys.KeyW = false;
  }
  extraKey("KeyC");
  tick(1.65);
  if (!$("#status").textContent.includes("Heart 9"))
    throw Error("Early guard negated a strike " + $("#status").textContent);
  chooseHunt("Hunt again");
  for (let index = 0; index < 9; index++) {
    if (index) chooseHunt("Next rival");
    let opened = false,
      warned = false;
    for (let j = 0; j < 440 && !book.dreamRelics.wins[index]; j++) {
      const prompt = $("#mission").textContent;
      warned ||= prompt.includes("Parry on gold");
      if (prompt.includes("C now")) extraKey("KeyC");
      opened ||= prompt.includes("Crown open");
      extraKey("KeyF");
      const range = parseInt($("#status").textContent.match(/(\d+) m/)?.[1]);
      keys.KeyW = range > 4 || prompt.startsWith("Pick");
      if (j % 2 === 0) act();
      tick(0.08);
      keys.KeyW = false;
    }
    if (!warned || !opened || book.dreamRelics.wins[index] !== 1)
      throw Error(
        "Crown " +
          index +
          " " +
          warned +
          " " +
          opened +
          " " +
          $("#mission").textContent +
          " " +
          $("#status").textContent,
      );
  }
  if (
    Object.keys(book.dreamRelics.records).length !== 9 ||
    Object.values(book.dreamRelics.records).some(
      (r) => !r.parries || !(r.seconds > 0),
    )
  )
    throw Error("Missing hunt records");
  chooseHunt("Equip");
  chooseHunt("Slot 1");
  chooseHunt("Close gear");
  const slots = book.dreamRelics.sockets;
  if (slots[0] !== 2 || slots[1] !== 1)
    throw Error("Bad relic rotation " + slots);
  chooseHunt("Hunt again");
  chooseHunt("Back to valley");
  if (
    book.huntIndex !== undefined ||
    JSON.stringify(book.packs) !== original ||
    book.dreamRelics.sockets[0] !== 2
  )
    throw Error(
      "Dream altered valley " + JSON.stringify(book.packs) + " " + original,
    );
  console.log(
    "9 crown hunts, parries, persistent relics, replay, story isolation passed",
  );
}
{
  const mission = () => $("#mission").textContent;
  const assess = (ok, label) => {
    if (!ok)
      throw Error(
        label +
          " " +
          mission() +
          " " +
          $("#practice").textContent +
          " " +
          $("#status").textContent +
          " " +
          p.toArray(),
      );
  };
  const useTool = (name) => {
    const item = tools().find(
      (el) => !el.hidden && el.textContent.startsWith(name),
    );
    assess(item, "Missing " + name);
    item.onclick();
    tick(0.12);
  };
  const go = (d = 3) => {
    for (let k = 0; k < 130; k++) {
      if (parseInt($("#status").textContent.match(/(\d+) m/)?.[1]) <= d) return;
      extraKey("KeyF");
      keys.KeyW = true;
      tick(0.07);
      keys.KeyW = false;
    }
    assess(false, "Lost route");
  };
  const interact = () => {
    extraKey("KeyC");
    tick(0.12);
  };
  for (const path of ["bell", "den"]) {
    startLesson(2, true);
    assess(mission().startsWith("Reach"), "No opening");
    interact();
    assess(mission().startsWith("Reach"), "Remote listen");
    go();
    interact();
    assess(mission().startsWith("Borrow"), "No fox");
    tap("fox");
    tick(1.6);
    act();
    tick(0.08);
    for (let k = 1; k <= 3; k++) {
      if (k === 2) {
        startLesson(2);
        tap("fox");
        tick(1.65);
      }
      assess(mission().includes(k + " of 3"), "Bad print " + k);
      go();
      act();
      tick(0.1);
    }
    assess(mission().startsWith("Free"), "No fawn");
    extraKey("KeyH");
    tick(1.65);
    useTool(path === "bell" ? "Warn Redleaf" : "Hide the fawn");
    go();
    tick(0.8);
    interact();
    assess(/echo/.test(mission()), "No duel");
    startLesson(2);
    go(7);
    for (let i = 0; i < 40 && !mission().startsWith("Escape"); i++) tick(0.08);
    assess(mission().startsWith("Escape"), "Missing dodge");
    tick(2.9);
    assess(mission().includes("echo"), "Miss should be safe");
    for (let i = 0; i < 40 && !mission().startsWith("Escape"); i++) tick(0.08);
    keys.KeyA = true;
    tick(0.75);
    keys.KeyA = false;
    tick(2.1);
    assess(mission().startsWith("Turn"), "Missed dodge");
    go(7);
    interact();
    assess(mission().startsWith("Turn"), "Early parry worked");
    for (let i = 0; i < 45 && !mission().startsWith("Parry"); i++) tick(0.09);
    assess(mission().startsWith("Parry"), "No gold");
    interact();
    go();
    for (let i = 0; i < 2; i++) {
      act();
      tick(0.8);
    }
    assess(mission().startsWith("Take"), "Unbroken shell");
    go();
    interact();
    assess(
      !learning &&
        book.origin?.choice === path &&
        book.packs?.place === 0 &&
        !book.bell,
      "No origin",
    );
    startSaga(2);
    assess(
      book.origin?.choice === path && journal().includes("The Hollow Bell"),
      "No gift on reload",
    );
    // Test the actual first strike against the same shade in both saves.
    go();
    interact();
    tick(0.6);
    tap("fox");
    tick(1.65);
    for (let k = 0; k < 2; k++) {
      go();
      interact();
    }
    go();
    const redleaf = book.packs.wilds[0];
    assess(
      redleaf.reach === 2 && redleaf.beasts[0] === 4,
      "Missing first shade",
    );
    act();
    assess(
      redleaf.beasts[0] === (path === "den" ? 0 : 2),
      "Wrong fox strike after lesson",
    );
  }
  console.log(
    "The Hollow Bell passed both story routes, checkpoint reloads, safe mistakes and campaign handoff",
  );
}
