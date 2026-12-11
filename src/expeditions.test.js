function assertGame(cond, why) {
  if (!cond) throw Error(why);
}
let total = 0,
  distinct = new Set(),
  duplicateFlights = 0;
for (let id = 0; id < 144; id++) {
  let region = Math.floor(id / 12),
    index = id % 12;
  for (
    let leg = 0;
    leg < 6 + Math.floor(index / 3) + Math.floor(region / 4);
    leg++
  ) {
    let difficulty = Math.min(
      11,
      Math.floor((region + index) / 2) + Math.floor(leg / 4),
    );
    let planFor = (i) => ({
      region,
      index,
      id,
      leg,
      difficulty,
      random: seeded(1 + id * 37 + leg + i * 100003),
    });
    let plan = flightPlan(planFor(1));
    assertGame(
      plan.trace.every((q) => isFinite(q.x + q.z)) &&
        plan.trace.at(-1).x > 9.25,
      "flight " + id,
    );
    if (distinct.has(JSON.stringify(plan.wells))) duplicateFlights++;
    distinct.add(JSON.stringify(plan.wells));
    let n = 4 + Math.floor(difficulty / 3),
      layout = spanning(n, planFor(0).random);
    assertGame(layout.lanes.flat().length === 2 * (n * n - 1), "canals");
    let maze = mazePlan(planFor(4));
    assertGame(
      maze.seals.every((i) => maze.pred[i] >= 0) &&
        new Set(maze.seals).size === maze.seals.length &&
        maze.pred[maze.exit] >= 0,
      "maze",
    );
    let trip = migrationPlan(planFor(2));
    assertGame(
      trip.points.every(
        ([x, z]) => Math.hypot(x, z) > 0 && Math.max(abs(x), abs(z)) < 945,
      ),
      "valley",
    );
    total++;
  }
}
console.log({ total, duplicateFlights });
for (let m of [0, 1, 2, 3, 4]) {
  for (let id of [1, 144]) {
    expedition = id;
    start(m);
    tick(0.1);
    assertGame(roundState && $("#mission").textContent, "initialization " + m);
    if (m === 1) {
      tools().at(-1).onclick();
      act();
      tick(11);
      assertGame(roundState.leg === 1, "missed flight");
    }
    if (m === 2) {
      let what = $("#meter").textContent.split("Seeking ")[1];
      tap(what.toLowerCase());
      tick(2.2);
      assertGame($("#meter").textContent.includes("Herd distance"), "herd");
    }
    if (m === 3 || m === 0) {
      for (let k = 0; k < 220 && !roundState.leg; k++) {
        tools().at(-1).onclick();
        tick(0.2);
        let raised = clickables.find(
          (a) => a.obj.position.y > (m === 3 ? 0.4 : 0.18),
        );
        assertGame(raised, "No hint " + k + " " + m);
        raised.fn();
        tick(0.2);
      }
      assertGame(roundState.leg === 1, "failed board " + m);
    }
    if (m === 4) {
      let region = Math.floor((id - 1) / 12),
        index = (id - 1) % 12;
      let maze = mazePlan({
        random: seeded(1 + (id - 1) * 37 + 4 * 100003),
        difficulty: Math.floor((region + index) / 2),
      });
      for (let tile of maze.seals) {
        let before = $("#meter").textContent;
        let ok = false;
        for (let k = 0; k < 30 && !ok; k++) {
          tools()[0].onclick();
          tick(k * 0.26);
          clickables[tile].fn();
          tick(18);
          if (
            !$("#mission").textContent.includes("Caught") &&
            $("#meter").textContent.split(" ")[0] !== "0"
          ) {
            act();
            tick(0.01);
            ok = $("#meter").textContent.split("    ")[1] !== before.split("    ")[1];
          }
        }
        assertGame(ok, "failed seal " + tile);
      }
      tick(32);
      clickables[maze.exit].fn();
      tick(32);
      assertGame(roundState.leg === 1, "maze completion");
    }
    console.log("Checked", m, id);
  }
}
