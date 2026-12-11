// Use movement and ability inputs only, including waiting for the tide to turn.
{
  const fail = (ok, label) => {
    if (!ok)
      throw Error(
        "Deep " + label + " " + book.deep?.stage + " " + outing?.pos?.toArray(),
      );
  };
  const enter = () => {
    const b = tools().find(
      (a) =>
        !a.hidden &&
        ["Follow the song", "Return below", "Visit the rays"].includes(
          a.textContent,
        ),
    );
    fail(b, "tool");
    b.onclick();
    tick();
  };
  const advanceFrame = (dx = 0) => {
    joy = [dx, 0];
    tick();
    joy = [0, 0];
  };
  function reach(x, stage = book.deep.stage) {
    const m = outing,
      loss = m.failures;
    for (let i = 0; i < 400; i++) {
      if (stage !== book.deep.stage || book.deep.fate) return;
      fail(m.failures === loss, "coral before " + x);
      const gap = x - m.pos.x;
      if (abs(gap) < 0.14) return;
      advanceFrame(clamp(gap * 1.7, -1, 1));
    }
    fail(false, "blocked " + x);
  }
  function invert() {
    fail(outing.grounded, "grounded");
    outing.use();
  }
  function sing() {
    for (let j = 0; j < 82; j++) advanceFrame();
    outing.change();
    advanceFrame();
  }
  function tide() {
    const b = outing.gates.find((a) => a.kind === "tide" && a.x > outing.pos.x);
    reach(b.x - b.w - 1.1);
    for (let i = 0; i < 130; i++) {
      let phase = (2.35 * outing.t + b.x) % tau;
      if (phase < 0.16) break;
      advanceFrame();
    }
    reach(b.x + b.w + 1.25);
  }
  delete store["elsewhere.story.2.1"];
  start(1);
  tick();
  enter();
  for (let j = 0; j < 50; j++) advanceFrame(1);
  fail(outing.failures === 1, "first rewind");
  outing.retry();
  reach(4);
  invert();
  reach(15.6);
  invert();
  reach(20);
  sing();
  reach(32);
  invert();
  reach(58);
  fail(book.deep.stage === 1, "first lift");
  outing.leave();
  start(1);
  tick();
  enter();
  reach(13);
  invert();
  reach(17);
  sing();
  reach(26);
  sing();
  reach(35);
  invert();
  reach(58);
  reach(4);
  invert();
  reach(14);
  invert();
  reach(19);
  sing();
  tide();
  reach(30);
  invert();
  reach(35);
  sing();
  reach(58);
  tide();
  reach(25);
  sing();
  reach(26);
  sing();
  reach(33);
  invert();
  reach(44);
  invert();
  tide();
  reach(58);
  fail(book.deep.stage === 4 && book.deep.notes.length === 4, "last lift");
  const fork = store[modelKey];
  // Exercise the recall lift from a save missing the first note.
  const incomplete = JSON.parse(fork);
  incomplete.deep.notes = [1, 2, 3];
  store[modelKey] = JSON.stringify(incomplete);
  start(1);
  tick();
  enter();
  outing.change();
  fail(book.deep.stage === 0, "recall");
  reach(4);
  invert();
  reach(15.6);
  invert();
  reach(20);
  sing();
  reach(32);
  invert();
  reach(58);
  fail(book.deep.stage === 4 && book.deep.notes.length === 4, "return to lift");
  outing.leave();
  for (const fate of ["sky", "deep", "duet"]) {
    store[modelKey] = fork;
    start(1);
    tick();
    enter();
    if (fate === "sky") invert();
    if (fate === "duet") {
      reach(18);
      outing.change();
    } else reach(25);
    tick();
    fail(book.deep.fate === fate, fate);
    outing.leave();
    start(1);
    tick();
    fail(book.deep.fate === fate, "reload");
    enter();
    outing.leave();
  }
  console.log(
    "Bell below: coral recovery, four songs, switch, timed gates, both lifts, duet and saves passed",
  );
}
