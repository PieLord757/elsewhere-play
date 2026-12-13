// Sun dynasty. Trace the district once, then sample a single RGBA8 volume
// for masonry, ground and moving characters. RGB stores two diffuse bounces.
// Alpha stores sky visibility. Direct light still comes from the moving sun.
function districtRadiance(root, ground) {
  const width = 76,
    height = 24,
    depth = 68;
  const slab = width * height,
    count = slab * depth;
  const origin = new T.Vector3(-38, -4, -42);
  const pigment = new Uint32Array(count);
  const index = (x, y, z) => x + width * y + slab * z;
  // A sentinel layer stops marches at open boundaries.
  const skyCell = 0x1000000;
  for (let z = 0; z < depth; z++)
    for (let x = 0; x < width; x++) {
      const h = ground(x + origin.x + 0.5, z + origin.z + 0.5) - origin.y;
      for (let y = 0; y < height; y++) {
        pigment[index(x, y, z)] =
          !x ||
          !y ||
          !z ||
          x === width - 1 ||
          y === height - 1 ||
          z === depth - 1
            ? skyCell
            : y + 0.5 <= h
              ? 0x886333
              : 0;
      }
    }
  // Sub-probe trim and dynamic objects receive light without blocking it.
  const transform = new T.Matrix4(),
    bounds = new T.Box3(),
    tint = new T.Color();
  function stamp(mesh) {
    if (
      !mesh.isMesh ||
      mesh.geometry.type === "TorusGeometry" ||
      mesh.material?.transparent ||
      mesh.material?.isMeshBasicMaterial
    )
      return;
    const geo = mesh.geometry;
    if (!geo.boundingBox) geo.computeBoundingBox();
    for (let i = 0; i < (mesh.isInstancedMesh ? mesh.count : 1); i++) {
      if (mesh.isInstancedMesh) {
        mesh.getMatrixAt(i, transform);
        transform.premultiply(mesh.matrixWorld);
      } else transform.copy(mesh.matrixWorld);
      bounds.copy(geo.boundingBox).applyMatrix4(transform);
      bounds.min.sub(origin);
      bounds.max.sub(origin);
      const a = bounds.min,
        b = bounds.max;
      if (Math.min(b.x - a.x, b.y - a.y, b.z - a.z) < 0.35) continue;
      if (mesh.instanceColor) mesh.getColorAt(i, tint);
      else if (mesh.material?.color) tint.copy(mesh.material.color);
      else tint.setHex(0xeac28a);
      // Pack linear albedo to keep the ray traversal cache small.
      const c =
        (Math.min(218, tint.r * 255) << 16) |
        (Math.min(218, tint.g * 255) << 8) |
        Math.min(218, tint.b * 255) |
        1;
      for (
        let z = Math.max(1, Math.round(a.z));
        z < Math.min(depth - 1, b.z - 0.5);
        z++
      )
        for (
          let y = Math.max(1, Math.round(a.y));
          y < Math.min(height - 1, b.y - 0.5);
          y++
        )
          for (
            let x = Math.max(1, Math.round(a.x));
            x < Math.min(width - 1, b.x - 0.5);
            x++
          )
            pigment[index(x, y, z)] = c;
    }
  }
  for (const name of ["SunCity", "ClockTemple"]) {
    const structure = root.getObjectByName(name);
    if (!structure) continue;
    structure.updateWorldMatrix(true, true);
    structure.traverse(stamp);
  }
  // Integer offsets along a unit direction. No component jumps over the
  // one-cell boundary. The same quadrature is shared by every probe.
  const steps = 16,
    rays = 32;
  function path(x, y, z) {
    const offsets = new Int32Array(steps);
    for (let j = 1; j <= steps; j++)
      offsets[j - 1] = index(
        Math.round(j * x),
        Math.round(j * y),
        Math.round(j * z),
      );
    return offsets;
  }
  const sphere = [];
  for (let i = 0; i < rays; i++) {
    const y = 1 - (2 * (i + 0.5)) / rays,
      r = Math.sqrt(1 - y * y),
      theta = i * 2.39996323;
    sphere.push(path(Math.cos(theta) * r, y, Math.sin(theta) * r));
  }
  function hit(start, offsets) {
    for (let i = 0; i < steps; i++) {
      const id = start + offsets[i],
        c = pigment[id];
      if (c) return c === skyCell ? -1 : id;
    }
    return -1;
  }
  // Direct illumination on exposed voxel faces at the dynasty sun angle.
  const angle = V(42 * cos(1.2), 13 + 16 * sin(PI / 3), -45).normalize();
  const sunRay = path(angle.x, angle.y, angle.z),
    faces = [width, -slab, 1, -1, slab, -width];
  const incidence = [angle.y, -angle.z, angle.x, 0, 0, 0],
    lit = new Float32Array(count * 3);
  const surfaces = [];
  for (let i = 0; i < count; i++) {
    const p = pigment[i];
    if (!p || p === skyCell) continue;
    let incoming = 0,
      open = -1;
    for (let f = 0; f < 6; f++) {
      const air = i + faces[f];
      if (pigment[air]) continue;
      if (open === -1) open = air;
      if (f < 3 && hit(air, sunRay) === -1)
        incoming = Math.max(incoming, incidence[f]);
    }
    if (open === -1) continue;
    surfaces.push(i, open);
    // Reflected radiance, including a small diffuse skylight component.
    lit[3 * i] = ((p >> 16) * (0.12 + incoming)) / 255;
    lit[3 * i + 1] = (((p >> 8) & 255) * (0.15 + 0.72 * incoming)) / 255;
    lit[3 * i + 2] = ((p & 255) * (0.2 + 0.39 * incoming)) / 255;
  }
  const indirect = lit.slice();
  for (let k = 0; k < surfaces.length; k += 2) {
    const i = surfaces[k],
      air = surfaces[k + 1],
      p = pigment[i];
    let r = 0,
      g = 0,
      b = 0;
    for (const ray of sphere) {
      const other = hit(air, ray);
      if (other < 0 || other === i) continue;
      r += lit[other * 3];
      g += lit[other * 3 + 1];
      b += lit[other * 3 + 2];
    }
    const norm = 1 / (255 * rays);
    indirect[i * 3] += r * (p >> 16) * norm;
    indirect[i * 3 + 1] += g * ((p >> 8) & 255) * norm;
    indirect[i * 3 + 2] += b * (p & 255) * norm;
  }
  const data = new Uint8Array(count * 4);
  for (let i = 0; i < count; i++) {
    if (pigment[i]) continue;
    let r = 0,
      g = 0,
      b = 0,
      sky = 0;
    for (let j = 0; j < rays; j++) {
      const other = hit(i, sphere[j]);
      if (other < 0) {
        if (j < rays / 2) sky++;
        continue;
      }
      r += indirect[other * 3];
      g += indirect[other * 3 + 1];
      b += indirect[other * 3 + 2];
    }
    data[4 * i] = Math.min(255, (r * 510) / rays);
    data[4 * i + 1] = Math.min(255, (g * 510) / rays);
    data[4 * i + 2] = Math.min(255, (b * 510) / rays);
    data[4 * i + 3] = (sky * 510) / rays;
  }
  const volume = new T.Data3DTexture(data, width, height, depth);
  volume.magFilter = volume.minFilter = T.LinearFilter;
  volume.needsUpdate = true;
  return { volume, origin, size: new T.Vector3(width, height, depth) };
}

