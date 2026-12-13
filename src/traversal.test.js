// Fifteen simulated minutes in each chapter. Normal inputs only. Run with
// node simulate.cjs --walk. This checks locomotion, not human engagement or FPS.
{
  const hz = 20;
  const dt = 1 / hz;
  const restore = { ...keys };
  const clearInputs = () => {
    for (const k of Object.keys(keys)) keys[k] = false;
  };
  const radii = [35, 90, 994, 14, 277];
  const planets = ["ember", "jade", "frost", "rose", "home"];
  for (let i = 0; i < 5; ++i) {
    let moved = 0;
    const previous = V();
    for (let leg = 0; leg < 3; ++leg) {
      clearInputs();
      startFeature(i, leg === 0);
      if (leg && book.traversalLeg !== leg)
        throw Error(names[i] + " lost save");
      book.traversalLeg = leg + 1;
      save();
      if (i === 2) tap("fox");
      if (i === 3 && !leg) tap("rain garden");
      if (i === 4) act();
      let active = 0,
        airborne = 0;
      for (let f = 0; f < 300 * hz; ++f) {
        const t = f * dt;
        if (film) skip();
        if (i === 0 && f % (12 * hz) === 0) slider.value = 333 * ((t / 12) % 4);
        if (i === 1 && f % (60 * hz) === 0) tap(planets[t / 60]);
        if (i === 2 && f === hz * 145) extraKey("KeyH");
        if (i === 3 && f === hz * 8 && book.escape.path.at(-1) === 1)
          tap("glass winter");
        // Alternate diagonals, a curved run, side steps, reverse and rest.
        keys.KeyW = t % 10 < 7;
        keys.KeyS = t % 10 > 8 && t % 10 < 9;
        keys.KeyA = t % 10 >= 6 && t % 10 < 8;
        keys.KeyD = t % 10 < 1.5;
        keys.KeyQ = i === 3 && t % 10 > 9;
        keys.ShiftLeft = t % 17 < 3;
        if (!shifting) {
          pendingX += dt * (0.65 + 0.35 * cos(t / 3 + leg));
          pendingY += dt * 0.22 * sin(t * 0.6);
        }
        previous.copy(p);
        elapsed += dt;
        time += dt;
        steer(dt);
        update(dt);
        if (scene.userData.airborne) ++airborne;
        if (i === 2 && (t === 4 || t === 150)) {
          const expected = t === 4 ? "Fox" : "Human";
          if ($("#meter").textContent !== expected)
            throw Error("Failed transfer to " + expected);
        }
        if (f % (10 * hz) === 0) {
          scene.updateMatrixWorld(true);
          scene.traverseVisible((node) => {
            if (!node.matrixWorld.elements.every(Number.isFinite))
              throw Error(
                names[i] +
                  " invalid visible transform at " +
                  [leg, t, node.type, node.name],
              );
          });
        }
        const bad =
          !Number.isFinite(p.lengthSq() + cam.position.lengthSq() + cam.fov) ||
          !Number.isFinite(cam.quaternion.lengthSq()) ||
          abs(cam.quaternion.lengthSq() - 1) > 0.001 ||
          (i === 3 ? Math.hypot(p.x, p.z) : max(abs(p.x), abs(p.z))) >
            radii[i] + 0.001 ||
          abs(p.y) > (i === 4 ? 126 : 300);
        if (bad) throw Error(names[i] + " invalid pose at " + [leg, t, ...p]);
        if (previous.distanceToSquared(p) > 0.0001) ++active;
      }
      if (i === 4 && airborne < 299 * hz)
        throw Error("Unable to sustain flight");
      if (active < 300 * hz * 0.25) throw Error(names[i] + " movement stalled");
      if (i === 3 && book.escape.path.at(-1) !== 2)
        throw Error("Lost ice path");
      moved += active;
    }
    console.log(
      names[i],
      "900s, 2 reloads, moving updates",
      moved,
      "of",
      hz * 900,
    );
  }
  clearInputs();
  Object.assign(keys, restore);
}
