{
  for (const alt of [false, true]) {
    simulatedFrames = 0;
    startSaga(4, true);
    const s = () => book.tides.wind;
    function button(label) {
      const b = tools().find((x) => !x.hidden && x.textContent === label);
      if (!b) throw Error("missing " + label);
      b.onclick();
      tick();
    }
    button("The eighth ticket");
    if (alt) extraKey("KeyC");
    let reload = false,
      paused = false;
    for (let j = 0; j < 19000 && !s().end; j++) {
      if (film) tick();
      if (s().stage === "vote") {
        button(alt ? "Launch the hostel" : "Open a refuge");
        break;
      }
      if (s().stage === "choose") {
        button(
          (s().rescued.length + (alt ? 1 : 0)) % 2
            ? "Seek the lens"
            : "Race the storm",
        );
        continue;
      }
      if (s().lines === 1 && !reload) {
        startSaga(4);
        reload = true;
        continue;
      }
      if (s().stage === "safe" && !paused) {
        button("Pause rescue");
        button("Resume rescue");
        paused = true;
        continue;
      }
      const a = btn.textContent;
      if (["Cut now", "Spread wings", "Land", "Take lens"].includes(a)) {
        act();
        tick();
        continue;
      }
      const status = $("#status").textContent;
      if (status.includes("Veil")) extraKey("KeyC");
      extraKey("KeyF");
      keys.KeyW = a !== "Wait";
      keys.ShiftLeft = status.includes("Surge");
      tick(0.05);
      keys.KeyW = keys.ShiftLeft = false;
    }
    if (!s().end || s().rescued.length !== 8 || !paused || !reload)
      throw Error(
        "stuck " +
          JSON.stringify(s()) +
          " " +
          p.toArray() +
          " " +
          btn.textContent +
          " " +
          $("#mission").textContent,
      );
    startSaga(4);
    if (s().end !== (alt ? "Voyage" : "Refuge")) throw Error("lost ending");
    reportRoute("Eighth ticket " + s().end);
  }
}
