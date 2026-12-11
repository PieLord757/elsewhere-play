{
  expedition = 0;
  skyChapter = false;
  chambersMode = false;
  const legacy = store["elsewhere.story.2.4"];
  start(4);
  tick();
  tick(6);
  tap("ride the sky ray");
  tick(1);
  if (p.y < 14 || btn.textContent !== "Jump off")
    throw Error("Sky ray boarding");
  act();
  tick();
  if (btn.textContent !== "Fold wings") throw Error("Dismount");
  start(4);
  tick();
  act();
  keys.KeyW = true;
  tick(1);
  keys.KeyW = false;
  if (p.z > -10 || p.y < 10) throw Error("Launch");
  tick(1);
  for (let i of [2, 0, 3, 1]) {
    const [x, z] = shores[i + 1];
    p.set(x, coastGround(x, z), z);
    tick();
    act();
    tick();
    if (book.focus !== i) throw Error("Missing island " + i);
    for (let k = 0; k < 3; k++) {
      const a = scene.children
        .filter((a) => a.name === "voice" && a.visible)
        .pop();
      if (!a) throw Error("Missing voice");
      p.copy(a.position);
      tick();
      if (k === 0) {
        start(4);
        tick();
      }
    }
    if (!book.rescues.includes(i)) throw Error("Rescue " + i);
  }
  for (let label of ["Keep the lighthouse", "Sail together"]) {
    p.set(0, coastGround(0, -236), -236);
    tick();
    act();
    tick();
    tools()
      .find((a) => a.textContent === label && !a.hidden)
      .onclick();
    start(4);
    tick();
    if (
      book.rescues.length !== 4 ||
      book.fate !== (label.startsWith("Keep") ? "stay" : "sail")
    )
      throw Error("Outcome");
  }
  if (store["elsewhere.story.2.4"] !== legacy) throw Error("Old save changed");
  console.log(
    "Coast flight, 12 voices, 2 choices, progress and chamber isolation passed",
  );
}
