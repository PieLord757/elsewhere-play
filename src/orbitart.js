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
 float limb=pow(clamp(r/.78,0.,1.),6.);
 vec2 crust=d*11.+vec2(.004*clock,0.);
 float mineral=gas(crust)+.43*gas(3.1*crust)+.24*gas(9.7*crust);
 vec3 dark=vec3(.002,.003,.013)+vec3(.012,.016,.029)*mineral*(.18+limb*2.3);
 dark+=golden*.11*limb*gas(crust*4.);
 // Rising arcs follow the curved photosphere. Thread several strands
 // around the same pair of footpoints so each plume lifts as one.
 vec3 c=mix(rim,dark,edge);
 for(int i=0;i<6;i++){
   float k=float(i),a0=k*2.4+.16*sin(k+clock*.04);
   vec2 tangent=vec2(cos(a0),sin(a0));
   vec2 local=vec2(dot(d,vec2(-tangent.y,tangent.x)),dot(d,tangent)-.763);
   float span=.078+.031*sin(k*3.31);
   float altitude=.095+.056*cos(k+clock*.32);
   float flux=length(local/vec2(span,altitude));
   float threads=sin(flux*62.+clock*1.4+k)*.35+.65;
   c+=golden*(1.-edge)*exp(-abs(flux-1.)*5.)*threads*1.85;
 }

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
      const height = 0.07 + rand() ** 4 * h * 0.18;
      const width = 0.048 + rand(0.12);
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
    new T.SphereGeometry(s * 1.038, 72, 48),
    new T.ShaderMaterial({
      side: T.BackSide,
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
      uniforms: { hue: { value: C(glows[i]) } },
      vertexShader: `varying vec3 n,v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);v=q.xyz;n=normalMatrix*normal;gl_Position=projectionMatrix*q;}`,
      fragmentShader: `varying vec3 n,v;uniform vec3 hue;void main(){float l=abs(dot(normalize(n),normalize(v)));
 gl_FragColor=vec4(hue,.36*smoothstep(.03,.31,l));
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
  finishSurface(batch(a, cube, planks, false), "metal", 1, 1);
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

// A single seamless 256 KiB scalar field for the mountain ridges, clouds and
// shorelines of all five worlds. Sampling in sphere space avoids polar seams.
let orbitalNoise;
function orbitalField() {
  if (orbitalNoise) return orbitalNoise;
  const data = new Uint8Array(64 ** 3);
  const random = seeded(463);
  for (let i = 0; i < data.length; i++) data[i] = random(256);
  const t = new T.Data3DTexture(data, 64, 64, 64);
  t.format = T.RedFormat;
  t.wrapS = t.wrapT = t.wrapR = T.RepeatWrapping;
  t.minFilter = t.magFilter = T.LinearFilter;
  t.needsUpdate = true;
  orbitalNoise = t;
  return t;
}

function geologicalPlanet(parent, radius, kind) {
  const material = new T.ShaderMaterial({
    uniforms: {
      strata: { value: orbitalField() },
      clock: wind,
      kind: { value: kind },
      radius: { value: radius },
      air: {
        value: C([0x94c7ed, 0xffa053, 0x51ddd7, 0xb0cfff, 0xe198f5][kind]),
      },
      basin: {
        value: C([0x2f4340, 0x602d29, 0x083252, 0x315778, 0x42183e][kind]),
      },
      summit: {
        value: C([0xa9ac83, 0xfa994e, 0x70a870, 0xdeeeff, 0xdb78a0][kind]),
      },
    },
    vertexShader: `
      varying vec3 pointOnSphere, world;
      void main(){
        pointOnSphere=position;
        world=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);
      }`,
    fragmentShader: `
      varying vec3 pointOnSphere, world;
      uniform highp sampler3D strata;
      uniform float clock, radius;
      uniform int kind;
      uniform vec3 air, basin, summit;
      float grain(vec3 p){return texture(strata,p/64.).r;}
      float terrain(vec3 p){
        return .46*grain(p)+.26*grain(p.yzx*2.17)+.145*grain(p.zxy*4.51)+
               .088*grain(p*9.32)+.047*grain(p*19.3);
      }
      float impact(vec3 p,vec3 center,float r){
        float x=length(p-normalize(center))/r;
        return -.27*(1.-smoothstep(.68,1.,x))+.17*(1.-smoothstep(.0,.25,abs(x-1.)))
              +.1*(1.-smoothstep(.01,.2,x));
      }
      void main(){
        vec3 n=normalize(pointOnSphere);
        vec3 eye=normalize(cameraPosition-world);
        vec3 sun=normalize(vec3(kind==1||kind==4?.86:-.86,.54,.10));
        float orbit=smoothstep(.35,1.6,length(cameraPosition-world)/radius);
        float incidence=max(dot(n,eye),0.);
        float daylight=dot(n,sun);
        vec3 p=n*5.8+float(kind)*11.;
        float bend=terrain(p*.69);
        p+=vec3(bend,grain(p*.91),grain(p.yxz*.67))*1.65;
        float h=terrain(p);
        float ridge=1.-abs(terrain(p*4.1)*2.-1.);
        float grit=grain(n*340.);
        h+=.24*(ridge-.78)+.035*(grit-.5);
        if(kind==1||kind==3){
          vec3 q=n*(1.+.022*(ridge-.8));
          h+=impact(q,vec3(.65,.16,.82),.22)+impact(q,vec3(.57,.41,.89),.066)
            +impact(q,vec3(.89,-.25,.71),.12)+impact(q,vec3(.37,.04,1.),.05)
            +impact(q,vec3(-.48,.32,.74),.32)+impact(q,vec3(.2,.45,-1.),.24);
        }
        float sea=kind==2 ? 1.-smoothstep(.47,.513,h) : 0.;
        float land=mix(h,.49,sea);
        vec3 rock=mix(basin,summit,smoothstep(.28,.75,land));
        rock*=.36+.66*ridge*ridge+.27*grit;
        vec3 ground=mix(rock,basin+vec3(.01,.23,.21)*smoothstep(.34,.51,h),sea);
        float cap=smoothstep(.83,.95,abs(n.y)+.27*(h-.5));
        ground=mix(ground,vec3(.86,.84,.79),cap);
        // Derive surface normals from the same fields that color the relief.
        vec3 pos=n*(1.+.023*land);
        vec3 relief=normalize(cross(dFdx(pos),dFdy(pos)));
        vec3 normal=normalize(mix(n,relief,.73*smoothstep(.0,.39,incidence)));
        float diffuse=max(dot(normal,sun),0.);
        vec3 lit=ground*(vec3(.043,.058,.09)+diffuse*1.38);
        lit+=vec3(1.,.81,.56)*sea*pow(max(dot(reflect(-sun,normal),eye),0.),38.);
        // Settlements track the shoreline, and recede as the sun rises.
        float lamps=smoothstep(.71,.91,grit)*smoothstep(.56,.73,grain(p*3.5));
        lit+=vec3(1.8,.86,.27)*lamps*(1.-sea)*(1.-smoothstep(-.23,.29,daylight))*orbit;
        if(kind==0||kind==2||kind==4){
          vec3 weather=n*vec3(8.,13.,8.)+vec3(clock*.022,0.,0.);
          weather+=vec3(2.6*bend,2.8*grain(n*4.),1.4*ridge);
          float cloud=terrain(weather);
          float veil=smoothstep(.53,.77,cloud)*orbit;
          lit=mix(lit,vec3(.83,.91,1.)*(.064+1.23*max(daylight,0.)),veil*.87);
        }
        vec3 local=ground*(.58+.52*diffuse);
        vec3 color=mix(local,lit,orbit);
        color+=air*(.13+.89*smoothstep(-.56,.65,daylight))*
               (pow(1.-min(incidence,1.),4.3)+.012)*orbit;
        gl_FragColor=vec4(color,1.);
        #include <colorspace_fragment>
      }`,
  });
  return mesh(
    parent,
    new T.SphereGeometry(1, 96, 64),
    material,
    0,
    0,
    0,
    radius,
  );
}

// Pressure vessel, insulated docking collars, articulated photovoltaic arrays.
function ferryHull(ship, blue) {
  const shell = [
    [0, -1.98],
    [0.37, -1.98],
    [0.3, -1.69],
    [0.53, -1.57],
    [0.56, -1.48],
    [0.56, -1.04],
    [0.61, -0.94],
    [0.61, 0.66],
    [0.58, 0.72],
    [0.58, 1.03],
    [0.33, 1.67],
    [0.29, 1.72],
    [0, 1.72],
  ].map(([r, x]) => new T.Vector2(r, x));
  const body = mesh(ship, new T.LatheGeometry(shell, 32), 0xe7ddcd);
  body.rotation.z = -PI / 2;
  finishSurface(body, "metal", 3, 2);
  const ribs = [],
    cells = [],
    strips = [],
    light = [];
  for (const x of [
    -1.55, -1.38, -1.3, -1.02, -0.86, -0.8, 0.49, 0.64, 0.79, 1.02,
  ]) {
    const radius = x < -1 || x > 0.65 ? 0.58 : 0.63;
    ribs.push([
      x,
      0,
      0,
      radius,
      0.047,
      radius,
      x === -0.8 || x === 0.49 ? 0xef913e : blue,
      0,
      0,
      PI / 2,
    ]);
  }
  for (let j = 0; j < 12; j++) {
    const a = (j * tau) / 12;
    // Two rows of viewing ports between the hull bands.
    for (const x of [-0.36, 0.14]) {
      strips.push([
        x,
        0.61 * cos(a),
        0.61 * sin(a),
        0.32,
        0.045,
        0.19,
        blue,
        a,
      ]);
      light.push([
        x,
        0.636 * cos(a),
        0.636 * sin(a),
        0.23,
        0.012,
        0.112,
        j % 3 ? 0xe9c58b : 0x72c2ea,
        a,
      ]);
    }
    ribs.push([
      -1.24,
      0.55 * cos(a),
      0.55 * sin(a),
      0.039,
      0.57,
      0.039,
      0x8a8884,
      0,
      0,
      PI / 2,
    ]);
  }
  light.push([-1.985, 0, 0, 0.015, 0.49, 0.49, 0xffaa62]);
  for (const side of [-1, 1]) {
    strips.push([0, 0, side * 2.1, 0.1, 0.15, 3.28, 0xcfc9ad]);
    for (let i = 0; i < 6; i++) {
      const z = side * (0.97 + i * 0.5);
      cells.push([0, 0.07, z, 2.58, 0.044, 0.474, i % 2 ? 0x214274 : 0x213960]);
      strips.push([0, 0.07, z + side * 0.245, 2.65, 0.068, 0.02, 0xbbc0c5]);
    }
    for (let k = -6; k <= 6; k++)
      strips.push([k * 0.216, 0.07, side * 2.22, 0.014, 0.056, 3, 0xa8afb8]);
  }
  finishSurface(batch(ship, rod, ribs, false), "metal", 1, 1);
  finishSurface(batch(ship, cube, strips, false), "metal", 1, 1);
  batch(
    ship,
    cube,
    cells,
    false,
    new T.MeshStandardMaterial({ metalness: 0.26, roughness: 0.21 }),
  );
  batch(ship, cube, light, false, new T.MeshBasicMaterial());
}

// Build inset shutters, service ladders and elevated cooling tanks. All
// components share a handful of draws, even viewed from the opposite pole.
function portDetails(base, walls) {
  const hardware = [],
    pipes = [],
    lamps = [];
  const steel = 0x8897a1,
    black = 0x18212d,
    gold = 0xffa442;
  for (let j = 0; j < walls.length; j += 2) {
    const [x, , z, , , , , , angle] = walls[j],
      h = walls[j + 1][1];
    const add = (list, u, y, v, w, b, d, color) => {
      list.push([
        x + u * cos(angle) + v * sin(angle),
        y,
        z - u * sin(angle) + v * cos(angle),
        w,
        b,
        d,
        color,
        0,
        angle,
      ]);
    };
    for (let s of [-1, 1]) {
      add(hardware, -0.73, h - 0.66, 0.38 * s, 0.095, 1.4, 0.09, steel);
      add(hardware, -0.74, h - 0.75, 0.47 * s, 0.074, 1.37, 0.068, black);
      add(hardware, -0.735, h - 0.34, 0.135 * s, 0.052, 0.21, 0.03, black);
      add(hardware, 0.1, h - 0.68, 0.61 * s, 0.88, 0.51, 0.046, black);
      for (let k = 0; k < 5; k++)
        add(
          hardware,
          0.1,
          h - 0.86 + k * 0.091,
          0.65 * s,
          0.83,
          0.027,
          0.068,
          steel,
        );
    }
    add(hardware, -0.73, h - 0.9, 0, 0.066, 0.85, 0.63, black);
    for (let k = 0; k < 7; k++)
      add(
        hardware,
        -0.767,
        h - 1.23 + k * 0.11,
        0,
        0.027,
        0.089,
        0.58,
        k === 4 ? gold : steel,
      );
    if (j % 6 === 0) {
      add(pipes, 0.29, h + 0.55, 0.29, 0.25, 0.98, 0.25, 0xdcd7c9);
      for (const y of [0.21, 0.31, 0.86, 0.98])
        add(
          pipes,
          0.29,
          h + y,
          0.29,
          0.267,
          0.057,
          0.267,
          y === 0.86 ? gold : black,
        );
      add(pipes, 0.29, h + 1.23, 0.29, 0.048, 0.42, 0.048, steel);
      add(lamps, 0.29, h + 1.47, 0.29, 0.06, 0.08, 0.06, 0xff522b);
    }
    if (j % 8 === 2) {
      add(pipes, -0.57, h + 0.77, -0.46, 0.025, 1.54, 0.025, steel);
      add(lamps, -0.57, h + 1.56, -0.46, 0.05, 0.055, 0.05, 0xff9765);
      for (let k = 0; k < 4; k++)
        add(
          hardware,
          -0.57,
          h + 0.95 + 0.13 * k,
          -0.46,
          0.026,
          0.026,
          0.66 - 0.1 * k,
          0xa9b6bc,
        );
    }
  }
  finishSurface(batch(base, cube, hardware, false), "metal", 1, 1);
  finishSurface(batch(base, rod, pipes, false), "metal", 1, 1);
  batch(base, cube, lamps, false, new T.MeshBasicMaterial());
}

// Home has two pressure vessels on separate foundations. The open axis leads
// directly to the sighting lens. All dimensions use the tangent frame at Home.
function buildTransferDock(parent) {
  const casing = [],
    fittings = [],
    sleeves = [],
    trim = [],
    lights = [],
    glass = [],
    coils = [],
    braces = [],
    bends = [];
  const ivory = 0xf3e8cf,
    steel = 0x9eafbe,
    carbon = 0x1a2431,
    orange = 0xff6b19,
    brass = 0xd9a651,
    blue = 0x59dcff;
  const body = new T.LatheGeometry(
    [
      [0, -1.88],
      [0.62, -1.88],
      [0.755, -1.76],
      [0.783, -1.71],
      [0.783, -0.83],
      [0.76, -0.81],
      [0.76, -0.65],
      [0.79, -0.61],
      [0.79, 0.99],
      [0.77, 1.03],
      [0.72, 1.11],
      [0.665, 1.17],
      [0.55, 1.24],
      [0.43, 1.28],
      [0.25, 1.31],
      [0, 1.31],
    ].map(([r, y]) => new T.Vector2(r, y)),
    56,
  );
  // Cylinders use the Y axis. Rotate in local coordinates before placing
  // the bolt ends and the four pieces that join each elbow.
  const place = (list, p, d, c, rx = 0, ry = 0, rz = 0) =>
    list.push([...p, ...d, c, rx, ry, rz]);
  const strut = (a, b, r, col) => {
    const vec = V(...b).sub(V(...a)),
      length = vec.length();
    const q = new T.Quaternion().setFromUnitVectors(
      V(0, 1, 0),
      vec.normalize(),
    );
    const e = new T.Euler().setFromQuaternion(q);
    place(
      braces,
      V(...a)
        .lerp(V(...b), 0.5)
        .toArray(),
      [r, length, r],
      col,
      e.x,
      e.y,
      e.z,
    );
  };
  for (const side of [-1, 1]) {
    const x = side * 3.37,
      z = side < 0 ? -3.76 : -4.33,
      y = side < 0 ? 0.68 : 0.34;
    casing.push([x, y, z, 1, 1, 1, ivory]);
    for (const [offset, radius, h, color] of [
      [-0.73, 0.8, 0.18, carbon],
      [-0.62, 0.825, 0.05, steel],
      [0.09, 0.805, 0.22, orange],
      [0.235, 0.805, 0.039, carbon],
      [0.63, 0.8, 0.014, carbon],
      [0.96, 0.815, 0.071, carbon],
      [1.03, 0.79, 0.045, orange],
      [1.31, 0.41, 0.084, carbon],
      [1.375, 0.35, 0.05, steel],
      [1.4, 0.23, 0.036, orange],
    ]) {
      sleeves.push([x, y + offset, z, radius, h, radius, color]);
    }
    // Inspection windows, spring-loaded latches, slotted heat vents and
    // rivet lines wrap the circumference rather than floating on flat walls.
    for (let j = 0; j < 18; j++) {
      const a = (tau * j) / 18;
      const polar = (list, r, l, w, h, d, c) =>
        place(
          list,
          [x + r * sin(a), y + l, z + r * cos(a)],
          [w, h, d],
          c,
          0,
          a,
        );
      polar(fittings, 0.787, 0.795, 0.26, 0.226, 0.048, carbon);
      polar(glass, 0.812, 0.795, 0.214, 0.155, 0.012, 0x1f485b);
      polar(lights, 0.822, 0.844, 0.172, 0.012, 0.016, j % 4 ? blue : 0xffac61);
      polar(fittings, 0.79, 0.45, 0.247, 0.26, 0.025, steel);
      for (let k = 0; k < 4; k++)
        polar(trim, 0.813, 0.37 + k * 0.051, 0.226, 0.025, 0.034, carbon);
      polar(trim, 0.81, -0.34, 0.04, 0.54, 0.068, steel);
      for (const h of [-0.51, -0.131, 0.29, 0.93])
        polar(trim, 0.832, h, 0.055, 0.051, 0.046, brass);
      if (j % 3 === 0)
        polar(fittings, 0.809, 1.016, 0.105, 0.127, 0.094, steel);
    }
    // Recessed docking collar facing the walkway.
    const cx = x - side * 0.78,
      cy = y - 0.2;
    for (const [off, r, depth, c] of [
      [0, 0.575, 0.35, carbon],
      [0.18, 0.532, 0.095, ivory],
      [0.23, 0.475, 0.042, orange],
      [0.26, 0.445, 0.05, carbon],
      [0.29, 0.37, 0.035, steel],
      [0.317, 0.31, 0.024, carbon],
    ]) {
      place(sleeves, [cx - side * off, cy, z], [r, depth, r], c, 0, 0, PI / 2);
    }
    for (let j = 0; j < 16; j++) {
      const a = (j * tau) / 16;
      place(
        trim,
        [cx - side * 0.256, cy + 0.5 * cos(a), z + 0.5 * sin(a)],
        [0.071, 0.071, 0.071],
        steel,
        a,
      );
      place(
        lights,
        [cx - side * 0.328, cy + 0.27 * cos(a), z + 0.27 * sin(a)],
        [0.026, 0.017, 0.078],
        blue,
        a,
      );
    }
    const tx = x + side * 0.67,
      tz = z + 0.69;
    // Lattice service mast. Four corner rails support diagonal members and
    // cantilevered floodlights. Keep the mast clear of the eclipse.
    const height = side < 0 ? 3.36 : 2.54;
    for (const sx of [-0.15, 0.15])
      for (const sz of [-0.15, 0.15]) {
        strut(
          [tx + sx, -1.5, tz + sz],
          [tx + sx, height, tz + sz],
          0.032,
          steel,
        );
        for (let j = 0; j < 8; j++) {
          const top = height - 0.37 * j;
          strut(
            [tx + sx, top, tz + sz],
            [tx - sz, top - 0.37, tz + sx],
            0.016,
            ivory,
          );
        }
      }
    for (let k = 0; k < 9; k++) {
      place(
        fittings,
        [tx, height - k * 0.37, tz],
        [0.383, 0.044, 0.383],
        k % 3 ? carbon : orange,
      );
    }
    place(sleeves, [tx, height + 0.28, tz], [0.024, 0.55, 0.024], steel);
    place(lights, [tx, height + 0.57, tz], [0.063, 0.098, 0.063], 0xff3511);
    // Bundled return pipes. The same swept quarter-turn is reused at each end.
    for (let j = 0; j < 3; j++) {
      const u = x + side * (0.18 * j - 0.19),
        v = z + 0.96 + j * 0.048,
        top = y + 1.57 - j * 0.11;
      const color = [brass, steel, orange][j];
      strut([u, -1, v], [u, top - 0.2, v], 0.048, color);
      place(bends, [u, top - 0.2, v - 0.2], [1, 1, 1], color, 0, -PI / 2, 0);
      strut([u, top, v - 0.2], [u, top, z + 0.06], 0.048, color);
      strut([u, top, z + 0.06], [u, y + 1.24, z + 0.06], 0.051, color);
      for (let k = 0; k < 5; k++)
        place(
          sleeves,
          [u, top - 0.24 - k * 0.41, v],
          [0.059, 0.05, 0.059],
          carbon,
        );
    }
    // A shorter pair of auxiliary tanks in front of the larger assemblies.
    const ax = x - side * 0.05,
      az = z + 1.82;
    for (const s of [-1, 1]) {
      const v = ax + s * 0.339,
        top = side === 1 ? 1.39 : 0.94;
      place(
        sleeves,
        [v, top - 1.4, az],
        [0.294, 2.8, 0.294],
        s === 1 ? steel : ivory,
      );
      place(coils, [v, top, az], [0.294, 0.26, 0.294], s === 1 ? steel : ivory);
      for (let k = 0; k < 4; k++)
        place(
          sleeves,
          [v, top - 0.08 - k * 0.29, az],
          [0.306, 0.052, 0.306],
          k === 1 ? orange : carbon,
        );
      place(sleeves, [v, top + 0.26, az], [0.108, 0.089, 0.108], carbon);
      place(
        lights,
        [v, top + 0.31, az],
        [0.125, 0.029, 0.125],
        side === 1 ? blue : 0xff8322,
      );
    }
    // Ribbed equipment bridge, with marker strips along its underside.
    const bx = x + side * 0.71;
    place(fittings, [bx, y + 0.69, tz], [0.32, 0.158, 1.04], carbon);
    for (let k = 0; k < 9; k++)
      place(trim, [bx, y + 0.71, tz + k * 0.122], [0.384, 0.237, 0.067], steel);
    place(
      lights,
      [bx - side * 0.18, y + 0.69, tz + 0.55],
      [0.027, 0.037, 1.15],
      blue,
    );
    const lamp = new T.PointLight(side === 1 ? 0x91ddff : 0xffad70, 8, 5.7);
    lamp.position.set(x - side * 1.72, 2.14, z + 1.19);
    parent.add(lamp);
  }
  const tube = new T.CylinderGeometry(1, 1, 1, 32);
  function metal(g, list, repeat = 1) {
    const m = batch(parent, g, list, false, new T.MeshStandardMaterial());
    finishSurface(m, "metal", repeat, 1);
    m.material.metalness = 0.31;
    m.material.bumpScale = 0.009;
  }
  metal(body, casing, 5);
  metal(tube, sleeves, 3);
  metal(new T.SphereGeometry(1, 24, 12), coils, 2);
  metal(new T.TorusGeometry(0.2, 0.048, 8, 16, PI / 2), bends);
  metal(new T.CylinderGeometry(1, 1, 1, 8), braces);
  metal(cube, fittings);
  batch(
    parent,
    cube,
    trim,
    false,
    new T.MeshStandardMaterial({ metalness: 0.4, roughness: 0.38 }),
  );
  batch(
    parent,
    cube,
    glass,
    false,
    new T.MeshStandardMaterial({
      metalness: 0.41,
      roughness: 0.11,
      emissive: 0x042636,
    }),
  );
  const bulbs = batch(parent, cube, lights, false, new T.MeshBasicMaterial());
  bulbs.material.color.multiplyScalar(3.2);
}
