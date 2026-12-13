{
  const checkSea = (ok, reason) => {
    if (!ok)
      throw Error(
        reason +
          " " +
          JSON.stringify(book.letters) +
          " " +
          p.toArray() +
          " " +
          $("#mission").textContent +
          " " +
          $("#status").textContent,
      );
  };
  const loadSea = (fresh) => {
    frontierRequested = true;
    startSaga(4, fresh);
  };
  const button = (name) =>
    tools().find((b) => !b.hidden && b.textContent === name);
  for (const open of [false, true]) {
    loadSea(true);
    let saves = 0,
      miss = false;
    for (let j = 0; j < 4000 && !book.letters.bond; j++) {
      if (film) tick();
      const log = book.letters;
      if (log.stage === "brother" || log.stage === "answer") {
        keys.KeyW = false;
        const key =
          log.stage === "brother"
            ? open
              ? "Stand watch together"
              : "Carry his letters"
            : open
              ? "Read it aloud"
              : "Keep his confidence";
        checkSea(button(key), "choice " + key);
        button(key).onclick();
        tick();
        continue;
      }
      if (log.stage === "deliver" && log.answers.length === saves) {
        keys.KeyW = false;
        saves++;
        loadSea(false);
        continue;
      }
      if (btn.textContent === "Spread wings") {
        act();
        tick();
      }
      if (log.breaks > 0) miss = true;
      if (button("Shelter now") && (open || miss)) extraKey("KeyC");
      extraKey("KeyF");
      keys.KeyW = true;
      tick(0.045);
      keys.KeyW = false;
    }
    checkSea(book.letters.bond === (open ? "Watch" : "Post"), "route");
    checkSea(
      saves === 3 && book.letters.answers.every((a) => a === open),
      "saves",
    );
    if (!open) checkSea(miss, "unblocked wave");
    tick();
    act();
    tick();
    checkSea(!frontierRequested && book.letters.bond && !!book.tides, "return");
  }
  console.log(
    "Sea of Names passed six letters, both endings, unguarded wave and mid-flight reloads",
  );
}
