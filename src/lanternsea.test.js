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
      miss = false,
      retry = false,
      observed = [],
      wrong = false,
      resetRace = false;
    for (let j = 0; j < 4000 && !book.letters.bond; j++) {
      if (film) tick();
      const log = book.letters;
      if (log.stage === "echo") {
        keys.KeyW = false;
        const text = $("#status").textContent;
        if (/^[1-3]/.test(text) && observed.at(-1) !== text[0])
          observed.push(text[0]);
        if (text === "Your turn") {
          checkSea(observed.length >= 3, "visible melody");
          if (!wrong) {
            extraKey("Digit" + ((Number(observed[0]) % 3) + 1));
            wrong = true;
          } else for (const i of observed) extraKey("Digit" + i);
          observed = [];
        }
        tick(0.05);
        continue;
      }
      if (log.stage === "weather") {
        checkSea(!retry, "failed twice");
        retry = true;
        tick();
        act();
        tick();
        continue;
      }
      if (log.stage === "race" && !open && !retry) {
        tick(1);
        continue;
      }
      if (log.stage === "race" && log.voyage.pace === 1 && !resetRace) {
        resetRace = true;
        loadSea(false);
        continue;
      }
      keys.ShiftLeft = log.stage === "race";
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
    checkSea(
      wrong &&
        resetRace &&
        book.letters.voyage.finished &&
        book.letters.voyage.chords.length === 3,
      "song and race",
    );
    if (!open) checkSea(miss && retry, "unblocked wave and retry");
    keys.ShiftLeft = false;
    tick();
    if (open) {
      delete book.letters.voyage;
      save();
      loadSea(false);
      checkSea(button("The last sounding"), "previous build entry");
      button("The last sounding").onclick();
      tick();
      checkSea(
        book.letters.bond === "Watch" && book.letters.stage === "sound",
        "older reward retained",
      );
      button("Return to the Union").onclick();
    } else act();
    tick();
    checkSea(!frontierRequested && book.letters.bond && !!book.tides, "return");
  }
  console.log(
    "Sea of Names passed both endings, bell calls, storm recovery, old saves and race reloads",
  );
}
