// Count foreground, recently active time only. No network calls or cross-device identifiers.
const localClock = (() => {
  const names = ["Story", "Sky story", "Expeditions", "Campaign", "Prologue"];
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
    let id = key(
      mode,
      learning ? 4 : sagaActive() ? 3 : skyChapter ? 1 : expedition ? 2 : 0,
    );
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
    let total = counts.reduce((a, b) => a + b, 0);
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
        .map((n, j) => "<div>" + n + "    " + human(counts[j]) + "</div>")
        .join("") +
      "<p>Estimates include retries. The timer stops in menus, during films and after 15 seconds without input. Only this browser stores the times.</p>"
    );
  }
  function namesForGame() {
    return $("h1").textContent;
  }
  return { frame, flush, report };
})();
