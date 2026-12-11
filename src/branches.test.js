// Run the new optional story paths through their game controls. Reset the in-memory fixtures only.
{
  const verify = (ok, msg) => {
    if (!ok) throw Error(msg);
  };
  const playTool = (name) => {
    const b = tools().find((b) => b.textContent === name && !b.hidden);
    verify(b, "Unavailable " + name);
    b.onclick();
  };
  const reset = (i) => {
    delete store["elsewhere.story.2." + i];
    chambersMode=i===4;
    start(i);
    tick(0.1);
  };
  reset(0);
  playTool("River bees");
  for (let [i, [age, x, z]] of orchardPlan.entries()) {
    p.x = x;
    p.z = z;
    slider.value = age * 333;
    tick(2);
    act();
    tick(0.1);
    verify(book.orchard === i + 1, "River bees " + i);
  }
  console.log("Orchard", book.orchard);
  reset(1);
  for (let i = 0; i < 5; i++) {
    if (i) {
      tags[i].fn();
      tick(6);
    }
    playTool("Search radio");
    for (let j = 0; j < 2800 && book.signals?.length !== i + 1; j++) {
      keys.Space = $("#needle").style.background === "#8dffcf";
      update(1 / 30);
    }
    keys.Space = false;
    verify(book.signals?.length === i + 1, "Radio " + i);
    tick(0.15);
  }
  console.log("Recordings", book.signals.length);
  reset(2);
  const sequences = [
    "12213",
    "121323",
    "3112321",
    "21323",
    "132",
    "23211",
    "3112321",
    "221312",
    "12213231",
  ];
  for (let i = 0; i < 9; i++) {
    p.set(((i % 3) - 1) * 648 + 124, 0, (Math.floor(i / 3) - 1) * 648 - 121);
    tick(1);
    extraKey("KeyQ");
    tick(8);
    if (i === 4) {
      extraKey("KeyC");
      tick(4);
      verify(!book.routes.includes(4), "wrong note");
    }
    for (let ch of sequences[i]) extraKey(["", "KeyZ", "KeyX", "KeyC"][+ch]);
    verify(book.routes?.includes(i), "Hearth " + i);
    tick(0.1);
  }
  console.log("Restored towns", book.routes.length);
  start(3);
  tick(0.1);
  for (let [i, [name, path]] of seedTours.entries()) {
    playTool("Winter garden");
    for (let j of path) {
      tap(["", "rain", "glass", "ember", "star nursery"][j]);
      tick(1.5);
    }
    for (let j of path) {
      act();
      tick(0.12);
    }
    verify(book.garden === i + 1, name);
    tick(0.1);
  }
  console.log("Winter garden", book.garden);
  reset(4);
  // Exercise each chase with an open gate independently of the echo recording simulation.
  for (let level = 0; level < 6; level++) {
    $("#tools").replaceChildren();
    let to;
    const quest = bellSouls(level, (q) => (to = q));
    quest.tick(true, false);
    playTool("Rescue a spirit");
    quest.tick(true, false);
    for (let j = 0; j < 3; j++) {
      tap("follow");
      p.copy(to);
      quest.tick(true, false);
    }
    verify(book.rescued.includes(level), "rescue " + level);
  }
  console.log("Spirit rescues", book.rescued.length);
}
