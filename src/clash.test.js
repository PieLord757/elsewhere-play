// Test direct-entry flags, reentry from an active save, and focus duration.
{
  for (let i = 0; i < 5; i++) {
    startSaga(i, true);
    book.sentinel = "keep";
    save();
    for (let attempt = 0; attempt < 2; attempt++) {
      bossRequested = true;
      startSaga(i);
      tick(0.2);
      if (
        book.sentinel !== "keep" ||
        bossRequested ||
        directBoss ||
        !clash.live ||
        !clash.name ||
        !Number.isFinite(clash.life + clash.danger)
      )
        throw Error("Encounter launch " + i + " " + clash.name);
      showBook();
      if (!$("#entries").innerHTML.includes("Campaign record"))
        throw Error("Encounter log " + i);
    }
    console.log("Encounter save and reentry", i, clash.name);
  }
  for (const hz of [20, 30, 60, 144]) {
    resetClash();
    bossPulse("Test", 1, 0);
    keys.KeyZ = true;
    let gameTime = 0;
    for (let n = 0; n < hz * 5; n++) gameTime += focusStep(1 / hz);
    if (abs(gameTime - 3.05) > 0.00001 || !clash.empty)
      throw Error("Focus duration " + hz);
    keys.KeyZ = false;
    for (let n = 0; n < hz * 20; n++) focusStep(1 / hz);
    if (clash.reserve !== 3) throw Error("Focus recovery");
    resetClash();
    if (focusStep(0.05) !== 0.05) throw Error("Focus leaked");
  }
  console.log("Focus drains and recovers at four update rates");
}
