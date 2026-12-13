// A partially eclipsed sun behind the colonies. All distances here are in
// apparent solar radii. The luminous dust lanes wrap behind the dark moon.
function umbraSky() {
  const power = { value: (book.lenses || []).length / 5 };
  const sunDisc = new T.Mesh(
    new T.PlaneGeometry(570, 420),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { power, clock: wind },
      vertexShader: `varying vec2 disc;
 void main(){disc=(uv-.5)*vec2(5.7,4.2);
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader: `
 varying vec2 disc;uniform float clock,power;
 float fleck(vec2 p){
  vec3 t=fract(p.xyx*vec3(.123,.143,.117));t+=dot(t,t.zxy+31.79);
  return fract((t.x+t.y)*t.z);
 }
 float gas(vec2 v){
  vec2 f=fract(v);vec2 p=floor(v);f=f*f*(3.-2.*f);
  return mix(mix(fleck(p),fleck(p+vec2(1.,0.)),f.x),mix(fleck(p+vec2(0.,1.)),fleck(p+1.),f.x),f.y);
 }
 void main(){
 vec2 d=disc;float r=length(d);
 float angle=atan(d.y,d.x);
 float a=angle*31.+clock*.16;
 float t=r*4.-clock*.29;
 float ray=gas(vec2(a,t))*.48+gas(vec2(a*3.,t*2.))*.32+gas(vec2(a*11.,t*.45))*.2;
 float arc=r-.78;
 float edge=1.-smoothstep(-.002,.002,arc);
 float e=abs(arc);
 float glow=(.28+ray*ray*1.7)*exp(-e*4.1)+.26*exp(-e*1.7);
 float cusp=length(d-vec2(-.70,.344));
 vec3 golden=mix(vec3(1.4,.39,.09),vec3(.06,.88,1.15),power);
 vec3 rim=golden*(glow+exp(-e*32.)*2.)+vec3(2.7,2.2,1.7)*exp(-e*112.);
 rim+=vec3(1.7,.98,.48)*(.22/(.007+cusp*4.)+exp(-cusp*9.));
 vec3 dark=vec3(.003,.006,.019)+vec3(.014,.022,.035)*r*r;
 vec3 c=mix(rim,dark,edge);
 float alpha=max(edge,1.-smoothstep(.04,1.19,arc));
 // A tilted equatorial dust belt, split into narrow gaps by shepherd moons.
 vec2 m=mat2(.973,-.23,.23,.973)*d;
 float lane=length(m*vec2(1.,6.4));
 float streak=gas(vec2(lane*127.,.8));
 float grain=gas(vec2(lane*21.,.05*clock));
 float dust=(.13+grain*.42+streak*.34)*smoothstep(.98,1.15,lane)*(1.-smoothstep(1.62,2.57,lane));
 dust*=1.-.9*smoothstep(1.39,1.41,lane)*(1.-smoothstep(1.46,1.47,lane));
 dust*=1.-edge*step(0.,m.y);
 c=mix(c,vec3(.71,.54,.42)*(.3+streak*1.1)+golden*.36,dust);
 alpha=max(alpha,dust);
 gl_FragColor=vec4(c,alpha);
 #include <colorspace_fragment>
 }`,
    }),
  );
  sunDisc.position.set(-39, 147, -365);
  sunDisc.lookAt(0, 0, 20);
  sunDisc.renderOrder = -20;
  scene.add(sunDisc);
  return power;
}

// From orbit each world has its own thin atmosphere and city lights.
// A seeded stream keeps the placement independent of story generation.
function terminatorCities(a, s, i, peaks) {
  const rand = seeded(970 + i);
  const glows = [0x97dcff, 0xffce7a, 0x8af4eb, 0x9aabff, 0xffbebc];
  const dusk = [0x263549, 0x703733, 0x124a51, 0x365875, 0x543a67][i];
  const lamps = [],
    spires = [];
  for (const [x, y, z, w, h, d, c, rx, ry, rz] of peaks) {
    const v = V(x, y, z).normalize(),
      orientation = new T.Quaternion().setFromEuler(new T.Euler(rx, ry, rz));
    const count = isSoftware ? 1 : 6;
    for (let j = 0; j < count; j++) {
      const off = V(rand(1.3) - 0.65, 0, rand(1.3) - 0.65).applyQuaternion(
        orientation,
      );
      const height = 0.32 + rand() ** 3 * h * 0.59;
      const width = 0.11 + rand(0.35);
      const center = v
        .clone()
        .multiplyScalar(s + height * 0.45)
        .add(off);
      spires.push([
        ...center.toArray(),
        width,
        height * 1.2,
        width,
        j % 3 ? dusk : c,
        rx,
        ry,
        rz,
      ]);
      if (j % 2 === 0)
        lamps.push([
          ...center.addScaledVector(v, height * 0.48).toArray(),
          width * 1.06,
          0.048,
          width * 1.06,
          rand() > 0.6 ? 0xffdf9b : glows[i],
          rx,
          ry,
          rz,
        ]);
    }
  }
  batch(a, cube, spires, false);
  batch(a, cube, lamps, false, new T.MeshBasicMaterial());
  if (isSoftware) return;
  const halo = new T.Mesh(
    new T.SphereGeometry(s * 1.08, 48, 28),
    new T.ShaderMaterial({
      side: T.BackSide,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      uniforms: { hue: { value: C(glows[i]) } },
      vertexShader: `varying vec3 n,v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);v=q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}`,
      fragmentShader: `varying vec3 n,v;uniform vec3 hue;void main(){float l=abs(dot(normalize(n),normalize(v)));
 gl_FragColor=vec4(hue,.56*smoothstep(.03,.41,l));
 #include <colorspace_fragment>
 }`,
    }),
  );
  a.add(halo);
}

// Home's abandoned launch bed follows the sphere so the lights and brass
// drainage grilles sit just above the walkable ground around the curve.
function launchBed(a, s) {
  const planks = [],
    trim = [],
    lights = [],
    rivets = [];
  const rows = isSoftware ? 9 : 18;
  for (let j = -rows; j <= rows; j++) {
    const v = (j * 0.36) / (rows / 18);
    for (let side of [-1, 1]) {
      const point = (x, y, z, w, h, d, c, offset = 0) => {
        const theta = (v + z) / s;
        const distance = s * cos(x / s) + y;
        return [
          x,
          distance * cos(theta),
          distance * sin(theta),
          w,
          h,
          d,
          c,
          theta,
          offset,
          0,
        ];
      };
      planks.push(
        point(
          side * 0.55,
          0.008,
          0,
          1.04,
          0.12,
          0.348 * (18 / rows),
          j % 3 ? 0x475565 : 0x526372,
        ),
      );
      trim.push(
        point(side * 1.16, 0.105, 0, 0.1, 0.14, 0.36 * (18 / rows), 0xd4a965),
      );
      if (j % 2 === 0) {
        lights.push(
          point(
            side * 1.16,
            0.184,
            0,
            0.06,
            0.025,
            0.21,
            j < 0 ? 0x95ffff : 0xffad57,
          ),
        );
        trim.push(
          point(
            side * 0.19,
            0.08,
            0,
            0.35,
            0.02,
            0.058,
            0xf8dba4,
            -side * 0.45,
          ),
        );
      }
      if (!isSoftware) {
        rivets.push(
          point(side * 0.93, 0.085, 0, 0.057, 0.025, 0.053, 0xcdaf83),
        );
        for (let k = 0; k < 4; k++)
          trim.push(
            point(
              side * 1.43,
              0.073,
              (k - 1.5) * 0.09,
              0.4,
              0.05,
              0.042,
              0x313e4c,
            ),
          );
      }
    }
  }
  finishSurface(batch(a, cube, planks, false), "slate", 1, 1);
  finishSurface(batch(a, cube, trim, false), "bronze", 1, 1);
  if (rivets.length) batch(a, cube, rivets, false);
  batch(a, cube, lights, false, new T.MeshBasicMaterial());
}

function lensRail(planets, loc) {
  const power = umbraSky();
  const found = new Set(book.lenses || []);
  launchBed(planets[0], loc[0][3]);
  let current = 0,
    transit = false;
  const relics = planets.map((a, i) => {
    const s = loc[i][3];
    const base = group(a);
    // On arrival the pilot is looking toward the colony's north pole.
    const direction =
      i === 0
        ? V(-1.25, s, -3.72).normalize()
        : planets[0].position.clone().sub(a.position).normalize();
    if (i !== 0)
      direction
        .addScaledVector(V(0, 1, 0).projectOnPlane(direction).normalize(), 0.37)
        .normalize();
    base.position.copy(direction).multiplyScalar(s);
    base.quaternion.setFromUnitVectors(V(0, 1, 0), direction);
    mesh(base, rod, 0x242536, 0, 0.38, 0, 0.22, 1.05, 0.22);
    const frame = group(base, 0, 1.24, 0);
    const lens = mesh(
      frame,
      round,
      new T.MeshBasicMaterial({ color: 0xffca65 }),
      0,
      0,
      0,
      0.18,
      0.18,
      0.18,
      true,
    );
    const dial = ring(frame, 0, 0, 0, 0.42, 0xffedbd);
    const ribs = [];
    for (let j = 0; j < 24; j++) {
      let u = (tau * j) / 24;
      ribs.push([
        0.49 * sin(u),
        0.49 * cos(u),
        0,
        0.042,
        j % 6 ? 0.1 : 0.21,
        0.075,
        0xec9f4e,
        0,
        0,
        -u,
      ]);
    }
    batch(frame, cube, ribs, false);
    const flare = mesh(
      base,
      new T.CylinderGeometry(0.023, 0.095, 1, 6),
      new T.MeshBasicMaterial({
        color: 0x9affff,
        transparent: true,
        opacity: 0.66,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
    );
    flare.castShadow = false;
    let lift = found.has(i) ? 1 : 0;
    const button = tag(
      frame,
      "Light lens",
      () => {
        if (
          i !== current ||
          transit ||
          film ||
          outing ||
          found.has(i) ||
          p.distanceTo(frame.getWorldPosition(V())) > 6
        )
          return;
        found.add(i);
        book.lenses = [...found];
        if (found.size === 5) {
          const fleet = (book.fleet ??= { jobs: [], cells: 0, engine: 0 });
          fleet.cells += 2;
        }
        save();
        note(9 + i * 3, 3);
        tell(
          found.size === 5
            ? "The ferry answers. Two cells recovered."
            : loc[i][5] + " shines. " + found.size + " of 5 lenses lit.",
        );
      },
      0.7,
      6,
    );
    return (dt) => {
      const on = found.has(i);
      button.enabled = !on && current === i && !transit;
      frame.rotation.y = sin(elapsed * 0.45 + i) * 0.64;
      dial.rotation.y = elapsed * 1.6;
      flare.visible = on;
      if (on) {
        lift = min(1, lift + dt * 0.6);
        const length = 14 * smooth(0, 1, lift);
        flare.scale.y = length;
        flare.position.y = 1.24 + length * 0.5;
        lens.material.color.set(0x94ffff);
        lens.scale.setScalar(0.19 + sin(elapsed * 3) * 0.03);
      }
    };
  });
  fieldNote(
    "A light for the ferry",
    () =>
      [
        "The pilot could not see the colonies against the eclipse. Light a brass lens at each world to guide the ferry home.",
        "A child's voice counts the flashes.",
        "A second voice calls out coordinates.",
        "Three pulses come back from an empty part of the sky.",
        "Aru recognizes the missing ferry's old distress code.",
        "The ferry comes out of the shadow. Two new cells are in your skiff. Spend them at the green dock.",
      ][found.size] +
      " Lit " +
      found.size +
      " of 5. " +
      (found.size < 5
        ? "Look for the gold dials on " +
          loc
            .filter((_, i) => !found.has(i))
            .map((x) => x[5])
            .join(", ") +
          "."
        : ""),
  );
  return (dt, here, flying) => {
    current = here;
    transit = !!flying;
    power.value += (found.size / 5 - power.value) * (1 - exp(-dt * 1.65));
    for (const tick of relics) tick(dt);
  };
}
