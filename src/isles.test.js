function driveCity() {
  const m = outing;
  if (!m) throw Error("No town");
  for (let i = 0; i < 1800 && !m.earned; i++) {
    const q = m.nearest;
    const dest = m.active
      ? m.docks[0]
          .clone()
          .add(
            m.docks[0]
              .clone()
              .sub(q.node.position)
              .setY(0)
              .normalize()
              .multiplyScalar(9),
          )
      : q.node.position;
    const d = dest.clone().sub(m.pos);
    if (!m.active && d.length() < 7) {
      if (!q.talked && m.giant) m.change();
      else if (!q.talked) m.use();
      else if (!m.giant) m.change();
      else m.use();
    }
    const v = d.clampLength(0, 1);
    joy = [v.x, v.z];
    elapsed += 1 / 30;
    time += 1 / 30;
    update(1 / 30);
  }
  if (!m.earned) throw Error("Town rescue stalled " + m.pos.toArray());
  joy = [0, 0];
  skip();
  m.leave(false);
}
