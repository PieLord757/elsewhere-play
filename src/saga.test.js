// Integration checks
{
  const confirmBefore = globalThis.confirm;
  try {
    globalThis.confirm = () => true;
    for (let i = 0; i < 5; i++) {
      const original = store[featureKey(i)];
      startSaga(i, true);
      const savedKey = modelKey;
      book.checkpoint = 1;
      save();
      showBook();
      if (!$("#entries").innerHTML.includes("Campaign record"))
        throw Error("Journal " + i);
      $("#bookmarkSave").onclick();
      book.checkpoint = 2;
      save();
      for (const value of [1, 2]) {
        swapBookmark(0);
        tick();
        if (book.checkpoint !== value) throw Error("Failed bookmark " + i);
      }
      rememberScene("Story", "Saved <memory>");
      startSaga(i);
      if (!sagaLog().includes("&lt;memory&gt;")) throw Error("Missing scene");
      $("#saga").onclick();
      tick();
      if (sagaActive() || modelKey !== featureKey(i) || book.checkpoint)
        throw Error("Campaign switch failed");
      $("#saga").onclick();
      tick();
      if (!sagaActive() || book.checkpoint !== 2) throw Error("Lost campaign");
      if (original !== undefined) store[featureKey(i)] = original;
      delete store[savedKey + ".bookmarks"];
    }
  } finally {
    globalThis.confirm = confirmBefore;
  }
  console.log(
    "Five campaign journals, timeline isolation, checkpoints and reversible swaps passed",
  );
}
