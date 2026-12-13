// A reflected camera sees only the skyline, architecture and large scenery.
// Keep it on a separate layer so it can never draw its own water surface.
let waterMirror = null;
function registerWaterMirror(material) {
  if (
    !renderer.isWebGLRenderer ||
    isSoftware ||
    skyChapter ||
    expedition ||
    (mode !== 0 && !onCoast() && !material.userData.polished)
  )
    return material;
  const mirror = new T.PerspectiveCamera();
  mirror.layers.set(29);
  const state = {
    owner: scene,
    uniforms: material.userData.polished
      ? {
          mirrorEnabled: { value: 0 },
          mirrorMap: { value: null },
          mirrorMatrix: { value: new T.Matrix4() },
        }
      : material.uniforms,
    material,
    mirror,
    surface: null,
    target: null,
    last: -Infinity,
    plane: new T.Plane(),
    clip: new T.Vector4(),
    corner: new T.Vector4(),
    aim: V(),
    skyCenter: V(),
  };
  waterMirror = state;
  material.addEventListener("dispose", () => {
    state.target?.dispose();
    if (waterMirror === state) waterMirror = null;
  });
  return material;
}

function selectReflectedScenery(state) {
  const leaves = new Set(leafTiles.map((t) => t.mesh));
  scene.traverse((o) => {
    // The river mirror is at most 640 pixels wide. Keep the original shore
    // colors and normals, but sample every third vertex on its terrain grid.
    if (
      mode === 0 &&
      o.material?.userData?.terrain &&
      o.geometry.type === "PlaneGeometry"
    ) {
      const { widthSegments: w, heightSegments: h } = o.geometry.parameters;
      if (w % 3 === 0 && h % 3 === 0) {
        const g = o.geometry.clone(),
          idx = [];
        for (let row = 0; row < h; row += 3)
          for (let col = 0; col < w; col += 3) {
            const a = row * (w + 1) + col,
              b = a + 3 * (w + 1);
            idx.push(a, b, a + 3, b, b + 3, a + 3);
          }
        g.setIndex(idx);
        state.riverbed = new T.Mesh(g, o.material);
        state.riverbed.layers.set(29);
        state.land = o;
        return;
      }
    }
    if (o.material === state.material) {
      state.surface = o;
      return;
    }
    if (
      o.isLight ||
      o === sky ||
      (o.isMesh &&
        !o.material.transparent &&
        !leaves.has(o) &&
        (state.material.userData.polished ||
          (o.isInstancedMesh && o.count < 750) ||
          o.geometry.type === "PlaneGeometry" ||
          (!o.isInstancedMesh && Math.max(o.scale.x, o.scale.y, o.scale.z) >= 1.15)))
    )
      o.layers.enable(29);
  });
  if (state.riverbed) state.land.add(state.riverbed);
}

// Mirror the viewing basis across y = h. Make the water the near clip plane
// so submerged banks cannot occlude buildings from below the surface.
function setMirrorView(state, h) {
  const { mirror, aim, plane, clip, corner } = state;
  mirror.position.copy(cam.position);
  mirror.position.y = 2 * h - cam.position.y;
  cam.getWorldDirection(aim);
  aim.y *= -1;
  mirror.up.set(0, 1, 0).applyQuaternion(cam.quaternion);
  mirror.up.y *= -1;
  mirror.lookAt(aim.add(mirror.position));
  mirror.updateMatrixWorld();
  mirror.projectionMatrix.copy(cam.projectionMatrix);
  plane
    .setComponents(0, 1, 0, -h + 0.025)
    .applyMatrix4(mirror.matrixWorldInverse);
  clip.set(plane.normal.x, plane.normal.y, plane.normal.z, plane.constant);
  corner
    .set(Math.sign(clip.x), Math.sign(clip.y), 1, 1)
    .applyMatrix4(cam.projectionMatrixInverse);
  const span = corner.dot(clip);
  if (span < 0.015) return false;
  clip.multiplyScalar(2 / span);
  const e = mirror.projectionMatrix.elements;
  e[2] = clip.x;
  e[6] = clip.y;
  e[10] = clip.z + 1;
  e[14] = clip.w;
  mirror.projectionMatrixInverse.copy(mirror.projectionMatrix).invert();
  return true;
}

function updateWaterMirror() {
  const state = waterMirror;
  if (!state || scene !== state.owner) return;
  const u = state.uniforms;
  if (
    !quality ||
    graphics.level >= 2 ||
    (film?.stage && !film.establish) ||
    !sun.shadow.map
  ) {
    u.mirrorEnabled.value = 0;
    return;
  }
  if (!state.surface) selectReflectedScenery(state);
  const surface = state.surface;
  if (
    !surface ||
    !surface.visible ||
    !surface.parent.visible ||
    surface.parent.parent?.visible === false ||
    cam.position.y <= surface.position.y + 0.06
  ) {
    u.mirrorEnabled.value = 0;
    return;
  }
  // The shader projects world positions through the last capture, allowing
  // camera motion and ripples at full rate between mirror refreshes.
  const low = graphics.level === 1;
  if (u.mirrorEnabled.value && time - state.last < (low ? 0.095 : 0.049))
    return;
  if (
    !setMirrorView(
      state,
      surface.position.y + (state.material.userData.polished ? 0.03 : 0),
    )
  ) {
    u.mirrorEnabled.value = 0;
    return;
  }
  const scale = Math.min(
    0.45,
    (low ? 360 : 640) / Math.max(canvas.width, canvas.height),
  );
  const width = Math.max(1, Math.round(canvas.width * scale));
  const height = Math.max(1, Math.round(canvas.height * scale));
  if (!state.target) {
    state.target = new T.WebGLRenderTarget(width, height, {
      type: renderer.extensions.has("EXT_color_buffer_float")
        ? T.HalfFloatType
        : T.UnsignedByteType,
    });
  }
  state.target.setSize(width, height);
  const previous = renderer.getRenderTarget();
  const shadow = renderer.shadowMap;
  const auto = shadow.autoUpdate,
    forced = shadow.needsUpdate;
  state.skyCenter.copy(sky.position);
  try {
    shadow.autoUpdate = shadow.needsUpdate = false;
    sky.position.copy(state.mirror.position);
    renderer.setRenderTarget(state.target);
    renderer.render(scene, state.mirror);
    u.mirrorMatrix.value.multiplyMatrices(
      state.mirror.projectionMatrix,
      state.mirror.matrixWorldInverse,
    );
    u.mirrorMap.value = state.target.texture;
    u.mirrorEnabled.value = 1;
    state.last = time;
  } finally {
    sky.position.copy(state.skyCenter);
    renderer.setRenderTarget(previous);
    shadow.autoUpdate = auto;
    shadow.needsUpdate = forced;
  }
}
