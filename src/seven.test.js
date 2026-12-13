{
  const original = store["elsewhere.story.2.coast"];
  const press = (label) => {
    const a = tools().find(
      (el) => el.textContent.startsWith(label) && !el.hidden,
    );
    if (!a) throw Error("Missing " + label);
    a.onclick();
    tick();
  };
  const visit = (k) => {
    const [x, z] = shores[k];
    p.set(x, coastGround(x, z) + 1, z);
    tick();
  };
  startFeature(4, true);
  const findCar = () =>
    tags.find((t) => t.el.textContent === "Catch the express").obj;
  const first = findCar().position.clone();
  tick(0.7);
  if (first.distanceTo(findCar().position) < 5) throw Error("Train stalled");
  act();
  extraKey("KeyF");
  keys.KeyW = true;
  for (let n = 0; n < 65 && btn.textContent !== "Hear Neri"; n++) tick(0.08);
  keys.KeyW = false;
  if (btn.textContent !== "Hear Neri")
    throw Error("Guided flight failed " + p.toArray());
  startFeature(4, true);
  for (let i = 0; i < 6; i++) {
    const [k, name] = nightPassengers[i];
    visit(k);
    tap("hear " + name.toLowerCase());
    tick();
    for (let j = 0; j < 3; j++) {
      const target = scene.children.find((a) => a.name === "night" + j);
      if (!target.visible) throw Error("Missing night target " + name + j);
      p.copy(target.position);
      tick(i === 2 ? 2.2 : 0);
      if (i === 3) act();
      if (i === 5)
        for (let h = 0; h < 80 && book.step === j; h++) {
          act();
          tick();
        }
      if (book.step !== j + 1) throw Error("Failed " + name + j);
      tick();
    }
    if (!i) startFeature(4, false);
    p.copy(findCar().position);
    tick();
    tap("catch the express");
    tick();
    press(i ? "Send memory" : "Give a seat");
    if (book.tickets[i] !== (i ? 1 : 2)) throw Error("Seat cost " + name);
  }
  visit(5);
  tap("talk to ivo");
  tick();
  if (tools().some((a) => !a.hidden && a.textContent.startsWith("Go together")))
    throw Error("Budget bypass");
  press("Stay with Ivo");
  startFeature(4, false);
  if (book.fate !== "stay" || store["elsewhere.story.2.coast"] !== original)
    throw Error("Night save");
  function tower() {
    p.set(22, 2, -100);
    tick();
    act();
    tick();
  }
  tower();
  if (!book.dawn.lit) throw Error("Tower failed");
  const rescue = (i) => {
    const a = tags.filter((t) => t.el.textContent.startsWith("Tether "))[i];
    if (btn.textContent === "Spread wings") act();
    extraKey("KeyF");
    keys.KeyW = true;
    for (let j = 0; j < 240 && !a.enabled; j++) tick(0.06);
    keys.KeyW = false;
    if (!a.enabled)
      throw Error(
        "No guided approach " + i + " " + p.toArray() + " " + btn.textContent,
      );
    act();
    tick();
    if (!tools().some((b) => !b.hidden && b.textContent === "Release rope"))
      throw Error("No tether " + i);
  };
  rescue(0);
  p.y += 45;
  tick();
  if (tools().some((b) => !b.hidden && b.textContent === "Release rope"))
    throw Error("Rope did not slip");
  for (let i = 0; i < 3; i++) {
    rescue(i);
    extraKey("KeyF");
    keys.KeyW = true;
    for (let j = 0; j < 350 && book.dawn.rescued.length === i; j++) {
      const load = Number(
        $("#meter").textContent.match(/Rope (\d+)/)?.[1] || 0,
      );
      keys.KeyW = load < 68;
      if (!tools().some((b) => !b.hidden && b.textContent === "Release rope"))
        throw Error("Lost tow " + i + " " + p.toArray());
      tick(0.06);
    }
    keys.KeyW = false;
    if (book.dawn.rescued.length !== i + 1)
      throw Error(
        "Tow failed " + i + " " + p.toArray() + " " + $("#mission").textContent,
      );
    startFeature(4, false);
    if (book.dawn.rescued.length !== i + 1) throw Error("Pier checkpoint");
  }
  tower();
  press("Ring the recovered bell");
  startFeature(4, false);
  if (book.dawn.end !== "bell" || !journal().includes("breakfast"))
    throw Error("Bell ending");
  delete book.dawn.end;
  tower();
  press("Keep the light");
  if (book.dawn.end !== "flame") throw Error("Beacon ending");
  console.log(
    "The Eighth Morning passed rope slip, three guided tows, checkpoints and both outcomes",
  );
  for (const [label, ending] of [
    ["Go together", "home"],
    ["Share the watch", "relay"],
    ["Go alone", "alone"],
  ]) {
    startFeature(4, true);
    if (ending === "relay") book.tickets[0] = book.tickets[1] = 2;
    visit(5);
    tap("talk to ivo");
    tick();
    press(label);
    if (book.fate !== ending) throw Error("Missing ending " + ending);
  }
  console.log(
    "Seven Nights passed all six rescues, train, budget, four endings and reload",
  );
}
