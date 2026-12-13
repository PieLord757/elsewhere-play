// World space convex hulls. The first two axes are the lid and base.
// Extra inclined planes let flyers clear the shoulder of a boulder.
const hullAxes = [V(0, 1, 0), V(0, -1, 0)];
for (let slope of [0, 1, -1]) {
  const count = slope ? 8 : 16;
  for (let i = 0; i < count; i++) {
    const a = (i * tau) / count;
    hullAxes.push(V(cos(a), slope, sin(a)).normalize());
  }
}
const solidCells = new Map(),
  cellAt = (x) => Math.floor(x / 12);
function addHull(x, z, planes, parent = scene) {
  const hull = { x, z, planes, parent };
  for (let i = cellAt(x - planes[10]); i <= cellAt(x + planes[2]); i++) {
    for (let j = cellAt(z - planes[14]); j <= cellAt(z + planes[6]); j++) {
      const key = i * 4096 + j;
      if (!solidCells.has(key)) solidCells.set(key, []);
      solidCells.get(key).push(hull);
    }
  }
}
function solidTrunk([x, y, z, w, h, d, , , , lean = 0], parent = scene) {
  const planes = new Float64Array(18).fill(max(w, d) + (abs(lean) * h) / 2);
  planes[0] = y + h / 2;
  planes[1] = h / 2 - y;
  addHull(x, z, planes, parent);
}
function solidRock(
  [x, y, z, w, h, d, , rx = 0, ry = 0, rz = 0],
  geometry = ball,
  parent = scene,
) {
  const mat = new T.Matrix4()
    .makeRotationFromEuler(new T.Euler(rx, ry, rz))
    .scale(V(w, h, d))
    .setPosition(0, y, 0);
  const planes = new Float64Array(hullAxes.length).fill(-Infinity);
  fitHull(planes, geometry.attributes.position, mat);
  addHull(x, z, planes, parent);
}
function fitHull(planes, vertices, mat) {
  const point = V();
  for (let i = 0; i < vertices.count; i++) {
    point.fromBufferAttribute(vertices, i).applyMatrix4(mat);
    for (let k = 0; k < planes.length; k++)
      planes[k] = max(planes[k], point.dot(hullAxes[k]));
  }
}
function solidModel(parent, out, placements) {
  const mat = new T.Matrix4();
  placements.forEach(([x, , z], i) => {
    const planes = new Float64Array(hullAxes.length).fill(-Infinity);
    for (const part of out.children) {
      part.getMatrixAt(i, mat);
      mat.elements[12] -= x;
      mat.elements[14] -= z;
      fitHull(planes, part.geometry.attributes.position, mat);
    }
    addHull(x, z, planes, parent);
  });
}
// Clip the whole move against each hull expanded by the player's cylinder.
// Return the first impact, or the shortest escape after a spawn inside a hull.
function solidHit(start, delta, radius, height) {
  let hit = null;
  const endX = start.x + delta.x,
    endZ = start.z + delta.z;
  for (
    let i = cellAt(min(start.x, endX) - radius);
    i <= cellAt(max(start.x, endX) + radius);
    i++
  ) {
    for (
      let j = cellAt(min(start.z, endZ) - radius);
      j <= cellAt(max(start.z, endZ) + radius);
      j++
    ) {
      const group = solidCells.get(i * 4096 + j);
      if (!group) continue;
      next: for (const { x, z, planes, parent } of group) {
        if (!parent.visible) continue;
        const scale = parent.scale.y;
        if (scale < 0.01) continue;
        let enter = -Infinity,
          leave = 1,
          face,
          nearest = -Infinity,
          escape;
        for (let k = 0; k < planes.length; k++) {
          const n = hullAxes[k],
            ny = n.y / scale;
          const gap =
            n.x * (start.x - x) +
            ny * start.y +
            n.z * (start.z - z) -
            planes[k] -
            radius * sqrt(max(0, 1 - n.y * n.y)) +
            min(0, ny * height);
          const speed = n.x * delta.x + ny * delta.y + n.z * delta.z;
          if (gap > 0 && gap + speed > 0) continue next;
          if (gap > nearest) {
            nearest = gap;
            escape = n;
          }
          if (speed < 0) {
            const time = -gap / speed;
            if (time > enter) {
              enter = time;
              face = n;
            }
          } else if (speed > 0) leave = min(leave, -gap / speed);
          if (enter > leave) continue next;
        }
        if (nearest < 0) {
          if (!hit || -nearest > hit.depth)
            hit = {
              time: 0,
              normal: escape,
              depth: -nearest * (escape.y ? scale : 1),
            };
        } else if (enter >= 0 && enter < leave && (!hit || enter < hit.time)) {
          hit = { time: enter, normal: face, depth: 0 };
        }
      }
    }
  }
  return hit;
}
function slideScenery(from, to, radius = 0.38, height = 1.8) {
  const delta = to.clone().sub(from);
  to.copy(from);
  for (let pass = 0; pass < 6; pass++) {
    const hit = solidHit(to, delta, radius, height);
    if (!hit) {
      to.add(delta);
      break;
    }
    const { normal, time, depth } = hit;
    to.addScaledVector(delta, time).addScaledVector(normal, depth + 0.002);
    delta.multiplyScalar(1 - time);
    // Ground movement must slide sideways instead of climbing steep faces.
    const horizontal = 1 - normal.y * normal.y;
    if (horizontal > 0.01 && delta.y * normal.y >= 0) {
      const inward = min(0, delta.dot(normal)) / horizontal;
      delta.x -= normal.x * inward;
      delta.z -= normal.z * inward;
    } else delta.addScaledVector(normal, -min(0, delta.dot(normal)));
  }
}
function shortenView(origin, target) {
  const delta = target.clone().sub(origin),
    hit = solidHit(origin, delta, 0.17, 0);
  if (hit) target.copy(origin).addScaledVector(delta, max(0, hit.time - 0.003));
}
function slideEye(before, eye, offset) {
  before.y -= offset;
  eye.y -= offset;
  slideScenery(before, eye, 0.36, offset + 0.08);
  eye.y += offset;
}
// Only the F guide plans detours. Search a limited patch of terrain, then
// reuse those turns until the destination moves or the player leaves the path.
function trailBearing(target, floor) {
  const angle = (v) => Math.atan2(p.x - v.x, p.z - v.z);
  const range = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
  const distance = range(p, target);
  if (distance < 4) return angle(target);
  const saved = scene.userData.detour;
  if (saved && range(saved.target, target) < 4) {
    while (saved.path.length && range(saved.path[0], p) < 2.2)
      saved.path.shift();
    if (saved.path.length && range(p, saved.path[0]) < 7)
      return angle(saved.path[0]);
  }
  scene.userData.detour = null;
  const direct = angle(target);
  const probe = V(-sin(direct), 0, -cos(direct)).multiplyScalar(
    min(distance, 7),
  );
  probe.y = floor(p.x + probe.x, p.z + probe.z) - p.y;
  if (!solidHit(p, probe, 0.58, 1.8)) return direct;
  const start = { point: p.clone(), i: 0, j: 0, cost: 0, score: distance };
  const open = [start],
    costs = new Map([[0, 0]]);
  let best = start;
  for (let count = 0; count < 280 && open.length; count++) {
    open.sort((a, b) => b.score - a.score);
    const node = open.pop();
    const remaining = range(node.point, target);
    if (remaining < range(best.point, target)) best = node;
    if (remaining < 3.5 || remaining < distance - 14) break;
    for (let di = -1; di <= 1; di++)
      for (let dj = -1; dj <= 1; dj++) {
        const i = node.i + di,
          j = node.j + dj,
          key = i * 1024 + j;
        const cost = node.cost + 3 * Math.hypot(di, dj);
        if (cost > 48 || cost >= (costs.get(key) ?? Infinity)) continue;
        const x = p.x + i * 3,
          z = p.z + j * 3;
        const point = V(x, floor(x, z), z);
        const delta = point.clone().sub(node.point);
        if (solidHit(node.point, delta, 0.54, 1.8)) continue;
        costs.set(key, cost);
        open.push({
          point,
          i,
          j,
          cost,
          score: cost + 1.2 * range(point, target),
          parent: node,
        });
      }
  }
  const path = [];
  while (best.parent) {
    path.unshift(best.point);
    best = best.parent;
  }
  scene.userData.detour = { target: target.clone(), path };
  return path.length ? angle(path[0]) : direct;
}
function clearMarker(point, floor) {
  if (!solidHit(point, V(), 1.2, 2)) return point;
  const lift = point.y - floor(point.x, point.z);
  for (let i = 1; i <= 128; i++) {
    const x = point.x + cos(i * 2.4) * sqrt(i) * 1.6,
      z = point.z + sin(i * 2.4) * sqrt(i) * 1.6;
    const test = V(x, floor(x, z) + lift, z);
    if (!solidHit(test, V(), 1.2, 2)) return test;
  }
  return point;
}
