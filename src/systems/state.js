// Persistent Game State: 3 Save Slots, Yatra Passport, 18 POIs, 24 Shankhs,
// 6-Chapter Yatra Story, Golden "!" Missions, Jobs, Friends (Dosto), Daily Reward, Achievements.

const SLOT_PREFIX = 'dwarka_save_slot_';

export const STORY_CHAPTERS = [
  { ch: 1, title: 'Ch 1: Station Arrival', desc: 'Visit Dwarkadhish Temple (Jagat Mandir)', poi: 'dwarkadhish', rewardCoins: 50, rewardPunya: 25 },
  { ch: 2, title: 'Ch 2: First Darshan', desc: 'Enter sanctum & receive blessing at Gomti Ghat', poi: 'gomti_ghat', rewardCoins: 60, rewardPunya: 40 },
  { ch: 3, title: 'Ch 3: Sudama Setu', desc: 'Walk across Sudama Setu pedestrian bridge', poi: 'sudama_setu', rewardCoins: 75, rewardPunya: 40 },
  { ch: 4, title: 'Ch 4: Bet Dwarka', desc: 'Cross Sudarshan Setu to sacred Bet Dwarka', poi: 'bet_dwarka', rewardCoins: 120, rewardPunya: 60 },
  { ch: 5, title: 'Ch 5: Nageshwar', desc: 'Darshan at Nageshwar Jyotirlinga (NE)', poi: 'nageshwar', rewardCoins: 120, rewardPunya: 70 },
  { ch: 6, title: 'Ch 6: Final Aarti', desc: 'Return to Dwarkadhish Temple for evening aarti!', poi: 'dwarkadhish', rewardCoins: 200, rewardPunya: 120 },
];

export const MISSIONS = [
  { id: 'prasad_delivery', title: 'Prasad Delivery', desc: 'Deliver temple prasad to Teen Batti Chowk.', targetPoi: 'sharada_peeth', coins: 60, punya: 25, done: false },
  { id: 'sudama_letter', title: 'Sudama Letter', desc: 'Carry greeting letter across Sudama Setu.', targetPoi: 'sudama_setu', coins: 70, punya: 30, done: false },
  { id: 'boat_seva', title: 'Gomti Boat Seva', desc: 'Inspect boats near Samudra Narayan Sangam.', targetPoi: 'samudra_narayan', coins: 65, punya: 25, done: false },
  { id: 'lighthouse_photo', title: 'Lighthouse Photo', desc: 'Visit Dwarka Lighthouse & snap a postcard.', targetPoi: 'lighthouse', coins: 80, punya: 20, done: false },
  { id: 'rukmini_darshan', title: 'Rukmini Seva', desc: 'Pay respects at Rukmini Devi Temple.', targetPoi: 'rukmini', coins: 90, punya: 40, done: false },
];

export const JOBS = [
  { id: 'rickshaw_fare', title: 'Auto Rickshaw Fare', desc: 'Drive a pilgrim to Dwarka Beach', coins: 55, punya: 5 },
  { id: 'boat_tour', title: 'Boat Coastal Tour', desc: 'Take devotees past Samudra Narayan', coins: 65, punya: 8 },
  { id: 'photo_tourist', title: 'Tourist Photo Guide', desc: 'Help pilgrims frame Jagat Mandir', coins: 45, punya: 10 },
];

export const DEFAULT_STATE = () => ({
  name: 'Rahul',
  gender: 'male',
  outfit: 'kurta',
  color: '#d89b42',
  coins: 150,
  punya: 0,
  discoveredPois: ['dwarkadhish'],
  collectedShankhs: [],
  storyIndex: 0,
  completedMissions: [],
  friendships: { ramesh: 20, kiran: 10, mahesh: 15, suresh: 15 },
  inventory: [],
  achievements: [],
  lastDaily: '',
  timeOfDay: 16.4, // Gorgeous late-afternoon golden-hour Gujarat sunlight!
  weather: 'clear',
  festival: 'none',
  modUsed: false,
  quality: 'high',
});

export function loadSlot(slot) {
  try {
    const raw = localStorage.getItem(SLOT_PREFIX + slot);
    if (!raw) return null;
    return Object.assign(DEFAULT_STATE(), JSON.parse(raw));
  } catch {
    return null;
  }
}

export function saveSlot(slot, state) {
  try {
    localStorage.setItem(SLOT_PREFIX + slot, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}

export function hasAnySave(slot) {
  try { return !!localStorage.getItem(SLOT_PREFIX + slot); } catch { return false; }
}

export function checkAchievements(state, toast) {
  const defs = [
    { id: 'first_darshan', label: 'First Darshan', cond: () => state.punya >= 20 },
    { id: 'explorer_5', label: 'Dwarka Explorer (5 POIs)', cond: () => state.discoveredPois.length >= 5 },
    { id: 'explorer_18', label: 'Purna Yatra (18 POIs)', cond: () => state.discoveredPois.length >= 18 },
    { id: 'shankh_10', label: 'Shankh Collector (10)', cond: () => state.collectedShankhs.length >= 10 },
    { id: 'rich_yatri', label: 'Bazaar Patron (500₹)', cond: () => state.coins >= 500 },
    { id: 'yatra_complete', label: 'Dwarka Yatra Complete!', cond: () => state.storyIndex >= STORY_CHAPTERS.length },
  ];
  for (const a of defs) {
    if (!state.achievements.includes(a.id) && a.cond()) {
      state.achievements.push(a.id);
      if (toast) toast(`Achievement: ${a.label}`);
    }
  }
}
