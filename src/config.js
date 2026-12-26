// Dwarka Open World — Real Dwarka Geography (compressed for gameplay)
// Coordinate convention:
//   +X = East, -X = West (Arabian Sea)
//   +Z = South (Gomti Creek / ISKCON), -Z = North (Main Bazaar / Rukmini / Okha Highway / Shivrajpur)
//   +Y = Up

export const WORLD = {
  size: 1200,
  seaLevel: 0.0,
  roadWidth: 8.5,
  footpathWidth: 2.2,
  templePos: { x: 0, z: 0 },
  templePlinthY: 3.4,
  spawnPos: { x: 0, z: 38 }, // On Swarg Dwar grand approach looking straight up at Jagat Mandir!
};

// All 18 real Dwarka POIs in accurate directional relation
export const POIS = [
  { id: 'dwarkadhish', name: 'Dwarkadhish Temple', gu: 'દ્વારકાધીશ મંદિર', x: 0, z: 0, radius: 22, type: 'temple', desc: 'Jagat Mandir — 5-storey sacred shrine on raised stone plinth.' },
  { id: 'gomti_ghat', name: 'Gomti Ghat', gu: 'ગોમતી ઘાટ', x: -12, z: 54, radius: 16, type: 'ghat', desc: '56 stone steps descending from Swarg Dwar to sacred Gomti Creek.' },
  { id: 'sudama_setu', name: 'Sudama Setu', gu: 'સુદામા સેતુ', x: 34, z: 68, radius: 20, type: 'bridge', desc: 'Pedestrian suspension bridge across Gomti Creek.' },
  { id: 'panchkui', name: 'Panchkui Tirth', gu: 'પંચકૂઈ તીર્થ', x: -48, z: 88, radius: 18, type: 'shrine', desc: 'Five ancient coastal freshwater wells linked to the Pandavas.' },
  { id: 'sharada_peeth', name: 'Sharada Peeth', gu: 'શારદા પીઠ', x: 40, z: -4, radius: 18, type: 'temple', desc: 'Historic Advaita matha courtyard beside Jagat Mandir.' },
  { id: 'samudra_narayan', name: 'Samudra Narayan', gu: 'સમુદ્ર નારાયણ', x: -64, z: 54, radius: 18, type: 'temple', desc: 'Coastal shrine at the Sangam where Gomti meets the Arabian Sea.' },
  { id: 'dwarka_beach', name: 'Dwarka Beach', gu: 'દ્વારકા બીચ', x: -120, z: -18, radius: 30, type: 'beach', desc: 'Golden Arabian Sea shoreline with fishing boats and peacocks.' },
  { id: 'gayatri', name: 'Gayatri Shaktipeeth', gu: 'ગાયત્રી શક્તિપીઠ', x: -96, z: -96, radius: 18, type: 'temple', desc: 'Peaceful coastal Shaktipeeth along the north-west sea road.' },
  { id: 'lighthouse', name: 'Dwarka Lighthouse', gu: 'દ્વારકા દીવાદાંડી', x: -136, z: -146, radius: 20, type: 'landmark', desc: 'Iconic black-and-white striped coastal tower with rotating beam.' },
  { id: 'bhadkeshwar', name: 'Bhadkeshwar Mahadev', gu: 'ભડકેશ્વર મહાદેવ', x: -162, z: -206, radius: 22, type: 'temple', desc: 'Enterable sea-rock Shiva temple surrounded by Arabian Sea waves.' },
  { id: 'iskcon', name: 'ISKCON Temple', gu: 'ઇસ્કોન મંદિર', x: 118, z: 122, radius: 24, type: 'temple', desc: 'Serene marble-domed complex south of Gomti Creek.' },
  { id: 'rukmini', name: 'Rukmini Devi Temple', gu: 'રુક્મિણી મંદિર', x: 158, z: -152, radius: 24, type: 'temple', desc: 'Carved 12th-century sandstone shrine north-east of the town.' },
  { id: 'shivrajpur', name: 'Shivrajpur Beach', gu: 'શિવરાજપુર બીચ', x: -58, z: -272, radius: 34, type: 'beach', desc: 'Clean turquoise coast along the Okha coastal highway.' },
  { id: 'nageshwar', name: 'Nageshwar Jyotirlinga', gu: 'નાગેશ્વર જ્યોતિર્લિંગ', x: 245, z: -268, radius: 32, type: 'temple', desc: 'Sacred Jyotirlinga with monumental seated Shiva statue.' },
  { id: 'gopi_talav', name: 'Gopi Talav', gu: 'ગોપી તળાવ', x: 186, z: -242, radius: 24, type: 'lake', desc: 'Sacred ochre-clay lake connected to Lord Krishna and the Gopis.' },
  { id: 'sudarshan_setu', name: 'Sudarshan Setu', gu: 'સુદર્શન સેતુ', x: -240, z: -292, radius: 36, type: 'bridge', desc: 'Drivable cable-stayed signature sea bridge to Bet Dwarka.' },
  { id: 'bet_dwarka', name: 'Bet Dwarka', gu: 'બેટ દ્વારકા', x: -348, z: -348, radius: 42, type: 'temple', desc: 'Sacred island across Sudarshan Setu with enterable temple.' },
  { id: 'hanuman_dandi', name: 'Hanuman Dandi', gu: 'હનુમાન દાંડી', x: -305, z: -395, radius: 22, type: 'temple', desc: 'Island shrine honoring Hanumanji and Makardhwaja.' },
];

