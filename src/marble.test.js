// Input-only course driver. Read the current track and ball, then steer and jump.
// Never move the marble, advance the save or call the reward handler in a test.
function driveCourse() {
  const m = marble;
  if (!m) throw Error("Missing marble course");
  let total = 0;
  const title = $("h1").textContent;
  for (let i = 0; i < 4500 && marble; i++) {
    const j = m.checkpoint,
      b = m.bridges[j],
      a = m.anchors[j + 1],
      q = m.pos;
    const dz = q.z - b.cz,
      u = clamp(0.5 + dz / 11);
    const desiredX = m.anchors[j].x * u + a.x * (1 - u);
    const vx = (a.x - m.anchors[j].x) / 11;
    let desired = desiredX + vx * (b.kind === "ice" ? 2 : 0.65);
    joy[0] = clamp((desired - q.x) * 0.91, -1, 1);
    joy[1] = -1;
    if (m.small !== (b.kind === "low")) m.change();
    if (b.gap && dz < b.gap + 1.26 && dz > b.gap - 0.12 && m.grounded) m.jump();
    if (b.kind === "heat" && dz < 3.9 && dz > 2.6) {
      const phase = (m.t * 2.55 + j * 2) % (2 * PI);
      if (phase < 2.73 || phase > 3.1) joy = [0, 0];
    }
    if (m.fallen > 3) throw Error("Fell " + title + " " + j + " " + b.kind);
    elapsed += 1 / 30;
    time += 1 / 30;
    update(1 / 30);
    total++;
  }
  joy = [0, 0];
  if (marble)
    throw Error(
      "Stalled " + title + " " + m.checkpoint + " " + m.pos.toArray(),
    );
  console.log("Rolled", title, total, "frames", m.fallen, "falls");
}
