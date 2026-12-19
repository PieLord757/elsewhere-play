// Count foreground, recently active time only. No network calls or cross-device identifiers.
const localClock = (() => {
  const names = [
    "Story",
    "Sky story",
    "Expeditions",
    "Campaign",
    "Prologue",
    "First act",
    "Second act",
    "Boss encounters",
    "Floodline",
    "The Ninth Bell",
    "Five Trials",
    "Campaign journeys",
  ];
  const acts = [
    ["The Glass Orchard", "The Return Current"],
    ["The Gravity Choir", "The Glass Tide"],
    ["The Ember Migration", "Night Watch"],
    ["The Clockwork Republic", "Midnight Tram"],
    ["The Sea of Names", "The Last Sounding"],
  ];
  function chapter() {
    if (circuit) return 10;
    if (activeVoyage()) return 11;
    if (learning) return 4;
    if (!sagaActive()) return skyChapter ? 1 : expedition ? 2 : 0;
    if (bossRequested) return 7;
    if (floodRequested) return 8;
    if (bellRequested) return 9;
    if (!frontierRequested) return 3;
    let later;
    switch (mode) {
      case 0:
        later = book.kingdom?.orchard?.crossing;
        break;
      case 1:
        later = book.fleetSaga?.choir?.dive;
        break;
      case 2:
        later = book.migration?.phase === 6;
        break;
      case 3:
        later = book.watch?.stage === 4;
        break;
      case 4:
        later = ["sound", "echo", "race", "weather"].includes(
          book.letters?.stage,
        );
        break;
    }
    return later ? 6 : 5;
  }
  let pending = 0,
    slot = "",
    last = -Infinity;
  function key(i, section) {
    return "elsewhere.active.1." + i + "." + section;
  }
  function read(k) {
    try {
      return max(0, Number(localStorage.getItem(k)) || 0);
    } catch {
      return 0;
    }
  }
  function flush() {
    if (pending && slot) {
      try {
        localStorage.setItem(slot, String(read(slot) + pending));
      } catch {}
      pending = 0;
    }
  }
  function frame(now, inp, foreground) {
    const dt = now - last;
    last = now;
    let id = key(mode, chapter());
    if (slot !== id) {
      flush();
      slot = id;
      return;
    }
    if (!foreground || !inp || dt <= 0 || dt > 0.75) return;
    pending += dt;
    if (pending >= 10) flush();
  }
  if (typeof window !== "undefined") {
    window.addEventListener("pagehide", flush);
    window.addEventListener("blur", flush);
  }
  function report() {
    flush();
    const counts = names.map((_, j) => read(key(mode, j)));
    const total = counts.reduce((a, b) => a + b, 0);
    const human = (t) =>
      t >= 3600
        ? Math.floor(t / 3600) + " h " + Math.floor((t % 3600) / 60) + " min"
        : t >= 60
          ? Math.floor(t / 60) + " min"
          : Math.floor(t) + " s";
    return (
      "<h3>Active play on this device</h3><p>" +
      human(total) +
      " in " +
      namesForGame() +
      "</p>" +
      names
        .map((n, j) => {
          if (!counts[j] && j !== chapter()) return "";
          const title = j === 5 || j === 6 ? acts[mode][j - 5] : n;
          return "<div>" + title + "    " + human(counts[j]) + "</div>";
        })
        .join("") +
      "<p>Times include retries. Earlier chapter times stay in Campaign. The timer stops in menus, during films and after 15 seconds without input. Only this browser stores the times.</p>"
    );
  }
  function namesForGame() {
    return $("h1").textContent;
  }
  return { frame, flush, report };
})();
