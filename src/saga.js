let sagaRequested = false;
function sagaActive() {
  return featureActive() && sagaRequested;
}
const sagaKey = (i) => "elsewhere.saga.1." + i;
const sagas = [
  [
    "The River Crown",
    "Eight provinces depend on one river. Build trade routes, weather disasters and choose an heir.",
  ],
  [
    "The Lantern Fleet",
    "The last cargo ship went dark. Ten ports are waiting for the first light of your engines.",
  ],
  [
    "The Wild Accord",
    "Nine territories are losing their herds. Borrow their eyes and discover what drove them out.",
  ],
  [
    "The Night Post",
    "Carry letters between glass cities, build their streets and decide who controls the only road home.",
  ],
  [
    "The Lantern Union",
    "Six island keepers heard Ivo calling from the dark. Rebuild their sanctuary and decide who can come home.",
  ],
];
function chapterInfo(i) {
  return (
    learning ? lessons : sagaActive() ? sagas : encore ? encoreLines : features
  )[i];
}
$("#saga").onclick = () => {
  const open = !sagaActive();
  skyChapter = chambersMode = encore = false;
  expedition = 0;
  featureRequested = true;
  sagaRequested = open;
  start(mode);
};
function rememberScene(title, line) {
  if (!title || !line || title === sagas[mode][0]) return;
  const entries = (book.memories ??= []);
  if (entries.some((a) => a[0] === title && a[1] === line)) return;
  entries.unshift([title, line]);
  if (entries.length > 100) entries.length = 100;
  save();
}
function sagaLog() {
  const entries = book.memories || [];
  const escapeText = (t) =>
    String(t)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  return (
    lessonNotes() +
    "<h3>Campaign record</h3>" +
    (entries.length
      ? entries
          .map(
            ([title, line]) =>
              "<details><summary>" +
              escapeText(title) +
              "</summary><p>" +
              escapeText(line) +
              "</p></details>",
          )
          .join("")
      : "<p>Your story scenes will appear here. Open Play time to see active minutes in this campaign.</p>")
  );
}

// Campaign bookmarks are independent of the live save and alternate timeline.
// Swapping keeps a way back if the player chose the wrong bookmark.
function campaignBookmarks() {
  try {
    const list = JSON.parse(localStorage.getItem(modelKey + ".bookmarks"));
    if (Array.isArray(list))
      return list
        .filter((e) => e?.book && typeof e.book === "object")
        .slice(0, 4);
  } catch {}
  return [];
}
function swapBookmark(index) {
  if (!sagaActive()) return;
  const list = campaignBookmarks();
  const selected = list[index];
  if (index >= 0 && !selected) return;
  if (
    !selected &&
    list.length === 4 &&
    !confirm("Replace the oldest bookmark? Both active timelines stay saved.")
  )
    return;
  if (
    selected &&
    !confirm(
      "Return to this checkpoint? Your current progress will take its place.",
    )
  )
    return;
  const current = {
    book,
    objective: $("#mission").textContent,
    at: new Date().toISOString(),
  };
  const key = modelKey + ".bookmarks";
  try {
    const before = JSON.stringify(list);
    if (selected) list.splice(index, 1);
    list.unshift(current);
    localStorage.setItem(key, JSON.stringify(list.slice(0, 4)));
    if (selected) {
      try {
        localStorage.setItem(modelKey, JSON.stringify(selected.book));
      } catch (error) {
        localStorage.setItem(key, before);
        throw error;
      }
      start(mode);
    } else showBookmarks();
  } catch {
    $("#bookmarkStatus").textContent =
      "Could not save. Check available browser storage.";
  }
}
function showBookmarks() {
  const target = $("#bookmarks");
  target.hidden = !sagaActive();
  if (target.hidden) return;
  const list = campaignBookmarks();
  $("#bookmarkStatus").textContent = list.length
    ? "Select a checkpoint to swap it with your current campaign."
    : "Save up to four checkpoints in this browser. Each one keeps your campaign decisions.";
  const rows = $("#bookmarkList");
  rows.replaceChildren();
  list.forEach((entry, i) => {
    const a = document.createElement("button");
    a.textContent =
      new Date(entry.at).toLocaleString(undefined, {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
      }) +
      "    " +
      entry.objective;
    a.onclick = () => swapBookmark(i);
    rows.append(a);
  });
}
$("#bookmarkSave").onclick = () => swapBookmark(-1);

