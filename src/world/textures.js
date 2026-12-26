import * as THREE from 'three';

// Loads verified Poly Haven CC0 PBR texture sets (Diffuse + Normal GL + Roughness)
// and generates high-craft procedural canvas textures for Gujarati signboards,
// road markings, alpha-card palm fronds/leaves, rangoli, and GJ number plates.

const TEX_NAMES = [
  'asphalt', 'sandstone', 'plaster_cream', 'plaster_damaged',
  'marble', 'sand', 'paving', 'wood', 'rock', 'concrete', 'earth', 'grass'
];

export const textures = {
  pbr: {},
  signboards: [],
  palmFrond: null,
  neemCluster: null,
  marigold: null,
  rangoli: null,
  zebra: null,
  roadDash: null,
  plateGJ: null,
  windowLit: null,
  windowDark: null,
  contactShadow: null,
};

function setupTex(tex, isColor, repX = 1, repY = 1) {
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repX, repY);
  tex.anisotropy = 4;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  return tex;
}

export async function loadAllTextures(onProgress) {
  const loader = new THREE.TextureLoader();
  let done = 0;
  const total = TEX_NAMES.length * 3;

  const loadOne = (url, isColor) => new Promise((resolve) => {
    loader.load(
      url,
      (t) => {
        setupTex(t, isColor);
        done++;
        if (onProgress) onProgress(done / total);
        resolve(t);
      },
      undefined,
      () => {
        done++;
        if (onProgress) onProgress(done / total);
        resolve(null);
      }
    );
  });

  await Promise.all(TEX_NAMES.map(async (name) => {
    const [diff, nor, rough] = await Promise.all([
      loadOne(`./textures/${name}_diff.jpg`, true),
      loadOne(`./textures/${name}_nor.jpg`, false),
      loadOne(`./textures/${name}_rough.jpg`, false),
    ]);
    textures.pbr[name] = { diff, nor, rough };
  }));

  // Procedural crisp alpha/decal textures
  textures.palmFrond = createPalmFrondTexture();
  textures.neemCluster = createNeemLeafTexture();
  textures.rangoli = createRangoliTexture();
  textures.zebra = createZebraTexture();
  textures.roadDash = createRoadDashTexture();
  textures.plateGJ = createGJPlateTexture('GJ 37 B 4108');
  textures.contactShadow = createContactShadowTexture();
  textures.signboards = createGujaratiSignboards();
  textures.facadeOverlay = createFacadeWindowTexture();
  return textures;
}

// Helper to create a properly tiled PBR material from a Poly Haven set
export function makePBRMaterial(name, opts = {}) {
  const set = textures.pbr[name] || {};
  const rx = opts.repX ?? 1;
  const ry = opts.repY ?? 1;

  const cloneMap = (t, isColor) => {
    if (!t) return null;
    const c = t.clone();
    c.needsUpdate = true;
    setupTex(c, isColor, rx, ry);
    return c;
  };

  return new THREE.MeshStandardMaterial({
    color: opts.color ?? 0xffffff,
    map: cloneMap(set.diff, true),
    normalMap: cloneMap(set.nor, false),
    normalScale: new THREE.Vector2(opts.normalScale ?? 0.8, opts.normalScale ?? 0.8),
    roughnessMap: cloneMap(set.rough, false),
    roughness: opts.roughness ?? 0.9,
    metalness: opts.metalness ?? 0.02,
    emissive: opts.emissive ?? 0x000000,
    emissiveIntensity: opts.emissiveIntensity ?? 0,
    side: opts.side ?? THREE.FrontSide,
  });
}

// Layered realistic palm frond alpha card (never green blobs!)
function createPalmFrondTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 512);

  // Central woody stem
  ctx.strokeStyle = '#5c5a32';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(128, 510);
  ctx.quadraticCurveTo(126, 260, 128, 22);
  ctx.stroke();

  // Individual tapering leaflets on both sides
  const pairs = 28;
  for (let i = 0; i < pairs; i++) {
    const t = i / (pairs - 1);
    const y = 490 - t * 455;
    const len = Math.sin(t * Math.PI * 0.92 + 0.1) * 116;
    const droop = (1 - t) * 28 + 14;
    const shade = 52 + Math.floor(Math.sin(i * 1.7) * 14 + t * 18);
    const green = 78 + Math.floor(Math.cos(i * 1.3) * 16 + t * 22);
    const col = `rgb(${shade}, ${green}, 36)`;

    for (const dir of [-1, 1]) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(128, y);
      ctx.quadraticCurveTo(128 + dir * len * 0.52, y - droop * 0.35, 128 + dir * len, y + droop);
      ctx.quadraticCurveTo(128 + dir * len * 0.48, y + 6, 128, y + 5);
      ctx.closePath();
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

// Layered neem/banyan leaf cluster alpha card
function createNeemLeafTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);

  // Twigs
  ctx.strokeStyle = '#4f4030';
  ctx.lineWidth = 4;
  for (let i = 0; i < 6; i++) {
    const ang = (i / 6) * Math.PI * 2 + 0.3;
    ctx.beginPath();
    ctx.moveTo(128, 128);
    ctx.lineTo(128 + Math.cos(ang) * 90, 128 + Math.sin(ang) * 90);
    ctx.stroke();
  }

  // Soft natural muted olive-green leaf blades
  let seed = 1337;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  for (let i = 0; i < 150; i++) {
    const r = Math.pow(rnd(), 0.65) * 108;
    const a = rnd() * Math.PI * 2;
    const lx = 128 + Math.cos(a) * r;
    const ly = 128 + Math.sin(a) * r;
    const ang = a + (rnd() - 0.5) * 1.4;
    const w = 7 + rnd() * 6;
    const l = 15 + rnd() * 14;
    const cr = 52 + Math.floor(rnd() * 28);
    const cg = 74 + Math.floor(rnd() * 34);
    const cb = 34 + Math.floor(rnd() * 18);
    ctx.save();
    ctx.translate(lx, ly);
    ctx.rotate(ang);
    ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, l * 0.5, w * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createContactShadowTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 60);
  g.addColorStop(0, 'rgba(10, 8, 6, 0.34)');
  g.addColorStop(0.55, 'rgba(10, 8, 6, 0.16)');
  g.addColorStop(1, 'rgba(10, 8, 6, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.needsUpdate = true;
  return tex;
}

function createZebraTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 128);
  ctx.fillStyle = 'rgba(232, 226, 212, 0.82)';
  for (let i = 0; i < 6; i++) {
    ctx.fillRect(10 + i * 41, 14, 24, 100);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createRoadDashTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 32;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 32);
  ctx.fillStyle = 'rgba(228, 218, 196, 0.72)';
  ctx.fillRect(8, 10, 56, 12);
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createGJPlateTexture(text) {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#e8c448'; // Commercial auto/taxi yellow
  ctx.fillRect(0, 0, 256, 64);
  ctx.strokeStyle = '#1b1b1b';
  ctx.lineWidth = 4;
  ctx.strokeRect(3, 3, 250, 58);
  ctx.fillStyle = '#141414';
  ctx.font = 'bold 30px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, 128, 34);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createRangoliTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 256, 256);
  const colors = ['#c44d39', '#e3a63e', '#f2e8d2', '#4c7a57', '#9e4770'];
  for (let ring = 4; ring >= 1; ring--) {
    const rad = ring * 26;
    ctx.fillStyle = colors[ring % colors.length];
    ctx.beginPath();
    ctx.arc(128, 128, rad, 0, Math.PI * 2);
    ctx.fill();
    // Petals
    const petals = ring * 4 + 4;
    ctx.fillStyle = colors[(ring + 1) % colors.length];
    for (let p = 0; p < petals; p++) {
      const a = (p / petals) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(128 + Math.cos(a) * rad * 0.85, 128 + Math.sin(a) * rad * 0.85, 10, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Crisp authentic Gujarati + English bazaar shop signboards
function createGujaratiSignboards() {
  const defs = [
    { bg: '#703425', fg: '#f3dfb6', main: 'શ્રી દ્વારકાધીશ પ્રસાદ', sub: 'PRASAD & CHAPPAN BHOG' },
    { bg: '#2c4658', fg: '#efe4cb', main: 'ગોમતી ધર્મશાળા', sub: 'GOMTI DHARAMSHALA · AC ROOMS' },
    { bg: '#485b3a', fg: '#f2e5c6', main: 'કાઠિયાવાડી ભોજનાલય', sub: 'PURE VEG THALI & CHAI' },
    { bg: '#5a3a26', fg: '#f0cf88', main: 'પટેલ કિરાણા સ્ટોર', sub: 'KIRANA & GENERAL STORE' },
    { bg: '#3e334a', fg: '#f2dec0', main: 'દ્વારકા સુવેનિયર હાઉસ', sub: 'SHANKH · TULSI MALA · IDOLS' },
    { bg: '#6e4724', fg: '#f5e6c8', main: 'જય મુરલીધર ટી સ્ટોલ', sub: 'MASALA CHAI · FAVDA · GATHIYA' },
    { bg: '#2f4b48', fg: '#ebdcb8', main: 'હોટેલ સમુદ્ર દર્શન', sub: 'HOTEL SAMUDRA DARSHAN' },
    { bg: '#7b3e2e', fg: '#f3dfc0', main: 'દ્વારકા બાંધણી સેન્ટર', sub: 'KUTCHI & BANDHANI SAREES' },
  ];

  return defs.map((d) => {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = d.bg;
    ctx.fillRect(0, 0, 512, 128);
    // Subtle weathering border
    ctx.strokeStyle = d.fg;
    ctx.lineWidth = 4;
    ctx.strokeRect(6, 6, 500, 116);
    ctx.strokeStyle = 'rgba(0,0,0,0.28)';
    ctx.lineWidth = 2;
    ctx.strokeRect(12, 12, 488, 104);
    ctx.fillStyle = d.fg;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 38px "Noto Sans Gujarati", system-ui, sans-serif';
    ctx.fillText(d.main, 256, 50);
    ctx.font = '600 18px system-ui, sans-serif';
    ctx.fillStyle = 'rgba(245, 234, 210, 0.85)';
    ctx.fillText(d.sub, 256, 94);

    // Subtle dust grime at bottom edge
    const g = ctx.createLinearGradient(0, 90, 0, 128);
    g.addColorStop(0, 'rgba(30,22,16,0)');
    g.addColorStop(1, 'rgba(30,22,16,0.32)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 90, 512, 38);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 4;
    return tex;
  });
}

// Building window/grime facade helper texture for crisp realism
function createFacadeWindowTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#d7cbb7';
  ctx.fillRect(0, 0, 256, 256);

  // Grime streaks from roofline
  for (let i = 0; i < 40; i++) {
    const x = (i * 29) % 256;
    const h = 30 + (i * 17) % 90;
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, 'rgba(62, 52, 42, 0.25)');
    g.addColorStop(1, 'rgba(62, 52, 42, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, 4 + (i % 5), h);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
