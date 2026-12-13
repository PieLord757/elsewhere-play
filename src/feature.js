let featureRequested = false;
function featureActive() {
  return featureRequested && !skyChapter && !expedition && !chambersMode;
}
function featureKey(i) {
  return "elsewhere.special.1." + i;
}
const features = [
  [
    "The First Seed",
    "A seed fits in your palm. Its roots could change the fate of an entire city.",
  ],
  [
    "The Long Return",
    "I promised I’d bring them home. Each crossing costs us years.",
  ],
  [
    "The Glass Convoy",
    "Three children are trapped in the convoy. Find a way inside and lead them to safety.",
  ],
  [
    "The Escape Artist",
    "Grandfather said he saved these towns from a fire. Why did he lock every door from outside?",
  ],
  [
    "Seven Nights",
    "The last train leaves in seven nights. My brother is still out there.",
  ],
];
function featureIntro() {
  $("#book").hidden = true;
  if (learning) return lessonOpening();
  if (sagaActive()) return openSaga();
  if (encore) {
    shot(...encoreLines[mode], null, 6, 3);
    return;
  }
  const firstLines = [
    "They buried Nara with a watch that ran backwards.",
    "Mira was seven when I left. She made me promise to be home for her birthday.",
    "Three children sing inside a moving prison. One whistles my sister’s name.",
    "I heard tapping from the rain garden. Three taps. A pause. Three more.",
    "My brother gave me his ticket. I jumped off the ferry to bring him home.",
  ];
  const focus =
    mode === 2
      ? tags.find((t) => t.el.textContent === "Pip")?.obj.position.clone()
      : null;
  shot(features[mode][0], firstLines[mode], focus, 9, [3, 4, 9, 3, 5][mode]);
  film.secondLine = features[mode][1];
  direct(0);
}
$("#feature").onclick = () => {
  featureRequested = !featureActive();
  expedition = 0;
  skyChapter = chambersMode = false;
  start(mode);
};

// Each run gets one alternate timeline. Swap the two saves
// and keep the alternate across "New story" resets.
function alternateKey() {
  return modelKey + ".alternate";
}
function alternate() {
  try {
    return JSON.parse(localStorage.getItem(alternateKey()));
  } catch {
    return null;
  }
}
function showAlternate() {
  const other = alternate();
  $("#fork").textContent = other
    ? "Switch to other timeline"
    : "Branch from here";
  $("#branchLabel").textContent = other
    ? "Other timeline    " + other.objective
    : "Try a different choice. Keep both timelines in this browser.";
}
$("#fork").onclick = () => {
  if (!featureActive()) return;
  const other = alternate();
  try {
    localStorage.setItem(
      alternateKey(),
      JSON.stringify({ book, objective: $("#mission").textContent }),
    );
    if (other) {
      try {
        localStorage.setItem(modelKey, JSON.stringify(other.book));
      } catch (error) {
        localStorage.setItem(alternateKey(), JSON.stringify(other));
        throw error;
      }
      start(mode);
    } else {
      showAlternate();
      $("#branchLabel").textContent =
        "Progress copied. Switch timelines here to return to this point.";
    }
  } catch {
    $("#branchLabel").textContent =
      "Browser storage is full or unavailable. Your current game is still open.";
  }
};

