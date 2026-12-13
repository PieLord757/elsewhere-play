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
    if (featureActive() && !sagaActive()) recordEnding();
  } catch {}
}
function shot(title, line, focus = null, duration = 5.6, wide = 0) {
  setOptions(false);
  stopLook();
  if (sagaActive()) rememberScene(title, line);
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
  film.up = cam.up.clone();
  film.paused = false;
  film.lastBeat = -1;
  $("#hold").textContent = "Pause";
  $("#filmSound").textContent = sounding ? "Sound on" : "Sound off";
  $("#elapsed").style.transform = "scaleX(0)";
  document.body.classList.remove("switching");
  Object.keys(keys).forEach((k) => (keys[k] = false));
  joy = [0, 0];
  $("#subtitle").textContent = line;
  $("#sceneName").textContent = title;
  document.body.classList.add("movie");
  note(7);
  note(19);
}
function skip() {
  if (!film) return;
  cam.up.copy(film.up);
  if (film.stage) {
    const shared = new Set([
      cube,
      ball,
      round,
      rod,
      cone,
      ...Object.values(mats),
    ]);
    const resources = new Set();
    film.stage.set.traverse((a) => {
      if (a.isLight) a.shadow?.dispose();
      if (a.geometry) resources.add(a.geometry);
      if (a.material) resources.add(a.material);
      if (a.isInstancedMesh) a.dispose();
    });
    resources.forEach((a) => {
      if (!shared.has(a)) a.dispose();
    });
    book.seen = true;
    save();
  }
  cam.position.copy(film.pos);
  cam.quaternion.copy(film.q);
  film = null;
  document.body.classList.remove("movie");
}
function direct(dt) {
  const f = film;
  if (f.paused || document.hidden) return;
  f.t += dt;
  let k = clamp(f.t / f.duration),
    q = smooth(0, 1, k),
    side = 1 - q;
  $("#elapsed").style.transform = "scaleX(" + k + ")";
  if (f.secondLine) {
    const beat = Number(k >= 0.5);
    if (beat !== f.lastBeat) {
      f.lastBeat = beat;
      $("#subtitle").textContent = beat ? f.secondLine : f.line;
      if (beat) {
        note(12);
        note(19);
      }
    }
  }
  if (f.rail) {
    if (k < 0.5) {
      const [from, to, focus] = f.rail;
      cam.position.lerpVectors(from, to, k * 2);
      cam.up.set(0, 1, 0);
      cam.lookAt(focus);
      return;
    }
    cam.up.copy(f.up);
    k = (k - 0.5) * 2;
    side = 1 - smooth(0, 1, k);
  }
  if (f.stage) {
    // Open on the actual world before cutting to the memory. Rotate and
    // dolly in camera space so even a replay on a curved planet stays upright.
    f.establish = f.t < 2.85 && !expedition && !skyChapter && !outing;
    let n = 0;
    if (f.establish) {
      const cut = smooth(0, 3.5, f.t);
      cam.up.copy(f.up);
      cam.quaternion.copy(f.q);
      cam.position.copy(f.pos);
      cam.translateZ(-cut * 0.48);
      cam.rotateY((1 - cut) * 0.065);
      cam.rotateX((1 - cut) * 0.075);
    } else n = f.stage.frame(f.t);
    if (n !== f.lastBeat) {
      f.lastBeat = n;
      $("#subtitle").textContent = (onCoast() ? coastLines : prologues[mode])[
        n
      ];
      $("#sceneName").textContent = n === 0 ? intros[mode][0] : "";
      note([14, 22, 19][n]);
      note([21, 26, 31][n]);
    }
    if (k >= 1) skip();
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
    .addScaledVector(dir, side * (f.push ?? (mode === 3 ? 3 : 4)));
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
  if ($("#status").textContent !== s) $("#status").textContent = s;
}
function storyStart(i) {
  skip();
  document.body.classList.remove("conversation");
  $("#book").hidden = true;
  $("#status").textContent = "";
  $("#tools").replaceChildren();
  journal = extraKey = aim = null;
  modelKey = circuit ? courseKey(i) : learning
    ? lessonKey(i)
    : sagaActive()
      ? sagaKey(i)
      : featureActive()
        ? featureKey(i) + (encore ? ".preview" : "")
        : "elsewhere.story.2." +
          (i === 4 && !chambersMode && !skyChapter && !expedition
            ? "coast"
            : i);
  book = {};
  try {
    book = JSON.parse(localStorage.getItem(modelKey)) || {};
  } catch {}
  if (circuit && !book.featureIntro) beginCourse(i);
  if (featureActive() && encore && !Object.keys(book).length)
    book = secondAct(i);
  document.body.classList.remove("switching");
}
function tool(text, fn) {
  let a = document.createElement("button");
  a.textContent = text;
  a.onclick = fn;
  $("#tools").append(a);
  return a;
}
function bookTab(id) {
  $("#branches").hidden = id !== "log" || circuit || learning || !featureActive();
  if (!$("#branches").hidden) {
    showAlternate();
    showBookmarks();
  }
  $("#entries").hidden = id !== "log";
  $("#manual").hidden = id !== "input";
  $("#session").hidden = id !== "time";
  $("#replay").hidden = id !== "log";
  $("#fresh").hidden = id !== "log" || circuit || !!expedition || skyChapter;
  for (let tab of ["log", "input", "time"])
    $("#" + tab + "Tab").setAttribute?.("aria-pressed", String(id === tab));
  $("#book").scrollTop = 0;
}
for (let tab of ["log", "input", "time"])
  $("#" + tab + "Tab").onclick = () => bookTab(tab);
function showBook() {
  if (film) skip();
  setOptions(false);
  stopLook();
  const b = $("#book");
  b.hidden = !b.hidden;
  if (b.hidden) return;
  $("#cameraSettings").hidden = isBoardView();
  $("#tabs").hidden = false;
  bookTab("log");
  $("#session").innerHTML = localClock.report();
  const label = featureActive()
    ? chapterInfo(mode)[0]
    : skyChapter
      ? crossings[mode].name
      : expedition
        ? stories[mode][0]
        : onCoast()
          ? "The drowned coast"
          : intros[mode][0];
  const lead = featureActive()
    ? chapterInfo(mode)[1]
    : skyChapter
      ? crossings[mode].start
      : expedition
        ? stories[mode][1]
        : onCoast()
          ? "Ivo traded his place on the last ferry for mine. I came back for him."
          : intros[mode][1];
  $("#entries").innerHTML =
    "<small>" +
    names[mode] +
    "</small><h2>" +
    label +
    "</h2><p>" +
    lead +
    "</p><div id='objective'><small>Current task</small><p>" +
    $("#mission").textContent +
    "</p></div>" +
    (journal?.() || "") +
    (sagaActive() ? sagaLog() : featureActive() ? endingShelf() : "");
  if (mode === 3 && !expedition && !skyChapter && !outing && !featureActive())
    courseList();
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
    lessonRequested = learning;
    start(mode);
  }
};

const visitedStories = new Set();
function opening() {
  if (featureActive()) return featureIntro();
  if (film) skip();
  $("#book").hidden = true;
  const before = seed;
  shot(...intros[mode], null, 15.9);
  film.stage = prologueSet(mode);
  seed = before;
  direct(0);
}
function intro() {
  if (!visitedStories.has(mode) || !book.seen) {
    visitedStories.add(mode);
    opening();
  }
}
function pauseScene() {
  if (!film) return;
  film.paused = !film.paused;
  $("#hold").textContent = film.paused ? "Resume" : "Pause";
}
$("#hold").onclick = pauseScene;
$("#filmSound").onclick = () => {
  $("#sound").onclick();
  $("#filmSound").textContent = sounding ? "Sound on" : "Sound off";
};
$("#rewatch").onclick = () => {
  if (!film) return;
  film.t = 0;
  film.lastBeat = -1;
  film.paused = false;
  $("#hold").textContent = "Pause";
  direct(0);
};
$("#replay").onclick = $("#opening").onclick = opening;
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
