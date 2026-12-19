if (typeof window !== "undefined") {
  for (let evt of ["keydown", "pointerdown", "wheel"])
    window.addEventListener(evt, () => (lastActivity = time), {
      passive: true,
    });
  window.addEventListener("pagehide", () => {
    if (expedition) storeRun();
  });
}
// Enter through the existing campaign action. Respect a player in mid-delivery.
let voyageEntry;
function voyageTool(label, startQuest) {
  return (voyageEntry = tool(label, startQuest));
}
function activeVoyage() {
  if (
    !sagaActive() ||
    frontierRequested ||
    bossRequested ||
    learning ||
    bellRequested ||
    floodRequested
  )
    return false;
  return !![
    book.kingdom?.manifest,
    book.fleetSaga?.rain,
    book.antlers,
    book.citySaga?.railway,
    book.tides?.wind,
  ][mode]?.active;
}
function enterVoyage() {
  if (activeVoyage()) return;
  if (voyageEntry && !voyageEntry.hidden && !voyageEntry.disabled) {
    skip();
    voyageEntry.onclick();
  }
  if (!activeVoyage())
    tell(
      "Finish your current assignment or check your journal for completed stories.",
    );
}
let frontierRequested = false;
function requestFrontier(open) {
  if (film) skip();
  frontierRequested = open;
  bellRequested = floodRequested = bossRequested = lessonRequested = false;
  start(mode);
}
let settleUntil = 0,
  openingFilm = null;
