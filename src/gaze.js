// Accumulate deltas so fast mice and slower frame rates turn the same distance.
let edgeLook = false,
  edgeX = 0,
  edgeY = 0;
let pendingX = 0,
  pendingY = 0,
  zoom = 1,
  zoomTarget = 1,
  sensitivity = 100,
  locked = false,
  shifting = false,
  selected = null,
  pointer = null;
function isBoardView() {
  return !!expedition && mode !== 2;
}
function stopLook() {
  edgeLook = false;
  edgeX = edgeY = 0;
  pendingX = pendingY = 0;
  drag = null;
  if (document.pointerLockElement === canvas) document.exitPointerLock();
}
function setOptions(open) {
  $("#options").hidden = !open;
  $("#menu").setAttribute?.("aria-expanded", String(open));
  if (open) stopLook();
}
function useEdgeLook() {
  if (film || !$("#book").hidden || isBoardView()) return;
  edgeLook = true;
  pointer = null;
  edgeX = edgeY = 0;
  tell("Move the pointer from center to turn. Esc releases it.");
}
function freeLook() {
  if (isBoardView() || film || !$("#book").hidden || shifting) return;
  if (locked || edgeLook) return stopLook();
  if (!canvas.requestPointerLock) return useEdgeLook();
  try {
    canvas.requestPointerLock()?.catch(useEdgeLook);
  } catch {
    useEdgeLook();
  }
}
function setShift(value) {
  shifting = value;
  document.body.classList.toggle("shifting", value);
  pendingX = pendingY = 0;
  selected = null;
}
if (typeof window !== "undefined") {
  try {
    sensitivity = clamp(
      Number(localStorage.getItem("elsewhere.look")) || 100,
      25,
      200,
    );
  } catch {}
  const sensitivityInput = $("#sensitivity");
  sensitivityInput.value = sensitivity;
  sensitivityInput.oninput = () => {
    sensitivity = +sensitivityInput.value;
    try {
      localStorage.setItem("elsewhere.look", sensitivity);
    } catch {}
  };
  $("#menu").onclick = () => setOptions($("#options").hidden);
  $("#guide").onclick = () => {
    showBook();
    bookTab("input");
  };
  document.addEventListener("pointerlockchange", () => {
    edgeLook = false;
    locked = document.pointerLockElement === canvas;
    pointer = drag = null;
    pendingX = pendingY = 0;
    if (locked) tell("Press Esc to release the mouse");
  });
  document.addEventListener("pointerdown", (e) => {
    if (!e.target.closest("aside")) setOptions(false);
  });
}
function turn(dx, dy) {
  if (outing) return;
  if (
    shifting ||
    film ||
    document.body.classList.contains("listening") ||
    isBoardView()
  )
    return;
  pendingX -= dx * sensitivity * 0.000036;
  pendingY -= dy * sensitivity * 0.000032;
}
function steer(dt) {
  if (edgeLook) {
    const scale = (v) => Math.sign(v) * Math.pow(max(0, abs(v) - 0.1), 1.5);
    turn(scale(edgeX) * 820 * dt, scale(edgeY) * 510 * dt);
  }
  const k = 1 - exp(-32 * dt);
  yaw += pendingX * k;
  pitch = clamp(
    pitch + pendingY * k,
    mode === 2 ? -1.12 : -1.42,
    mode === 2 ? 1.1 : 1.42,
  );
  pendingX *= 1 - k;
  pendingY *= 1 - k;
  zoom = mix(zoom, zoomTarget, 1 - exp(-12 * dt));
}
function showTargets() {
  const wild = mode === 2 && !skyChapter,
    centerX = innerWidth / 2,
    centerY = innerHeight / 2;
  const sight = $("#sight");
  sight.hidden = isBoardView() || (!wild && !locked && !edgeLook);
  let best = Infinity,
    hover = null,
    nearest = Infinity;
  selected = null;
  let dir = cam.getWorldDirection(V());
  for (let a of tags) {
    if (!a.enabled || !a.obj.visible) {
      if (!a.el.hidden) a.el.hidden = true;
      continue;
    }
    if (
      document.body.classList.contains("listening") &&
      !a.el.classList.contains("bell")
    ) {
      a.el.hidden = true;
      continue;
    }
    const pos = a.obj.getWorldPosition(V()),
      rel = pos.clone().sub(cam.position);
    if (rel.dot(dir) <= 0 || rel.length() >= a.range) {
      a.el.hidden = true;
      continue;
    }
    const point = pos.clone();
    point.y +=
      wild && !a.el.classList.contains("bell")
        ? a.dy * 0.32
        : a.el.classList.contains("bell")
          ? 2
          : 0;
    point.project(cam);
    pos.y += a.dy;
    pos.project(cam);
    if (abs(pos.x) > 0.99 || abs(point.y) > 0.98) {
      a.el.hidden = true;
      continue;
    }
    const x = centerX * (1 + point.x),
      y = centerY * (1 - point.y),
      d = Math.hypot(x - centerX, y - centerY);
    const radius = wild ? clamp((1.75 * centerY) / rel.length(), 44, 92) : 36;
    if (d < radius && d < best) {
      selected = a;
      best = d;
    }
    if (pointer && !locked && !edgeLook && !drag) {
      const delta = Math.hypot(pointer.x - x, pointer.y - y);
      if (delta < radius && delta < nearest) {
        hover = a;
        nearest = delta;
      }
    }
    if (a.el.hidden) a.el.hidden = false;
    const inset = Math.min(
      centerX,
      Math.max(48, 12 + a.el.textContent.length * 3.8),
    );
    a.el.style.left =
      clamp(centerX * (1 + pos.x), inset, innerWidth - inset) + "px";
    a.el.style.top =
      clamp(
        a.el.classList.contains("bell")
          ? centerY * (1 - pos.y)
          : Math.min(centerY * (1 - pos.y), y - (wild ? 32 : 0)),
        18,
        innerHeight - 28,
      ) + "px";
  }
  sight.classList.toggle("ready", !!selected);
  if (wild) {
    for (let a of tags) {
      if (a.el.hidden) continue;
      const focus =
        a === (hover || selected) ||
        a.priority ||
        a.el.classList.contains("bell");
      a.el.classList.toggle("point", !focus);
      a.el.classList.toggle("focused", focus);
    }
    canvas.style.cursor = drag ? "grabbing" : hover ? "pointer" : "grab";
    const hint = matchMedia("(pointer:coarse)").matches
      ? "Drag to look. Tap an animal to switch."
      : hover || selected
        ? "E   " +
          ((hover || selected).el.classList.contains("bell")
            ? ""
            : "Inhabit ") +
          (hover || selected).el.textContent
        : edgeLook
          ? "Move from center to turn. Esc to exit"
          : locked
            ? "Aim at wildlife to switch"
            : "Drag to look. Press L for free look.";
    if ($("#hint").textContent !== hint) $("#hint").textContent = hint;
  }
  return hover;
}
function chooseAt(e) {
  if (outing) return;
  if (shifting || film || !$("#book").hidden) return;
  if (!locked && !edgeLook) pointer = { x: e.clientX, y: e.clientY };
  let hover = showTargets();
  if ((locked || edgeLook) && selected) return selected.fn();
  if (mode === 2 && hover) return hover.fn();
  pick(
    locked || edgeLook
      ? { clientX: innerWidth / 2, clientY: innerHeight / 2 }
      : e,
  );
}
