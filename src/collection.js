import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
// Load once per session. Keep the gameplay graph independent of network latency.
const specimens = new Map();
function exhibit(parent, file, placements, fallback = null, solid = false) {
  if (isSoftware || typeof window === "undefined" || !placements.length) return;
  const owner = scene;
  const load =
    specimens.get(file) ||
    new GLTFLoader().loadAsync(new URL(file, sheetBase).href);
  specimens.set(file, load);
  load
    .then(({ scene: model }) => {
      if (owner !== scene) return;
      model.updateMatrixWorld(true);
      const bounds = new T.Box3().setFromObject(model),
        center = bounds.getCenter(V());
      const height = bounds.max.y - bounds.min.y;
      if (!Number.isFinite(height) || height <= 0) return;
      const base = new T.Matrix4().makeTranslation(
        -center.x,
        -bounds.min.y,
        -center.z,
      );
      const out = new T.Group();
      out.name = file;
      model.traverse((part) => {
        if (!part.isMesh) return;
        const mat = part.material;
        if (mat.map) mat.map.anisotropy = 4;
        const batch = new T.InstancedMesh(
          part.geometry,
          mat,
          placements.length,
        );
        const transform = new T.Object3D();
        placements.forEach(
          ([x, y, z, h, yaw = 0, roll = 0, pitch = 0], index) => {
            transform.position.set(x, y, z);
            transform.scale.setScalar(h / height);
            transform.rotation.set(pitch, yaw, roll);
            transform.updateMatrix();
            batch.setMatrixAt(
              index,
              transform.matrix.multiply(base).multiply(part.matrixWorld),
            );
          },
        );
        batch.receiveShadow = true;
        batch.castShadow =
          file !== "cliff.glb" && !mat.alphaTest && placements.length < 32;
        out.add(batch);
      });
      if (!out.children.length) return;
      parent.add(out);
      if (solid) solidModel(parent, out, placements);
      canvas.dispatchEvent(new CustomEvent("modelready", { detail: out.name }));
      if (fallback) fallback.visible = false;
    })
    .catch((error) => {
      specimens.delete(file);
      console.warn("Model unavailable", file.slice(0, 40), error.message);
    });
}
function woodlandFloor(parent, height, trail, coast = false) {
  if (isSoftware || typeof window === "undefined") return;
  const rand = seeded(coast ? 349 : 444),
    rocks = [],
    ferns = [],
    grass = [];
  for (const side of [-1, 1]) {
    for (let j = 0; j < 10; j++) {
      const z = 5 - j * 2.9 + rand(1.4),
        x = trail(z) + side * (2.7 + rand(3.6));
      const h = 0.39 + rand(0.87);
      rocks.push([x, height(x, z) - 0.28 * h, z, h, rand(tau)]);
      for (let k = 0; k < 5; k++) {
        const a = rand(tau),
          u = x + 1.13 * cos(a),
          v = z + 1.13 * sin(a);
        ferns.push([u, height(u, v) - 0.07, v, 0.4 + rand(0.54), a]);
      }
    }
    for (let j = 0; j < 105; j++) {
      const z = 5 - rand(26),
        x = trail(z) + side * ((coast ? 1.9 : 1.34) + rand(2.5));
      grass.push([x, height(x, z) - 0.04, z, 0.16 + rand(0.31), rand(tau)]);
    }
  }
  exhibit(parent, "fern.glb", ferns);
  exhibit(parent, "sedge.glb", grass);
  exhibit(parent, "mossrock.glb", rocks, null, true);
}
function clockQuay(city, height) {
  const kegs = [],
    pots = [];
  for (const side of [-1, 1]) {
    for (const z of [24, 16, 9]) {
      const x = side * (z === 24 ? 4.2 : 6.8);
      kegs.push([x, height(x, z) - 0.12, z, 1.27, z]);
      pots.push([
        x + 0.59 * side,
        height(x + 0.59 * side, z + 0.78) - 0.15,
        z + 0.78,
        0.92,
        z * 0.5,
      ]);
    }
    const x = side * 3.33 - 0.55;
    pots.push([x, height(x, 27.4) - 0.08, 27.4, 1.36, side]);
  }
  exhibit(city, "cask.glb", kegs, null, true);
  exhibit(city, "amphora.glb", pots, null, true);
}
function curators(archive) {
  const stone = [],
    brass = [],
    portraits = [];
  for (const side of [-1, 1]) {
    const x = side * 5.33,
      z = -4.39;
    solidTrunk([x, 1.56, z, 0.58, 3.12, 0.58], archive);
    portraits.push([x, 1.57, z, 1.56, -side * 0.58]);
    stone.push([x, 0.76, z, 0.49, 1.49, 0.49, 0x38515c]);
    for (let k = 0; k < 5; k++)
      brass.push([
        x,
        0.12 + k * 0.36,
        z,
        k % 4 ? 0.505 : 0.58,
        0.092,
        k % 4 ? 0.505 : 0.58,
        0xb47c43,
      ]);
  }
  finishSurface(
    batch(archive, new T.CylinderGeometry(1, 1, 1, 24), stone),
    "paving",
    2,
    1,
  );
  finishSurface(
    batch(archive, new T.CylinderGeometry(1, 1, 1, 32), brass),
    "bronze",
    2,
    1,
  );
  exhibit(archive, "statue.glb", portraits);
}

// Real geometry along the nearer skyline changes silhouette as the camera moves.
// The panorama supplies only distant summits. Preserve the gap around the clock.
function escarpment(coast, fallback = null) {
  if (isSoftware || typeof window === "undefined") return;
  const ledges = [],
    random = seeded(3467);
  for (let side of [-1, 1])
    for (let j = 0; j < 11; j++) {
      const a = side * (0.24 + 0.255 * j + random(0.09)),
        r = coast ? 320 + random(38) : 79 + random(13);
      const h =
        (coast ? 61 : 16) *
        (1 + 0.53 * random() + 0.37 * sin(a * 11)) *
        (0.63 + 0.37 * smooth(0.17, 0.82, abs(a)));
      ledges.push([
        sin(a) * r,
        -h * 0.22,
        -cos(a) * r,
        h,
        -a + 0.63 * (random() - 0.5),
        0.26 * (random() - 0.5),
      ]);
    }
  exhibit(scene, "cliff.glb", ledges, fallback, true);
}