// Opening shot is staged in the playable world. Cut back to the player's
// actual location for the second line so a replay also works after travelling.
function openSaga() {
  const words = [
    [
      "The ferrymen took forty people upriver. The king paid for forty empty boats to come back.",
      "I found the manifest under the crown. The first name was mine.",
    ],
    [
      "The first package was a class photograph. On the back, a child had drawn a map to Ember.",
      "The children are grown now. I still owe them their mail.",
    ],
    [
      "My sister taught me a trick. When the forest goes quiet, listen through somebody else’s ears.",
      "At Redleaf, even the wolves were holding their breath.",
    ],
    [
      "The first letter arrived folded around a single pink petal. It was addressed to a city inside a globe.",
      "Lio had already stamped it. He was waiting for someone small enough to deliver it.",
    ],
    [
      "I knew the tune coming from the windmill. Ivo used to hum it when he thought I was asleep.",
      "Six keepers heard him too. Each remembers a different verse.",
    ],
  ][mode];
  shot(
    sagas[mode][0],
    book.origin?.story || words[0],
    null,
    10,
    [1.4, 2.4, 1.3, 1.4, 2][mode],
  );
  film.secondLine = words[1];
  film.push = 0.45;
  const rail = [
    [
      [-14, 27, 24],
      [9, 19, 17],
      [0, 7, -10],
    ],
    [
      [-36, 32, 48],
      [-12, 18, 33],
      [0, 10, -15],
    ],
    [
      [-2.8, 3, 3.5],
      [2.6, 2.2, 3.2],
      [0, 1.7, -7],
    ],
    [
      [-5.8, 4.4, 0.6],
      [-0.6, 3.5, 1.2],
      [-3, 2.9, -4],
    ],
    [
      [-32, 62, 55],
      [13, 35, 72],
      [0, 19, -87],
    ],
  ][mode].map((x) => V(...x));
  if (mode === 2) {
    rail[0].y += p.y;
    rail[1].y += p.y;
    rail[2].y += p.y;
  }
  if (mode !== 3 || book.citySaga?.world === 0) film.rail = rail;
  direct(0);
}

// Encounter state is published by the active world each simulation tick.
// Audio and graphics consume it only on a rendered frame.
let bossRequested = false,
  directBoss = false;
const clash = { name: "", life: 1, danger: 0, beat: 0, next: 0, hit: 0 };
function bossPulse(name, remainingFraction, dangerFraction = 0) {
  const left = clamp(remainingFraction);
  clash.live = true;
  if (clash.name === name && left < clash.life - 0.001) clash.hit = 1;
  clash.name = name;
  clash.life = left;
  clash.danger = clamp(dangerFraction);
}
// Z slows the complete simulation, including player motion and invulnerability.
// Input sampling and camera rotation stay at display speed. Never refill in menus.
function focusStep(dt) {
  if (!clash.live) {
    clash.focus = false;
    return dt;
  }
  const wanted = !!keys.KeyZ || clash.touch;
  if (!wanted) clash.empty = false;
  clash.focus = !!(wanted && !clash.empty && clash.reserve > 0);
  if (clash.focus) {
    const used = min(dt, clash.reserve);
    clash.reserve -= used;
    if (clash.reserve <= 0) clash.empty = true;
    return dt - used * 0.65;
  }
  clash.reserve = min(3, clash.reserve + dt * 0.16);
  return dt;
}
const focusControl = $("#focusTime");
focusControl.onpointerdown = (e) => {
  e.preventDefault();
  focusControl.setPointerCapture(e.pointerId);
  clash.touch = true;
};
focusControl.onlostpointercapture =
  focusControl.onpointercancel =
  focusControl.onpointerup =
    () => {
      clash.touch = false;
    };
