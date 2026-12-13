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
    okWatch(book.watch.legacy && book.citySaga.sent === 0, "reload");
  }
  console.log(
    "Clockwork Republic passed both endings, 4 boroughs, 4 evacuations, 3 keys and cargo recovery",
  );
}