// Notable named spots (not counted against 18 POIs)
export const LANDMARKS = {
  teenBatti: { x: 42, z: -98, name: 'Teen Batti Chowk' },
  railwayStation: { x: 196, z: -26, name: 'Dwarka Railway Station' },
  garage: { x: 96, z: -64, name: 'Dwarka Auto Garage' },
  mainBazaarCenter: { x: 10, z: -68, name: 'Main Bazaar' },
};

// Continuous straight road segments defining the real Dwarka street grid & highways
// Each segment: { x1, z1, x2, z2, width, bridge? }
export const ROAD_SEGMENTS = [
  // Temple Road (North-South east of temple? No, straight from Moksha Dwar N through Main Bazaar to Teen Batti & Okha Hwy)
  { id: 'temple_rd', x1: 0, z1: -30, x2: 0, z2: -98, width: 9.0 },
  // Bazaar east-west cross road (just north of temple compound)
  { id: 'bazaar_ew', x1: -88, z1: -42, x2: 112, z2: -42, width: 8.5 },
  // Teen Batti Chowk East-West highway (from coast road past Teen Batti to station/east)
  { id: 'teenbatti_ew', x1: -98, z1: -98, x2: 162, z2: -98, width: 9.5 },
  // Station connector road
  { id: 'station_rd', x1: 112, z1: -42, x2: 196, z2: -42, width: 8.5 },
  { id: 'station_ns', x1: 112, z1: -42, x2: 112, z2: -98, width: 8.5 },
  // West town parallel road
  { id: 'west_town_ns', x1: -56, z1: -42, x2: -56, z2: -98, width: 8.0 },
  // East town parallel road (Main Bazaar east)
  { id: 'east_town_ns', x1: 68, z1: -42, x2: 68, z2: -98, width: 8.0 },
  // Coastal road north-west: Samudra Narayan -> Dwarka Beach -> Gayatri -> Lighthouse -> Bhadkeshwar
  { id: 'coast_south', x1: -88, z1: 30, x2: -88, z2: -42, width: 8.5 },
  { id: 'coast_nw1', x1: -88, z1: -42, x2: -98, z2: -98, width: 8.5 },
  { id: 'coast_nw2', x1: -98, z1: -98, x2: -136, z2: -146, width: 8.0 },
  { id: 'coast_nw3', x1: -136, z1: -146, x2: -162, z2: -200, width: 7.5 },
  // Temple South/West & East plaza roads (stops cleanly outside Swarg Dwar 56 stone steps!)
  { id: 'plaza_west', x1: -88, z1: 30, x2: -10, z2: 30, width: 8.0 },
  { id: 'plaza_east', x1: 10, z1: 30, x2: 88, z2: 30, width: 8.0 },
  // Vehicular Gomti bridge on the east side connecting town to ISKCON / South bank
  { id: 'gomti_bridge_road', x1: 88, z1: 30, x2: 112, z2: -42, width: 8.5 },
  { id: 'south_bridge', x1: 88, z1: 30, x2: 88, z2: 110, width: 8.5, bridge: true },
  { id: 'iskcon_ew', x1: -50, z1: 110, x2: 132, z2: 110, width: 8.5 },
  // Okha Highway north from Teen Batti Chowk
  { id: 'okha_hwy1', x1: 42, z1: -98, x2: 42, z2: -210, width: 10.0 },
  { id: 'okha_hwy2', x1: 42, z1: -210, x2: -58, z2: -258, width: 9.5 },
  // Highway to Sudarshan Setu & Bet Dwarka
  { id: 'setu_approach', x1: -58, z1: -258, x2: -175, z2: -268, width: 9.5 },
  { id: 'sudarshan_setu', x1: -175, z1: -268, x2: -315, z2: -332, width: 10.5, bridge: true, cableStayed: true },
  { id: 'bet_road1', x1: -315, z1: -332, x2: -348, z2: -348, width: 8.0 },
  { id: 'bet_road2', x1: -348, z1: -348, x2: -305, z2: -395, width: 7.5 },
  // North-East highway to Rukmini, Gopi Talav & Nageshwar
  { id: 'rukmini_rd', x1: 112, z1: -98, x2: 158, z2: -152, width: 8.5 },
  { id: 'gopi_rd', x1: 158, z1: -152, x2: 186, z2: -242, width: 8.5 },
  { id: 'nageshwar_rd', x1: 186, z1: -242, x2: 245, z2: -258, width: 8.5 },
  { id: 'north_cross', x1: 42, z1: -210, x2: 186, z2: -242, width: 8.5 },
];

