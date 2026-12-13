{
  const check = (ok, msg) => {
    if (!ok) throw Error(msg + " " + mode);
  };
  const win = [
    () =>
      Object.assign(book.kingdom.orchard.crossing, {
        home: true,
        songs: [1, 3, 5],
      }),
    () => Object.assign(book.fleetSaga.choir.dive, { gate: 12, pods: 12 }),
    () => (book.redAshNight.done = true),
    () => (book.watch.rail.docked = [1, 2, 3, 0]),
    () => (book.letters.voyage.finished = true),
  ];
  // Drive each event through its controls before testing the best-score boundary.
  function play(i) {
    const heard = [];
    if (i === 2) {
      extraKey("KeyC");
      tick(0.5);
      tap("owl");
      tick(1.56);
    }
    for (let j = 0; j < 3800 && !courseResult(); j++) {
      if (film) tick();
      const meterText = $("#meter").textContent,
        status = $("#status").textContent,
        action = btn.textContent;
      if (i === 0) {
        const [x, z] = [
          [-12, -9],
          [-4, 5],
          [13, -2],
          [4, 13],
          [-11, 11],
          [-3, 20],
        ][book.kingdom.orchard.crossing.gate];
        if (
          meterText.includes("Wave") &&
          meterText.includes("Shield Blue") !== meterText.includes("Wave Blue")
        )
          act();
        extraKey("KeyF");
        keys.KeyW =
          Math.hypot(x - p.x, z - p.z) > 2.1 &&
          (j % 3 === 0 ||
            $("#mission").textContent.includes("Return to Mother") ||
            meterText.includes("Clear"));
      } else if (i === 1) {
        const [x, y, z] = status.match(/[0-9.]+/g).map(Number);
        keys.KeyA = status.includes("Left") && x > 1;
        keys.KeyD = status.includes("Right") && x > 1;
        keys.KeyW = status.includes("Up") && y > 1;
        keys.KeyS = status.includes("Down") && y > 1;
        if (
          action === "Launch" ||
          (z < 12 && action === "Brake") ||
          (z > 26 && action === "Release brake")
        )
          act();
        if (z < 11 && [5, 7, 8, 10].includes(book.fleetSaga.choir.dive.gate))
          extraKey("KeyQ");
      } else if (i === 2) {
        const n = book.redAshNight;
        if (n.route.length > n.songs.length && n.route.length < 4) {
          tools()
            .find((t) => t.textContent === "Faster song")
            .onclick();
        } else {
          extraKey("KeyF");
          keys.KeyW = Number(meterText.match(/(\d+) m away/)?.[1]) > 7;
          if (action === "Sing now" || action === "Repel now") act();
        }
      } else if (i === 3) {
        extraKey("KeyF");
        const d = Number(status.match(/(\d+) m/)?.[1] || 0);
        if (action === "Hook tram") act();
        else if (!book.watch.rail.hit) keys.KeyW = true;
        else {
          if (d <= 6 && meterText.includes("Brake off")) extraKey("KeyQ");
          keys.KeyW = d > 1;
          if (action === "Reel in") act();
        }
      } else {
        const stage = book.letters.stage;
        if (stage === "echo") {
          if (/^[1-3]/.test(status) && heard.at(-1) !== status[0])
            heard.push(status[0]);
          if (status === "Your turn")
            for (const digit of heard.splice(0)) extraKey("Digit" + digit);
        } else if (stage === "weather") act();
        else {
          keys.ShiftLeft = stage === "race";
          if (action === "Spread wings") {
            act();
            tick();
          }
          extraKey("KeyF");
          keys.KeyW = true;
        }
      }
      tick([0.06, 0.05, 0.07, 0.09, 0.045][i]);
      keys.KeyW = keys.KeyA = keys.KeyS = keys.KeyD = keys.ShiftLeft = false;
    }
    tick();
    check(courseResult(), "could not finish " + $("#mission").textContent);
    console.log(
      circuitTitles[i],
      book.runTime.toFixed(1),
      "simulated seconds",
      courseResult(),
    );
  }
  for (let i = 0; i < 5; i++) store[sagaKey(i)] = '{"test":"protected"}';
  circuit = frontierRequested = featureRequested = sagaRequested = true;
  start(0);
  for (let i = 0; i < 5; i++) {
    check(mode === i && modelKey === courseKey(i), "wrong course");
    skip();
    tick(2);
    check(!courseResult() && book.runTime > 0, "no timer");
    save();
    start(i);
    skip();
    check(book.runTime > 0, "dropped time");
    play(i);
    check(
      bestCourse(i).medal >= 1 && !$("#courseResult").hidden,
      "missing medal",
    );
    check(bestCourse(i).splits.length === [6, 12, 4, 4, 7][i], "split count");
    $("#runAgain").onclick();
    skip();
    check(
      !courseResult() && bestCourse(i).medal >= 1,
      "lost best or stale event",
    );
    tick(1);
    win[i]();
    update(0.1);
    $("#nextCourse").onclick();
    check(store[sagaKey(i)] === '{"test":"protected"}', "overwrote campaign");
  }
  $("#backStory").onclick();
  check(
    !circuit && modelKey === sagaKey(0) && book.test === "protected",
    "return to campaign",
  );
  console.log(
    "All five trial launches, recovery, medal screens, replays, transitions and campaign isolation passed",
  );
}
