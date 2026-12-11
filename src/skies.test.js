// Fly both paths using the actual beacon, keyboard and ability handlers.
{
  let paths = 0;
  const stepFrame = () => {
    time += 1 / 30;
    elapsed += 1 / 30;
    update(1 / 30);
  };
  for (let i = 0; i < 5; i++) {
    skyChapter = true;
    expedition = 0;
    for (let branch = 0; branch <= 1; branch++) {
      start(i);
      skip();
      if (branch) act();
      skip();
      for (let n = 0; n < 5; n++) {
        if (n === 3) {
          start(i);
          skip();
          const choose = tools().find(
            (b) => b.textContent === crossings[i].choice[branch],
          );
          if (!choose || choose.hidden) throw Error("missing fork");
          choose.onclick();
        }
        const advance = flightState;
        act();
        for (let f = 0; f < 1500 && advance.leg === n; f++) {
          stepFrame();
          if (film) break;
          const status = $("#meter").textContent;
          if (btn.textContent === "Set the hour" && f % 5 === 0) act();
          if (
            btn.textContent === "Call the calf" &&
            $("#mission").textContent.startsWith("Call now")
          )
            act();
          if (btn.textContent === "Turn prism" && f % 5 === 0) {
            const parts = status.split(/\s+/);
            if (parts[1] === parts[3]) extraKey("KeyQ");
            else act();
          }
          if (btn.textContent === "Leave echo" && status !== "Echo waiting")
            act();
          if (btn.textContent === "Fly clear") act();
          if (status === "Echo awake" && btn.textContent === "Fly to beacon")
            act();
        }
        if (flightState.leg !== n + 1)
          throw Error(
            "flight stalled " +
              [
                i,
                n,
                branch,
                btn.textContent,
                $("#meter").textContent,
                $("#status").textContent,
              ],
          );
        skip();
      }
      if (!flightState.history.includes(branch))
        throw Error("ending not saved");
      paths++;
      if (branch === 1) {
        const entry = tools().find((a) => a.textContent === "Time trial");
        entry.onclick();
        keys.KeyW = true;
        keys.ShiftLeft = true;
        for (let j = 0; j < 2000 && !flightState.bestTime; j++) {
          if (j % 3 === 0) extraKey("KeyF");
          stepFrame();
        }
        keys.KeyW = keys.ShiftLeft = false;
        if (!flightState.bestTime || flightState.track.length < 8)
          throw Error("trial failed " + i);
        console.log("Trial", i, flightState.bestTime.toFixed(1));
        tools()
          .find((a) => a.textContent === "Leave trial")
          .onclick();
        stepFrame();
        if (
          !flightState.history.includes(0) ||
          !flightState.history.includes(1)
        )
          throw Error("lost flight choices");
      }
    }
  }
  skyChapter = false;
  console.log({ paths });
}
