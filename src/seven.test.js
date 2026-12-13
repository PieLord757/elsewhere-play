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
