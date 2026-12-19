const T = require("three"),
  assert = require("node:assert/strict");
const { creature, wildlife } = new Function(
  "T",
  require("./wildlife-source.cjs"),
)(T);
let maxMeshes = 0,
  maxFaces = 0;
for (let i = 1; i < wildlife.length; i++) {
  const model = creature(i);
  let meshes = 0,
    faces = 0;
  model.traverse((m) => {
    if (!m.isMesh) return;
    meshes++;
    faces += (m.geometry.index || m.geometry.attributes.position).count / 3;
    for (const attr of Object.values(m.geometry.attributes))
      assert.ok(attr.array.every(Number.isFinite), wildlife[i]);
  });
  maxMeshes = Math.max(maxMeshes, meshes);
  maxFaces = Math.max(maxFaces, faces);
  for (let t = 0; t < 24; t++) {
    model.tick(t / 12, t > 6);
    model.updateMatrixWorld(true);
    model.traverse((m) =>
      assert.ok(m.matrixWorld.elements.every(Number.isFinite), wildlife[i]),
    );
  }
  assert.ok(meshes > 0 && meshes <= 16, wildlife[i]);
  assert.ok(faces < 12500, wildlife[i]);
}
console.log(
  wildlife.length - 1,
  "wildlife rigs checked. Peak meshes",
  maxMeshes,
  "peak triangles",
  maxFaces,
);
