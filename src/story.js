// Story scenes run inside the current 3D world. Pause simulation during shots and journals.
let film = null,
  book = {},
  journal,
  extraKey,
  aim,
  modelKey;
const intros = [
  [
    "The water clock",
    "The last letter from the capital arrived wet. It was dated three thousand years from tomorrow.",
  ],
  [
    "A broken orbit",
    "Five colonies drift in silence. Their emergency transmitters are buried just over the horizon.",
  ],
  [
    "Borrowed breath",
    "My sister walked into the valley as a human. At dawn a fox came back wearing her ribbon.",
  ],
  [
    "The glassmaker",
    "Grandfather left me a box of winters and a note. “Never bring a naked star home.”",
  ],
  [
    "The bell keeper",
    "The bell tolls every twenty seconds. The dead repeat their last walk. Tonight, I need them to remember mine.",
  ],
];
function save() {
  try {
    localStorage.setItem(modelKey, JSON.stringify(book));
  } catch {}
}
function shot(title, line, focus = null, duration = 5.6, wide = 0) {
  setOptions(false);
  stopLook();
  film = {
    title,
    line,
    t: 0,
    duration,
    pos: cam.position.clone(),
    q: cam.quaternion.clone(),
    focus,
    wide,
  };
  if (mode === 2 && !expedition && title === intros[2][0] && !book.step) {
    const fox = tags.find((a) => a.enabled && a.el.textContent === "Fox");
    if (fox) {
      film.fox = fox.obj;
      film.duration = 7.8;
    }
  }
  $("#subtitle").textContent = line;
  $("#sceneName").textContent = title;
  document.body.classList.add("movie");
  note(7);
  note(19);
}
function skip() {
  if (!film) return;
  cam.position.copy(film.pos);
  cam.quaternion.copy(film.q);
  film = null;
  document.body.classList.remove("movie");
}
function direct(dt) {
  const f = film;
  f.t += dt;
  let k = clamp(f.t / f.duration),
    q = smooth(0, 1, k),
    side = 1 - q;
  if (f.fox) {
    const fox = f.fox,
      head = fox.position.clone().add(V(0, 1, 0));
    fox.tick(time, false);
    if (k < 0.32) {
      cam.position.copy(p).add(V(25 - 44 * k, 36 - 57 * k, 48 - 74 * k));
      cam.lookAt(p.clone().add(V(0, 3, -16)));
    } else {
      let dolly = smooth(0.59, 1, k);
      const eye = V(2.8, 1.63, -3.55)
        .applyAxisAngle(V(0, 1, 0), fox.rotation.y + (k - 0.41) * 0.9)
        .add(fox.position);
      cam.position.copy(eye).lerp(f.pos, dolly);
      cam.position.y += sin(dolly * PI) * 1.6;
      cam.lookAt(head);
      cam.quaternion.slerp(f.q, smooth(0.72, 1, k));
    }
    if (k === 1) skip();
    return;
  }
  let dir = V(0, 0, -1).applyQuaternion(f.q),
    center =
      f.focus || f.pos.clone().addScaledVector(dir, mode === 3 ? 10 : 16);
  let off = V(1, 0, 0)
    .applyQuaternion(f.q)
    .multiplyScalar((f.wide || 6) * side);
  cam.position
    .copy(f.pos)
    .add(off)
    .addScaledVector(cam.up, (f.wide || 5) * side * 0.71)
    .addScaledVector(dir, side * (mode === 3 ? 3 : 4));
  cam.lookAt(center);
  cam.quaternion.slerp(f.q, smooth(0.43, 1, k));
  if (k === 1) skip();
}
function headingTo(q) {
  let dx = q.x - p.x,
    dz = q.z - p.z,
    a = Math.atan2(dx, -dz) + yaw;
  return (
    ["↑", "↗", "→", "↘", "↓", "↙", "←", "↖"][
      ((Math.round((a * 4) / PI) % 8) + 8) % 8
    ] +
    " " +
    Math.round(Math.hypot(dx, dz)) +
    " m"
  );
}
function info(s) {
  $("#status").textContent = s;
}
function storyStart(i) {
  skip();
  $("#book").hidden = true;
  $("#status").textContent = "";
  $("#tools").replaceChildren();
  journal = extraKey = aim = null;
  modelKey = "elsewhere.story.2." + i;
  book = {};
  try {
    book = JSON.parse(localStorage.getItem(modelKey)) || {};
  } catch {}
  document.body.classList.remove("switching");
}
function tool(text, fn) {
  let a = document.createElement("button");
  a.textContent = text;
  a.onclick = fn;
  $("#tools").append(a);
  return a;
}
function showBook() {
  if (film) skip();
  setOptions(false);
  stopLook();
  $("#manual").hidden = false;
  $("#cameraSettings").hidden = isBoardView();
  let b = $("#book");
  b.hidden = !b.hidden;
  if (b.hidden) return;
  $("#replay").hidden = $("#fresh").hidden = !!expedition || skyChapter;
  b.scrollTop = 0;
  $("#entries").innerHTML =
    "<small>Elsewhere    " +
    names[mode] +
    "</small><h2>" +
    (skyChapter ? crossings[mode].name : intros[mode][0]) +
    "</h2><p>" +
    (skyChapter ? crossings[mode].start : intros[mode][1]) +
    "</p><hr>" +
    localClock.report() +
    (journal?.() || "") +
    "<hr><p>" +
    $("#mission").textContent +
    "</p>";
}
$("#journal").onclick = showBook;
$("#close").onclick = showBook;
$("#skip").onclick = skip;
$("#fresh").onclick = () => {
  if (
    confirm(
      "Start this story over? This clears its saved progress on this device.",
    )
  ) {
    book = {};
    save();
    start(mode);
  }
};

$("#replay").onclick = () => {
  $("#book").hidden = true;
  shot(...intros[mode]);
};
function intro() {
  if (!book.seen) {
    book.seen = true;
    save();
    shot(...intros[mode], null, 6.2, mode === 2 ? 14 : 0);
  }
}
function album(title, lines, done) {
  return (
    "<h3>" +
    title +
    "</h3>" +
    lines
      .map(
        (s, i) =>
          '<p style="opacity:' +
          (done(i) ? 1 : 0.62) +
          '">' +
          (done(i) ? "◆ " : "◇ ") +
          s +
          "</p>",
      )
      .join("")
  );
}
