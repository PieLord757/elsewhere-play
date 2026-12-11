// Solve the puzzles through the same turn and hint functions that the browser uses.
for (let m of [0, 3]) {
  let completed = 0,
    turns = 0,
    minTurns = Infinity,
    maxTurns = 0;
  for (let route = 0; route < 144; route++) {
    expedition = route + 1;
    let count = 6 + Math.floor((route % 12) / 3) + Math.floor(route / 48);
    for (let phase = 0; phase < count; phase++) {
      start(m);
      tick(0.05);
      let attempts = 0;
      while (roundState.leg === phase && attempts++ < 200) {
        tools().at(-1).onclick();
        tick(0.25);
        let tile = clickables.find(
          (a) => a.obj.position.y > (m === 3 ? 0.4 : 0.18),
        );
        if (!tile) throw Error("Missing hint " + [m, route, phase]);
        tile.fn();
        tick(0.1);
      }
      if (roundState.leg !== phase + 1)
        throw Error("Progression stalled " + [m, route, phase]);
      completed++;
      turns += attempts;
      minTurns = Math.min(minTurns, attempts);
      maxTurns = Math.max(maxTurns, attempts);
    }
  }
  console.log({ m, completed, turns, minTurns, maxTurns });
}
for (let m of [1, 4]) {
  let stages = 0;
  for (let route = 0; route < 144; route++) {
    expedition = route + 1;
    let count = 6 + Math.floor((route % 12) / 3) + Math.floor(route / 48);
    for (let phase = 0; phase < count; phase++) {
      start(m);
      tick(0.01);
      if (m === 1) {
        tools().at(-1).onclick();
        act();
        tick(11);
      } else {
        let region = Math.floor(route / 12),
          index = route % 12,
          difficulty = Math.min(
            11,
            Math.floor((region + index) / 2) + Math.floor(phase / 4),
          );
        let maze = mazePlan({
          random: seeded(1 + route * 37 + phase + 4 * 100003),
          difficulty,
        });
        tools().at(-1).onclick();
        for (let tile of maze.seals) {
          clickables[tile].fn();
          update(45);
          for (let i = 0; i < maze.n ** 2; i++) update(0.22);
          act();
          update(0.23);
        }
        update(60);
        clickables[maze.exit].fn();
        for (let k = 0; k < maze.n ** 2; k++) update(0.22);
      }
      if (roundState.leg !== phase + 1)
        throw Error("Progression stalled " + [m, route, phase]);
      stages++;
    }
  }
  console.log({ m, stages });
}
// Exercise the escort component independently of terrain, movement input and rendering.
let escorts = 0,
  springsChecked = 0;
mode = 2;
for (let id = 0; id < 144; id++) {
  expedition = id + 1;
  let region = Math.floor(id / 12),
    index = id % 12;
  for (
    let leg = 0;
    leg < 6 + Math.floor(index / 3) + Math.floor(region / 4);
    leg++
  ) {
    scene = new T.Scene();
    scene.fog = new T.FogExp2(0, 0.0036);
    $("#tools").replaceChildren();
    roundState = { leg, camp: 0 };
    let done = false;
    let plan = () => ({
      region,
      index,
      id,
      leg,
      difficulty: Math.min(
        11,
        Math.floor((region + index) / 2) + Math.floor(leg / 4),
      ),
      random: seeded(1 + id * 37 + leg + 2 * 100003),
      status() {},
      advance() {
        done = true;
      },
    });
    let { points, species } = migrationPlan(plan());
    let herd = caravan(
      plan(),
      () => 0,
      () => {},
      new T.Group(),
      (i) => [3, 6, 8, 10].includes(i),
      wildlife,
    );
    for (let [x, z] of points) {
      p.set(x, 0, z);
      // The keyboard and the button now share the 11 second cooldown.
      // Call as soon as it recharges and wait for the same prompt as the player.
      for (let step = 0; step < 155; step++) {
        herd.call();
        herd.tick(0.2, species, false, 0, 2, {});
        if ($("#mission").textContent.startsWith("Use ")) break;
      }
      if (!$("#mission").textContent.startsWith("Use "))
        throw Error("Herd failed to arrive " + [id, leg, x, z]);
      herd.tick(0.05, species, false, 1, 2, {});
      springsChecked++;
    }
    if (!done) throw Error("Escort checkpoint " + [id, leg, roundState.camp]);
    escorts++;
  }
}
console.log({ escorts, springsChecked });
