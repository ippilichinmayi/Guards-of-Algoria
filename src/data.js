export const BUDGET = 100, MAX_PLOTS = 5, TIME = 90;

export const STATS = [
  { key: "pop", label: "Population", icon: `${import.meta.env.BASE_URL}assets/pop.png` },
  { key: "def", label: "Defense", icon: `${import.meta.env.BASE_URL}assets/def.png` },
  { key: "know", label: "Knowledge", icon: `${import.meta.env.BASE_URL}assets/know.png` },
  { key: "happy", label: "Happiness", icon: `${import.meta.env.BASE_URL}assets/happy.png` },
  { key: "food", label: "Food", icon: `${import.meta.env.BASE_URL}assets/food.png` },
  { key: "income", label: "Gold Income", icon: `${import.meta.env.BASE_URL}assets/gold.png` },
];
export const META = Object.fromEntries(STATS.map((s) => [s.key, s]));

// Each building is a 0/1 knapsack item: weight = cost, value = sum of rewards.
export const BUILDINGS = [
  { id: "farm", name: "Farm", cost: 20, gives: { pop: 30, food: 40 } },
  { id: "market", name: "Market", cost: 25, gives: { income: 50, happy: 10 } },
  { id: "barracks", name: "Barracks", cost: 30, gives: { def: 40, pop: 10 } },
  { id: "library", name: "Library", cost: 40, gives: { know: 60, happy: 10 } },
  { id: "temple", name: "Temple", cost: 35, gives: { happy: 30, pop: 20 } },
  { id: "workshop", name: "Workshop", cost: 30, gives: { income: 35, def: 15 } },
  { id: "academy", name: "Academy", cost: 45, gives: { know: 80, happy: 10 } },
  { id: "hospital", name: "Hospital", cost: 28, gives: { pop: 25, happy: 20 } },
  { id: "watchtower", name: "Watchtower", cost: 18, gives: { def: 30, happy: 5 } },
  { id: "garden", name: "Garden", cost: 15, gives: { happy: 25, food: 10 } },
].map((b) => ({ ...b, img: `${import.meta.env.BASE_URL}assets/${b.id}.png` }));
export const byId = Object.fromEntries(BUILDINGS.map((b) => [b.id, b]));
export const valueOf = (b) => Object.values(b.gives).reduce((a, c) => a + c, 0);

export function totals(ids) {
  const t = { pop: 0, def: 0, know: 0, happy: 0, food: 0, income: 0, spent: 0, score: 0 };
  ids.forEach((id) => {
    const b = byId[id];
    t.spent += b.cost;
    Object.entries(b.gives).forEach(([k, v]) => { t[k] += v; t.score += v; });
  });
  return t;
}

// Brute force over all subsets (only 5 items) – same answer as the DP table.
export function optimal() {
  let best = { ids: [], score: 0, spent: 0 };
  for (let m = 0; m < 1 << BUILDINGS.length; m++) {
    const ids = BUILDINGS.filter((_, i) => m & (1 << i)).map((b) => b.id);
    const t = totals(ids);
    if (ids.length <= MAX_PLOTS && t.spent <= BUDGET &&
        (t.score > best.score || (t.score === best.score && t.spent < best.spent)))
      best = { ids, score: t.score, spent: t.spent };
  }
  return best;
}
