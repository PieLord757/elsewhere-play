// The water clock takes its head from two springs above the city. The western
// fall has a halfway shelf. The eastern spring feeds the flood only.
function riverVista(ground, lake, city, grove) {
  const random = seeded(8029);
  const root = group();
  root.name = "The headwaters";
  const cliffs = [],
    trees = [],
    blocks = [],
    roofs = [],
    brass = [];
  const masonry = group(root);
  const woods = group(root);
  // Cluster small outcrops around larger buttresses to break the skyline.
  function bluff(x, z, r, h) {
    const count = isSoftware ? 5 : 12;
    for (let i = 0; i < count; i++) {
      const a = i * 2.4,
        d = i ? random(0.9) * r : 0;
      const w = i ? r * (0.16 + random(0.37)) : r;
      const cx = x + cos(a) * d,
        cz = z + sin(a) * d;
      const crown = i ? h * (0.6 + random(0.44)) : h;
      cliffs.push([
        cx,
        crown * 0.5 - 4,
        cz,
        w,
        crown + 8,
        w,
        [0x634a48, 0x635056, 0x796158, 0x45383c, 0x564349][i % 5],
        0,
        a,
        0.06 * sin(a),
      ]);
      if (i % 3 !== 0) continue;
      for (let j = 0; j < 5; j++) {
        const ht = 1.4 + random(4.6);
        trees.push([
          cx + w * 0.49 * sin(j * 2),
          crown - 1.2 + ht * 0.4,
          cz + w * 0.46 * cos(j * 2),
          ht * 0.27,
          ht,
          ht * 0.28,
          [0x294f45, 0x4f603e, 0x344438][j % 3],
        ]);
      }
    }
  }
  for (let i = 0; i < 15; i++) {
    const x = -70 + i * 10;
    const crown =
      11 +
      random(7) +
      23 * exp(-(((x + 27) / 14) ** 2)) +
      16 * exp(-(((x - 32) / 12) ** 2));
    bluff(x, -74 + random(4), 9, crown);
  }
  for (const side of [-1, 1]) {
    for (let j = 0; j < 6; j++) {
      const z = j * 14 - 46;
      bluff(side * (58 + random(6)), z, 9, 13 + random(20));
    }
  }
  bluff(-42, -55, 8, 43);
  bluff(-10, -58, 7, 26);
  bluff(-27, -62, 10, 35);
  bluff(-26, -55, 10, 16);
  bluff(30, -61, 10, 30);
  bluff(42, -58, 8, 38);
  const basalt = new T.CylinderGeometry(0.81, 1.15, 1, 7, 3);
  const pos = basalt.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i),
      y = pos.getY(i),
      z = pos.getZ(i);
    const d = 1 + 0.09 * sin(9 * y + 7 * x + z);
    pos.setXYZ(i, x * d, y + 0.041 * sin(x * 4 + z * 5), z * d);
  }
  basalt.computeVertexNormals();
  finishSurface(batch(root, basalt, cliffs, false), "rock", 5, 4);
  batch(woods, cone, trees, false);
  // A procession of bronze-capped piers carries the channel across the gorge.
  // Keep the arches open to the falls behind them.
  const z = -41;
  for (let i = -5; i <= 5; i++) {
    const x = i * 10,
      y = 12;
    blocks.push(
      [x, 3, z, 2.1, 22, 2.8, 0xad7653],
      [x, y - 0.25, z, 2.75, 0.64, 3.3, 0xd9a077],
      [x, 6, z, 3, 0.9, 3.6, 0x704e40],
    );
    if (i < 5) {
      const steps = isSoftware ? 9 : 18;
      for (let k = 0; k < steps; k++) {
        const a = (PI * (k + 0.5)) / steps;
        blocks.push([
          x + 5 + 5 * cos(a),
          y + 5 * sin(a),
          z,
          1.65,
          17.9 / steps,
          2.56,
          k % 3 ? 0xbe8760 : 0x976445,
          0,
          0,
          a,
        ]);
      }
      blocks.push(
        [x + 5, 18, z, 10.02, 1.6, 3.22, 0xb98661],
        [x + 5, 19.04, z, 10.02, 0.48, 3.6, 0x5a4141],
      );
      for (let j = 1; j < 5; j++)
        blocks.push([x + j * 2, 19.46, z + 1.4, 0.9, 0.56, 0.6, 0xc18e59]);
    }
    if (abs(i) !== 4 && abs(i) !== 1) continue;
    const level = abs(i) === 4 ? 25 : 22;
    blocks.push(
      [x, 10, z, 3.8, level, 4.6, 0x995e44],
      [x, level, z, 5.4, 0.6, 5.4, 0x644344],
    );
    for (let side of [-1, 1])
      for (let face of [-1, 1])
        blocks.push([
          x + side * 1.6,
          level + 1.76,
          z + face * 1.6,
          0.51,
          3.6,
          0.51,
          0xffc48c,
        ]);
    roofs.push([x, level + 5, z, 4, 4.1, 4, 0x296268, 0, PI / 4]);
    brass.push(
      [x, level + 7, z, 0.14, 3.3, 0.14, 0xffcd60],
      [x, level + 1.7, z, 0.71, 1.58, 0.71, 0xffb64c],
    );
  }
  finishSurface(batch(masonry, cube, blocks, false), "limestone", 2, 3);
  finishSurface(
    batch(masonry, new T.ConeGeometry(1, 1, 4), roofs, false),
    "bronze",
  );
  batch(masonry, rod, brass, false, new T.MeshBasicMaterial());

  const seconds = { value: 0 },
    discharge = { value: 0 };
  const foam = new T.MeshBasicMaterial({
    side: T.DoubleSide,
    transparent: true,
    depthWrite: false,
  });
  foam.forceSinglePass = true;
  // Interpolate the time of flight rather than the height. Streaks accelerate
  // under gravity while their horizontal velocity stays constant.
  foam.onBeforeCompile = (shader) => {
    shader.uniforms.uFallsTime = seconds;
    shader.uniforms.uFlow = discharge;
    shader.vertexShader =
      "varying vec2 dropUV;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
      #include <begin_vertex>
      dropUV=uv;
    `,
      );
    shader.fragmentShader =
      `
      varying vec2 dropUV;
      uniform float uFallsTime,uFlow;
      float fallHash(vec2 p){
        vec3 p3=fract(p.xyx*vec3(.1031,.103,.0973));
        p3+=dot(p3,p3.yzx+33.33);
        return fract((p3.x+p3.y)*p3.z);
      }
      float striation(vec2 p){
        vec2 a=floor(p), b=fract(p); b=b*b*(3.-2.*b);
        return mix(mix(fallHash(a),fallHash(a+vec2(1.,0.)),b.x),
                   mix(fallHash(a+vec2(0.,1.)),fallHash(a+1.),b.x),b.y);
      }
    ` +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `
      float h=dropUV.y;
      float x=dropUV.x+.012*sin(h*10.+dropUV.x*18.+uFallsTime);
      vec2 flow=vec2(42.*x,5.*h-uFallsTime*2.6);
      float mist=striation(flow)+.48*striation(flow*2.3);
      float sheets=striation(vec2(x*14.,h*.8))+.32*mist;
      float spray=smoothstep(.62,1.,h);
      float rim=smoothstep(.0,.115,min(dropUV.x,1.-dropUV.x));
      diffuseColor.rgb=mix(vec3(.04,.32,.41),vec3(1.44,1.71,1.67),clamp(.47*mist+.45*sheets+.5*spray,0.,1.));
      diffuseColor.a=uFlow*rim*smoothstep(.24,.69,sheets+.18*spray)*(.92-.54*smoothstep(.85,1.,h));
    `,
      );
  };
  function fall(x, z, top, bottom, w, reach) {
    const strip = new T.PlaneGeometry(1, 1, 24, 20);
    const { position, uv } = strip.attributes;
    for (let j = 0; j < position.count; j++) {
      const u = uv.getX(j),
        t = uv.getY(j);
      position.setXYZ(
        j,
        (u - 0.5) * w * (1 + 0.19 * t) + t * 0.8 * sin(8 * u),
        (1 - t * t) * (top - bottom),
        t * reach + sin(u * 11) * 0.25 + 0.27 * cos(33 * u),
      );
    }
    const curtain = mesh(root, strip, foam, x, bottom, z);
    curtain.castShadow = curtain.receiveShadow = false;
    curtain.renderOrder = 1;
    return curtain;
  }
  const upper = fall(-27, -55, 35, 16, 13, 8);
  const lower = fall(-27, -48, 16, -1, 16, 9);
  const eastern = fall(30, -54, 30, -1, 11, 11);
  const haze = new T.MeshBasicMaterial({
    transparent: true,
    depthWrite: false,
    side: T.DoubleSide,
  });
  haze.forceSinglePass = true;
  haze.onBeforeCompile = (shader) => {
    shader.uniforms.uFallsTime = seconds;
    shader.vertexShader =
      "varying vec2 mistUV;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
      #include <begin_vertex>
      mistUV=uv;
    `,
      );
    shader.fragmentShader =
      "varying vec2 mistUV;uniform float uFallsTime;\n" +
      shader.fragmentShader.replace(
        "#include <color_fragment>",
        `
      vec2 p=mistUV*2.-1.;
      p.y+=.12*sin(p.x*7.+uFallsTime)+.05*sin(p.x*17.+2.3*uFallsTime);
      diffuseColor.a*=pow(max(0.,1.-dot(p,p)),2.);
    `,
      );
  };
  const cloud = new T.PlaneGeometry(1, 1);
  function spray(x, y, z, w) {
    const mist = mesh(root, cloud, haze, x, y, z, w, 9, 1);
    mist.castShadow = mist.receiveShadow = false;
    mist.renderOrder = 2;
    return mist;
  }
  const west = spray(-27, 0, -38, 29),
    east = spray(30, 0, -41, 22),
    shelf = spray(-27, 16, -46, 22);
  return (dt, v) => {
    seconds.value += dt;
    const rise = smooth(0.14, 0.97, v),
      flood = smooth(2.05, 2.95, v);
    discharge.value = rise;
    masonry.position.y = -32 * (1 - rise) - 12 * smooth(1.3, 2.75, v);
    masonry.visible = city.visible;
    woods.visible = grove.visible;
    upper.visible = lower.visible = shelf.visible = west.visible = rise > 0.01;
    east.visible = eastern.visible = flood > 0.01;
    eastern.scale.x = max(0.01, flood);
    east.scale.x = 22 * max(0.01, flood);
    upper.scale.x = lower.scale.x = 0.68 + 0.32 * flood;
    haze.opacity = 0.72 * rise;
    for (const curtain of [lower, eastern]) {
      curtain.position.y = lake.position.y;
      const top = curtain === lower ? 16 : 30;
      curtain.scale.y = (top - lake.position.y) / (top + 1);
    }
    east.position.y = west.position.y = lake.position.y + 1;
  };
}
