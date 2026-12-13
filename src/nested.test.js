{
  startFeature(3, true);
  const go = (x, z, seconds = 0) => {
    p.x = x;
    p.z = z;
    tick(seconds);
  };
  const dive = (name) => {
    tap(name);
    tick(1.5);
  };
  const use = (name) => {
    tools()
      .find((el) => el.textContent === name && !el.hidden)
      .onclick();
    tick();
  };
  dive("rain garden");
  go(9, -6);
  tap("free kit");
  if (book.escape.rescued.length || p.x > 2) throw Error("Garden flood");
  go(-9, -6);
  tap("free ada");
  tick();
  act();
  tick();
  use("Tilt garden");
  dive("rain garden");
  go(9, -6);
  tap("free kit");
  tick();
  startFeature(3, false);
  if (book.escape.rescued.length !== 2 || book.escape.path.at(-1) !== 1)
    throw Error("Missing twins");
  dive("glass winter");
  go(9, 1);
  if (book.escape.ice !== 0) throw Error("Out of order hoop");
  go(-8, 1);
  go(0, -10);
  go(9, 1);
  tick();
  dive("ember city");
  tap("star nursery");
  tick(1.5);
  if (book.escape.path.at(-1) !== 3) throw Error("Skipped escort");
  go(-8, -8);
  tap("call ivo");
  go(-8, -3, 1.1);
  go(-8, 2, 1.2);
  go(-4, 5, 1.25);
  go(0, 7, 1.2);
  tick();
  if (!book.escape.smith) throw Error("Ivo escort");
  dive("star nursery");
  go(0, -8);
  tick();
  for (const [choice, x, z, title] of [
    ["break the glass", -7, -2, "Open sky"],
    ["keep the key", 7, -2, "The new keeper"],
    ["cut a door", 0, -8, "Two way passage"],
  ]) {
    go(x, z);
    tap(choice);
    tick();
    if (book.escape.ending !== title) throw Error("Failed " + choice);
    use("Try another ending");
  }
  console.log("Escape Artist: 3 endings");
}
{
  startFeature(3, false);
  const useWatch = (name) => {
    const t = tools().find((el) => el.textContent === name && !el.hidden);
    if (!t) throw Error("Missing watch tool " + name);
    t.onclick();
    tick();
  };
  const run = (seconds, dt = 1 / 60) => {
    keys.KeyW = true;
    for (let i = 0; i < seconds / dt; i++) {
      elapsed += dt;
      time += dt;
      update(dt);
      if (film) break;
    }
    keys.KeyW = false;
  };
  const enterWatch = (choice) => {
    book.escape.ending = choice;
    save();
    startFeature(3, false);
    useWatch("Enter the watch");
    return book.escape.watches[choice];
  };
  let w = enterWatch("Two way passage");
  if (!book.escape.watchOpen || w.saved.length) throw Error("Missing watch");
  // Traverse both directions under normal player movement.
  run(2.2);
  run(0.5);
  act();
  run(1.3);
  tick();
  if (w.saved.length !== 1)
    throw Error(
      "Passenger lost " + JSON.stringify(w) + " " + JSON.stringify(p),
    );
  startFeature(3, false);
  w = book.escape.watches["Two way passage"];
  if (w.saved.length !== 1) throw Error("No watch checkpoint");
  act();
  tick(0.2);
  if (p.y < 2.8) throw Error("Jump failed");
  tick(1);
  extraKey("KeyQ");
  tick(0.7);
  if (!tools().find((t) => t.textContent === "Stop bridge"))
    throw Error("Bridge input");
  extraKey("KeyQ");
  p.set(0, 2, 10);
  tick();
  if (!w.falls) throw Error("Missed fall");
  // These runs use only movement and visible prompts, even when the
  // second hand gains speed. Do not change position between crossings.
  const cross = () => {
    const count = w.saved.length;
    if (count) {
      extraKey("KeyQ");
      tick(3.05);
      extraKey("KeyQ");
    }
    extraKey("KeyF");
    const before = w.falls;
    keys.KeyW = true;
    for (let i = 0; i < 155 && !film; i++) {
      if ($("#status").textContent === "Jump now") {
        if (tools().find((t) => t.textContent === "Borrow time" && !t.hidden))
          extraKey("KeyC");
        else act();
      }
      tick();
    }
    keys.KeyW = false;
    tick();
    if (w.saved.length !== count + 1 || w.falls !== before)
      throw Error(
        "Bridge traversal " + JSON.stringify(w) + " " + JSON.stringify(p),
      );
  };
  cross();
  cross();
  if (w.saved.length !== 3) throw Error("Incomplete watch");
  useWatch("Return the years");
  if (w.finish !== "restore") throw Error("No restoration");
  useWatch("Back to globes");
  if (book.escape.watchOpen) throw Error("Watch exit");
  w = enterWatch("Open sky");
  if (w.saved.length) throw Error("Routes collided");
  cross();
  cross();
  cross();
  useWatch("Share the watch");
  startFeature(3, false);
  if (book.escape.watches["Open sky"].finish !== "keep")
    throw Error("Missing watch ending");
  useWatch("Back to globes");
  w = enterWatch("The new keeper");
  cross();
  cross();
  cross();
  useWatch("Return the years");
  console.log(
    "The stolen hours: traversal, jump, fall, branching, both endings and reload",
  );
}
