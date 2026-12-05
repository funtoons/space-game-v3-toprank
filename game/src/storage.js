// storage.js — saved builds and campaign progress survive a reload.
const KEY = 'starward-cartographer-v1';
export function saveCampaign(state) {
  try {
    const data = {
      budget: state.budget, stars: state.stars, day: state.day,
      levels: state.levels, buildName: state.buildName,
      builds: state.builds, contractIndex: state.contractIndex,
      discovered: state.discovered,
    };
    localStorage.setItem(KEY, JSON.stringify(data));
    return true;
  } catch (err) { return false; }
}
export function loadCampaign(state) {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return false;
    const data = JSON.parse(raw);
    if (typeof data.budget === 'number') state.budget = data.budget;
    if (typeof data.stars === 'number') state.stars = data.stars;
    if (Array.isArray(data.builds) && data.builds.length) state.builds = data.builds;
    return true;
  } catch (err) { return false; }
}
export function saveBuildSlot(state, slot) {
  const name = state.buildName || 'CUSTOM BUILD';
  state.builds[slot] = { name, levels: [...state.levels], note: 'Saved by you' };
  return saveCampaign(state);
}