// Shortest distance from (px, pz) to any road segment centerline
export function distToRoad(px, pz) {
  let minD = Infinity;
  let nearestSeg = null;
  let minEdgeDist = Infinity;
  for (let i = 0; i < ROAD_SEGMENTS.length; i++) {
    const s = ROAD_SEGMENTS[i];
    const dx = s.x2 - s.x1;
    const dz = s.z2 - s.z1;
    const len2 = dx * dx + dz * dz;
    let t = ((px - s.x1) * dx + (pz - s.z1) * dz) / (len2 || 1);
    t = Math.max(0, Math.min(1, t));
    const cx = s.x1 + t * dx;
    const cz = s.z1 + t * dz;
    const d = Math.hypot(px - cx, pz - cz);
    const edge = d - s.width * 0.5;
    if (d < minD) {
      minD = d;
      nearestSeg = s;
    }
    if (edge < minEdgeDist) minEdgeDist = edge;
  }
  return { centerDist: minD, edgeDist: minEdgeDist, seg: nearestSeg };
}

// Compute terrain height at (x, z) — single source of truth for ground, roads, buildings, player, vehicles
export function getTerrainHeight(x, z) {
  // Bet Dwarka Island (north-west across Sudarshan Setu)
  const dBet = Math.hypot((x + 335) * 0.92, (z + 365) * 0.95);
  if (dBet < 92) {
    const edge = Math.max(0, 1 - dBet / 92);
    const islandH = -2.0 + Math.pow(edge, 0.55) * 5.2;
    return Math.max(islandH, getMainlandHeight(x, z));
  }

  // Bhadkeshwar sea rock promontory
  const dBhad = Math.hypot(x + 162, z + 206);
  if (dBhad < 26) {
    const e = Math.max(0, 1 - dBhad / 26);
    const rockH = -1.6 + Math.pow(e, 0.5) * 4.4;
    return Math.max(rockH, getMainlandHeight(x, z));
  }

  return getMainlandHeight(x, z);
}

