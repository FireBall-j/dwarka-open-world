import * as THREE from 'three';
import { WORLD } from '../config.js';

// Custom GLSL atmospheric sky dome (realistic gradient, clouds, sun halo, night stars & moon)
// + Custom GLSL Arabian Sea & Gomti Creek shader (smooth rolling waves, Fresnel sunset reflection lane, subtle shore tint, NO zebra stripes!)
export function buildSkyAndSea(scene) {
  // === SKY DOME ===
  const skyGeo = new THREE.SphereGeometry(1800, 32, 20);
  const skyMat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    uniforms: {
      uSunDir: { value: new THREE.Vector3(-0.6, 0.32, -0.4).normalize() },
      uTime: { value: 0 },
      uTopColor: { value: new THREE.Color('#3d6a99') },
      uHorizonColor: { value: new THREE.Color('#dfd5c3') },
      uSunColor: { value: new THREE.Color('#ffcf86') },
      uNightFactor: { value: 0.0 },
      uCloudOpacity: { value: 0.48 },
    },
    vertexShader: `
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(position);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform vec3 uSunDir;
      uniform float uTime;
      uniform vec3 uTopColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunColor;
      uniform float uNightFactor;
      uniform float uCloudOpacity;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }
      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.06;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y, 0.0, 1.0);
        vec3 sky = mix(uHorizonColor, uTopColor, pow(h, 0.58));

        // Sun glow & disc
        float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
        sky += uSunColor * pow(sunDot, 10.0) * 0.38 * (1.0 - uNightFactor * 0.85);
        sky += uSunColor * smoothstep(0.9965, 0.9992, sunDot) * 1.15 * (1.0 - uNightFactor);

        // Soft drifting coastal clouds above horizon
        if (dir.y > 0.02) {
          vec2 uv = dir.xz / (dir.y + 0.24) * 1.1 + vec2(uTime * 0.008, uTime * 0.004);
          float cl = fbm(uv * 1.6);
          float cloudMask = smoothstep(0.46, 0.78, cl) * smoothstep(0.02, 0.18, dir.y);
          vec3 cloudCol = mix(vec3(0.95, 0.93, 0.89), uSunColor * 1.05, 0.28 + 0.42 * pow(sunDot, 3.0));
          cloudCol = mix(cloudCol, vec3(0.18, 0.21, 0.28), uNightFactor * 0.85);
          sky = mix(sky, cloudCol, cloudMask * uCloudOpacity);
        }

        // Subtle crisp pinpoint stars & crescent moon at night
        if (uNightFactor > 0.05 && dir.y > 0.08) {
          vec3 sc = floor(dir * 195.0);
          float s = hash(sc.xz + sc.y * 57.1);
          float star = smoothstep(0.996, 0.9998, s) * uNightFactor * smoothstep(0.08, 0.32, dir.y);
          sky += vec3(0.92, 0.94, 1.0) * star * 0.95;
          vec3 moonDir = normalize(vec3(0.42, 0.46, -0.55));
          float m = max(dot(dir, moonDir), 0.0);
          sky += vec3(0.88, 0.9, 0.98) * smoothstep(0.997, 0.9988, m) * uNightFactor * 0.95;
          sky += vec3(0.4, 0.48, 0.62) * pow(m, 36.0) * uNightFactor * 0.32;
        }

        // Ground bounce below horizon so nothing turns harsh black
        if (dir.y < 0.0) {
          sky = mix(uHorizonColor, uHorizonColor * 0.72, clamp(-dir.y * 3.0, 0.0, 1.0));
        }

        gl_FragColor = vec4(sky, 1.0);
      }
    `,
  });
  const sky = new THREE.Mesh(skyGeo, skyMat);
  scene.add(sky);

  // === ARABIAN SEA & GOMTI CREEK ===
  const seaGeo = new THREE.PlaneGeometry(3000, 3000, 96, 96);
  seaGeo.rotateX(-Math.PI / 2);

  const seaMat = new THREE.ShaderMaterial({
    transparent: true,
    uniforms: {
      uTime: { value: 0 },
      uSunDir: { value: new THREE.Vector3(-0.6, 0.32, -0.4).normalize() },
      uSunColor: { value: new THREE.Color('#ffcb7d') },
      uDeepColor: { value: new THREE.Color('#193f4c') },
      uShallowColor: { value: new THREE.Color('#34686d') },
      uSkyColor: { value: new THREE.Color('#b6cad4') },
      uFogColor: { value: new THREE.Color('#dfd5c3') },
      uFogDensity: { value: 0.0014 },
      uNightFactor: { value: 0.0 },
      uOpacity: { value: 0.93 },
    },
    vertexShader: `
      uniform float uTime;
      varying vec3 vWorldPos;
      varying vec3 vNormalEst;
      void main() {
        vec3 p = position;
        float w1 = sin(p.x * 0.075 + uTime * 1.15) * 0.14;
        float w2 = cos(p.z * 0.092 + uTime * 0.92 + p.x * 0.03) * 0.10;
        float w3 = sin((p.x - p.z) * 0.14 + uTime * 1.55) * 0.05;
        p.y += w1 + w2 + w3;

        float dx = cos(p.x * 0.075 + uTime * 1.15) * 0.075 * 0.14
                 - sin(p.z * 0.092 + uTime * 0.92 + p.x * 0.03) * 0.03 * 0.10
                 + cos((p.x - p.z) * 0.14 + uTime * 1.55) * 0.14 * 0.05;
        float dz = -sin(p.z * 0.092 + uTime * 0.92 + p.x * 0.03) * 0.092 * 0.10
                 - cos((p.x - p.z) * 0.14 + uTime * 1.55) * 0.14 * 0.05;
        vNormalEst = normalize(vec3(-dx, 1.0, -dz));
        vec4 wp = modelMatrix * vec4(p, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: `
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uDeepColor;
      uniform vec3 uShallowColor;
      uniform vec3 uSkyColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform float uNightFactor;
      uniform float uOpacity;
      varying vec3 vWorldPos;
      varying vec3 vNormalEst;

      float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vnoise(vec2 p) {
        vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i+vec2(1.,0.)), f.x), mix(hash(i+vec2(0.,1.)), hash(i+vec2(1.,1.)), f.x), f.y);
      }

      void main() {
        vec3 viewDir = normalize(cameraPosition - vWorldPos);
        // Fine micro-ripples for realistic Arabian Sea shimmer (no zebra stripes!)
        vec2 wp = vWorldPos.xz;
        float r1 = vnoise(wp * 0.18 + vec2(uTime * 0.22, uTime * 0.11));
        float r2 = vnoise(wp * 0.42 - vec2(uTime * 0.17, uTime * 0.26));
        float r3 = vnoise(wp * 0.9 + vec2(uTime * 0.35, -uTime * 0.19));
        vec3 ripple = vec3((r1 - 0.5) * 0.14 + (r2 - 0.5) * 0.11 + (r3 - 0.5) * 0.06, 0.0,
                           (r2 - 0.5) * 0.14 + (r1 - 0.5) * 0.09);
        vec3 N = normalize(vNormalEst + ripple);

        // Fresnel sky reflection
        float fresnel = pow(1.0 - max(dot(viewDir, N), 0.0), 3.6);
        fresnel = clamp(fresnel * 0.85 + 0.06, 0.0, 0.92);

        // Slight turquoise variation for Gomti / shallow coast
        float shallowMask = smoothstep(-280.0, -75.0, vWorldPos.x) * 0.72 + (r1 * 0.18);
        vec3 baseWater = mix(uDeepColor, uShallowColor, clamp(shallowMask, 0.0, 1.0));
        vec3 col = mix(baseWater, uSkyColor, fresnel);

        // Smooth golden sun reflection lane
        vec3 halfV = normalize(normalize(uSunDir) + viewDir);
        float specBroad = pow(max(dot(N, halfV), 0.0), 48.0) * 0.65;
        float specTight = pow(max(dot(N, halfV), 0.0), 220.0) * 1.45;
        col += uSunColor * (specBroad + specTight) * (1.0 - uNightFactor * 0.85);

        // Gentle soft organic sea crest glints (very subtle, zero harsh stripes!)
        float foam = smoothstep(0.76, 0.92, r1 * 0.55 + r2 * 0.45) * 0.14 * (1.0 - uNightFactor * 0.6);
        col = mix(col, vec3(0.84, 0.86, 0.84), foam);

        // Atmospheric distance fog
        float dist = length(cameraPosition - vWorldPos);
        float fogAmt = 1.0 - exp(-pow(dist * uFogDensity, 2.0));
        col = mix(col, uFogColor, clamp(fogAmt, 0.0, 1.0));

        gl_FragColor = vec4(col, uOpacity);
      }
    `,
  });

  const sea = new THREE.Mesh(seaGeo, seaMat);
  sea.position.y = WORLD.seaLevel;
  sea.renderOrder = 1;
  scene.add(sea);

  // Dynamic Lights
  const sunLight = new THREE.DirectionalLight('#ffe4b8', 2.4);
  sunLight.position.set(-140, 95, -90);
  sunLight.castShadow = true;
  sunLight.shadow.mapSize.set(1024, 1024);
  sunLight.shadow.camera.near = 10;
  sunLight.shadow.camera.far = 480;
  const sc = 135;
  sunLight.shadow.camera.left = -sc;
  sunLight.shadow.camera.right = sc;
  sunLight.shadow.camera.top = sc;
  sunLight.shadow.camera.bottom = -sc;
  sunLight.shadow.bias = -0.0005;
  scene.add(sunLight);
  scene.add(sunLight.target);

  const hemiLight = new THREE.HemisphereLight('#c8dff2', '#8f7d65', 0.85);
  scene.add(hemiLight);

  const ambLight = new THREE.AmbientLight('#f2e6d4', 0.25);
  scene.add(ambLight);

  const fog = new THREE.FogExp2('#dfd5c3', 0.0014);
  scene.fog = fog;

  // Update lighting, sky, sea, fog continuously from timeOfDay (0..24) and weather
  const state = { nightFactor: 0, sunElevation: 0.5, isEvening: false };

  function update(timeOfDay, weather, elapsed, focusPos) {
    // Sun arc: sunrise ~6:00 East (+X), noon ~12:30 high, sunset ~18:45 West (-X over Arabian Sea!)
    const dayPhase = ((timeOfDay - 6.0) / 12.75) * Math.PI;
    const sunElev = Math.sin(dayPhase);
    const sunAz = Math.cos(dayPhase);
    const sunDir = new THREE.Vector3(sunAz * 0.88, Math.max(-0.25, sunElev), -0.36).normalize();

    const night = Math.max(0, Math.min(1, (-sunElev + 0.14) / 0.34));
    const golden = Math.max(0, 1 - Math.abs(sunElev - 0.14) / 0.26) * (1 - night * 0.5);
    const rainy = weather === 'rain' ? 1 : 0;
    const foggy = weather === 'fog' ? 1 : 0;

    state.nightFactor = night;
    state.sunElevation = sunElev;
    state.isEvening = timeOfDay >= 17.5 || timeOfDay <= 6.2;

    // Color interpolation
    const topDay = new THREE.Color('#2d6da8');
    const topGold = new THREE.Color('#5a6085');
    const topNight = new THREE.Color('#131b29');
    const topCol = topDay.clone().lerp(topGold, golden * 0.72).lerp(topNight, night);

    const horDay = new THREE.Color('#e8decb');
    const horGold = new THREE.Color('#efad6e');
    const horNight = new THREE.Color('#252d3c');
    const horCol = horDay.clone().lerp(horGold, golden * 0.85).lerp(horNight, night);

    if (rainy) {
      topCol.lerp(new THREE.Color('#4a535c'), 0.65);
      horCol.lerp(new THREE.Color('#7c8287'), 0.65);
    }

    const sunCol = new THREE.Color('#fff3d6').lerp(new THREE.Color('#ffad5c'), golden);

    skyMat.uniforms.uSunDir.value.copy(sunDir);
    skyMat.uniforms.uTime.value = elapsed;
    skyMat.uniforms.uTopColor.value.copy(topCol);
    skyMat.uniforms.uHorizonColor.value.copy(horCol);
    skyMat.uniforms.uSunColor.value.copy(sunCol);
    skyMat.uniforms.uNightFactor.value = night;
    skyMat.uniforms.uCloudOpacity.value = rainy ? 0.82 : (foggy ? 0.65 : 0.34);

    seaMat.uniforms.uTime.value = elapsed;
    seaMat.uniforms.uSunDir.value.copy(sunDir);
    seaMat.uniforms.uSunColor.value.copy(sunCol);
    seaMat.uniforms.uSkyColor.value.copy(horCol).lerp(topCol, 0.42);
    seaMat.uniforms.uDeepColor.value.copy(new THREE.Color('#193f4c').lerp(new THREE.Color('#11202c'), night));
    seaMat.uniforms.uShallowColor.value.copy(new THREE.Color('#34686d').lerp(new THREE.Color('#1d333c'), night));
    seaMat.uniforms.uFogColor.value.copy(horCol);
    seaMat.uniforms.uNightFactor.value = night;

    const fogD = foggy ? 0.0046 : (rainy ? 0.0028 : 0.00125);
    fog.color.copy(horCol);
    fog.density = fogD;
    seaMat.uniforms.uFogDensity.value = fogD;

    // Move shadow camera centered on player (so shadows stay crisp anywhere!)
    if (focusPos) {
      sunLight.target.position.set(focusPos.x, 2, focusPos.z);
      sunLight.position.set(
        focusPos.x + sunDir.x * 160,
        Math.max(24, sunDir.y * 160),
        focusPos.z + sunDir.z * 160
      );
      sky.position.set(focusPos.x, 0, focusPos.z);
    }

    sunLight.color.copy(sunCol);
    sunLight.intensity = (rainy ? 0.85 : 2.35) * (1 - night * 0.82) + night * 0.48;
    if (night > 0.7) {
      sunLight.color.lerp(new THREE.Color('#9cb4d6'), (night - 0.7) / 0.3);
    }

    // Keep ground readable at night (warm moonlit bounce, never crushed black/navy!)
    hemiLight.color.copy(new THREE.Color('#c8dff2').lerp(new THREE.Color('#4a5b78'), night));
    hemiLight.groundColor.copy(new THREE.Color('#8f7d65').lerp(new THREE.Color('#3e352c'), night));
    hemiLight.intensity = 0.88 - night * 0.36;
    ambLight.intensity = 0.24 + night * 0.16;
  }

  return { sky, sea, seaMat, skyMat, sunLight, hemiLight, fog, state, update };
}