function resetClash() {
  clash.reserve = 3;
  clash.empty = clash.focus = clash.touch = false;
  clash.live = false;
  clash.name = "";
  clash.hit = clash.next = clash.beat = 0;
  $("#encounter").hidden = true;
}
function clashFrame(dt) {
  const panel = $("#encounter");
  panel.hidden =
    !clash.live ||
    !!film ||
    !$("#book").hidden ||
    !$("#options").hidden ||
    document.hidden ||
    document.body.classList.contains("switching");
  if (panel.hidden) {
    clash.touch = false;
    return;
  }
  $("#focusLine").style.transform = "scaleX(" + clash.reserve / 3 + ")";
  panel.classList.toggle("focus", clash.focus);
  const caption = clash.focus
    ? "Release to resume"
    : clash.empty
      ? "Release to recharge"
      : "Hold Z to focus";
  if (focusControl.textContent !== caption) focusControl.textContent = caption;
  const title = $("#enemy");
  if (title.textContent !== clash.name) title.textContent = clash.name;
  $("#remaining").style.transform = "scaleX(" + clash.life + ")";
  $("#threat").style.transform = "scaleX(" + clash.danger + ")";
  panel.classList.toggle("danger", clash.danger > 0.68);
  panel.classList.toggle("hit", clash.hit > 0.45);
  clash.hit = max(0, clash.hit - dt * 4);
  if (!sounding || !audio || audio.state !== "running") return;
  const now = audio.currentTime;
  if (now < clash.next) return;
  const step = clash.beat++ % 16;
  const accent = step % 4 === 0;
  const final = clash.life < 0.38;
  const tonic = [-9, -12, -7, -10, -5][mode];
  // Damped drums, a low ostinato and a warning on the upbeat.
  function voice(key, bend, level, duration, shape) {
    const osc = audio.createOscillator(),
      gain = audio.createGain(),
      hz = 110 * 2 ** (key / 12);
    osc.type = shape;
    osc.frequency.setValueAtTime(hz * bend, now);
    osc.frequency.exponentialRampToValueAtTime(hz, now + duration * 0.34);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(level, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain).connect(master);
    osc.start(now);
    osc.stop(now + duration);
  }
  if (accent || step === 6 || (final && step === 13))
    voice(tonic - 4, 2.6, 0.099, 0.41, "sine");
  if (step % 2 === 0)
    voice(
      tonic + [0, 7, 0, 3, 0, 10, 7, 5][step / 2],
      1.004,
      0.046,
      0.39,
      "triangle",
    );
  if (step === 0 || step === 8)
    voice(tonic + (step ? 15 : 19), 0.994, 0.035, 1.72, "sine");
  if (clash.danger > 0.6 && step % 2)
    voice(tonic + 31, 1.14, 0.029, 0.145, "triangle");
  clash.next =
    now +
    (clash.focus ? 105 : 60) /
      (2 *
        ([92, 115, 104, 112, 94][mode] + (final ? 18 : 0) + clash.danger * 10));
}

// A prologue can be revisited without rewinding either campaign timeline.
let learning = false,
  lessonRequested = false,
  pendingOrigin = null,
  activeCue = null;
