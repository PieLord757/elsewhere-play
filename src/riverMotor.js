// Eons stores camera height in p. Keep the bob out of that shared pose so
// proximity tests, scripted cameras and collision always see a steady body.
function riverMotor(ground, lake, support = () => -Infinity) {
  const eye = 2.25,
    gravity = 26,
    leap = 10.5;
  const reduced = globalThis.matchMedia?.("(prefers-reduced-motion: reduce)");
  const prior = V(),
    last = V(),
    velocity = V();
  let grounded = true,
    initialized = false,
    held = false;
  let buffer = 0,
    grace = 0,
    phase = 0,
    sway = 0,
    compression = 0;
  const surface = (x, z, feet) =>
    max(ground(x, z), lake.position.y - 0.54, support(x, z, feet));

  function move(dt) {
    // The ferry and dragon scenes own both pose and camera.
    if ((!bellRequested && !frontierRequested && book.kingdom?.serpent?.active) || book.seed?.lock) {
      initialized = false;
      buffer = 0;
      held = !!keys.KeyG;
      scene.userData.airborne = false;
      return;
    }
    if (keys.KeyG && !held) move.jump();
    held = !!keys.KeyG;
    // Story checkpoints and flood rescues move the player between frames.
    if (!initialized || last.distanceToSquared(p) > 4) {
      velocity.setScalar(0);
      p.y = surface(p.x, p.z, p.y - eye) + eye;
      if (initialized) buffer = 0;
      grounded = initialized = true;
      sway = compression = 0;
    }
    const wish = inputs();
    const pace = keys.ShiftLeft || keys.ShiftRight ? 14.8 : 8;
    const moving = wish.lengthSq() > 0.0001;
    // Bound each displacement below a quarter metre at full sprint. Integrate
    // gravity analytically so a jump reaches the same height on slow displays.
    const count = max(1, Math.ceil(dt * 72)),
      h = dt / count;
    for (let step = 0; step < count; step++) {
      prior.copy(p);
      const feet = prior.y - eye;
      const wet = smooth(0.04, 0.52, lake.position.y - feet);
      if (grounded) grace = 0.105;
      if (buffer > 0 && grace > 0) {
        velocity.y = leap;
        grounded = false;
        buffer = grace = 0;
      }
      buffer = max(0, buffer - h);
      grace = max(0, grace - h);

      // Slow broad uphill grades without treating the lip of a platform as a slope.
      const grade =
        grounded && moving && !wet
          ? max(0, ground(p.x + 0.4 * wish.x, p.z + 0.4 * wish.z) - feet) / 0.4
          : 0;
      const speed = (pace * (1 - 0.24 * wet)) / sqrt(1 + min(1, grade) ** 2);
      const rate = grounded ? (moving ? 17 : 26) : 5;
      const response = 1 - exp(-rate * h);
      velocity.x = mix(velocity.x, wish.x * speed, response);
      velocity.z = mix(velocity.z, wish.z * speed, response);
      p.x = clamp(p.x + velocity.x * h, -35, 35);
      p.z = clamp(p.z + velocity.z * h, -35, 35);
      const floor = surface(p.x, p.z, feet) + eye;
      if (grounded && floor >= prior.y - 0.38) {
        p.y = floor;
      } else {
        grounded = false;
        p.y += (velocity.y - (gravity * h) / 2) * h;
        velocity.y -= gravity * h;
        // A rising tide or uphill sprint can overtake an ascending jump.
        if (p.y <= floor) {
          compression = 0.062 * smooth(3, 11, -velocity.y);
          velocity.y = 0;
          grounded = true;
          p.y = floor;
        }
      }

      const desiredY = p.y;
      slideEye(prior, p, eye);
      // slideEye converts prior to foot level. Its horizontal coordinates
      // remain the start of this step. Cancel momentum into blocked surfaces.
      p.x = clamp(p.x, -35, 35);
      p.z = clamp(p.z, -35, 35);
      if (h > 0) {
        const dx = (p.x - prior.x) / h,
          dz = (p.z - prior.z) / h;
        if (dx * dx + dz * dz < velocity.x ** 2 + velocity.z ** 2) {
          velocity.x = dx;
          velocity.z = dz;
        }
      }
      if (p.y > desiredY + 0.001 && velocity.y <= 0) {
        grounded = true;
        velocity.y = 0;
      } else if (p.y < desiredY - 0.001 && velocity.y > 0) velocity.y = 0;
      const travel = Math.hypot(p.x - prior.x, p.z - prior.z);
      if (grounded) phase += travel * 2.5;
      sway = mix(
        sway,
        grounded && moving && travel > 0.001 ? 1 : 0,
        1 - exp(-12 * h),
      );
      compression *= exp(-14 * h);
    }
    last.copy(p);
    scene.userData.airborne = !grounded;
    look(p);
    if (!reduced?.matches)
      cam.position.y += sin(phase) * 0.023 * sway - compression;
  }
  move.jump = () => {
    buffer = 0.14;
  };
  return move;
}
