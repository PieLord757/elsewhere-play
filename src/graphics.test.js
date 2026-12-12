{
  const assert = (ok, text) => {
    if (!ok) throw Error("Graphics: " + text);
  };
  let clock = 0;
  const run = (profile, fps, n, visible = true) => {
    for (let i = 0; i < n; i++) profile.sample((clock += 1 / fps), visible);
  };
  const gpu = adaptiveBudget();
  run(gpu, 60, 180);
  run(gpu, 5, 2);
  run(gpu, 60, 180);
  assert(gpu.level === 0, "brief stall reduced quality");
  run(gpu, 5, 60, false);
  assert(gpu.level === 0, "hidden tab");
  run(gpu, 5, 15);
  assert(gpu.level === 3, "low cadence fallback");
  run(gpu, 30, 180);
  assert(gpu.level === 3, "stable low budget");
  run(gpu, 60, 2200);
  assert(gpu.level === 0, "quality recovery");
  const cpu = adaptiveBudget(true);
  run(cpu, 60, 750);
  assert(cpu.level === 3, "software fallback");
  assert(
    drawingScale(3, 1470, 808, 2) < 0.55 && drawingScale(0, 1470, 808, 2) > 1.2,
    "render size",
  );
  start(0);
  tick();
  adjustCover();
  assert(leafTiles.length > 0, "vegetation missing");
  let tris = 0;
  scene.traverseVisible((o) => {
    if (o.isMesh)
      tris +=
        ((o.geometry.index?.count || o.geometry.attributes.position.count) /
          3) *
        (o.count || 1);
  });
  assert(tris < 750000, "opening geometry " + tris);
  slider.value = 666;
  tick(2);
  adjustCover();
  const full = leafTiles.filter((o) => o.mesh.visible).length;
  cam.position.set(800, 100, 800);
  adjustCover();
  assert(
    full > 0 && leafTiles.every((o) => !o.mesh.visible),
    "distance culling",
  );
  start(1);
  tick();
  assert(leafTiles.length === 0, "old scenery retained");
  console.log(
    "Graphics: adaptive frame budget, hidden tab, recovery, forest culling and cleanup passed",
  );
}
