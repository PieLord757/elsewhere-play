{
  const verify = (ok, line) => {
    if (!ok) throw Error("First Seed " + line);
  };
  const walkSeed = (i, era) => {
    p.x = seedBends[i][1];
    p.z = seedBends[i][2] + 2;
    slider.value = era * 333;
    tick(2);
  };
  function choose(i, age, name) {
    walkSeed(i, age);
    if (btn.textContent === name) act();
    else {
      const b = tools().find((t) => !t.hidden && t.textContent === name);
      verify(b, name + " at " + i + " got " + btn.textContent);
      b.onclick();
    }
    tick(0.1);
  }
  startFeature(0, true);
  choose(0, 1, "Read the watch");
  choose(0, 0, "Plant pear");
  choose(1, 0, "Plant cedar");
  choose(0, 1, "Build mill");
  choose(1, 1, "Build shipyard");
  choose(2, 0, "Plant pear");
  choose(2, 1, "Build bell tower");
  choose(2, 2, "Sound the bell");
  choose(0, 3, "Rescue Nara");
  verify(book.seed.fate.total === 120 && book.seed.fate.nara, "save keeper");
  act();
  tick();
  choose(2, 2, "Sound the bell");
  choose(0, 3, "Send 60 more seats");
  verify(book.seed.fate.total === 137 && !book.seed.fate.nara, "lifeboat");
  act();
  tick();
  choose(1, 0, "Uproot");
  verify(
    !book.seed.rung && !book.seed.plans[1] && book.seed.plans[2] === 3,
    "erasure",
  );
  startFeature(0, false);
  verify(!book.seed.seeds[1], "reload");
  choose(4, 0, "Plant pear");
  for (const i of [1, 3, 5]) {
    choose(i, 0, "Plant cedar");
    choose(i, 1, "Build shipyard");
  }
  choose(4, 1, "Build mill");
  choose(2, 2, "Sound the bell");
  choose(0, 3, "Rescue Nara");
  verify(
    book.seed.fate.title === "A city under sail" &&
      book.seed.fate.total === 329,
    "capital",
  );
  startFeature(0, false);
  verify(
    book.seed.endings.length === 3 && book.seed.heard.length === 3,
    "archive",
  );
  console.log("First Seed", book.seed.endings);
}
