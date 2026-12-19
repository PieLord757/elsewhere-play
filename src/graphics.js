// Keep rendering decisions local to this tab. Ignore brief stalls and hidden time.
function adaptiveBudget(software = false) {
  let level = software ? 3 : 0,
    last = null,
    seconds = 0,
    frames = 0,
    slow = 0,
    fast = 0,
    hold = 0;
  function reset() {
    last = null;
    seconds = frames = slow = fast = 0;
  }
  function select(next) {
    level = software ? 3 : next;
    hold = 0;
    reset();
  }
  function sample(now, visible) {
    if (!visible) {
      reset();
      return false;
    }
    const dt = last === null ? 0 : now - last;
    last = now;
    if (dt <= 0) return false;
    if (hold > 0) {
      hold -= dt;
      return false;
    }
    seconds += min(dt, 0.4);
    frames++;
    if (seconds < 0.8 || frames < 3) return false;
    const fps = frames / seconds;
    seconds = frames = 0;
    slow = fps < [48, 36, 28, 0][level] ? slow + 1 : 0;
    fast = fps > 54 ? fast + 1 : 0;
    if (slow >= 2) {
      level = fps < 12 ? 3 : level + 1;
    } else if (level > (software ? 3 : 0) && fast >= 6) {
      level--;
    } else return false;
    reset();
    hold = 1.5;
    return true;
  }
  return {
    get level() {
      return level;
    },
    select,
    sample,
    reset,
  };
}
function softwareRenderer(renderer) {
  const gl = renderer.getContext?.();
  const ext = gl?.getExtension("WEBGL_debug_renderer_info");
  return (
    !!ext &&
    /swiftshader|llvmpipe|software rasterizer|microsoft basic render/i.test(
      gl.getParameter(ext.UNMASKED_RENDERER_WEBGL),
    )
  );
}
function drawingScale(level, w, h, dpr) {
  return (
    min(dpr, 1.55, 1800 / w, Math.sqrt(2100000 / (w * h))) *
    [1, 0.81, 0.62, 0.36][level]
  );
}
function shadowBudget() {
  const size = [2048, 1024, 512, 0][graphics.level];
  renderer.shadowMap.enabled = size !== 0;
  if (sun.shadow.mapSize.x !== size) {
    sun.shadow.map?.dispose();
    sun.shadow.map = null;
    if (size) sun.shadow.mapSize.set(size, size);
  }
  sun.castShadow = !!size;
}
const leafTiles = [];
// Separate tiny decorative instances from structural vegetation. Group by cell
// so the camera can reject whole batches and keep nearby plants detailed.
function groundCover(parent, geometry, items, material, range) {
  if (isSoftware) return;
  const tiles = new Map();
  for (const item of items) {
    const k = Math.floor(item[0] / 16) + ":" + Math.floor(item[2] / 16);
    if (!tiles.has(k)) tiles.set(k, []);
    tiles.get(k).push(item);
  }
  for (const list of tiles.values()) {
    const mesh = batch(parent, geometry, list, false, material);
    mesh.computeBoundingSphere();
    leafTiles.push({ mesh, total: list.length, range });
  }
}
const foliageCenter = new T.Vector3();
const scenery = [];
function trackScenery(mesh, range) {
  if (mesh.isInstancedMesh) mesh.computeBoundingSphere();
  scenery.push({
    mesh,
    range,
    bounds: mesh.boundingSphere || mesh.geometry.boundingSphere,
  });
}
function adjustCover() {
  for (const { mesh, range, bounds } of scenery)
    mesh.visible =
      bounds.center.distanceTo(cam.position) < range + bounds.radius;

  const level = graphics.level;
  for (const { mesh, total, range } of leafTiles) {
    const parent = mesh.parent;
    if (!parent.visible || parent.scale.y < 0.2 || level === 3) {
      mesh.visible = false;
      continue;
    }
    parent.updateWorldMatrix(true, false);
    foliageCenter
      .copy(mesh.boundingSphere.center)
      .applyMatrix4(parent.matrixWorld);
    const d = max(
      0,
      foliageCenter.distanceTo(cam.position) - mesh.boundingSphere.radius,
    );
    const ratio = d / (range * [1, 0.76, 0.52][level]);
    mesh.visible = ratio < 1;
    if (mesh.visible)
      mesh.count = Math.ceil(
        total * (1 - smooth(0.2, 1, ratio)) * [1, 0.68, 0.32][level],
      );
  }
}
// Keep terrain normals continuous across patches. Only the index buffers differ.
// The large valley uses its full height grid even in software.
function splitLandscape(surface, res, stride) {
  const source = surface.geometry;
  const span = 16 * stride;
  const point = new T.Vector3();
  for (let i = 0; i < res; i += span)
    for (let j = 0; j < res; j += span) {
      const patch = new T.BufferGeometry(),
        box = new T.Box3(),
        indices = [];
      for (const [key, attribute] of Object.entries(source.attributes))
        patch.setAttribute(key, attribute);
      for (let y = i; y <= min(res, i + span); y += stride)
        for (let x = j; x <= min(res, j + span); x += stride) {
          const a = y * (res + 1) + x,
            b = a + stride * (res + 1);
          box.expandByPoint(
            point.fromBufferAttribute(source.attributes.position, a),
          );
          if (y < min(res, i + span) && x < min(res, j + span))
            indices.push(a, b, a + stride, b, b + stride, a + stride);
        }
      patch.setIndex(indices);
      patch.boundingSphere = box.getBoundingSphere(new T.Sphere());
      const part = new T.Mesh(patch, surface.material);
      scene.add(part);
      trackScenery(part, 2 / scene.fog.density);
    }
  scene.remove(surface);
}
