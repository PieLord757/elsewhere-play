// Linear-light scene, foreground contact shadows, two-scale bloom and light shafts.
let cinema,
  artTick = () => {},
  quality = true;
import { HDRLoader } from "three/examples/jsm/loaders/HDRLoader.js";
const skyProbes = new Map();
function lightFromSky(owner, world) {
  if (
    isSoftware ||
    typeof window === "undefined" ||
    !renderer.extensions.has("EXT_color_buffer_float")
  )
    return;
  const file = world === 1 || world === 2 ? "cloud.hdr" : "harbor.hdr";
  if (!skyProbes.has(file)) {
    const ready = new HDRLoader()
      .loadAsync(new URL(file, sheetBase).href)
      .then((image) => {
        // Normalize sky exposure. Keep glints but do not count the sun twice.
        const data = image.image.data;
        const from = T.DataUtils.fromHalfFloat,
          to = T.DataUtils.toHalfFloat;
        let power = 0,
          weight = 0;
        for (let i = 0; i < data.length; i += 4) {
          const w = sin(
            (PI * (0.5 + Math.floor(i / 4 / image.image.width))) /
              image.image.height,
          );
          power +=
            w *
            (from(data[i]) * 0.2126 +
              from(data[i + 1]) * 0.7152 +
              from(data[i + 2]) * 0.0722);
          weight += w;
        }
        const gain = weight / max(0.001, power);
        for (let i = 0; i < data.length; i += 4)
          for (let c = 0; c < 3; c++)
            data[i + c] = to(min(12, gain * from(data[i + c])));
        const filter = new T.PMREMGenerator(renderer);
        const probe = filter.fromEquirectangular(image);
        filter.dispose();
        image.dispose();
        return probe.texture;
      })
      .catch(() => null);
    skyProbes.set(file, ready);
  }
  skyProbes.get(file).then((map) => {
    if (!map || owner !== scene) return;
    owner.environment = map;
    owner.environmentRotation.y = [0.7, 2.3, 1.2, 0.25, -1.1][world];
    owner.environmentIntensity = [0.21, 0.23, 0.135, 0.195, 0.16][world];
    canvas.dispatchEvent(new CustomEvent("probeready"));
  });
}
function atmosphere() {
  lightFromSky(scene, mode);
  const u = sky.material.uniforms;
  u.realm = { value: mode };
  sky.material.fragmentShader = sky.material.fragmentShader
    .replace(
      "void main()",
      `
 uniform float realm;
 float cloud(vec2 q){float s=0.,w=.54;for(int i=0;i<6;i++){s+=w*n(q);q=mat2(1.66,-1.21,1.21,1.66)*q+vec2(7.9,4.3);w*=.48;}return s;}
 void main()`,
    )
    .replace(
      "gl_FragColor=vec4(c,1.);",
      `
 vec2 az=vec2(atan(v.x,-v.z),v.y);
 float wd=cloud(q*.82+v.y*2.);float deck=smoothstep(.49,.71,wd)*smoothstep(.02,.24,v.y);
 vec3 rim=mix(vec3(.22,.27,.42),vec3(1.8,1.38,.93),smoothstep(.5,.78,wd));
 c=mix(c,rim*(1.-night*.87),deck*.83);
 float starsAmount=max(night,realm==1.?1.:0.);
 float web=cloud(az*vec2(1.7,3.)+vec2(4.,.06*time*.1));
 float stream=exp(-abs(az.y-.34-.37*sin(az.x*1.7)-.4*(web-.5))*6.);
 vec3 mist=mix(vec3(.028,.016,.12),vec3(.08,.37,.42),web);
 if(realm==1.) c=mix(vec3(.002,.004,.018),mist*.24,web);
 c+=starsAmount*(mist+.035)*stream*pow(web*1.52,3.);
 c+=starsAmount*vec3(.64,.82,1.)*smoothstep(.985,1.,h(floor(uv*.31)))*(1.-smoothstep(.02,.24,length(fract(uv*.31)-.5)));
 c+=vec3(1.,.76,.36)*pow(max(0.,1.-d*4.),5.)*2.8*(1.-night);
 gl_FragColor=vec4(c,1.);`,
    );
  if (isSoftware) {
    sky.material.fragmentShader = `varying vec3 dir;uniform vec3 high,low;uniform float night,realm;
    void main(){vec3 v=normalize(dir);float y=clamp(v.y,0.,1.);
    vec3 c=mix(low,high,sqrt(y));
    c+=vec3(1.,.66,.3)*pow(max(dot(v,normalize(vec3(.48,.34,-1.))),0.),85.)*(1.-night);
    gl_FragColor=vec4(c,1.);
    #include <colorspace_fragment>
    }`;
  }
  installSky(u);
  if (typeof window !== "undefined") mountainLight(u);
  // Keep atmospheric colors in shadow and direct light distinct.
  ambient.groundColor.set(0x807383);
  ambient.color.set(0xa7d2ff);
  sun.color.set(0xffdb97);
  sun.shadow.radius = 2;
  let loops = [],
    points = [];
  scene.traverse((o) => {
    if (o.isPoints) {
      points.push(o);
      o.material.blending = T.AdditiveBlending;
      o.material.depthWrite = false;
    }
    if (o.geometry?.type === "TorusGeometry") loops.push(o);
  });
  const base = mode === 2 ? 0.83 : mode === 0 ? 0.81 : 1.12;
  if (mode !== 2) {
    ambient.intensity = mode === 0 ? 0.82 : 1.12;
    sun.intensity = 3.15;
  }
  if (isSoftware) {
    // Keep vertex colors, texture and fog, avoid detailed per-pixel lighting.
    const simple = new Map();
    scene.traverse((o) => {
      const m = o.material;
      if (
        !m?.isMeshStandardMaterial ||
        m.transparent ||
        m.emissive.getHex() ||
        m.onBeforeCompile !== T.Material.prototype.onBeforeCompile
      )
        return;
      if (!simple.has(m))
        simple.set(
          m,
          new T.MeshLambertMaterial({
            color: m.color,
            vertexColors: m.vertexColors,
            map: m.map,
            side: m.side,
            fog: m.fog,
          }),
        );
      o.material = simple.get(m);
    });
  }
  let matsSeen = new Set();
  scene.traverse((o) => {
    let m = o.material;
    if (
      !m ||
      matsSeen.has(m) ||
      !m.isMeshStandardMaterial ||
      m.onBeforeCompile !== T.Material.prototype.onBeforeCompile
    )
      return;
    matsSeen.add(m);
    if (m.userData.terrain) m.customProgramCacheKey = () => "bank-weather-v33";
    if (m.userData.polished)
      m.customProgramCacheKey = () => "archive-reflection";
    m.onBeforeCompile = (prog) => {
      prog.uniforms.sunClock = wind;
      prog.vertexShader =
        "varying vec3 stonePos;\n" +
        prog.vertexShader.replace(
          "#include <project_vertex>",
          `
 #include <project_vertex>
 vec4 stoneVertex=vec4(transformed,1.);
 #ifdef USE_INSTANCING
 stoneVertex=instanceMatrix*stoneVertex;
 #endif
 stonePos=(modelMatrix*stoneVertex).xyz;`,
        );
      prog.fragmentShader =
        `uniform float sunClock; varying vec3 stonePos;
 float grain(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
 float coat(vec3 p){vec3 a=floor(p),d=fract(p);d=d*d*(3.-2.*d);return mix(mix(grain(a),grain(a+vec3(1,0,0)),d.x),mix(grain(a+vec3(0,0,1)),grain(a+vec3(1,0,1)),d.x),d.z);}
 ` +
        prog.fragmentShader
          .replace(
            "#include <color_fragment>",
            `
 #include <color_fragment>
 vec3 s=stonePos+stonePos.y*vec3(.62,-1.,.83);
 float mottle=coat(s*1.45)*.22+coat(s*8.)*.115+grain(floor(s*49.))*.085;
 // Fine grain fades with distance. Broad drifting shadows tie terrain and architecture together.
 float farField=smoothstep(8.,58.,length(vViewPosition));
 vec3 cover=vec3(stonePos.xz*.034+sunClock*vec2(.014,.007),0.).xzy;
 float canopy=smoothstep(.38,.76,coat(cover)*.72+coat(cover*2.25)*.28);
 diffuseColor.rgb*=mix(.76+mottle,.97,farField)*mix(vec3(1.06,1.04,1.),vec3(.67,.76,.89),canopy);
 `,
          )
          .replace(
            "#include <opaque_fragment>",
            `
 float grazing=pow(clamp(1.-abs(dot(normal,normalize(vViewPosition))),0.,1.),4.);
 outgoingLight+=vec3(.068,.048,.034)*grazing;
 #include <opaque_fragment>`,
          );
      if (m.userData.polished) {
        Object.assign(prog.uniforms, waterMirror.uniforms);
        prog.fragmentShader =
          "uniform sampler2D mirrorMap;uniform float mirrorEnabled;uniform mat4 mirrorMatrix;\n" +
          prog.fragmentShader.replace(
            "#include <opaque_fragment>",
            `
        if(mirrorEnabled>.5){
         vec4 proj=mirrorMatrix*vec4(stonePos,1.);
         vec2 uv=.5+.5*proj.xy/proj.w;
         vec2 jitter=.002*normal.xy;
         vec2 vertical=vec2(.0,.005);
         vec3 reflected=texture2D(mirrorMap,uv+jitter).rgb*.4;
         reflected+=texture2D(mirrorMap,uv+jitter+vertical).rgb*.3;
         reflected+=texture2D(mirrorMap,uv+jitter-vertical).rgb*.3;
         float sheen=.085+.35*pow(1.-abs(dot(normal,normalize(vViewPosition))),2.);
         outgoingLight+=min(reflected,vec3(2.))*sheen*vec3(.83,.94,1.);
        }
        #include <opaque_fragment>`,
          );
      }
      if (m.userData.terrain) {
        prog.uniforms.landGrass = { value: surfacePair("grass")[0] };
        prog.uniforms.turfNormal = { value: surfacePair("grass")[2] };
        prog.uniforms.rockNormal = { value: surfacePair("rock")[2] };
        prog.uniforms.landRock = { value: surfacePair("rock")[0] };
        prog.fragmentShader =
          "uniform sampler2D landGrass, landRock, turfNormal, rockNormal;\n" +
          prog.fragmentShader
            .replace(
              "#include <normal_fragment_maps>",
              `
 #ifdef USE_NORMALMAP_TANGENTSPACE
 vec3 groundN = mix(texture2D(normalMap,vNormalMapUv).xyz,texture2D(turfNormal,stonePos.xz*.48).xyz,green);
 groundN = mix(groundN,texture2D(rockNormal,cragUV).xyz,bluff)*2.-1.;
 groundN.xy *= normalScale * mix(1.,.42,smoothstep(8.,58.,length(vViewPosition)));
 normal = normalize(tbn * groundN);
 #else
 #include <normal_fragment_maps>
 #endif
 `,
            )
            .replace(
              "#include <map_fragment>",
              `
 vec3 face=normalize(cross(dFdx(stonePos),dFdy(stonePos)));
 float patchiness=coat(stonePos*.29)*.68+coat(stonePos*1.63)*.32;
 float bluff=smoothstep(.12,.43,1.-abs(face.y)+.18*(patchiness-.5));
 float green=smoothstep(.29,.76,patchiness+clamp(diffuse.g-diffuse.r,-.24,.23));
 vec3 soil=texture2D(map,vMapUv).rgb;
 vec3 turf=texture2D(landGrass,stonePos.xz*.48).rgb*vec3(.85,1.04,.72);
 vec2 cragUV=(stonePos.xz+stonePos.y*vec2(.61,.47))*.22;
 vec3 crag=texture2D(landRock,cragUV).rgb;
 diffuseColor.rgb*=mix(mix(soil,turf,green),crag*vec3(.86,.88,1.),bluff);
`,
            );
      }
    };
  });
  const lamps = [];
  function lamp(x, y, z, col, intensity, radius) {
    let a = new T.PointLight(col, intensity, radius);
    a.position.set(x, y, z);
    scene.add(a);
    lamps.push(a);
  }
  if (
    !skyChapter &&
    !expedition &&
    ((mode === 4 && chambersMode) ||
      (mode === 3 && !frontierRequested && !scene.userData.rainmaker))
  ) {
    for (let side of [-1, 1])
      lamp(
        side * (mode === 4 ? 7 : 3),
        3,
        mode === 4 ? 2 : -4,
        side < 0 ? 0x50e2ff : 0xff9835,
        90,
        17,
      );
    lamp(0, 6, -10, 0xffcb66, 165, 24);
    let tiles = [],
      gold = [];
    for (let i = 0; i < 170; i++) {
      let a = i * 2.4,
        l = 26 + (i % 23) * 2.2,
        h = 6 + 27 * (0.5 + 0.5 * cos(i * 2.8)),
        x = sin(a) * l,
        z = cos(a) * l;
      tiles.push([x, h * 0.42 - 8, z, 1.7, h, 1.7, 0x202139, 0, a, 0.06]);
      gold.push([x, h * 0.92 - 8, z, 1.77, 0.08, 1.77, 0xffcb82, 0, a]);
    }
    batch(scene, cube, tiles, false);
    batch(scene, cube, gold, false, new T.MeshBasicMaterial());
    if (mode === 4) {
      let wheel = group(scene, 0, 12, -25);
      for (let i = 0; i < 9; i++)
        ring(wheel, 0, 0, -i * 0.5, 6 + i * 0.88, i % 2 ? 0xf6bb65 : 0x82e3ff);
      for (let i = 0; i < 72; i++) {
        let a = (i * PI) / 36;
        box(
          wheel,
          0xffcf85,
          10 * cos(a),
          10 * sin(a),
          0,
          i % 6 ? 1 : 4,
          0.079,
          0.1,
          true,
        ).rotation.z = a;
      }
      wheel.name = "orrery";
    }
  }
  if (!expedition && mode === 0) lamp(0, 6, -9, 0xffaa39, 220, 26);
  for (let m of loops)
    if (
      m.material.isMeshBasicMaterial &&
      m.material.color.r > 0.7 &&
      !m.material.userData.hot
    ) {
      m.material.color.multiplyScalar(1.8);
      m.material.userData.hot = true;
    }
  const studio = scene.getObjectByName("Atelier");
  if (studio && !isSoftware) {
    for (const side of [-1, 1]) {
      const wick = new T.PointLight(0xffac4e, 4.6, 3.6);
      wick.position.set(side * 1.57, 2.06, -1.55);
      studio.add(wick);
      lamps.push(wick);
    }
  }
  const lightPath = scene.getObjectByName("Lantern walk")?.userData.lightPath;
  const orrery = scene.getObjectByName("orrery");
  artTick = () => {
    for (const light of lamps) light.visible = graphics.level < 2;
    lightPath?.();
    if (orrery) orrery.rotation.z = time * 0.056;
    if (mode === 2) {
      ambient.intensity = base + 0.32 * (1 - u.night.value);
      sun.intensity = 3.33 - 2.57 * u.night.value;
    }
    for (let i = 0; i < points.length; i++)
      points[i].material.opacity = 0.68 + 0.22 * sin(i + time * 0.85);
  };
}
function filmPass() {
  let target = new T.WebGLRenderTarget(1, 1, {
    type: renderer.extensions.has("EXT_color_buffer_float")
      ? T.HalfFloatType
      : T.UnsignedByteType,
    depthTexture: new T.DepthTexture(1, 1),
    samples: 0,
  });
  let bloom = new T.WebGLRenderTarget(1, 1, { depthBuffer: false }),
    blur = bloom.clone();
  let quad = new T.Mesh(new T.PlaneGeometry(2, 2)),
    ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  quad.frustumCulled = false;
  const shafts = makeShaftPass(target.depthTexture);
  let u = {
    beams: { value: null },
    beamGain: { value: 0 },
    src: { value: target.texture },
    lightMap: { value: bloom.texture },
    depthMap: { value: target.depthTexture },
    texel: { value: new T.Vector2() },
    axis: { value: new T.Vector2() },
    flare: { value: new T.Vector3() },
    realm: { value: 0 },
    viewScale: { value: new T.Vector2() },
  };
  function pass(fragmentShader) {
    return new T.ShaderMaterial({
      uniforms: u,
      depthTest: false,
      depthWrite: false,
      vertexShader:
        "varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader:
        `varying vec2 coord;uniform sampler2D src,depthMap,lightMap,beams;uniform float beamGain;uniform vec2 texel,axis,viewScale;uniform vec3 flare;uniform float realm;
 ` + fragmentShader,
    });
  }
  let soften = pass(`void main(){
 vec3 c=vec3(0.);
 for(int i=-5;i<=5;i++){
 float f=float(i);vec3 rgb=texture2D(src,coord+f*axis).rgb;
 if(axis.x>0.)rgb=max(vec3(0.),rgb-.64)*.78;
 c+=rgb*exp(-.105*f*f);
 }
 gl_FragColor=vec4(c*.185,1.);}`);
  let composite = pass(`
 float dist(vec2 p){return .055/(1.00006471-texture2D(depthMap,p).r);}
 vec3 reconstruct(vec2 p,float z){return vec3((p*2.-1.)*viewScale,-1.)*z;}
 void main(){
 vec2 uv=coord;float z=dist(uv);
 vec3 center=reconstruct(uv,z);
 vec3 normalV=cross(dFdx(center),dFdy(center));
 normalV*=inversesqrt(max(dot(normalV,normalV),1e-18));
 float radius=clamp(.32/(z*viewScale.y*texel.y),3.,44.);
vec3 rgb=texture2D(src,uv).rgb;
 float ao=0.;vec3 haze=vec3(0.);vec3 scatter=vec3(0.);
 for(int i=0;i<9;i++){
 float j=float(i);vec2 v=vec2(cos(2.4*j),sin(2.4*j));vec2 probe=uv+v*texel*(1.5+radius*(j+.5)/9.);
 vec3 delta=reconstruct(probe,dist(probe))-center;
 float gap=length(delta);
 // Only geometry above the tangent plane shades the receiver.
 float cosine=dot(normalV,delta)/max(gap,.001);
 ao+=max(cosine-.08,0.)*(1.-smoothstep(.1,1.3,gap));
 haze+=texture2D(lightMap,uv+v*texel*(j*3.2)).rgb;
 vec2 samp=mix(uv,flare.xy,j*.058);
 scatter+=texture2D(lightMap,samp).rgb;
 }
 rgb*=1.-min(.55,.148*ao)*(1.-smoothstep(35.,80.,z));
 rgb+=.018*haze+.24*texture2D(lightMap,uv).rgb;
 vec3 mistLight=mix(vec3(1.,.71,.38),vec3(.42,.64,1.),step(2.5,realm));
 if(beamGain>0.){
   vec3 veil=texture2D(beams,uv).rgb;
   float depthFog=veil.g*(realm==3.?.34:.77)*smoothstep(2.,14.,z);
   rgb*=1.-depthFog*.47;
   rgb+=veil.r*beamGain*mistLight+depthFog*vec3(.134,.189,.264);
   rgb+=veil.b*mistLight*beamGain*4.;
 }

 rgb+=scatter*.017*flare.z*max(0.,1.-length(uv-flare.xy));
 // Cool ambient occlusion with warm highlights. Preserve color in sunlit clouds.
 float luminance=dot(rgb,vec3(.2126,.7152,.0722));
 rgb*=mix(vec3(.87,1.01,1.16),vec3(1.06,1.02,.98),smoothstep(.025,.52,luminance));
 rgb*=.93;
 rgb+=vec3(.001,.004,.008);
 rgb=mix(vec3(.004,.012,.022),rgb,1.-.085*exp(-rgb.g*3.));
 rgb=(rgb*(2.14*rgb+.079))/(rgb*(2.05*rgb+.62)+.142);
 rgb=mix(vec3(dot(rgb,vec3(.2126,.7152,.0722))),rgb,.93);
 rgb*=1.-.38*dot(uv-.5,uv-.5);
 gl_FragColor=vec4(rgb,1.);
 #include <colorspace_fragment>
 gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy,vec2(19.16,97.23)))*43758.545)-.5)*.016;
 }`);
  return () => {
    let w = canvas.width,
      h = canvas.height;
    // Resolve subpixel railings and branches on fast devices only.
    const samples =
      graphics.level === 0 && !isSoftware && w * h <= 2800000 ? 4 : 0;
    if (target.samples !== samples) {
      target.dispose();
      target.samples = samples;
    }
    if (target.width !== w || target.height !== h) {
      target.setSize(w, h);
      bloom.setSize(Math.ceil(w / 4), Math.ceil(h / 4));
      blur.setSize(bloom.width, bloom.height);
      u.texel.value.set(1 / w, 1 / h);
    }
    u.viewScale.value.set(
      1 / cam.projectionMatrix.elements[0],
      1 / cam.projectionMatrix.elements[5],
    );
    const f = sun.position
      .clone()
      .sub(sun.target.position)
      .normalize()
      .add(cam.position)
      .project(cam);
    u.flare.value.set(f.x * 0.5 + 0.5, f.y * 0.5 + 0.5, f.z < 1 ? 1 : 0);
    renderer.setRenderTarget(target);
    renderer.render(film?.establish ? scene : film?.stage?.set || scene, cam);
    const beams = shafts(ortho, w, h);
    u.beams.value = beams;
    u.beamGain.value = beams
      ? (mode === 2 ? 0.132 : 0.062) * min(1, sun.intensity / 3)
      : 0;
    u.realm.value = mode;
    quad.material = soften;
    u.src.value = target.texture;
    u.axis.value.set(3 / w, 0);
    renderer.setRenderTarget(blur);
    renderer.render(quad, ortho);
    u.src.value = blur.texture;
    u.axis.value.set(0, 3 / h);
    renderer.setRenderTarget(bloom);
    renderer.render(quad, ortho);
    u.src.value = target.texture;
    quad.material = composite;
    renderer.setRenderTarget(null);
    renderer.render(quad, ortho);
  };
}
function drawScene() {
  artTick();
  adjustCover();
  updateWaterMirror();
  if (!quality || graphics.level >= 2)
    return renderer.render(
      film?.establish ? scene : film?.stage?.set || scene,
      cam,
    );
  if (!cinema) cinema = filmPass();
  cinema();
}
function planetSurface(a, s, c) {
  const kind = [0x88af5c, 0xfb9d65, 0x5aab98, 0xacc6f5, 0xda90cd].indexOf(c);
  if (kind >= 0 && !isSoftware && typeof window !== "undefined")
    return geologicalPlanet(a, s, kind);
  let globe = mesh(a, new T.IcosahedronGeometry(1, 5), c, 0, 0, 0, s);
  globe.material = globe.material.clone();
  globe.material.flatShading = false;
  dress(globe, 0, 16, 8, 0.14);
  globe.material.onBeforeCompile = (shader) => {
    shader.vertexShader =
      "varying vec3 globePosition;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        "#include <begin_vertex>\n globePosition=position;",
      );
    shader.fragmentShader =
      `varying vec3 globePosition;
 float gHash(vec2 x){return fract(sin(dot(x,vec2(12.543,83.2)))*42717.319);}
 float flow(vec2 p){vec2 s=floor(p);vec2 q=fract(p);q=q*q*(3.-2.*q);return mix(mix(gHash(s),gHash(s+vec2(1,0)),q.x),mix(gHash(s+vec2(0,1)),gHash(s+1.),q.x),q.y);}
 ` +
      shader.fragmentShader
        .replace(
          "#include <color_fragment>",
          `
 #include <color_fragment>
 vec3 g=globePosition;
 vec2 uvp=vec2(g.x*3.+g.z,12.*g.y+2.*g.z);
 float baseFlow=flow(uvp);
 float eddy=flow(uvp*3.+baseFlow*3.);
 float band=sin(g.y*105.+eddy*1.3+baseFlow*6.)*.21;
 diffuseColor.rgb*=.53+baseFlow*.6+eddy*.28+band;
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.78,.81,.93),smoothstep(.77,1.,abs(g.y)+.09*eddy));
 `,
        )
        .replace(
          "#include <opaque_fragment>",
          `outgoingLight+=vec3(.17,.45,.51)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.);
 #include <opaque_fragment>`,
        );
  };
  return globe;
}
function featherTrees(parent, leaves) {
  if (isSoftware) return;
  const petals = [],
    twigs = [];
  let rng = seeded(333);
  for (let [x, y, z, w, h, d, c] of leaves) {
    for (let i = 0; i < 48; i++) {
      let a = i * 2.39996,
        cy = rng(2) - 1,
        l = sqrt(1 - cy * cy),
        b = 0.16 + rng(0.21);
      petals.push([
        x + cos(a) * l * w,
        y + cy * h,
        z + sin(a) * l * d,
        w * b,
        h * b * 0.62,
        d * b,
        c,
        rng(0.83),
        a,
        rng(1) - 0.5,
      ]);
    }
    twigs.push([
      x,
      y - h * 0.9,
      z,
      0.12 * w,
      h * 1.8,
      0.12 * d,
      0x563537,
      0.3,
      x,
      0.5,
    ]);
  }
  const clustered = mode === 0 && leaves.length > 585;
  groundCover(
    parent,
    clustered ? new T.OctahedronGeometry(1) : ball,
    petals,
    new T.MeshLambertMaterial(),
    clustered ? 30 : 36,
  );
  groundCover(parent, rod, twigs, new T.MeshLambertMaterial(), 45);
}
let cloudMap, alpineMap;
const dawnReady = { value: 0 };
function mountainLight(u) {
  if (isSoftware || expedition || skyChapter || mode === 1) return;
  if (!alpineMap) {
    alpineMap = new T.TextureLoader().load(
      new URL("alpine.webp", sheetBase).href,
      () => {
        dawnReady.value = 1;
      },
    );
    alpineMap.colorSpace = T.SRGBColorSpace;
    alpineMap.wrapS = T.MirroredRepeatWrapping;
  }
  u.rangeMap = { value: alpineMap };
  u.rangeReady = dawnReady;
  sky.material.fragmentShader =
    "uniform sampler2D rangeMap; uniform float rangeReady;\n" +
    sky.material.fragmentShader.replace(
      "gl_FragColor=vec4(c,1.);",
      `
 // Two mirrored hemispheres meet at the lateral meridians, fixed in world space.
 float longitude=atan(v.x,-v.z)/3.14159265;
 float latitude=asin(clamp(v.y,-1.,1.));
 float bearing=realm==4.?-.11:realm==2.?.24:.085;
 vec2 st=vec2(.5+longitude+bearing,.244+latitude*1.23);
 vec3 peaks=texture2D(rangeMap,st).rgb;
 float weight=smoothstep(-.03,.15,st.y)*(1.-smoothstep(.79,1.,st.y));
 float twilight=max(night,realm==4.?.42:0.);
 vec3 tint=mix(vec3(1.09,1.03,1.05),vec3(.34,.43,.94),twilight);
 float glow=smoothstep(.42,.99,peaks.r);
 vec3 rangeLight=peaks*tint*(1.12+glow*1.55);
 rangeLight+=mix(vec3(.038,.047,.059),vec3(.019,.017,.044),twilight);
 if(realm==4.)rangeLight+=vapor*vec3(.31,.21,.55);
 if(realm==3.)rangeLight+=vapor*vec3(.86,.36,.67);
 c=mix(c,rangeLight,rangeReady*weight*(realm==3.?.79:.96));
 gl_FragColor=vec4(c,1.);`,
    );
}

