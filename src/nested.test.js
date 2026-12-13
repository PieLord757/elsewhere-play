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
