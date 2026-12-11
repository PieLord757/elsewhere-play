{
  delete store["elsewhere.story.2.3"];
  expedition = 0;
  skyChapter = false;
  chambersMode = false;
  start(3);
  tick();
  tap("rain");
  tick(1.7);
  function verifyGlass(cond, label) {
    if (!cond)
      throw Error(
        label +
          " " +
          JSON.stringify(book.crossing) +
          " " +
          marble?.pos.toArray(),
      );
  }
  joy = [0.845, -0.535];
  tick(0.1);
  marble.jump();
  tick(0.66);
  joy = [0, 0];
  tick(0.38);
  verifyGlass(
    book.crossing?.found.length === 1 && marble.grounded,
    "rose island",
  );
  marble.jump();
  tick(0.41);
  let h = marble.pos.y;
  marble.jump();
  tick(0.18);
  verifyGlass(marble.pos.y > h + 0.7, "air jump");
  marble.retry();
  joy = [0, -1];
  tick(1.28);
  joy = [0, 0];
  tick(0.24);
  verifyGlass(marble.checkpoint === 1, "checkpoint");
  marble.leave(false);
  tick();
  verifyGlass(!book.craft, "credited unfinished course");
  const saved = JSON.stringify(book.crossing);
  playMarble(1, 0, null);
  driveCourse();
  verifyGlass(
    !book.craft && JSON.stringify(book.crossing) === saved,
    "practice changed story",
  );
  start(3);
  tick();
  tap("rain");
  tick(1.7);
  verifyGlass(
    marble.checkpoint === 1 && book.crossing.found.length === 1,
    "reload",
  );
  marble.leave(false);
  tick();
  tap("glass winter");
  tick(1.7);
  verifyGlass(!marble, "unexpected story start");
  tap("practice");
  verifyGlass($("h1").textContent === "The frozen lock", "wrong local course");
  driveCourse();
  verifyGlass(!book.craft && book.crossing.id === 0, "lost Dewfall");
  console.log("Rose island, air jump, practice isolation and reload passed");
}