// Keep discoveries after the player starts again or changes timelines.
const endings = [
  ["The last bell keeper", "A name on the prow", "A city under sail"],
  ["The empty chair", "Eight again"],
  ["Under oath", "A quiet heart"],
  ["Open sky", "The new keeper", "Two way passage"],
  ["Two tickets", "The lighthouse", "A single seat", "The night shift"],
];
[
  ["The orchard road", "A school of boats"],
  ["The listening house", "No more birthdays lost"],
  ["One voice", "A valley of voices"],
  ["Return the years", "Share the watch"],
  ["The recovered bell", "The beacon"],
].forEach((a, i) => endings[i].push(...a));
function records(i) {
  try {
    const found = JSON.parse(localStorage.getItem(featureKey(i) + ".endings"));
    if (Array.isArray(found))
      return endings[i].filter((name) => found.includes(name));
  } catch {}
  return [];
}
function recordEnding() {
  const outcome = [
    book.seed?.fate?.title,
    book.returnTrip?.fate &&
      (book.returnTrip.fate === "return" ? "The empty chair" : "Eight again"),
    book.convoy?.done &&
      (book.convoy.refuge === "wild" ? "A quiet heart" : "Under oath"),
    book.escape?.ending,
    {
      home: "Two tickets",
      stay: "The lighthouse",
      alone: "A single seat",
      relay: "The night shift",
    }[book.fate],
  ][mode];
  const next = [
    book.seed?.lock?.outcome,
    book.returnTrip?.school?.letter &&
      (book.returnTrip.school.letter.includes("recordings")
        ? "The listening house"
        : "No more birthdays lost"),
    { sister: "One voice", choir: "A valley of voices" }[
      book.convoy?.foundry?.choice
    ],
    { restore: "Return the years", keep: "Share the watch" }[
      book.escape?.watches?.[book.escape.ending]?.finish
    ],
    { bell: "The recovered bell", flame: "The beacon" }[book.dawn?.end],
  ][mode];
  if (!next && (encore || !outcome)) return;
  const all = records(mode);
  const fresh = [encore ? null : outcome, next].filter(
    (name) => endings[mode].includes(name) && !all.includes(name),
  );
  if (fresh.length)
    localStorage.setItem(
      featureKey(mode) + ".endings",
      JSON.stringify([...all, ...fresh]),
    );
}
function endingShelf() {
  const found = records(mode);
  const count = endings.filter((_, i) => records(i).length).length;
  return (
    "<h3>Endings found    " +
    found.length +
    " of " +
    endings[mode].length +
    "</h3>" +
    (found.length ? "<p>" + found.join("<br>") + "</p>" : "") +
    (count === 5
      ? "<h3>Lost property</h3><p>Five parcels arrived at the last station. A pear, a child’s photograph, a whistle, a glass hinge and a ticket punched twice.</p><p>Ivo knew the whistle. He blew three notes. Five platforms answered.</p>"
      : "<p>Finish one story in each world to read Ivo’s final note. You have finished " +
        count +
        " of 5.</p>")
  );
}

// A separate save lets people sample the new mechanics without replacing a campaign.
let encore = false;
const encoreLines = [
  [
    "The Last Lock",
    "Three lock keepers held the flood back. Take the boat and bring them home.",
  ],
  [
    "Night School",
    "Mira has a ship of her own. Show her the way through the gates.",
  ],
  [
    "The Stolen Choir",
    "The children are safe. Follow the keeper to the place where the valley hides its voices.",
  ],
  [
    "The Stolen Hours",
    "The last watch is still ticking. Bring its passengers back across the moving hands.",
  ],
  [
    "The Eighth Morning",
    "The train has gone. Three boats are adrift and the lighthouse has gone dark.",
  ],
];
function secondAct(i) {
  const story = [
    {
      seed: {
        seeds: [1, 2, 1, 2, 1, 2],
        plans: [1, 2, 1, 2, 3, 2],
        heard: [1, 2, 3],
        endings: [],
        rung: true,
        watch: true,
        fate: {
          title: "A city under sail",
          nara: true,
          total: 329,
          people: 329,
        },
        lock: { crew: [], passenger: -1, damage: 0, repairs: 0 },
      },
    },
    {
      returnTrip: {
        years: 20,
        steps: [0, 3, 3, 3, 3],
        crew: { 1: "alive", 2: "alive", 3: "alive", 4: "alive" },
        cells: 1,
        frozen: 0,
        heat: 0,
        letter: 2,
        fate: "return",
        destination: 0,
        final: "Mira is waiting on the landing field.",
      },
    },
    {
      convoy: {
        rescued: [0, 1, 2],
        phase: 0,
        alarms: 0,
        refuge: "court",
        done: true,
      },
    },
    {
      escape: {
        path: [0, 4],
        tide: 1,
        rescued: [0, 1],
        ice: 3,
        smith: true,
        star: true,
        ending: "Open sky",
        watchOpen: true,
      },
    },
    { tickets: { 0: 2, 1: 2 }, step: 0, fate: "relay" },
  ][i];
  return story;
}
