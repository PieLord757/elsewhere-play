// Stress the live update path without a renderer. These are simulated hours,
// never evidence for campaign duration, human interest or real frame rate.
{
  const hz = 20,
    dt = 1 / hz,
    previous = V(),
    i = enduranceGame;
  const samples = new Set();
  let movement = 0,
    shots = 0,
    count = 0,
    actions = 0;
  for (let hour = 0; hour < enduranceHours; hour++) {
    for (const k of Object.keys(keys)) keys[k] = false;
    startSaga(i, !hour);
    if (hour && book.soakCheckpoint !== hour)
      throw Error("Checkpoint lost " + hour);
    for (let f = 0; f < 3600 * hz; f++) {
      if (film) {
        shots++;
        skip();
      }
      const t = f * dt,
        cycle = t % 31;
      keys.KeyW = cycle < 18 || cycle > 28;
      keys.KeyS = cycle >= 18 && cycle < 25;
      keys.KeyA = t % 13 < 3;
      keys.KeyD = t % 13 > 10;
      keys.ShiftLeft = t % 17 < 3;
      if (!shifting && cycle > 10) {
        pendingX += dt * (0.32 + 0.23 * cos(t / 3 + hour));
        pendingY += dt * 0.14 * sin(t * 0.6);
      }
      if (f % (hz * 7) === 0) {
        extraKey?.("KeyF");
      }
      if (f % (hz * 9) === 0 && act) {
        act();
        actions++;
      }
      if (f % (hz * 23) === hz) extraKey?.("KeyC");
      if (f % (hz * 29) === hz * 2) extraKey?.("KeyQ");
      if (f % (hz * 41) === hz * 4) {
        const choices = tools().filter(
          (el) => !el.hidden && !el.disabled && el.onclick,
        );
        if (choices.length) {
          choices[(hour + Math.floor(t / 41)) % choices.length].onclick();
          actions++;
        }
      }
      if (film) skip();
      previous.copy(p);
      elapsed += dt;
      time += dt;
      steer(dt);
      update(dt);
      count++;
      if (p.distanceToSquared(previous) > 0.0001) movement++;
      if (
        !Number.isFinite(p.lengthSq() + cam.position.lengthSq() + cam.fov) ||
        !Number.isFinite(cam.quaternion.lengthSq()) ||
        abs(cam.quaternion.lengthSq() - 1) > 0.002
      )
        throw Error("Pose failed " + [i, hour, t]);
      if (f % (hz * 60) === 0) {
        samples.add($("#mission").textContent);
        scene.updateMatrixWorld(true);
        scene.traverseVisible((o) => {
          if (!o.matrixWorld.elements.every(Number.isFinite))
            throw Error("Transform failed " + [i, hour, t, o.name]);
        });
      }
    }
    book.soakCheckpoint = hour + 1;
    save();
    console.log(
      names[i],
      hour + 1,
      "simulated hours",
      count,
      "ticks",
      movement,
      "moving",
      shots,
      "scenes",
      actions,
      "attempted inputs",
      samples.size,
      "sampled mission texts",
    );
  }
  if (!movement) throw Error("No movement");
}
