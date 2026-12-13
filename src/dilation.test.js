{
  const expectReturn = (v, msg) => {
    if (!v) throw Error("The Long Return: " + msg);
  };
  const jumpTo = (name) => {
    tap(name);
    tick(2.3);
    tick();
  };
  function recover(i) {
    for (let step = 0; step < 3; step++) {
      extraKey("KeyF");
      keys.KeyW = true;
      for (let f = 0; f < 330 && btn.textContent === "Face signal"; f++) tick();
      keys.KeyW = false;
      expectReturn(
        btn.textContent !== "Face signal",
        "navigation " + i + " " + step,
      );
      if (i === 4 && step === 1) tick(2.2);
      if (i === 1 && step < 2) {
        for (
          let w = 0;
          w < 96 && !$("#mission").textContent.startsWith("Low flame");
          w++
        )
          tick();
      }
      act();
      tick();
      expectReturn(
        book.returnTrip.steps[i] === step + 1,
        "rescue " + i + " " + step,
      );
    }
  }
  startFeature(1, true);
  jumpTo("ember");
  const ageStart = book.returnTrip.years;
  extraKey("KeyC");
  tick(1);
  expectReturn(
    book.returnTrip.years === ageStart && !book.returnTrip.cells,
    "stasis",
  );
  startFeature(1, false);
  tick(2.4);
  expectReturn(
    book.returnTrip.years === ageStart && btn.textContent === "Face signal",
    "resume on Ember without a second jump charge",
  );
  recover(1);
  jumpTo("frost");
  recover(3);
  jumpTo("jade");
  recover(2);
  jumpTo("rose");
  recover(4);
  jumpTo("home");
  expectReturn(
    Object.values(book.returnTrip.crew).filter((x) => x === "alive").length ===
      4,
    "four survivors",
  );
  startFeature(1, false);
  expectReturn(book.returnTrip.cells === 2, "persistent reward");
  tools()
    .find((t) => t.textContent === "Enter mirror")
    .onclick();
  tick();
  act();
  tick();
  expectReturn(book.returnTrip.fate === "mirror", "mirror ending");
  act();
  tick();
  expectReturn(
    $("#mission").textContent.startsWith("Mira is ready"),
    "mirror pupil",
  );
  startFeature(1, true);
  jumpTo("frost");
  keys.KeyW = true;
  for (let f = 0; f < 330 && btn.textContent === "Face signal"; f++) tick();
  keys.KeyW = false;
  act();
  expectReturn(book.returnTrip.heat > 0, "thermal cell collected");
  tick(8);
  expectReturn(book.returnTrip.steps[3] === 0, "thermal reset");
  tick(48);
  jumpTo("ember");
  recover(1);
  expectReturn(book.returnTrip.crew[1] === "lost", "expired crew");
  jumpTo("home");
  tools()
    .find((t) => t.textContent === "Land for good")
    .onclick();
  tick();
  act();
  tick();
  startFeature(1, false);
  expectReturn(book.returnTrip.fate === "return", "home ending");
  function fly(right, reload) {
    act();
    tick();
    if (!right) {
      act();
      tick(9);
      expectReturn(
        book.returnTrip.school.misses === 1,
        "missed gate resets flight",
      );
    }
    for (
      let frame = 0;
      frame < 7000 && !book.returnTrip.school.letter;
      frame++
    ) {
      let j = book.returnTrip.school.gate;
      if (reload && j === 9) {
        startFeature(1, false);
        reload = false;
        expectReturn(book.returnTrip.school.gate === 9, "flight checkpoint");
      }
      let label = btn.textContent;
      if (label === "Board and fly" || label === "Resume flight") act();
      const blue = $("#mission").textContent.startsWith("Blue");
      if (label === (blue ? "Brake" : "Cruise")) act();
      const meterText = $("#meter").textContent;

      keys.KeyW = meterText.includes("Climb");
      keys.KeyS = meterText.includes("Dive");
      keys.KeyA = meterText.includes("Left");
      keys.KeyD = meterText.includes("Right");
      // The last gate splits. Override near-side guidance until the
      // desired ring is closer, then follow the flight director again.
      if (j === 17 && ((right && keys.KeyA) || (!right && keys.KeyD))) {
        keys.KeyA = !right;
        keys.KeyD = right;
      }
      tick();
    }
    keys.KeyW = keys.KeyS = keys.KeyA = keys.KeyD = false;
    expectReturn(book.returnTrip.school.gate === 18, "eighteen gates");
    startFeature(1, false);
    expectReturn(
      book.returnTrip.school.letter.includes(right ? "recordings" : "school"),
      "bridge ending",
    );
  }
  fly(false, true);
  fly(true, false);
  console.log("The Long Return and Night School passed");
}