function getMainlandHeight(x, z) {
  // Natural undulating coastal edge running roughly from (-118, +180) north-west past (-108, 0) and (-145, -180) to (-95, -310)
  let coastX = -102;
  if (z < 0) {
    coastX = -102 - Math.min(42, Math.abs(z) * 0.22) + Math.max(0, (-z - 190) * 0.48);
  } else {
    coastX = -102 - Math.sin(z * 0.015) * 14;
  }
  coastX += Math.sin(z * 0.04) * 5.5 + Math.cos(z * 0.018) * 7.0;

  // Sea on the west/north-west
  const distFromCoast = x - coastX;

  // Northern Shivrajpur coast curving east
  const northCoastZ = -295 + Math.sin(x * 0.012) * 14;
  const distFromNorth = z - northCoastZ;

  let h = 2.0;

  if (distFromCoast < 0) {
    // Beach slope down into Arabian Sea
    h = Math.max(-4.5, 1.8 + distFromCoast * 0.14);
  } else if (distFromCoast < 18) {
    h = 1.6 + (distFromCoast / 18) * 0.6;
  }

  if (distFromNorth < 0) {
    const nh = Math.max(-4.5, 2.0 + distFromNorth * 0.13);
    h = Math.min(h, nh);
  }

  // Gomti Creek channel running East-to-West south of Dwarkadhish Temple (~z = 66..80)
  // Connects to the sea on the west at x = coastX
  const creekCenterZ = 68 + Math.sin(x * 0.025) * 4.5 + Math.max(0, (x - 40) * 0.08);
  const creekHalfW = x < -40 ? 22 : (x < 60 ? 15 : 12);
  const dCreek = Math.abs(z - creekCenterZ);
  if (dCreek < creekHalfW + 14 && x > coastX - 30) {
    const t = Math.max(0, 1 - Math.max(0, dCreek - creekHalfW * 0.65) / 14);
    const creekDepth = -2.4;
    h = h * (1 - t) + creekDepth * t;
  }

  // Raised plinth/hill for Dwarkadhish Temple (Jagat Mandir) at (0, 0)
  // Keep south side steep/tight behind z=19 so the 56 Swarg Dwar stone steps stand proudly exposed!
  const dTemple = Math.hypot(x, z > 14 ? (z - 14) * 2.2 + 14 : z);
  if (dTemple < 34) {
    const t = Math.max(0, 1 - Math.max(0, dTemple - 18) / 16);
    const smooth = t * t * (3 - 2 * t);
    h = Math.max(h, 1.85 + smooth * (WORLD.templePlinthY - 1.95));
  }

  // Very subtle natural dunes/undulation away from town roads
  const inTown = x > -75 && x < 130 && z > -120 && z < 40;
  if (!inTown && h > 1.2) {
    h += Math.sin(x * 0.018) * Math.cos(z * 0.016) * 0.45;
  }

  // Flatten terrain smoothly under non-bridge roads
  if (h > 0.2) {
    const rd = distToRoad(x, z);
    if (rd.seg && !rd.seg.bridge && rd.centerDist < rd.seg.width * 0.72) {
      const target = (Math.abs(x) < 28 && Math.abs(z) < 28) ? WORLD.templePlinthY : 2.15;
      const blend = Math.max(0, 1 - Math.max(0, rd.centerDist - rd.seg.width * 0.48) / (rd.seg.width * 0.24));
      if (!(rd.seg.id === 'temple_rd' && z > -34)) {
        h = h * (1 - blend) + target * blend;
      }
    }
  }

  // Keep coastal road above water smoothly
  const coastRd = distToRoad(x, z);
  if (coastRd.seg && (coastRd.seg.id === 'coast_nw2' || coastRd.seg.id === 'coast_nw3' || coastRd.seg.id === 'coast_south' || coastRd.seg.id === 'coast_nw1' || coastRd.seg.id === 'setu_approach')) {
    if (coastRd.centerDist < coastRd.seg.width * 0.9) {
      const bt = 1 - coastRd.centerDist / (coastRd.seg.width * 0.9);
      h = Math.max(h, 1.9 * bt + h * (1 - bt));
    }
  }

  // Keep lighthouse promontory dry
  const dLh = Math.hypot(x + 136, z + 146);
  if (dLh < 22) {
    const t = Math.max(0, 1 - Math.max(0, dLh - 10) / 12);
    h = Math.max(h, 2.2 * t + h * (1 - t));
  }

  // Keep Sudarshan Setu eastern approach solid
  const dEastApp = Math.hypot(x + 175, z + 268);
  if (dEastApp < 22) {
    const t = Math.max(0, 1 - Math.max(0, dEastApp - 10) / 12);
    h = Math.max(h, 2.4 * t + h * (1 - t));
  }

  return h;
}

