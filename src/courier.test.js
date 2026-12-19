// Fly all 24 courier legs through the real controller, then exercise both rewards.
{
  startSaga(4, true);
  const s = () => book.tides.wind;
  function button(label) {
    const b = tools().find((x) => !x.hidden && x.textContent === label);
    if (!b) throw Error("missing " + label);
    b.onclick();
    tick();
  }
  button("The eighth ticket");
  let failed = false;
  for (let i = 0; i < 8; i++) {
    extraKey("KeyQ");
    tick();
    for (let t = 0; t < 1600 && s().tracing; t++) {
      const n = s().post[i] || 0;
      if (btn.textContent === "Spread wings") act();
      extraKey("KeyF");
      keys.KeyW = true;
      keys.ShiftLeft = (n + i) % 2 === 0;
      if (btn.textContent === "Catch letter") {
        if (!failed) {
          keys.ShiftLeft = false;
          act();
          if (s().post[i]) throw Error("Wrong speed accepted");
          keys.ShiftLeft = true;
          failed = true;
        }
        act();
        if (i === 0 && n === 0) {
          extraKey("KeyQ");
          startSaga(4);
          if (s().post[0] !== 1 || s().tracing) throw Error("Lost progress");
          extraKey("KeyQ");
        }
      }
      tick(0.05);
      keys.KeyW = keys.ShiftLeft = false;
    }
    if (s().post[i] !== 3)
      throw Error(
        "Lost courier " + i + " " + JSON.stringify(s()) + " " + p.toArray(),
      );
    if (i < 7) extraKey("KeyC");
  }
  function rescue() {
    for (let i = 0; i < 900 && s().stage !== "choose"; i++) {
      if (["Spread wings", "Cut now"].includes(btn.textContent)) act();
      extraKey("KeyF");
      keys.KeyW = btn.textContent !== "Wait";
      tick(0.05);
      keys.KeyW = false;
    }
  }
  rescue();
  const before = book.tides.amber;
  button("Seek the lens");
  for (let i = 0; i < 900 && !s().rescued.length; i++) {
    if (["Spread wings", "Take lens", "Land"].includes(btn.textContent)) act();
    extraKey("KeyF");
    keys.KeyW = true;
    tick(0.05);
    keys.KeyW = false;
  }
  startSaga(4);
  if (book.tides.amber !== before + 7 || s().rescued[0]?.bonus !== 4)
    throw Error("Lost delivery bonus");
  rescue();
  button("Race the storm");
  if (!s().ward) throw Error("No courier guard");
  for (let i = 0; i < 120 && s().ward; i++) tick(0.05);
  if (s().ward || s().hp !== 3) throw Error("Failed to absorb storm");
  reportRoute("Eight complete letters and guard");
}
