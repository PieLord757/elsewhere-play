function startFeature(i, fresh = false) {
  featureRequested = true;
  expedition = 0;
  skyChapter = chambersMode = false;
  if (fresh) delete store[featureKey(i)];
  start(i);
  tick();
  if (modelKey !== featureKey(i)) throw Error("Chapter save collision");
}
for (let i = 0; i < 5; i++) {
  startFeature(i, true);
  book.branchTest = 1;
  save();
  $("#fork").onclick();
  book.branchTest = 2;
  save();
  for (const expected of [1, 2]) {
    $("#fork").onclick();
    tick();
    if (book.branchTest !== expected) throw Error("Lost alternate story " + i);
  }
  $("#feature").onclick();
  tick();
  if (featureActive() || book.branchTest)
    throw Error("Overwrote original " + i);
  $("#feature").onclick();
  tick();
  if (!featureActive() || book.branchTest !== 2)
    throw Error("Lost chapter " + i);
  delete store[alternateKey()];
}
console.log("5 independent alternate saves and original campaigns verified");
