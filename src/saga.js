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
  return (sagaActive() ? sagas : encore ? encoreLines : features)[i];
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
  shot(sagas[mode][0], words[0], null, 10, [1.4, 2.4, 1.3, 1.4, 2][mode]);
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
