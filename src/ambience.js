// The ambient mix shares the opt-in audio graph with the score. No sample
// downloads. Keep the environmental noise independent of the world seed.
let soundscape = null;
function stopAmbience() {
  soundscape?.stop();
  soundscape = null;
}
if (typeof document !== "undefined")
  document.addEventListener?.("visibilitychange", () => {
    if (document.hidden) stopAmbience();
  });
function updateAmbience(dt) {
  if (!sounding || !audio || !master || document.hidden) {
    if (soundscape) stopAmbience();
    return;
  }
  if (!soundscape) soundscape = createAmbience();
  soundscape.tick(dt);
}
function createAmbience() {
  const bus = audio.createGain();
  bus.gain.value = 0;
  bus.connect(master);
  const noise = audio.createBuffer(1, audio.sampleRate * 3, audio.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  function channel() {
    const gain = audio.createGain();
    const pan = audio.createStereoPanner?.();
    gain.gain.value = 0;
    if (pan) gain.connect(pan).connect(bus);
    else gain.connect(bus);
    return { gain, pan };
  }
  function filtered(gain, hz, offset) {
    const source = audio.createBufferSource(),
      filter = audio.createBiquadFilter();
    source.buffer = noise;
    source.loop = true;
    filter.type = "lowpass";
    filter.Q.value = -1;
    filter.frequency.value = hz;
    source.connect(filter).connect(gain);
    source.start(0, offset);
    return { source, filter };
  }
  function layer(offset) {
    const { gain, pan } = channel();
    const { source, filter } = filtered(gain, 180, offset);
    return {
      stop: () => source.stop(),
      mix(level, hz, side) {
        const t = audio.currentTime;
        gain.gain.setTargetAtTime(level, t, 0.18);
        filter.frequency.setTargetAtTime(hz, t, 0.22);
        pan?.pan.setTargetAtTime(clamp(side, -1, 1), t, 0.1);
      },
    };
  }
  const air = layer(0),
    detail = layer(1.47);
  // Short pitched resonances and filtered transients share an envelope.
  function voice(startHz, endHz, peak, length, side, delay = 0, noisy = false) {
    if (peak < 0.001) return;
    const { gain, pan } = channel();
    const t = audio.currentTime + delay,
      attack = min(length * 0.12, 0.025);
    let source, pitch;
    if (noisy) {
      const hit = filtered(gain, startHz, Math.random() * 2);
      source = hit.source;
      pitch = hit.filter.frequency;
    } else {
      source = audio.createOscillator();
      pitch = source.frequency;
      source.connect(gain);
      source.start(t);
    }
    if (pan) pan.pan.value = clamp(side, -1, 1);
    pitch.setValueAtTime(startHz, t);
    pitch.exponentialRampToValueAtTime(endHz, t + length * 0.8);
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(peak, t + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + length);
    source.stop(t + length + 0.015);
  }
  const right = V(),
    at = V(),
    previous = V();
  let lastScene,
    lastOuting,
    stride = 0,
    foot = 1,
    due = 0,
    lastTick = 0,
    nextEvent = 0,
    beatSide = 1;
  let age = 1,
    wheelPhase = 0,
    signal;
  function tick(dt) {
    const now = audio.currentTime;
    if (lastScene !== scene || lastOuting !== outing) {
      lastScene = scene;
      lastOuting = outing;
      previous.copy(p);
      stride = 0;
      age = +slider.value * 0.003;
      due = 0;
      lastTick = now;
      nextEvent = now + 0.6;
      wheelPhase = 0;
      signal = mode === 1 && tags.find((q) => q.el.textContent === "Tune")?.obj;
    }
    const distance = previous.distanceTo(p);
    previous.copy(p);
    const grounded =
      !scene.userData.airborne &&
      !skyChapter &&
      !outing &&
      !film &&
      !expedition;
    if (
      grounded &&
      distance < dt * 65 &&
      distance > 0.001 &&
      inputs().lengthSq() > 0.01
    )
      stride += distance;
    else if (!grounded || distance < 0.001) stride = 0;
    if (now < due) return;
    const lite = graphics.level >= 2;
    due = now + (lite ? 0.105 : 0.065);
    const delta = min(now - lastTick, 0.25);
    lastTick = now;
    const paused = !$("#book").hidden || !$("#options").hidden;
    bus.gain.setTargetAtTime(paused ? 0.12 : film ? 0.42 : 0.84, now, 0.16);
    right.set(1, 0, 0).applyQuaternion(cam.quaternion);
    const pan = (x, z, y = p.y) => {
      at.set(x, y, z).sub(p);
      return at.dot(right) / max(1, at.length());
    };
    const t = now,
      gust = 0.64 + 0.19 * sin(t * 0.63) + 0.17 * cos(t * 1.34);
    let wind = 0.14,
      cut = 235,
      wash = 0,
      brightness = 1200,
      side = 0,
      floor = "stone";
    const event = now >= nextEvent && !paused && !film;
    if (event) nextEvent = now + 3 + Math.random() * 4;
    if (skyChapter || scene.userData.airborne) {
      wind = 0.25;
      cut = 550 + 300 * gust;
      wash = 0.035 * gust;
      side = sin(t);
    } else if (outing || (expedition && mode !== 2)) {
      wind = 0.095;
      cut = 150;
      wash = mode === 3 ? 0.05 : 0.014;
      brightness = 520 + gust * 330;
    } else if (mode === 0) {
      age = mix(age, +slider.value * 0.003, 1 - exp(-4 * delta));
      const city = 1 - smooth(0.2, 0.88, abs(age - 1));
      const forest = 1 - smooth(0, 0.92, abs(age - 2));
      const flood = smooth(2.04, 3, age);
      const lake = -3.5 + 2.64 * smooth(0, 0.89, age) + 6 * flood;
      const channelX = 7 * sin(p.z * 0.13);
      const river = 1 - smooth(1, 18, abs(p.x - channelX));
      const mill = city * (1 - smooth(2, 26, Math.hypot(p.x - 5, p.z - 20)));
      const open = book.sluice === "fields" || book.sluice === "square";
      wash =
        0.046 * forest +
        0.078 * smooth(0, 0.85, age) * max(river, flood) +
        mill * (open ? 0.105 : 0.034);
      side = mix(pan(channelX, p.z) * (1 - flood), pan(5, 20), mill);
      cut = 260 + forest * 340;
      brightness = 1050 + 1200 * forest;
      floor =
        p.y - 2.25 < lake
          ? "water"
          : age < 0.55
            ? "sand"
            : age > 1.55
              ? "grass"
              : "stone";
      // Twenty paddles pass through the stream in one revolution.
      wheelPhase +=
        ((open ? 1.85 : 0.24) * delta * smooth(0.35, 1, age) * 20) / tau;
      if (wheelPhase >= 1) {
        wheelPhase %= 1;
        if (mill > 0.05 && !paused) {
          voice(128, 74, 0.049 * mill, 0.19, pan(5, 20));
          if (!lite)
            voice(2300, 300, 0.11 * mill, 0.22, pan(5, 20), 0.035, true);
        }
      }
      if (event && forest > 0.45) birds(forest);
    } else if (mode === 1) {
      cut = 125;
      wind = 0.105;
      floor = "metal";
      if (signal?.parent.visible && signal.getWorldPosition) {
        signal.getWorldPosition(at);
        const distance = at.distanceTo(p);
        side = pan(at.x, at.z, at.y);
        const near = 1 - smooth(2, 24, distance);
        wash = 0.04 * near;
        brightness = 750;
        if (event && near > 0.05 && $("#tuner").hidden) {
          voice(660, 659, 0.018 * near, 0.31, side);
          voice(880, 879, 0.013 * near, 0.45, side, 0.15);
        }
      }
    } else if (mode === 2) {
      const sea = 1 - smooth(0.2, 4, p.y);
      wind = 0.17;
      cut = 340 + smooth(10, 70, p.y) * 400;
      wash = 0.035 + 0.065 * sea;
      side = sin(t * 0.37) * 0.47;
      brightness = mix(1930, 850, sea);
      floor =
        p.y < 0.25
          ? "water"
          : p.y < 1.35
            ? "sand"
            : p.y > 43
              ? "stone"
              : "grass";
      if (event && !lite && p.y > 1 && p.y < 40) birds(1);
    } else if (mode === 3) {
      wind = 0.074;
      cut = 150;
      floor = "wood";
      if (event) {
        beatSide *= -1;
        side = pan(0, -6);
        voice(beatSide === 1 ? 960 : 730, 410, 0.028, 0.09, side);
        if (!lite) voice(2950, 650, 0.072, 0.084, side, 0, true);
        nextEvent = now + 1;
      }
    } else {
      const sea = onCoast() ? 1 - smooth(0.1, 17, p.y) : 0.35;
      cut = 285;
      wind = 0.19;
      wash = (0.047 + 0.105 * sea) * (0.66 + 0.34 * sin(0.74 * t));
      brightness = 530 + 440 * gust;
      side = sin(t * 0.37) * 0.44;
      floor = p.y < 0.28 ? "water" : p.y < 2.1 ? "sand" : "grass";
      if (event && onCoast()) {
        const near = 1 - smooth(8, 130, Math.hypot(p.x, p.z));
        side = pan(0, 0);
        voice(220, 219, near * 0.021, 2.1, side);
        if (!lite) voice(551, 550, near * 0.009, 1.1, side);
        nextEvent = now + 8 + Math.random() * 5;
      }
    }
    air.mix(wind * gust, cut * (0.75 + 0.4 * gust), sin(t * 0.27) * 0.25);
    detail.mix(wash * (0.65 + 0.35 * gust), brightness, side);
    if (
      stride >= [2.9, 2.4, 4.3, 2.2, 3.6][mode] &&
      !paused &&
      now >= nextStep
    ) {
      nextStep = now + 0.17;
      stride = 0;
      foot *= -1;
      const [freq, tail, ring] = surfaces[floor],
        k = 0.92 + Math.random() * 0.16;
      voice(
        freq * k,
        tail,
        0.153,
        floor === "water" ? 0.28 : 0.17,
        foot * 0.2,
        0,
        true,
      );
      if (!lite) voice(ring * k, ring * 0.61, 0.039, 0.15, foot * 0.2);
    }
  }
  let nextStep = 0;
  const surfaces = {
    water: [2700, 360, 164],
    grass: [1820, 270, 88],
    sand: [1100, 370, 96],
    stone: [3160, 225, 142],
    metal: [4320, 295, 325],
    wood: [1690, 214, 122],
  };
  function birds(strength) {
    const side = Math.random() * 1.6 - 0.8,
      f = 1480 + Math.random() * 690;
    voice(f, f * 1.31, 0.012 * strength, 0.19, side);
    voice(f * 1.22, f * 0.89, 0.014 * strength, 0.16, side, 0.205);
    if (graphics.level < 2)
      voice(f, f * 1.21, 0.008 * strength, 0.17, side, 0.41);
  }
  return {
    tick,
    stop() {
      air.stop();
      detail.stop();
      bus.disconnect();
    },
  };
}
