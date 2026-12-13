{
  function okWatch(value, step) {
    if (!value)
      throw Error(
        step +
          " " +
          JSON.stringify(book.watch) +
          " " +
          $("#mission").textContent +
          " " +
          btn.textContent +
          " " +
          p.toArray(),
      );
  }
  for (let pass = 0; pass < 2; pass++) {
    frontierRequested = true;
    startSaga(3, true);
    okWatch(book.watch.stage === 0, "start");
    if (pass === 1) extraKey("KeyC");
    let restart = 0;
    for (let frame = 0; frame < 1500 && book.watch.stage < 3; frame++) {
      if (film) tick();
      if (
        restart === 0 &&
        book.watch.lit.length === 2 &&
        book.watch.load != null
      ) {
        const before = book.watch.load;
        startSaga(3);
        okWatch(book.watch.load === before, "spring save");
        restart++;
      }
      if (
        restart === 1 &&
        book.watch.rescued.length === 2 &&
        book.watch.load != null
      ) {
        startSaga(3);
        okWatch(book.watch.rescued.length === 2, "passenger save");
        restart++;
      }
      if (btn.textContent === "Face target") {
        extraKey("KeyF");
        keys.KeyW = true;
        if (frame % 7 === 0) extraKey("ShiftLeft");
      } else {
        act();
        keys.KeyW = false;
      }
      tick(0.08);
      keys.KeyW = false;
    }
    if (film) tick();
    okWatch(book.watch.stage === 4, "tram opening");
    if (pass) extraKey("KeyC");
    let reloaded = false;
    for (let j = 0; j < 1100 && book.watch.stage === 4; j++) {
      const rail = book.watch.rail;
      if (pass && rail.hit && !rail.breaks) {
        // Let velocity settle, then dash toward the berth with the cable slack.
        tick(3);
        extraKey("KeyF");
        extraKey("ShiftLeft");
        keys.KeyW = true;
        tick(0.62);
        keys.KeyW = false;
        okWatch(rail.breaks === 1 && !rail.hit, "dash breaks cable");
        continue;
      }
      if (rail.hit && !reloaded && rail.docked.length === 2) {
        startSaga(3);
        okWatch(
          book.watch.rail.hit && book.watch.rail.docked.length === 2,
          "tram save",
        );
        reloaded = true;
      }
      extraKey("KeyF");
      const d = Number($("#status").textContent.match(/(\d+) m/)?.[1] || 0);
      if (btn.textContent === "Hook tram") act();
      else if (!rail.hit) keys.KeyW = true;
      else {
        if (d <= 6 && $("#meter").textContent.includes("Brake off"))
          extraKey("KeyQ");
        keys.KeyW = d > 1;
        if (btn.textContent === "Reel in") act();
      }
      tick(0.09);
      keys.KeyW = false;
    }
    if (film) tick();
    okWatch(reloaded && book.watch.rail.docked.length === 4, "tram landings");
    okWatch(
      restart === 2 && book.watch.stage === 3 && book.watch.cores === 3,
      "end",
    );
    if (pass)
      tools()
        .find((t) => t.textContent === "Free the towns")
        .onclick();
    else act();
    tick();
    okWatch(
      !frontierRequested &&
        book.watch.legacy === (pass ? "Free towns" : "Common hour"),
      "outcome",
    );
    startSaga(3);
    okWatch(
      book.watch.legacy &&
        book.citySaga.sent === 0 &&
        book.citySaga.coins === 6,
      "reload",
    );
    frontierRequested = true;
    startSaga(3);
    act();
    tick();
    okWatch(book.citySaga.coins === 6, "vote grants only once");
    delete book.watch.rail;
    save();
    frontierRequested = true;
    startSaga(3);
    okWatch(btn.textContent === "One shared bell", "legacy vote");
    tools()
      .find((t) => t.textContent === "Midnight tram")
      .onclick();
    tick();
    okWatch(book.watch.stage === 4, "legacy access");
  }
  console.log(
    "Clockwork Republic passed both endings, 4 boroughs, 4 evacuations, 3 keys, 4 tram landings, cargo and cable recovery, both votes and civic grant",
  );
}
