// A whole winter. Only steer, transfer and use visible actions.
{
  simulatedFrames = 0;
  startSaga(2, true);
  const button = (name) =>
    tools().find((x) => !x.hidden && x.textContent.startsWith(name));
  for (let region = 0; region < 9; region++) {
    const state = () => book.packs.wilds[region];
    let last = -2;
    for (let j = 0; j < 3800 && !state().pledge; j++) {
      if (film) tick(0.6);
      const task = $("#mission").textContent;
      if (task.includes("C now")) extraKey("KeyC");
      if (last !== state().step) {
        last = state().step;
        console.log("Valley", region, last, task);
      }
      if (
        (button("Strike") || button("Parry")) &&
        last >= 2 &&
        button("Call Bear")
      ) {
        tick(0.6);
        if (
          tags.some(
            (t) => t.enabled && t.el.textContent.toLowerCase().includes("bear"),
          )
        ) {
          tap("bear");
          tick(1.6);
          continue;
        }
      }
      if (button("Protect herd")) {
        button("Protect herd").onclick();
        tick();
        break;
      }
      const animal = task.match(/^Click the (\w+)\./)?.[1];
      if (animal) {
        tick(0.6);
        const target = () =>
          tags.find(
            (o) => o.enabled && o.el.textContent.toLowerCase().includes(animal),
          );
        if (!target()) {
          button("Call ")?.onclick();
          tick(0.7);
        }
        if (target()) {
          tap(animal);
          tick(1.6);
          continue;
        }
      }
      extraKey("KeyF");
      const d = parseInt($("#status").textContent.match(/(\d+) m/)?.[1]);
      if (
        (task.startsWith("Visit ") || task.startsWith("Move close")) &&
        d <= 5
      ) {
        extraKey("KeyC");
        tick(0.6);
        continue;
      }
      if (task.startsWith("Wait for")) {
        tick(1);
        continue;
      }
      if (task.startsWith("Lead") && d <= 4) {
        tick(2);
        continue;
      }
      keys.KeyW = true;
      keys.ShiftLeft = !/Fly through|calf/.test(task);
      if (!/Visit |Fly through|calf|Return to/.test(task) && j % 2 === 0) act();
      tick(0.08);
      keys.KeyW = keys.ShiftLeft = false;
    }
    if (!state().pledge)
      throw Error(
        JSON.stringify(state()) +
          $("#mission").textContent +
          $("#status").textContent +
          p.toArray(),
      );
    if (region < 8) {
      button("Equip").onclick();
      tick();
      for (const upgrade of ["Claws", "Heart", "Call wolf"]) {
        button(upgrade)?.onclick();
        tick();
      }
      button("Close gear").onclick();
      tick();
      button("Next valley").onclick();
      tick(0.55);
    }
  }
  if (book.packs.history[0] !== "Queen of the wood")
    throw Error("Lost verdict");
  reportRoute("Wild Accord winter");
}