function prepareBounce(root, ground = () => 0) {
  if (typeof window === "undefined" || isSoftware) return () => {};
  const { volume, origin, size } = districtRadiance(root, ground);
  const weight = { value: 0 },
    gain = { value: 1 };
  // The existing input dispatcher ignores menus, films and repeats, and
  // storyStart releases this handler when the player leaves the scene.
  const prior = extraKey;
  extraKey = (code) => {
    if (code !== "KeyG") return prior?.(code);
    if (!weight.value) {
      tell("Return to the Sun dynasty to compare light");
      return;
    }
    gain.value = 1 - gain.value;
    tell(gain.value ? "Bounced light on" : "Bounced light off");
  };
  let installed = false;
  function install() {
    // Chain material-specific code after atmosphere() has configured it.
    const seen = new Set();
    root.traverse((o) => {
      const m = o.material;
      if (
        !o.isMesh ||
        !m ||
        seen.has(m) ||
        m.transparent ||
        (!m.isMeshStandardMaterial && !m.isMeshLambertMaterial)
      )
        return;
      if (!seen.size) m.addEventListener("dispose", () => volume.dispose());
      seen.add(m);
      const previous = m.onBeforeCompile,
        key = m.customProgramCacheKey();
      m.customProgramCacheKey = () => key + "-dynasty-probes";
      m.onBeforeCompile = function (shader, renderer) {
        previous.call(this, shader, renderer);
        shader.uniforms.dynastyField = { value: volume };
        shader.uniforms.dynastyOrigin = { value: origin };
        shader.uniforms.dynastySize = { value: size };
        shader.uniforms.dynastyWeight = weight;
        shader.uniforms.dynastyGain = gain;
        shader.vertexShader =
          "varying vec3 dynastyPos;\n" +
          shader.vertexShader.replace(
            "#include <project_vertex>",
            `
          #include <project_vertex>
          vec4 dynastyPoint=vec4(transformed,1.);
          #ifdef USE_INSTANCING
            dynastyPoint=instanceMatrix*dynastyPoint;
          #endif
          dynastyPos=(modelMatrix*dynastyPoint).xyz;`,
          );
        shader.fragmentShader =
          `
          varying vec3 dynastyPos;
          uniform highp sampler3D dynastyField;
          uniform vec3 dynastyOrigin, dynastySize;
          uniform float dynastyWeight, dynastyGain;
        ` +
          shader.fragmentShader.replace(
            "#include <lights_fragment_end>",
            `
          #if defined(RE_IndirectDiffuse)
            vec3 nDynasty=inverseTransformDirection(normal,viewMatrix);
            vec3 probe=(dynastyPos+.68*nDynasty-dynastyOrigin)/dynastySize;
            vec3 margin=min(probe,1.-probe)*dynastySize;
            float influence=dynastyWeight*smoothstep(.5,4.,min(min(margin.x,margin.z),margin.y));
            vec4 gathered=texture(dynastyField,probe);
            vec3 openness=mix(vec3(.22,.28,.39),vec3(.87,.91,1.),gathered.a);
            irradiance=mix(irradiance,irradiance*openness+gathered.rgb*1.5*dynastyGain,influence);
          #endif
          #include <lights_fragment_end>`,
          );
      };
    });
  }
  return (era) => {
    if (!installed) {
      install();
      installed = true;
    }
    // Avoid frozen light from buildings that have disappeared.
    weight.value = smooth(0.52, 0.95, era) * (1 - smooth(1.08, 1.78, era));
  };
}
