// Single source of truth for property counts, so the Marsabit page,
// the sub-county list and the hero text can never disagree.
export const SUB_COUNTY_COUNTS = {
  Saku: 18,
  "North Horr": 9,
  Laisamis: 7,
  Moyale: 11,
} as const;

export const TOTAL_PROPERTIES = Object.values(SUB_COUNTY_COUNTS).reduce(
  (sum, n) => sum + n,
  0
); // 45

// Share of each booking that goes to maternal health (5%).
export const IMPACT_SHARE = 0.05;