function installSky(u) {
  if (typeof window === "undefined") return;
  cloudMap ??= new T.TextureLoader().load(
    new URL(
      "firmament.png",
      document.currentScript?.src ||
        document.querySelector('script[src*="game.js"]')?.src ||
        location.href,
    ).href,
  );
  cloudMap.colorSpace = T.SRGBColorSpace;
  u.stars = { value: cloudMap };
  u.board = { value: +!!expedition };
  sky.material.fragmentShader =
    "uniform sampler2D stars;uniform float board;\n" +
    sky.material.fragmentShader.replace(
      "gl_FragColor=vec4(c,1.);",
      `
 vec3 facing=normalize(v*mat3(viewMatrix));
 vec2 galactic=vec2(.5+atan(v.x,-v.z)/6.283185,.5+asin(clamp(v.y,-1.,1.))/3.14159);
 vec2 envelope=.5+facing.xy*vec2(.62,.81);
 vec2 skyUV=mix(galactic,envelope,board);
 vec3 vapor=texture2D(stars,skyUV).rgb;
 float blendAmount=board>.5?1.:smoothstep(0.,.1,min(galactic.x,1.-galactic.x));
 float exposed=realm==1.?1.:(realm==3.||realm==4.? .68:night*.65);
 vec3 ink=realm==3.?vec3(1.8,.56,1.56):realm==4.?vec3(.61,.8,1.47):vec3(1.1);
 c=mix(c,c*(board>.5?.06:.33)+vapor*ink*1.6,exposed*blendAmount);
 gl_FragColor=vec4(c,1.);`,
    );
}
function lakeMaterial(col, reflect = true) {
  if (isSoftware && !skyChapter)
    return new T.MeshLambertMaterial({
      color: col,
      transparent: true,
      opacity: 0.83,
      depthWrite: false,
    });

  const waterShader = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: {
      sea: { value: C(col) },
      clock: wind,
      mirrorEnabled: { value: 0 },
      mirrorMap: { value: null },
      mirrorMatrix: { value: new T.Matrix4() },
      lightVector: { value: sun.position },
      fogLight: { value: scene.fog.color },
    },
    vertexShader: `
 varying vec3 wp;
 void main(){wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}
 `,
    fragmentShader: `
 uniform vec3 sea,fogLight;
 uniform float clock,mirrorEnabled;
 uniform vec3 lightVector;
 uniform mat4 mirrorMatrix;
 uniform sampler2D mirrorMap;
 varying vec3 wp;
 float wave(vec2 p){
 float value=0.;float a=.52;
 for(int i=0;i<5;i++){
 value+=a*sin(p.x+sin(p.y*1.34+clock*.46)+clock*(.61+float(i)*.13));
 p=mat2(1.61,-1.11,1.11,1.61)*p;
 a*=.54;}
 return value;}
 void main(){
 vec3 eye=normalize(cameraPosition-wp);
 vec2 p=wp.xz*vec2(1.12,2.4);
 float v=wave(p);
 vec3 norm=normalize(vec3(.56*(v-wave(p+vec2(.11,0.))),1.,v-wave(p+vec2(0.,.1))));
 vec3 r=reflect(-eye,norm);
 float fres=pow(1.-max(0.,dot(eye,norm)),3.);
 vec3 reflected=mix(fogLight,vec3(.07,.26,.33),smoothstep(0.,.8,r.y));
 float gloss=0.;
 if(mirrorEnabled>.5){
   vec4 mirrorClip=mirrorMatrix*vec4(wp,1.);
   vec2 uv=.5+.5*mirrorClip.xy/max(.001,mirrorClip.w);
   float micro=sin(dot(wp.xz,vec2(3.7,14.))+clock*1.8+v);
   uv+=vec2(norm.x*.021, norm.z*.055+.0019*micro);
   vec2 edge=min(uv,1.-uv);
   gloss=smoothstep(0.,.065,min(edge.x,edge.y));
   vec3 image=texture2D(mirrorMap,uv).rgb;
   reflected=mix(reflected,image*vec3(.92,.98,1.),gloss*.94);
 }
 float sun=pow(max(0.,dot(r,normalize(lightVector))),120.);
 vec3 c=mix(sea*vec3(.17,.44,.43)+vec3(.015,.052,.05)*v,reflected,mix(.24,.44,gloss)+fres*mix(.62,.50,gloss));
 c+=vec3(1.,.77,.38)*(sun*2.6+pow(sun,4.)*4.);
 c=mix(c,fogLight,smoothstep(48.,365.,distance(cameraPosition,wp)));
 gl_FragColor=vec4(c,.79+.21*fres);
 #include <colorspace_fragment>
 }`,
  });
  return reflect ? registerWaterMirror(waterShader) : waterShader;
}
// Keep a small tessellated meadow around the active animal, even at distant springs.
function meadow(land, region) {
  const size = 16,
    pool = [],
    shades = [
      0x849a56, 0xd2a343, 0xa5ab83, 0x937da1, 0xafb43e, 0xe2a653, 0x749261,
      0xb58eb6, 0xcdb657,
    ];
  let last = "",
    v = new T.Object3D();
  const blade = new T.BufferGeometry();
  blade.setAttribute(
    "position",
    new T.Float32BufferAttribute(
      [
        -0.046, 0, 0, 0.046, 0, 0, -0.03, 0.62, 0.073, 0.03, 0.62, 0.073, 0, 1,
        0.215,
      ],
      3,
    ),
  );
  blade.setIndex([0, 2, 1, 1, 2, 3, 2, 4, 3]);
  blade.computeVertexNormals();
  const mat = new T.MeshLambertMaterial({ side: T.DoubleSide });
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.clock = wind;
    shader.vertexShader =
      "uniform float clock;\n" +
      shader.vertexShader.replace(
        "#include <begin_vertex>",
        `
 #include <begin_vertex>
 vec3 stem=instanceMatrix[3].xyz;
 transformed.x+=.18*sin(clock*2.+stem.x*.68+stem.z*.31)*position.y*position.y;`,
      );
  };
  for (let i = 0; i < 9; i++) {
    let m = new T.InstancedMesh(blade, mat, 2400);
    m.receiveShadow = true;
    m.frustumCulled = false;
    scene.add(m);
    pool.push(m);
  }
  return () => {
    let cx = Math.round(p.x / size),
      cz = Math.round(p.z / size),
      key = cx + "/" + cz;
    let visible = quality && graphics.level < 3 && p.y - land(p.x, p.z) < 20;
    for (let o of pool) o.visible = visible;
    if (!visible || key === last) return;
    last = key;
    let used = [];
    for (let x = cx - 1; x <= cx + 1; x++)
      for (let z = cz - 1; z <= cz + 1; z++) {
        let old = pool.find((m) => m.userData.x === x && m.userData.z === z);
        if (old) {
          used.push(old);
          continue;
        }
        let m = pool.find(
          (o) =>
            !used.includes(o) &&
            (o.userData.x == null ||
              abs(o.userData.x - cx) > 1 ||
              abs(o.userData.z - cz) > 1),
        );
        m.userData = { x, z };
        used.push(m);
        let rand = seeded(140000 + x * 491 + z),
          j = 0;
        for (let k = 0; k < 2400; k++) {
          let u = (x + rand() - 0.5) * size,
            w = (z + rand() - 0.5) * size,
            y = land(u, w);
          if (y < 0.28 || y > 58 || (abs(u) < 36 && abs(w) < 36)) continue;
          v.position.set(u, y - 0.062, w);
          v.rotation.y = rand(tau);
          v.scale.set(1.1, 0.3 + rand(0.72), 1);
          v.updateMatrix();
          m.setMatrixAt(j, v.matrix);
          m.setColorAt(
            j++,
            C(shades[region(u, w)]).multiplyScalar(0.46 + rand(0.84)),
          );
        }
        m.count = j;
        m.instanceMatrix.needsUpdate = true;
        if (m.instanceColor) m.instanceColor.needsUpdate = true;
      }
  };
}
function riverFestival(city, lake) {
  let fleet = group(),
    cloth = [0xc94226, 0xffda83, 0x18736f],
    vessels = [];
  for (let i = 0; i < 7; i++) {
    let ship = group(fleet);
    vessels.push(ship);
    mesh(ship, round, 0x673931, 0, 0.06, 0, 0.43, 0.28, 1.43);
    mesh(ship, rod, 0x6a4035, 0, 1.21, 0, 0.04, 2.4, 0.04);
    let sail = new T.BufferGeometry();
    sail.setAttribute(
      "position",
      new T.Float32BufferAttribute(
        [
          0, 0.57, -0.06, 0, 2.37, 0, 0.16, 0.74, 1.12, -0.09, 0.6, -0.84, 0,
          2.28, -0.04, 0, 0.61, 0,
        ],
        3,
      ),
    );
    sail.computeVertexNormals();
    mesh(
      ship,
      sail,
      new T.MeshStandardMaterial({ color: cloth[i % 3], side: T.DoubleSide }),
    );
  }
  let banners = [];
  for (let j = 0; j < 18; j++) {
    let side = j % 2 ? 1 : -1,
      x = side * (6.52 + (j % 3) * 0.12),
      z = 9 - j * 1.92;
    mesh(city, rod, 0x734628, x, 2, z, 0.053, 6, 0.053);
    let b = box(
      city,
      cloth[j % 3],
      x + side * 0.53,
      4.27,
      z,
      1.06,
      1.37,
      0.048,
    );
    banners.push(b);
    box(city, 0xffb743, x + side * 0.53, 3.67, z, 1.12, 0.084, 0.067, true);
  }
  return (t) => {
    fleet.visible = lake.position.y > -1.51;
    fleet.position.y = lake.position.y;
    vessels.forEach((a, i) => {
      let z = 39 - ((t * 1.4 + i * 12) % 84);
      a.position.set(
        7 * sin(z * 0.13) + sin(i * 3.45) * 0.47,
        0.065 * sin(t * 1.7 + i),
        z,
      );
      a.rotation.set(
        0.032 * sin(i + t),
        Math.atan(0.91 * cos(z * 0.13)),
        0.065 * cos(t * 1.7 + i),
      );
    });
    banners.forEach((b, i) => (b.rotation.y = 0.29 * sin(t * 2 + i)));
  };
}
function squall(state) {
  const count = 975,
    positions = new Float32Array(count * 6);
  const g = new T.BufferGeometry(),
    a = new T.BufferAttribute(positions, 3);
  g.setAttribute("position", a);
  const snow = state.region === 10 || state.region === 1;
  const b = new T.LineSegments(
    g,
    new T.LineBasicMaterial({
      color: snow ? 0xffffff : 0xa2e8ff,
      opacity: snow ? 0.59 : 0.38,
      transparent: true,
      depthWrite: false,
    }),
  );
  let rand = seeded(state.code + 37);
  const drops = seq(count, () => [rand(46), rand(30), rand(48)]);
  b.frustumCulled = false;
  scene.add(b);
  return (t, wet) => {
    b.visible = wet;
    if (!wet) return;
    for (let i = 0; i < count; i++) {
      let [x, y, z] = drops[i],
        k = 6 * i;
      let u = ((x + t * 4) % 46) - 23,
        v = 15 - ((y + t * (snow ? 3 : 20)) % 30);
      positions[k] = u;
      positions[k + 1] = v;
      positions[k + 2] = z - 24;
      positions[k + 3] = u + (snow ? 0.072 : 0.151);
      positions[k + 4] = v - (snow ? 0.08 : 0.79);
      positions[k + 5] = z - 24;
    }
    a.needsUpdate = true;
    b.position.copy(p);
  };
}