// Get ground/bridge deck height including Sudarshan Setu, Sudama Setu, and south Gomti bridge
export function getWalkableHeight(x, z) {
  let h = getTerrainHeight(x, z);

  // Sudarshan Setu arched cable-stayed bridge deck
  const s = ROAD_SEGMENTS.find(r => r.id === 'sudarshan_setu');
  if (s) {
    const dx = s.x2 - s.x1, dz = s.z2 - s.z1;
    const t = ((x - s.x1) * dx + (z - s.z1) * dz) / (dx * dx + dz * dz);
    if (t >= -0.02 && t <= 1.02) {
      const tc = Math.max(0, Math.min(1, t));
      const cx = s.x1 + tc * dx, cz = s.z1 + tc * dz;
      const d = Math.hypot(x - cx, z - cz);
      if (d <= s.width * 0.56) {
        const deckY = 2.4 + Math.sin(tc * Math.PI) * 9.5;
        h = Math.max(h, deckY);
      }
    }
  }

  // South vehicular bridge over Gomti creek
  const sb = ROAD_SEGMENTS.find(r => r.id === 'south_bridge');
  if (sb) {
    const d = Math.abs(x - sb.x1);
    if (d <= sb.width * 0.58 && z >= sb.z1 && z <= sb.z2) {
      const t = (z - sb.z1) / (sb.z2 - sb.z1);
      const deckY = 2.2 + Math.sin(t * Math.PI) * 2.8;
      h = Math.max(h, deckY);
    }
  }

  // Sudama Setu pedestrian suspension bridge (x ~ 34, z: 42 -> 94)
  if (Math.abs(x - 34) <= 2.4 && z >= 42 && z <= 94) {
    const t = (z - 42) / 52;
    const deckY = 2.2 + Math.sin(t * Math.PI) * 4.4;
    h = Math.max(h, deckY);
  }

  // Swarg Dwar 56 steps (z: 22 -> 42, x: -7 -> 7)
  if (Math.abs(x) <= 7.5 && z >= 18 && z <= 42) {
    const t = Math.max(0, Math.min(1, (z - 18) / 24));
    const stepY = WORLD.templePlinthY * (1 - t) + 0.55 * t;
    h = Math.max(h, stepY);
  }

  // Moksha Dwar north steps (z: -30 -> -18, x: -6 -> 6)
  if (Math.abs(x) <= 6.5 && z >= -30 && z <= -18) {
    const t = Math.max(0, Math.min(1, (z + 30) / 12));
    const stepY = 2.15 * (1 - t) + WORLD.templePlinthY * t;
    h = Math.max(h, stepY);
  }

  // Inside Dwarkadhish temple plinth floor
  if (Math.abs(x) <= 20 && Math.abs(z) <= 20) {
    h = Math.max(h, WORLD.templePlinthY + 0.08);
  }

  return h;
}

// Muted dusty Gujarat architectural palette (NO bright cartoon/toy colors!)
export const BUILDING_PALETTES = [
  { wall: '#dfd5c3', trim: '#b8a88e', accent: '#7c5338' }, // Warm limestone cream
  { wall: '#d6c1a2', trim: '#a99171', accent: '#6d442b' }, // Sandstone ochre
  { wall: '#d8cbb8', trim: '#9f9482', accent: '#48606d' }, // Aged ivory / slate blue trim
  { wall: '#c9b7a6', trim: '#8e7c6c', accent: '#7f4438' }, // Dusty terracotta beige
  { wall: '#c7cfc8', trim: '#8e9790', accent: '#3d5849' }, // Weathered sage plaster
  { wall: '#c2ccd0', trim: '#86939a', accent: '#365066' }, // Faded coastal blue-grey
  { wall: '#d4b89c', trim: '#9f7f64', accent: '#623a27' }, // Muted saffron sand
];

export const VEHICLE_COLORS = [
  '#e0e0da', '#2d475e', '#7e332c', '#455c47', '#c28d38', '#33363b', '#877d6f',
];

export const SHANKH_COUNT = 24;
