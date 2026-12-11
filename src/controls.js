if (typeof window !== "undefined") {
  for (let evt of ["keydown", "pointerdown", "wheel"])
    window.addEventListener(evt, () => (lastActivity = time), {
      passive: true,
    });
  window.addEventListener("pagehide", () => {
    if (expedition) storeRun();
  });
}
function start(i) {
  storyStart(i);
  document.body.classList.toggle("board", !!expedition && i !== 2);
  document.body.classList.toggle("helm", !!expedition && i === 1);
  if (scene) {
    let resources = new Set();
    scene.traverse((o) => {
      if (o.geometry) resources.add(o.geometry);
      if (o.material) resources.add(o.material);
      o.shadow?.dispose();
    });
    resources.forEach((x) => x.dispose());
  }
  mode = i;
  scene = new T.Scene();
  cam.up.set(0, 1, 0);
  cam.fov = fov();
  cam.updateProjectionMatrix();
  p = V();
  yaw = pitch = elapsed = 0;
  seed = 1101;
  tags = [];
  clickables = [];
  mats = {};
  $("#tags").replaceChildren();
  slider.hidden = true;
  action("", null);
  meter("");
  toastTime = 0;
  veil = 0.35;
  joy = [0, 0];
  document
    .querySelectorAll("nav button")
    .forEach((b, j) => b.classList.toggle("on", j === i));
  $("h1").textContent = names[i];
  $("#chapter").textContent = "Elsewhere   /   0" + (i + 1) + "   —   05";
  $("#keys").textContent = [
    "WASD to explore   ·   Drag to look   ·   Scroll to change time",
    "WASD to walk   ·   Drag to look   ·   Click to fall",
    "WASD move   ·   Drag to look   ·   Click wildlife   ·   Space ability   ·   J journal",
    "Drag to look   ·   Click a miniature to enter   ·   Backspace to return",
    "WASD to move   ·   Drag to look   ·   Space to rewind",
  ][i];
  launchStory(i);
  atmosphere();
  update(0);
  missionIntro();
  try {
    if (location.protocol === "file:")
      history.replaceState(
        null,
        "",
        "?variant=" + (i + 1) + (expedition ? "&route=" + expedition : ""),
      );
    else if (document.body.dataset.start)
      history.replaceState(
        null,
        "",
        "../" +
          ["eons", "falling-up", "soulshift", "worlds-within", "afterlife"][i] +
          "/" +
          (expedition ? "?route=" + expedition : ""),
      );
    else
      history.replaceState(
        null,
        "",
        "?variant=" + (i + 1) + (expedition ? "&route=" + expedition : ""),
      );
  } catch {}
}
names.forEach((name, i) => {
  let b = document.createElement("button");
  b.innerHTML = "<b>0" + (i + 1) + "</b>" + name;
  b.onclick = () => {
    expedition = 0;
    start(i);
  };
  $("nav").append(b);
});
$("#reset").onclick = () => start(mode);
onkeydown = (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (film) {
    if (["Escape", "Space", "Enter"].includes(e.code)) {
      e.preventDefault();
      skip();
    }
    return;
  }
  if (e.code === "KeyX") {
    openAtlas();
    return;
  }
  if (e.code === "KeyJ" || e.code === "Escape") {
    if (e.code === "KeyJ" || !$("#book").hidden) showBook();
    else document.body.classList.toggle("switching");
    return;
  }
  if (!$("#book").hidden) return;
  keys[e.code] = true;
  if (e.repeat) return;
  extraKey?.(e.code);
  if (e.code === "Space") {
    e.preventDefault();
    act?.();
  }
  if (e.key === "Backspace" && mode === 3) {
    e.preventDefault();
    act?.();
  }
  if (e.code === "KeyR") start(mode);
  if (/^[1-5]$/.test(e.key)) {
    expedition = 0;
    start(+e.key - 1);
  }
};
onkeyup = (e) => (keys[e.code] = false);
onblur = () => {
  Object.keys(keys).forEach((k) => (keys[k] = false));
  joy = [0, 0];
  drag = null;
};
canvas.onpointerdown = (e) => {
  if (film) return;
  canvas.setPointerCapture(e.pointerId);
  drag = [e.clientX, e.clientY, yaw, pitch];
};
canvas.onpointermove = (e) => {
  if (!drag) return;
  yaw = drag[2] - (e.clientX - drag[0]) * 0.005;
  pitch = clamp(drag[3] - (e.clientY - drag[1]) * 0.004, -1.42, 1.42);
};
canvas.onpointerup = (e) => {
  if (drag && Math.hypot(e.clientX - drag[0], e.clientY - drag[1]) < 6) pick(e);
  drag = null;
};
canvas.onpointercancel = () => (drag = null);
onwheel = (e) => {
  if (mode === 0 && !film && !expedition && $("#book").hidden)
    slider.value = clamp(+slider.value + e.deltaY * 0.7, 0, 1000);
};
let pad = $("#pad");
pad.onpointerdown = (e) => {
  pad.setPointerCapture(e.pointerId);
  pad.onpointermove(e);
};
pad.onpointermove = (e) => {
  if (e.buttons) {
    let b = pad.getBoundingClientRect();
    joy = [
      (e.clientX - b.x - b.width / 2) / 25,
      (e.clientY - b.y - b.height / 2) / 25,
    ];
  }
};
pad.onpointerup = pad.onpointercancel = () => (joy = [0, 0]);
function frame(now) {
  let dt = min(0.06, now * 0.001 - time);
  time = now * 0.001;
  wind.value = time;
  if (film) direct(dt);
  else if ($("#book").hidden) {
    elapsed += dt;
    update(dt);
  }
  sky.position.copy(cam.position);
  sky.material.uniforms.time.value = time;
  cam.updateMatrixWorld();
  let dir = cam.getWorldDirection(V());
  for (let a of tags) {
    let v = a.obj.getWorldPosition(V()),
      rel = v.clone().sub(cam.position),
      show =
        a.enabled &&
        a.obj.visible &&
        rel.dot(dir) > 0 &&
        rel.length() < a.range;
    v.y += a.dy;
    v.project(cam);
    a.el.hidden = !show || abs(v.x) > 0.99 || abs(v.y) > 0.92;
    if (!a.el.hidden) {
      a.el.style.left =
        clamp(50 + 50 * v.x, 5000 / innerWidth, 100 - 5000 / innerWidth) + "%";
      a.el.style.top = 50 - 50 * v.y + "%";
    }
  }
  toastTime -= dt;
  $("#toast").style.opacity = toastTime > 0 ? 1 : 0;
  veil = max(0, veil - dt * 1.6);
  $("#veil").style.opacity = veil;
  if (sounding && time > beat) {
    beat = time + 1.8;
    note([0, 7, 12, 16, 19, 24][Math.floor(r(0, 6))], 5);
  }
  drawScene();
  requestAnimationFrame(frame);
}
expedition = Number(new URLSearchParams(location.search).get("route"));
if (!Number.isInteger(expedition) || expedition < 1 || expedition > 144)
  expedition = 0;
start(
  clamp(
    parseInt(new URLSearchParams(location.search).get("variant")) ||
      Number(document.body.dataset.start) ||
      1,
    1,
    5,
  ) - 1,
);
requestAnimationFrame(frame);