const lessonKey = (i) => "elsewhere.lesson.1." + i;
const lessons = [
  [
    "The Last Ferry",
    "The river brought a passenger list to my doorstep. The ink was still wet.",
  ],
  [
    "First Light",
    "Dad promised one letter for every year away. Today the last one fell out of orbit.",
  ],
  [
    "The Hollow Bell",
    "A fox is ringing the chapel bell. Your sister taught it that sound meant run.",
  ],
  [
    "The Window in the Rain",
    "Lio found a letter in a puddle. From inside the envelope, a girl was knocking.",
  ],
  [
    "The Paper Fleet",
    "On the night my brother vanished, a little paper boat washed up at the pier.",
  ],
];
function mentor(speaker, line, instruction) {
  if (!learning) return;
  if (
    activeCue &&
    activeCue.speaker === speaker &&
    activeCue.line === line &&
    activeCue.instruction === instruction
  )
    return;
  activeCue = { speaker, line, instruction };
  const words = new Set(instruction.split(/[^a-zA-Z]+/));
  for (const button of $("#lessonPad").children) {
    button.classList.toggle("suggested", words.has(button.textContent));
  }
  const el = $("#mentorCue");
  el.hidden = false;
  for (const [field, value] of [
    ["#speaker", speaker],
    ["#speech", line],
    ["#practice", instruction],
  ]) {
    const node = $(field);
    if (node.textContent !== value) node.textContent = value;
  }
}
function enterLesson() {
  skyChapter = encore = chambersMode = bossRequested = false;
  expedition = 0;
  lessonRequested = featureRequested = sagaRequested = true;
  start(mode);
}
function leaveLesson() {
  if (!learning) return;
  save();
  lessonRequested = false;
  start(mode);
}
function finishLesson(title, story, choice) {
  if (!learning) return;
  book.lessonComplete = true;
  pendingOrigin = { title, story, choice };
  leaveLesson();
}
function lessonOpening() {
  shot(
    lessons[mode][0],
    priorOrigin(mode)
      ? "Replay the story to try another choice. Your first decision stays in the campaign."
      : lessons[mode][1],
    null,
    5.4,
    [2, 4, 1.3, 1.5, 2][mode],
  );
  film.push = 0.25;
  direct(0);
}
$("#lesson").onclick = enterLesson;
$("#bypass").onclick = leaveLesson;
function lessonSetup(i) {
  activeCue = null;
  learning = lessonRequested && sagaActive() && !bossRequested;
  lessonRequested = false;
  document.body.classList.toggle("learning", learning);
  teachingPad(i);
  $("#lesson").hidden = learning;
  $("#bypass").hidden = !learning;
  $("#mentorCue").hidden = true;
  $("#trips").hidden = learning;
}
function applyOrigin(i) {
  if (learning) {
    if (book.lessonComplete) book = {};
    return;
  }
  if (!pendingOrigin || !sagaActive()) return;
  const { title, story } = pendingOrigin;
  const repeat = !!book.origin;
  if (!repeat) book.origin = pendingOrigin;
  pendingOrigin = null;
  rememberScene(repeat ? "Another path    " + title : title, story);
  save();
}

// Keep the touch buttons stable during a hold. A change of lesson step can
// otherwise swallow the matching pointerup and leave thrust on.
const lessonPointers = new Map();
function releaseLessonInput() {
  for (const code of lessonPointers.values()) keys[code] = false;
  lessonPointers.clear();
}
function teachingPad(i) {
  releaseLessonInput();
  const row = $("#lessonPad");
  row.replaceChildren();
  if (!learning) return;
  const controls = [
    ["W", "Q"],
    ["A", "W", "D", "S"],
    ["A", "W", "D", "F", "C", "H"],
    ["W", "F", "Q"],
    ["W", "F", "Shift", "C"],
  ][i];
  for (const name of controls) {
    const code = name === "Shift" ? "ShiftLeft" : "Key" + name;
    const button = document.createElement("button");
    button.textContent = name;
    button.onpointerdown = (e) => {
      if (!learning || film || !$("#book").hidden || !$("#options").hidden)
        return;
      e.preventDefault();
      button.setPointerCapture(e.pointerId);
      lessonPointers.set(e.pointerId, code);
      keys[code] = true;
      extraKey?.(code);
    };
    button.onpointerup =
      button.onpointercancel =
      button.onlostpointercapture =
        (e) => {
          if (!lessonPointers.delete(e.pointerId)) return;
          if (!Array.from(lessonPointers.values()).includes(code))
            keys[code] = false;
        };
    row.append(button);
  }
}
function priorOrigin(i) {
  try {
    return JSON.parse(localStorage.getItem(sagaKey(i)))?.origin;
  } catch {
    return null;
  }
}
function lessonNotes() {
  const escape = (text) =>
    String(text)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  const origin = learning ? priorOrigin(mode) : book.origin;
  const saved = origin
    ? "<h3>What you changed</h3><p>" + escape(origin.story) + "</p>"
    : "";
  return (
    saved +
    (learning
      ? "<p>" +
        (origin
          ? "You can explore another outcome here. Your first decision stays in the campaign."
          : "Your first decision carries into this campaign. You can skip now and return later from the menu.") +
        "</p>"
      : "")
  );
}
