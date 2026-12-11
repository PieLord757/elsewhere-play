// Keep the transfer in world space. The same curve drives the camera, core and luminous ribbons.
function spiritBridge(floor) {
  const root = group();
  root.visible = false;
  const thread = seq(4, (i) => {
    const geo = new T.PlaneGeometry(1, 1, 1, 60);
    const material = new T.MeshBasicMaterial({
      color: [0x7cfaff, 0xffdb69, 0xfff8e0, 0x85ffce][i],
      transparent: true,
      depthWrite: false,
      side: T.DoubleSide,
      blending: T.AdditiveBlending,
    });
    const a = new T.Mesh(geo, material);
    a.frustumCulled = false;
    root.add(a);
    return a;
  });
  const halo = seq(3, (i) =>
    ring(
      root,
      0,
      0,
      0,
      1,
      new T.MeshBasicMaterial({
        color: i === 1 ? 0x5ffff5 : 0xffe1a1,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    ),
  );
  const count = 380,
    geo = new T.BufferGeometry(),
    cloud = new T.BufferAttribute(new Float32Array(count * 3), 3);
  geo.setAttribute("position", cloud);
  const sparks = new T.Points(
    geo,
    glimmers(
      new T.PointsMaterial({
        color: 0xffe6a9,
        size: 0.093,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    ),
  );
  sparks.frustumCulled = false;
  root.add(sparks);
  const tmp = V(),
    right = V(),
    up = V(0, 1, 0);
  return function (a, dir, wisp, light, bird) {
    root.visible = a.u < 1;
    let u = a.u,
      k = smooth(0.05, 0.93, u),
      arc = sin(k * PI),
      dist = a.from.distanceTo(a.to);
    right.set(cos(a.dir), 0, -sin(a.dir));
    const height = clamp(dist * 0.17, 2.3, 7);
    function path(v) {
      tmp
        .lerpVectors(a.from, a.to, v)
        .addScaledVector(
          right,
          sin(v * PI) * min(3, dist * 0.24) * cos(v * PI),
        );
      tmp.y =
        max(tmp.y, floor(tmp.x, tmp.z)) +
        mix(1.25, 0.74, v) +
        height * sin(v * PI);
      return tmp;
    }
    const head = path(k).clone();
    wisp.position.copy(head);
    light.position.copy(head);
    light.intensity = 35 + arc * 82;
    wisp.scale.setScalar(0.16 + 0.23 * arc);
    thread.forEach((m, i) => {
      const attr = m.geometry.attributes.position;
      for (let j = 0; j <= 60; j++) {
        const f = j / 60,
          v = clamp(k - f * 0.65 * (1 - smooth(0.71, 1, u)));
        const angle = 12 * v + u * 5 + i * PI * 0.5,
          r = (0.1 + 0.52 * sin(PI * v)) * (1 - f);
        const width = (i === 0 ? 0.13 : 0.076) * (1 - f) * (0.45 + arc);
        let c = path(v)
          .addScaledVector(right, cos(angle) * r)
          .addScaledVector(up, sin(angle) * r);
        for (let side = 0; side < 2; side++) {
          let w = (side ? 1 : -1) * width;
          attr.setXYZ(
            j * 2 + side,
            c.x + right.x * w,
            c.y + w * sin(angle + 1),
            c.z + right.z * w,
          );
        }
      }
      attr.needsUpdate = true;
      m.material.opacity = 0.87 * (1 - smooth(0.85, 1, u));
    });
    for (let j = 0; j < count; j++) {
      const f = (j * 0.61803 + u * 0.9) % 1,
        v = clamp(k - f * 0.46),
        angle = j * 2.39996 + 5 * u;
      const r = f * (0.33 + 2 * arc + smooth(0.68, 0.96, u) * 3);
      let c = path(v).addScaledVector(right, r * cos(angle));
      cloud.setXYZ(
        j,
        c.x + 0.55 * r * sin(j * 37),
        c.y + r * sin(angle),
        c.z + 0.55 * r * cos(j * 34),
      );
    }
    cloud.needsUpdate = true;
    sparks.material.opacity = 1 - smooth(0.84, 1, u);
    halo.forEach((m, i) => {
      let t = clamp((u - 0.56 - i * 0.056) * 3.25);
      m.position.copy(a.to);
      m.position.y += 0.7 + t * (i === 1 ? 1 : 0.24);
      m.scale.setScalar(0.01 + 5 * (1 - (1 - t) ** 2));
      m.rotation.x = PI / 2 + (i - 1) * 0.26;
      m.rotation.y = 0.24 * sin(i + u * 3);
      m.material.opacity = sin(t * PI);
    });
    const end = a.to.clone().addScaledVector(up, bird ? 0.5 : 1.46);
    const travel = cam.position.clone().lerp(
      end
        .clone()
        .addScaledVector(dir, -(bird ? 8 : 5.8) * zoom)
        .addScaledVector(up, 0.65)
        .addScaledVector(right, 0.98),
      k,
    );
    travel
      .addScaledVector(right, arc * min(4, 1.4 + dist * 0.13))
      .addScaledVector(up, arc * (height + 0.7));
    travel.y = max(travel.y, floor(travel.x, travel.z) + 1.1);
    const gaze = a.from
      .clone()
      .addScaledVector(up, 1.46)
      .lerp(end, k)
      .addScaledVector(dir, 6)
      .lerp(head, arc * 0.94);
    cam.position.copy(travel);
    cam.lookAt(gaze);
    cam.rotateZ(0.065 * sin(tau * k) * arc);
    cam.fov = fov() + arc * 14;
    cam.updateProjectionMatrix();
    if (!a.chime && u > 0.67) {
      a.chime = true;
      note(38, 1.3);
    }
  };
}