function start(i) {
  if (
    !sagaActive() ||
    lessonRequested ||
    bossRequested ||
    bellRequested ||
    floodRequested
  )
    frontierRequested = false;
  if (!frontierRequested) circuit = false;
  $("#courseResult").hidden = true;
  $("#splitTime").textContent = "";
  voyageEntry = null;
  resetClash();
  if (i !== 0 || !sagaActive() || lessonRequested || bossRequested)
    bellRequested = false;
  if (
    i !== 0 ||
    !sagaActive() ||
    lessonRequested ||
    bossRequested ||
    bellRequested
  )
    floodRequested = false;
  $("#epochs").hidden = true;
  document.body.classList.toggle(
    "river",
    i === 0 && !expedition && !skyChapter,
  );
  lessonSetup(i);
  const duel = bossRequested && sagaActive();
  bossRequested = false;
  document.body.classList.remove("vista");
  if (outing) outing.leave(false, true);
  scenery.length = 0;
  leafTiles.length = 0;
  graphics.reset();
  settleUntil = time + 3;
  openingFilm = null;
  localClock.flush();
  lastActivity = -Infinity;
  canvas.style.cursor = "";
  stopLook();
  setShift(false);
  setOptions(false);
  zoom = zoomTarget = 1;
  pointer = null;
  document.body.classList.toggle("wild", i === 2 && !skyChapter);
  $("#hint").textContent = "";
  document.body.classList.remove("listening");
  $("#tuner").hidden = true;
  holdingRadio = false;
  skyMotion = flightState = null;
  if (expedition) skyChapter = false;
  $("#flight").textContent = skyChapter ? "Main story" : "Sky story";
  if (i !== 4) chambersMode = false;
  $("#shore").hidden = i !== 4 || !!expedition || skyChapter;
  $("#shore").textContent = chambersMode ? "Open coast" : "Echo chambers";
  if (skyChapter || chambersMode || expedition) featureRequested = false;
  if (!featureRequested) encore = sagaRequested = false;
  $("#saga").textContent = sagaActive() ? "Short story" : "Campaign";
  $("#feature").textContent = featureActive()
    ? "Original story"
    : features[i][0];
  storyStart(i);
  if (!circuit) applyOrigin(i);
  if (duel && i === 2) book.huntIndex ??= 0;
  document.body.classList.toggle("board", !!expedition && i !== 2);
  document.body.classList.toggle("helm", !!expedition && i === 1);
  if (scene) {
    let resources = new Set();
    scene.traverse((o) => {
      if (o.geometry) resources.add(o.geometry);
      if (o.material) resources.add(o.material);
      if (o.isInstancedMesh) o.dispose();
      o.shadow?.dispose();
    });
    resources.forEach((x) => x.dispose());
  }
  mode = i;
  scene = new T.Scene();
  solidCells.clear();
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
  $("#chapter").textContent = featureActive()
    ? chapterInfo(i)[0]
    : intros[i][0];
  $("#keys").textContent = [
    "WASD to explore    Drag to look    Q   Change era    Shift   Sprint    G   Jump",
    "WASD to walk    Drag to look    Click to fall",
    "WASD move    Drag to look    Click wildlife    Space ability",
    "WASD to move    Click a miniature to enter    Space talks or tows    Q changes size    Backspace returns",
    "WASD to move    Drag to look    Space to rewind",
  ][i];
  if (onCoast())
    $("#keys").textContent =
      "WASD   Move    Drag   Look    Space   Spread or fold wings    Shift   Surge    F   Face the next call    E   Interact";
  if (skyChapter) {
    journey = readAtlas(i);
    journey.runs ??= {};
    makeFlight(i);
  } else {
    directBoss = duel;
    launchStory(i);
    directBoss = false;
  }
  if (sagaActive() && !learning)
    $("#keys").textContent +=
      "    Z   Hold during a boss fight to slow time. Release to recharge.";
  if (sagaActive() && i === 2)
    $("#keys").textContent +=
      "    F   Face objective    C   Interact    E   Inhabit    H   Human form    Shift   Sprint";
  if (featureActive() && !sagaActive() && i === 2)
    $("#keys").textContent +=
      "    F   Face target    C   Release or interact    H   Human form    E   Inhabit    Shift   Sprint";
  if (featureActive() && !sagaActive() && i === 0)
    $("#keys").textContent += "    Space   Face next site or act nearby";

  $("#keys").textContent =
    $("#keys").textContent.replace(/ {3,}/g, "\n") +
    "\nV   Hide or restore the interface\nJ   Journal\nX   Expeditions";
  if (i === 2 && !skyChapter && !featureActive())
    $("#keys").textContent +=
      "\nE   Inhabit the highlighted animal\nWheel   Zoom\nH   Return to human form\nF   Face the trail\nShift   Sprint" +
      (expedition ? "\nC   Call herd" : "\nT   Lost towns\nB   Strike a shade");
  if (!isSoftware && !expedition && !skyChapter && mode === 0)
    $("#keys").textContent += "\nB   Compare bounced light in the Sun dynasty";
  if (circuit) installCourse();
  atmosphere();
  stageVista();
  update(0);
  if (skyChapter) {
    if (!flightState.leg || !visitedStories.has("sky" + i))
      shot(crossings[i].name, crossings[i].start, null, 8, 12);
    visitedStories.add("sky" + i);
  } else if (featureActive()) {
    if (!duel && !book.featureIntro) {
      if (!film) featureIntro();
      book.featureIntro = true;
      save();
    }
  } else missionIntro();
  const query = activeVoyage()
    ? "?chapter=voyage"
    : circuit
      ? "?chapter=circuit"
      : frontierRequested
        ? "?chapter=frontier"
        : floodRequested
          ? "?chapter=flood"
          : bellRequested
            ? "?chapter=bell"
            : learning
              ? "?chapter=learn"
              : duel
                ? "?chapter=boss"
                : sagaActive()
                  ? "?chapter=saga"
                  : featureActive()
                    ? encore
                      ? "?chapter=encore"
                      : "?chapter=feature"
                    : skyChapter
                      ? "?chapter=sky"
                      : onCoast()
                        ? ""
                        : mode === 4 && chambersMode && !expedition
                          ? "?chapter=chambers"
                          : expedition
                            ? "?route=" + expedition
                            : "";
  try {
    if (location.protocol === "file:")
      history.replaceState(
        null,
        "",
        "?variant=" + (i + 1) + query.replace("?", "&"),
      );
    else if (document.body.dataset.start)
      history.replaceState(
        null,
        "",
        "../" +
          ["eons", "falling-up", "soulshift", "worlds-within", "afterlife"][i] +
          "/" +
          query,
      );
    else
      history.replaceState(
        null,
        "",
        "?variant=" + (i + 1) + query.replace("?", "&"),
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
function restartCurrent() {
  lessonRequested = learning;
  start(mode);
}
$("#reset").onclick = restartCurrent;
onkeydown = (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (!$("#courseResult").hidden) {
    if (e.code === "Escape") $("#backStory").click();
    return;
  }
  if (film) {
    if (e.repeat) return;
    if (e.code === "Space") {
      e.preventDefault();
      pauseScene();
      return;
    }
    if (e.code === "KeyR") {
      $("#rewatch").onclick();
      return;
    }
    if (["Escape", "Enter"].includes(e.code)) {
      e.preventDefault();
      skip();
    }
    return;
  }
  if (
    e.code === "KeyV" &&
    !e.repeat &&
    !outing &&
    $("#book").hidden &&
    $("#options").hidden &&
    !document.body.classList.contains("conversation")
  ) {
    document.body.classList.toggle("vista");
    return;
  }
  if (["Escape", "KeyJ", "KeyX"].includes(e.code))
    document.body.classList.remove("vista");
  if (e.code === "Escape" && (locked || edgeLook)) {
    stopLook();
    return;
  }
  if (e.code === "Escape" && !$("#options").hidden) {
    setOptions(false);
    return;
  }
  if (e.repeat && ["KeyX", "KeyJ", "Escape", "Space"].includes(e.code)) {
    e.preventDefault();
    return;
  }
  if (
    e.code === "KeyX" &&
    !outing &&
    !document.body.classList.contains("listening")
  ) {
    openAtlas();
    return;
  }
  if (e.code === "KeyJ" || e.code === "Escape") {
    if (e.code === "KeyJ" || !$("#book").hidden) showBook();
    else if (document.body.classList.contains("switching"))
      document.body.classList.remove("switching");
    else setOptions(true);
    return;
  }
  if (!$("#book").hidden || !$("#options").hidden) return;
  if (document.body.classList.contains("conversation")) return;
  keys[e.code] = true;
  if (e.repeat) return;
  if (outing) {
    if (e.code === "Space") {
      e.preventDefault();
      outing.use();
    }
    if (e.code === "KeyQ") outing.change();
    if (e.code === "KeyR") outing.retry();
    if (e.key === "Backspace") {
      e.preventDefault();
      outing.leave(false);
    }
    return;
  }
  if (document.body.classList.contains("listening")) {
    if (e.code === "Space") {
      e.preventDefault();
      act?.();
    } else extraKey?.(e.code);
    return;
  }
  if (e.code === "KeyL") return freeLook();
  if (
    e.code === "KeyE" &&
    !isBoardView() &&
    !shifting &&
    !(
      mode === 0 &&
      sagaActive() &&
      book.kingdom?.manifest?.active &&
      !frontierRequested &&
      !floodRequested &&
      !bellRequested
    )
  ) {
    const hover = showTargets();
    (hover || selected)?.fn();
    return;
  }
  extraKey?.(e.code);
  if (e.code === "Space") {
    e.preventDefault();
    act?.();
  }
  if (e.key === "Backspace" && mode === 3 && !skyChapter) {
    e.preventDefault();
    act?.();
  }
  if (e.code === "KeyR") restartCurrent();
  if (/^[1-5]$/.test(e.key)) {
    expedition = 0;
    start(+e.key - 1);
  }
};
onkeyup = (e) => (keys[e.code] = false);
onblur = () => {
  releaseLessonInput();
  Object.keys(keys).forEach((k) => (keys[k] = false));
  joy = [0, 0];
  holdingRadio = false;
  drag = null;
  stopLook();
};
canvas.oncontextmenu = (e) => e.preventDefault();
canvas.onpointerdown = (e) => {
  if (
    outing ||
    film ||
    shifting ||
    document.body.classList.contains("conversation")
  )
    return;
  if (locked || edgeLook) {
    if (e.button === 0) chooseAt(e);
    else if (e.button === 2) stopLook();
    return;
  }
  canvas.setPointerCapture(e.pointerId);
  drag = { id: e.pointerId, x: e.clientX, y: e.clientY, moved: false };
};
canvas.onpointermove = (e) => {
  if (edgeLook) {
    edgeX = (e.clientX * 2) / innerWidth - 1;
    edgeY = (e.clientY * 2) / innerHeight - 1;
    return;
  }
  if (locked) {
    turn(e.movementX, e.movementY);
    return;
  }
  if (e.pointerType === "mouse") pointer = { x: e.clientX, y: e.clientY };
  if (!drag || drag.id !== e.pointerId) return;
  let dx = e.clientX - drag.x,
    dy = e.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx, dy) < 5) return;
  drag.moved = true;
  turn(dx, dy);
  drag.x = e.clientX;
  drag.y = e.clientY;
};
canvas.onpointerleave = () => {
  pointer = null;
  edgeX = edgeY = 0;
};
canvas.onpointerup = (e) => {
  if (locked || drag?.id !== e.pointerId) return;
  const click = !drag.moved && e.button === 0;
  drag = null;
  if (click) chooseAt(e);
};
canvas.onpointercancel = () => (drag = null);
onwheel = (e) => {
  if (outing || film || !$("#book").hidden || shifting) return;
  if (mode === 2 || skyChapter || onCoast())
    zoomTarget = clamp(
      zoomTarget * Math.exp(clamp(e.deltaY, -150, 150) * 0.0015),
      0.62,
      2.6,
    );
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
  localClock.frame(
    time,
    time - lastActivity < 15 ||
      Object.values(keys).some(Boolean) ||
      joy.some(Boolean),
    document.hasFocus() &&
      !document.hidden &&
      !film &&
      $("#courseResult").hidden &&
      $("#book").hidden &&
      $("#options").hidden &&
      !document.body.classList.contains("switching"),
  );
  if (film) {
    if (!film.stage) skyMotion?.(elapsed + film.t);
    direct(dt);
  } else if (
    $("#book").hidden &&
    $("#options").hidden &&
    !document.body.classList.contains("switching") &&
    !document.hidden
  ) {
    if (!outing) steer(dt);
    const step = focusStep(dt);
    elapsed += step;
    clash.live = false;
    update(step);
  }
  sky.position.copy(cam.position);
  sky.material.uniforms.time.value = time;
  cam.updateMatrixWorld();
  if (!film && !outing && $("#book").hidden) showTargets();
  toastTime -= dt;
  $("#toast").style.opacity = toastTime > 0 ? 1 : 0;
  veil = max(0, veil - dt * 1.6);
  $("#veil").style.opacity = veil;
  clashFrame(dt);
  if (!clash.live && sounding && !film && time > beat) {
    beat = time + 1.8;
    note([0, 7, 12, 16, 19, 24][Math.floor(r(0, 6))], 5);
  }
  if (openingFilm && film !== openingFilm) {
    openingFilm = null;
    settleUntil = max(settleUntil, time + 1);
  }
  if (
    graphics.sample(
      time,
      !detailMode &&
        !openingFilm &&
        time >= settleUntil &&
        !document.hidden &&
        $("#book").hidden &&
        $("#options").hidden,
    )
  ) {
    resize();
    shadowBudget();
  }
  scene.userData.panorama?.(time);
  updateAmbience(dt);
  drawScene();
  requestAnimationFrame(frame);
}

expedition = Number(new URLSearchParams(location.search).get("route"));
encore = new URLSearchParams(location.search).get("chapter") === "encore";
bossRequested = new URLSearchParams(location.search).get("chapter") === "boss";
lessonRequested =
  new URLSearchParams(location.search).get("chapter") === "learn";
bellRequested = new URLSearchParams(location.search).get("chapter") === "bell";
floodRequested =
  new URLSearchParams(location.search).get("chapter") === "flood";
circuit = new URLSearchParams(location.search).get("chapter") === "circuit";
frontierRequested =
  circuit || new URLSearchParams(location.search).get("chapter") === "frontier";
const voyageLink =
  new URLSearchParams(location.search).get("chapter") === "voyage";
sagaRequested =
  voyageLink ||
  frontierRequested ||
  floodRequested ||
  bellRequested ||
  lessonRequested ||
  bossRequested ||
  new URLSearchParams(location.search).get("chapter") === "saga";
featureRequested =
  sagaRequested ||
  encore ||
  new URLSearchParams(location.search).get("chapter") === "feature";
chambersMode =
  new URLSearchParams(location.search).get("chapter") === "chambers";
skyChapter =
  !expedition && new URLSearchParams(location.search).get("chapter") === "sky";
const landing = $("#landing");
const statusLine = landing.querySelector("span");
statusLine.textContent = "Building the world";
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
if (voyageLink) enterVoyage();
let preference = 0;
try {
  preference = Number(localStorage.getItem("elsewhere.graphics"));
} catch {}
if (isSoftware || preference === 1 || preference === 2)
  chooseDetail(preference);
else $("#quality").textContent = "Graphics auto";
if (isSoftware) $("#quality").disabled = true;

// Wait for assets together so the first camera sweep does not compile every
// placeholder material again when the environment arrives. Bound network waits.
statusLine.textContent = "Loading light and textures";
const waitForAssets = Promise.allSettled([
  ...skyProbes.values(),
  ...specimens.values(),
  ...openingTextures,
]);
let openingTimer;
Promise.race([
  waitForAssets,
  new Promise((resolve) => {
    openingTimer = setTimeout(resolve, 4500);
  }),
]).then(() => {
  clearTimeout(openingTimer);
  openingTextures.length = 0;
  statusLine.textContent = "Preparing the first view";
  requestAnimationFrame((now) => {
    time = now * 0.001;
    settleUntil = time + 3;
    openingFilm = film;
    frame(now);
    requestAnimationFrame(() => landing.dismiss());
  });
});
