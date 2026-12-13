{
  expedition = 0;
  skyChapter = false;
  for (let m = 0; m < 5; m++) {
    store["elsewhere.story.2." + m] = JSON.stringify({ seen: true, step: 1 });
    visitedStories.delete(m);
    chambersMode = m === 4;
    start(m);
    if (!film?.stage) throw Error("Missing opening " + m);
    if (!film.establish) throw Error("No live establishing shot " + m);
    let copy = p.clone();
    pauseScene();
    direct(1);
    if (film.t !== 0) throw Error("Pause " + m);
    pauseScene();
    direct(5.5);
    if (film.establish || film.lastBeat !== 1) throw Error("Second shot " + m);
    direct(5.4);
    if (film.lastBeat !== 2) throw Error("Third shot " + m);
    $("#rewatch").onclick();
    if (film.t !== 0) throw Error("Replay " + m);
    direct(16);
    if (film || book.step !== 1 || !p.equals(copy))
      throw Error("Restore story " + m);
    opening();
    skip();
  }
  console.log("Passed 5 openings with existing saves");
  for (let level = 0; level < 6; level++)
    for (let response of ["Ivo takes the first seal", "Borrow five seconds"]) {
      store["elsewhere.story.2.4"] = JSON.stringify({
        seen: true,
        step: level,
      });
      start(4);
      tick(0.01);
      tap("talk to ivo");
      tick(0.1);
      const button = tools().find((b) => b.textContent === response);
      if (!button || button.hidden) throw Error("Missing choice " + response);
      button.onclick();
      for (let attempt = 0; attempt < 2; attempt++) {
        if (attempt) start(4);
        tick(3);
        if (
          response.startsWith("Ivo") &&
          !tags.some((a) => a.el.textContent === "Held")
        )
          throw Error("Missing seal " + level);
        if (
          response.startsWith("Borrow") &&
          !(
            parseFloat($("#meter").textContent) >
            [20, 19, 18, 16, 15, 14][level] + 1
          )
        )
          throw Error("Timer " + level);
      }
    }
  console.log("Passed 12 chamber choices and reloads");
}
