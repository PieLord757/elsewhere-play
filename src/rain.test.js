{
  startSaga(3, true);
  tools()
    .find((b) => b.textContent === "The Rainmaker Line")
    .onclick();
  tick();
  const rail = () => book.citySaga.railway;
  const status = () => $("#status").textContent;
  const verify = (ok, message) => {
    if (!ok)
      throw Error(message + " " + status() + " " + JSON.stringify(rail()));
  };
  let reload = false,
    clipped = false,
    repaired = false;
  for (let t = 0; t < 1200 && rail().stage === "drive"; t++) {
    const hint = $("#mission").textContent;
    const m = Number(status().match(/Signal (\d+)/)[1]);
    const speed = parseFloat($("#meter").textContent.slice(6));
    const shower = status().match(/Rain ([AD]) in/);
    if (shower) {
      extraKey("Key" + shower[1]);
      if (status().includes("C opens")) extraKey("KeyC");
    } else {
      if (hint.includes("right")) extraKey("KeyD");
      if (hint.includes("left")) extraKey("KeyA");
      if (status().includes("Close scoop") && (rail().water !== 3 || clipped))
        extraKey("KeyC");
    }
    if (hint.includes("Sound") && m <= 21) extraKey("KeyQ");
    if (btn.textContent === "Dock") {
      act();
      tick();
      break;
    }
    keys.KeyS =
      hint.startsWith("Brake") &&
      (hint.includes("Dock") ? m < 21 : m < 15) &&
      speed > 5;
    keys.KeyW = !keys.KeyS;
    tick(0.065);
    keys.KeyW = keys.KeyS = false;
    if (rail().water === 1 && !reload) {
      startSaga(3);
      verify(
        rail().water === 1 && !status().includes("Rain A"),
        "Paid shower repeated after loading",
      );
      reload = true;
    }
    if (rail().hits && !clipped) {
      verify(
        rail().water === 3 && $("#meter").textContent.includes("Hull 2"),
        "Open scoop must damage hull",
      );
      clipped = true;
      extraKey("KeyF");
      tick();
      verify(
        rail().water === 1 && $("#meter").textContent.includes("Hull 3"),
        "Repair cost",
      );
      repaired = true;
    }
  }
  verify(
    rail().stage === "yard" && reload && clipped && repaired,
    "Route incomplete",
  );
  verify(
    new Set(rail().showers).size === rail().showers.length,
    "Duplicated rain",
  );
  const reserve = rail().water;
  for (let n = 0; n < 1500 && rail().stage === "yard"; n++) {
    if (btn.textContent !== "Face target") {
      act();
      tick();
    } else {
      extraKey("KeyF");
      keys.KeyW = keys.ShiftLeft = true;
      tick(0.08);
      keys.KeyW = keys.ShiftLeft = false;
    }
  }
  const bonus = Math.floor(rail().water / 2);
  const cash = book.citySaga.coins;
  verify(
    rail().stage === "ballot" && bonus && reserve > rail().water,
    "Shield and surplus",
  );
  tools()
    .find((b) => b.textContent === "Share rain")
    .onclick();
  tick();
  verify(
    book.citySaga.coins === cash + 2 + bonus &&
      !rail().water &&
      !rail().showers.length,
    "Surplus settlement",
  );
  console.log(
    "Scoop, reload, impact, repair, shield and surplus passed",
    bonus,
    "coins",
  );
}
