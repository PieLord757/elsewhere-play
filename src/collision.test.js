{
  let passes = 0;
  const expectSolid = (condition, label) => {
    if (!condition) throw Error("Collision: " + label);
    passes++;
  };
  startLesson(2, true);
  const all = new Set([...solidCells.values()].flat());
  const rock = [...all].find(
    (h) => h.planes.length > 18 && h.planes[0] + h.planes[1] > 4,
  );
  expectSolid(rock, "missing valley boulders");
  const y = (rock.planes[0] - rock.planes[1]) / 2;
  const ray = V(rock.x - 24, y, rock.z);
  expectSolid(solidHit(ray, V(48, 0, 0), 0.38, 1.8), "generated boulder");
  const spawn = p.clone();
  solidTrunk([spawn.x, spawn.y, spawn.z - 3, 1, 20, 1]);
  yaw = 0;
  keys.KeyW = keys.ShiftLeft = true;
  tick(0.85);
  keys.KeyW = keys.ShiftLeft = false;
  expectSolid(p.z > spawn.z - 1.7 && p.z < spawn.z - 1, "sprint");
  startLesson(4, true);
  expectSolid(
    ![...solidCells.values()].some((a) => a.includes(rock)),
    "stale scene",
  );
  solidCells.clear();
  solidTrunk([0, 2, 0, 1, 4, 1]);
  const move = (from, to) => {
    slideScenery(from, to);
    return to;
  };
  expectSolid(move(V(-40, 0, 0), V(40, 0, 0)).x < -1.37, "fast crossing");
  expectSolid(move(V(0, 8, 0), V(0, -2, 0)).y >= 4, "vertical descent");
  expectSolid(move(V(-5, 4.1, 0), V(5, 4.1, 0)).x === 5, "fly over");
  expectSolid(move(V(-2, 0, 0), V(0, 0, 2)).z > 1.8, "glancing slide");
  expectSolid(move(V(0, 1, 0), V(0, 1, 0)).length() > 1.3, "spawn recovery");
  const eye = V(4, 2, 0);
  shortenView(V(-4, 2, 0), eye);
  expectSolid(eye.x < -1, "camera");
  solidCells.clear();
  solidRock([0, 1, 0, 1, 2, 4, 0, 0.4, 0.9, 0.1]);
  for (let i = 0; i < 32; i++) {
    const origin = V(cos(i) * 8, 1, sin(i) * 8);
    const stop = move(origin, origin.clone().negate().setY(1));
    expectSolid(!solidHit(stop, V(), 0.38, 1.8), "rotated rock " + i);
  }
  solidCells.clear();
  const part = new T.InstancedMesh(
    new T.BoxGeometry(3, 3, 3),
    new T.MeshBasicMaterial(),
    1,
  );
  part.setMatrixAt(0, new T.Matrix4().makeTranslation(12, 1.5, 12));
  const out = new T.Group();
  out.add(part);
  solidModel(out, out, [[12, 0, 12]]);
  expectSolid(
    move(V(5, 0, 12), V(20, 0, 12)).x < 10.2,
    "model at cell boundary",
  );
  out.visible = false;
  expectSolid(move(V(5, 0, 12), V(20, 0, 12)).x === 20, "hidden scenery");
  solidCells.clear();
  solidTrunk([0, 3, 0, 4, 8, 4]);
  p.set(-10, 0, 0);
  const goal = V(10, 0, 0);
  let crossed = false;
  for (let i = 0; i < 50 && p.distanceTo(goal) > 2; i++) {
    const heading = trailBearing(goal, () => 0);
    const before = p.clone();
    p.add(V(-sin(heading), 0, -cos(heading)));
    slideScenery(before, p, 0.54, 1.8);
    if (Math.hypot(p.x, p.z) < 4.53) crossed = true;
  }
  expectSolid(!crossed && p.distanceTo(goal) <= 2, "guide around obstruction");
  const released = clearMarker(V(0, 0, 0), () => 0);
  expectSolid(!solidHit(released, V(), 1.2, 2), "loot clearance");
  console.log(passes, "collision checks passed");
}
