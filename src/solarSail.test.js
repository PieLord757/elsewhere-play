// Run via the --fleetDepth suite in simulate.cjs.
{
  const command = (name) => {
    const el = tools().find((b) => !b.hidden && b.textContent === name);
    if (!el) throw Error("No tool " + name);
    el.onclick();
    tick();
  };
  const rain = () => book.fleetSaga.rain;
  function begin() {
    startSaga(1, true);
    command("The Last Reservoir");
    tick();
  }
  begin();
  extraKey("KeyB");
  extraKey("KeyQ");
  tick(0.4);
  if (!rain().charged || rain().catches !== 1)
    throw Error("First front missed");
  command("Return to port");
  command("Resume reservoir");
  if (!rain().charged || rain().guard) throw Error("Lost charge or double shield");
  extraKey("KeyG");
  tick(0.23);
  command("Return to port");
  if (rain().charged || !rain().burn || Math.hypot(...rain().vel) < 15)
    throw Error("No solar impulse");
  command("Resume reservoir");
  keys.KeyS = true;
  tick();
  keys.KeyS = false;
  if (rain().burn) throw Error("Brake failed to cut engine");

  begin();
  const before = book.fleetSaga.credits;
  command("Open sail");
  tick(0.4);
  keys.KeyW = true;
  for (let i = 0; i < 100 && btn.textContent !== "Link dome"; i++) tick(0.05);
  keys.KeyW = false;
  act();
  tick();
  if (rain().charged || rain().sold !== 1 || book.fleetSaga.credits !== before + 10)
    throw Error("Unpaid cell");
  command("Feed the cistern");
  extraKey("KeyB");
  tick(0.9);
  extraKey("KeyQ");
  tick(2.6);
  command("Return to port");
  if (rain().health !== 2 || rain().charged) throw Error("Missed sail was free");
  console.log("Solar catch, resume, burn, brake, trade and unshielded hit passed.");
}
