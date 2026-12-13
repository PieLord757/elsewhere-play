// Simulate inputs with the real collision index. Use a flat, dry bank unless
// testing a slope, a ledge, a floating platform or deep water.
{
  let checks = 0;
  function verify(ok, why) {
    if (!ok) throw Error("Eons motion: " + why);
    checks++;
  }
  const lake = { position: V(0, -3, 0) };
  function setupMotor(ground = () => 0, support) {
    scene = new T.Scene();
    solidCells.clear();
    Object.keys(keys).forEach((key) => (keys[key] = false));
    yaw = pitch = 0;
    joy = [0, 0];
    p.set(0, 0, 0);
    lake.position.y = -3;
    const move = riverMotor(ground, lake, support);
    move(0);
    return move;
  }
  function advance(move, frames, hz = 60) {
    for (let i = 0; i < frames; i++) move(1 / hz);
  }
  for (const hz of [20, 30, 60, 144]) {
    const move = setupMotor();
    keys.KeyG = true;
    let high = p.y;
    for (let i = 0; i < hz; i++) {
      move(1 / hz);
      high = max(high, p.y);
    }
    verify(abs(high - (2.25 + 10.5 ** 2 / 52)) < 0.012, "apex " + hz);
    verify(p.y === 2.25 && !scene.userData.airborne, "held jump " + hz);
    keys.KeyG = false;
    keys.KeyW = true;
    advance(move, hz, hz);
    verify(-p.z > 7.48 && -p.z < 7.65, "acceleration " + hz);
    keys.KeyW = false;
    const stop = p.z;
    advance(move, hz / 2, hz);
    verify(stop - p.z > 0.2 && stop - p.z < 0.35, "braking " + hz);
  }
  let move = setupMotor();
  move.jump();
  advance(move, 45);
  move.jump();
  advance(move, 12);
  verify(scene.userData.airborne && p.y > 3, "buffered jump");
  move = setupMotor((x, z) => (z < -1 ? -4 : 0));
  keys.KeyW = true;
  advance(move, 13);
  verify(scene.userData.airborne && p.y < 2.25, "left a ledge");
  move.jump();
  advance(move, 8);
  verify(p.y > 3, "late takeoff");
  move = setupMotor(
    () => 0,
    (x, z, feet) => (z < -2 && feet > 1.35 ? 1.6 : -Infinity),
  );
  keys.KeyW = true;
  move.jump();
  advance(move, 55);
  verify(abs(p.y - 3.85) < 0.01, "raised landing");
  move = setupMotor((x, z) => -z * 0.8);
  keys.KeyW = true;
  advance(move, 60);
  verify(!scene.userData.airborne && p.y > 6 && -p.z < 7, "uphill");
  move = setupMotor();
  lake.position.y = 2;
  keys.KeyW = true;
  advance(move, 60);
  verify(-p.z < 6.2 && -p.z > 5.5 && p.y > 3.6, "water drag");
  move = setupMotor();
  solidTrunk([0, 2, -4, 1, 6, 1]);
  keys.KeyW = keys.ShiftLeft = true;
  advance(move, 40, 20);
  verify(p.z > -2.66 && p.z < -2.6, "sprint into a tree");
  keys.KeyW = false;
  p.set(15, 0, -15);
  advance(move, 1);
  verify(p.z === -15 && p.y === 2.25, "checkpoint reset");
  console.log(checks, "Eons character motion checks passed");
}
