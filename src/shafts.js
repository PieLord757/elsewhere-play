// Integrate the sunlit part of each view ray. Reuse the sun shadow atlas
// and the opaque depth buffer instead of drawing the world again.
function makeShaftPass(depth) {
  const target = new T.WebGLRenderTarget(1, 1, { depthBuffer: false });
  const uniforms = {
    surfaceDepth: { value: depth },
    sunDepth: { value: null },
    inverseProjection: { value: new T.Matrix4() },
    eyeToSun: { value: new T.Matrix4() },
    nearFar: { value: new T.Vector2() },
    density: { value: 0 },
    volume: { value: null },
    eyeWorld: { value: new T.Matrix4() },
    drift: wind,
    layer: { value: new T.Vector2() },
  };
  const material = new T.ShaderMaterial({
    uniforms,
    depthTest: false,
    depthWrite: false,
    vertexShader:
      "varying vec2 st; void main(){st=uv; gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader: `
    #include <packing>
    uniform sampler2D surfaceDepth,sunDepth;
    uniform mat4 inverseProjection,eyeToSun;
    uniform vec2 nearFar;
    uniform float density,drift;
    uniform highp sampler3D volume;
    uniform mat4 eyeWorld;
    uniform vec2 layer;
    varying vec2 st;
    void main(){
      vec4 endpoint=inverseProjection*vec4(st*2.-1.,texture2D(surfaceDepth,st).r*2.-1.,1.);
      vec3 ray=endpoint.xyz/endpoint.w;
      float reach=min(length(ray),nearFar.y);
      vec3 start=eyeToSun[3].xyz;
      vec3 stepVector=mat3(eyeToSun)*normalize(ray)*reach/24.;
      float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
      vec3 tap=start+jitter*stepVector;
      // Integrate the same density field from every angle. Wind carries
      // shallow banks over the river, with thinner dust inside the library.
      vec3 stride=mat3(eyeWorld)*normalize(ray)*reach/24.;
      vec3 pos=eyeWorld[3].xyz+stride*jitter;
      float sum=0.,bank=0.,lit=0.;
      for(int i=0;i<24;i++){
        float interior=min(min(tap.x,tap.y),min(1.-tap.x,1.-tap.y));
        float visible=step(tap.z,unpackRGBAToDepth(texture2D(sunDepth,tap.xy)));
        float shaft=visible*smoothstep(0.,.045,interior)*step(0.,tap.z)*step(tap.z,1.);
        vec3 sampleAt=pos*vec3(.0017,.005,.0017)+drift*vec3(.0009,0.,.0004);
        float mist=texture(volume,sampleAt).r*.72+texture(volume,sampleAt*3.6).r*.28;
        float depth=abs(pos.y-layer.x);
        float amount=smoothstep(.32,.76,mist)*exp(-depth*layer.y);
        bank+=amount;
        lit+=amount*shaft;
        sum+=shaft;
        pos+=stride;
        tap+=stepVector;
      }
      float light=sum/24.*(1.-exp(-reach*density));
      gl_FragColor=vec4(light,bank*reach/1152.,lit*reach/1152.,1.);
    }`,
  });
  const quad = new T.Mesh(new T.PlaneGeometry(2, 2), material);
  quad.frustumCulled = false;
  return (camera, width, height) => {
    if (
      graphics.level !== 0 ||
      !sun.castShadow ||
      !sun.shadow.map ||
      (film?.stage && !film.establish) ||
      skyChapter ||
      expedition ||
      mode === 1
    )
      return null;
    target.setSize(Math.ceil(width / 4), Math.ceil(height / 4));
    uniforms.volume.value = orbitalField();
    uniforms.eyeWorld.value.copy(cam.matrixWorld);
    uniforms.layer.value.set(
      mode === 0 ? 1.6 : cam.position.y - 2.1,
      mode === 3 ? 0.47 : 0.235,
    );
    uniforms.sunDepth.value = sun.shadow.map.texture;
    uniforms.inverseProjection.value.copy(cam.projectionMatrixInverse);
    uniforms.eyeToSun.value.multiplyMatrices(
      sun.shadow.matrix,
      cam.matrixWorld,
    );
    uniforms.nearFar.value.set(cam.near, mode === 2 ? 70 : 55);
    uniforms.density.value = mode === 2 ? 0.016 : 0.023;
    renderer.setRenderTarget(target);
    renderer.render(quad, camera);
    return target.texture;
  };
}
