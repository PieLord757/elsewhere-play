{
  const verifyConvoy = (condition, reason) => {
    if (!condition) throw Error("Glass Convoy " + reason);
  };
  const moveTo = (label) => {
    let mark = tags.find((t) => t.enabled && t.el.textContent === label);
    verifyConvoy(mark, label);
    p.copy(mark.obj.position);
    tick();
  };
  // Follow the centre of a sweeping lamp until it forces a retreat.
  startFeature(2, true);
  const leadCar = tags.find((t) => t.el.textContent === "Pip").obj;
  const lamp = leadCar.children.find((c) => c.position.y === 5);
  for (let frame = 0; frame < 65 && !book.convoy.alarms; frame++) {
    const angle = leadCar.rotation.y + lamp.rotation.y;
    p.copy(leadCar.position).add(V(-15 * sin(angle), 0, -15 * cos(angle)));
    tick();
  }
  verifyConvoy(book.convoy.alarms === 1 && p.z === 3, "spotted retreat");
  for (const wild of [false, true]) {
    startFeature(2, true);
    tick();
    const pip = tags.find((t) => t.el.textContent === "Pip").obj;
    let origin = pip.position.clone();
    tick(1);
    verifyConvoy(origin.distanceTo(pip.position) > 3, "moving prison");
    moveTo("Pip");
    extraKey("KeyC");
    verifyConvoy(!book.convoy.rescued.length, "locked human");
    act();
    extraKey("KeyC");
    tick();
    verifyConvoy(book.convoy.rescued.length === 1, "forged orders");
    startFeature(2, false);
    tick();
    verifyConvoy(book.convoy.rescued.length === 1, "rescue saved");
    tap("fox");
    tick(1.5);
    for (let name of ["Tern", "Ada"]) {
      moveTo(name);
      extraKey("KeyC");
      tick();
    }
    verifyConvoy(book.convoy.rescued.length === 3, "silent rescue");
    if (wild)
      tools()
        .find((t) => t.textContent === "Choose wild pass")
        .onclick();
    tick();
    moveTo(wild ? "Wild pass" : "Village court");
    extraKey("KeyC");
    verifyConvoy(!book.convoy.refuge, "missing child");
    tick(21);
    extraKey("KeyC");
    tick();
    verifyConvoy(book.convoy.refuge === (wild ? "wild" : "court"), "refuge");
    startFeature(2, false);
    tick();
    tap(wild ? "bear" : "eagle");
    tick(1.6);
    moveTo(wild ? "Lead engine" : "Driver’s raven");
    if (wild) act();
    extraKey("KeyC");
    tick();
    verifyConvoy(book.convoy.done, "ending");
    startFeature(2, false);
    tick();
    verifyConvoy(
      book.convoy.done && journal().includes(wild ? "silent" : "stands trial"),
      "ending saved",
    );

    keys.KeyW = keys.ShiftLeft = true;
    for (let step = 0; step < 35 && !book.convoy.foundry.started; step++) {
      extraKey("KeyF");
      tick(0.48);
      extraKey("KeyC");
    }
    keys.KeyW = keys.ShiftLeft = false;
    tick(0.6);
    verifyConvoy(book.convoy.foundry.started, "keeper handoff");
    moveTo("Ada’s voice");
    extraKey("KeyC");
    verifyConvoy(!book.convoy.foundry.voices.length, "reject human");
    startFeature(2, false);
    tick(0.6);
    tap("fox");
    tick(1.6);
    for (let n = 1; n <= 3; n++) {
      keys.KeyW = keys.ShiftLeft = true;
      for (
        let step = 0;
        step < 50 && book.convoy.foundry.voices.length < n;
        step++
      ) {
        extraKey("KeyF");
        tick(0.22);
        extraKey("KeyC");
      }
      keys.KeyW = keys.ShiftLeft = false;
      tick(0.5);
      verifyConvoy(book.convoy.foundry.voices.length === n, "chase voice " + n);
    }
    verifyConvoy(book.convoy.foundry.voices.length === 3, "found voices");
    tap("eagle");
    tick(1.6);
    for (let j = 1; j <= (wild ? 4 : 3); j++) {
      extraKey("KeyF");
      keys.KeyW = true;
      for (let k = 0; k < 230 && book.convoy.foundry.gate < j; k++) tick();
      keys.KeyW = false;
      tick();
      verifyConvoy(book.convoy.foundry.gate === j, "fly through " + j);
      if (j === 1) {
        startFeature(2, false);
        tick(0.65);
        tap("eagle");
        tick(1.6);
      }
    }
    startFeature(2, false);
    tick(0.65);
    tap("bear");
    tick(1.6);
    let waited = false;
    for (let j = 0; j < 230 && book.convoy.foundry.notes < 3; j++) {
      tick();
      if ($("#status").textContent.includes("Strike now")) act();
      else if (!waited) {
        const n = book.convoy.foundry.notes;
        act();
        verifyConvoy(n === book.convoy.foundry.notes, "reject mistimed strike");
        waited = true;
      }
    }
    tick();
    verifyConvoy(waited && book.convoy.foundry.notes === 3, "three beats");
    if (wild)
      tools()
        .find((t) => t.textContent === "Choose sister")
        .onclick();
    extraKey("KeyC");
    tick();
    startFeature(2, false);
    verifyConvoy(
      book.convoy.foundry.choice === (wild ? "sister" : "choir"),
      "foundry outcome saved",
    );
  }
  console.log(
    "Glass Convoy and Stolen Choir passed both routes, aerial checkpoint, timing and two epilogues",
  );
}
