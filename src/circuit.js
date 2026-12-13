// The circuit has its own autosaves. Replay clears only that event's run.
// A result records game time, never time in a cutscene or menu.
let circuit = false;
const circuitTitles = [
  "The Return Current",
  "The Glass Tide",
  "Night Watch",
  "Midnight Tram",
  "The Last Sounding",
];
const courseGoals = [
  "Escort Mother through six crossings. Change her shield with Space. Collect the three verses and keep her shield intact for gold.",
  "Fly through twelve greenhouses. Brake inside the amber circle. Recover all twelve seed vaults without missing a gate for gold.",
  "Call three owlets home with Space. Sing when a raven dives. Bring the family home without falling for gold.",
  "Rescue four trams. Hook and reel with Space. Brake with Q. Keep every cable intact for gold.",
  "Echo three bell calls. Fly through four rings. Reach the calf on your first flight for gold.",
];
function beginCourse(i) {
  book.featureIntro = true;
  book.runTime = 0;
  if (i === 0)
    book.kingdom = {
      year: 0,
      province: 0,
      states: {},
      votes: [],
      history: [],
      best: 0,
      orchard: {
        records: Array.from({ length: 4 }, () => ({
          poses: [[0, 0, 0]],
          pulses: [],
        })),
        perks: ["power", "power", "power"],
        losses: 0,
      },
    };
  if (i === 1)
    book.fleetSaga = {
      credits: 0,
      choir: {
        crew: [0, 1, 2, 3, 4, 5],
        charge: 0,
        losses: 0,
        blocks: 0,
        dive: { gate: 0, pods: 0, breaks: 0, points: 0 },
      },
    };
  if (i === 2)
    book.migration = { phase: 6, index: 0, gift: "Grove", losses: 0 };
  if (i === 3)
    book.watch = {
      stage: 4,
      lit: [0, 1, 2, 3],
      rescued: [0, 1, 2, 3],
      cores: 3,
      crashes: 0,
    };
  if (i === 4)
    book.letters = {
      stage: "sound",
      answers: [true, false, false],
      anchor: [35, 68, 165],
      breaks: 0,
    };
}
function courseResult() {
  let s;
  switch (mode) {
    case 0:
      s = book.kingdom.orchard.crossing;
      return s?.home && [s.breaks, s.songs.length, 3];
    case 1:
      s = book.fleetSaga.choir.dive;
      return s.gate >= 12 && [s.breaks, s.pods, 12];
    case 2:
      s = book.redAshNight;
      return s?.done && [s.falls, 3, 3];
    case 3:
      s = book.watch.rail;
      return s?.docked.length === 4 && [s.breaks, 4, 4];
    case 4:
      s = book.letters.voyage;
      return s?.finished && [s.misses, 4, 4];
  }
}
const courseKey = (i) => "elsewhere.circuit.1." + i;
function bestCourse(i) {
  try {
    return JSON.parse(localStorage.getItem(courseKey(i) + ".best"));
  } catch {
    return null;
  }
}
function courseClock(seconds) {
  return (
    Math.floor(seconds / 60) +
    ":" +
    String(Math.floor(seconds % 60)).padStart(2, "0")
  );
}
// A split is a completed gameplay objective. Count the return flight after
// the third owl and the four ring crossings after the bells separately.
function circuitProgress() {
  switch (mode) {
    case 0:
      return book.kingdom.orchard.crossing?.gate || 0;
    case 1:
      return book.fleetSaga.choir.dive.gate;
    case 2:
      return book.redAshNight?.done ? 4 : book.redAshNight?.route.length || 0;
    case 3:
      return book.watch.rail?.docked.length || 0;
    case 4: {
      const v = book.letters.voyage;
      return v?.finished
        ? 7
        : v?.chords.length === 3
          ? 3 + (v.pace || 0)
          : v?.chords.length || 0;
    }
  }
}
function installCourse() {
  const result = $("#courseResult");
  const current = mode;
  const previous = bestCourse(current);
  const splits = (book.splits ??= []);
  const count = [6, 12, 4, 4, 7][current];
  const stamp = $("#splitTime");
  function checkSplit() {
    const n = circuitProgress();
    if (n <= splits.length) return;
    splits[n - 1] = book.runTime;
    save();
    const baseline = previous?.splits?.[n - 1];
    const delta = baseline == null ? null : book.runTime - baseline;
    stamp.textContent =
      n +
      " of " +
      count +
      "    " +
      courseClock(book.runTime) +
      (delta == null
        ? ""
        : "    " +
          Math.abs(delta).toFixed(1) +
          " s " +
          (delta <= 0 ? "ahead" : "behind"));
    stamp.style.color =
      delta == null ? "#fff5d4" : delta <= 0 ? "#99ffce" : "#ffb993";
  }

  const replay = () => {
    try {
      localStorage.setItem(courseKey(current), "{}");
    } catch {}
    start(current);
  };
  const leave = () => requestFrontier(false);
  $("#runAgain").onclick = replay;
  $("#backStory").onclick = leave;
  const next = (current + 1) % 5;
  $("#nextCourse").textContent = "Play " + circuitTitles[next];
  $("#nextCourse").onclick = () => start(next);
  const original = update;
  const log = journal;
  journal = () =>
    "<h3>Five Trials</h3><p>" +
    courseGoals[current] +
    "</p>" +
    circuitTitles
      .map((title, i) => {
        const b = bestCourse(i);
        return (
          "<p>" +
          title +
          "    " +
          (b
            ? ["", "Bronze", "Silver", "Gold"][b.medal] +
              "    " +
              courseClock(b.seconds)
            : "Open") +
          "</p>"
        );
      })
      .join("") +
    "<p>Trial saves are separate from your campaign. The clock pauses during films and menus.</p>" +
    (log?.() || "");
  function finish([losses, items, total]) {
    const medal =
      losses === 0 && items === total
        ? 3
        : losses <= 2 && items >= total / 2
          ? 2
          : 1;
    const seconds = book.runTime;
    const old = bestCourse(current);
    const best =
      !old ||
      medal > old.medal ||
      (medal === old.medal && seconds < old.seconds);
    if (best)
      try {
        localStorage.setItem(
          courseKey(current) + ".best",
          JSON.stringify({ medal, seconds, splits }),
        );
      } catch {}
    save();
    stopLook();
    $("#courseTitle").textContent = circuitTitles[current];
    $("#courseMedal").textContent =
      ["", "Bronze", "Silver", "Gold"][medal] + "    " + courseClock(seconds);
    $("#courseDetail").textContent =
      items +
      " of " +
      total +
      " " +
      ["verses", "seed vaults", "owlets", "trams", "rings"][current] +
      "    " +
      losses +
      " " +
      [
        "shield breaks",
        "missed gates",
        "falls",
        "broken cables",
        "lost flights",
      ][current];
    $("#courseHint").textContent =
      medal === 3
        ? "Gold earned in " +
          circuitTitles.filter((_, i) => bestCourse(i)?.medal === 3).length +
          " of 5 trials."
        : courseGoals[current];
    const displayBest = best ? { medal, seconds } : old;
    $("#courseBest").textContent =
      (best ? "Personal best" : "Best so far") +
      "    " +
      ["", "Bronze", "Silver", "Gold"][displayBest.medal] +
      "    " +
      courseClock(displayBest.seconds);
    result.hidden = false;
    stamp.textContent = "";
    $("#nextCourse").focus?.();
  }
  update = (dt) => {
    if (!result.hidden) return;
    const before = courseResult();
    if (before) {
      checkSplit();
      return finish(before);
    }
    book.runTime += dt;
    original(dt);
    if (mode !== current || !circuit || update !== wrapped) return;
    checkSplit();
    const outcome = courseResult();
    if (outcome && !film) finish(outcome);
  };
  const wrapped = update;
  if (!courseResult() && !film)
    shot(circuitTitles[current], courseGoals[current], null, 8, 7);
}
