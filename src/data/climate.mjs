// NOAA NCEI U.S. Climate Normals 1991-2020, station USW00023183
// (Phoenix Sky Harbor Airport). Monthly normal maximum and minimum, °F.
// Retrieved 2026-12-28 from the NCEI normals-monthly-1991-2020 dataset.
const early = 'Outdoor plans need early starts, shade, and water. Keep an indoor alternative ready.';
const storm = 'Monsoon storms can affect roads, trails, power, roofing, drainage, trees, and event plans.';
const busy = 'Visitor demand can push up room rates, tighten restaurant access, and add event traffic.';
export const months = [
  { m: 'January', hi: 67.6, lo: 46.0, note: busy },
  { m: 'February', hi: 70.8, lo: 49.0, note: `${busy} Check event dates first.` },
  { m: 'March', hi: 78.1, lo: 54.5, note: `Spring training season. ${busy}` },
  { m: 'April', hi: 85.5, lo: 60.8, note: 'Afternoons warm up. Check patio shade and trail exposure, not only the forecast high.' },
  { m: 'May', hi: 94.5, lo: 69.5, note: 'Book cooling and roof checks before the heat and storms arrive. Move outdoor plans earlier.' },
  { m: 'June', hi: 104.2, lo: 78.6, note: `${early} The official monsoon season opens June 15.` },
  { m: 'July', hi: 106.5, lo: 84.5, monsoon: true, note: `${storm} ${early}` },
  { m: 'August', hi: 105.1, lo: 83.6, monsoon: true, note: `${storm} ${early}` },
  { m: 'September', hi: 100.4, lo: 78.1, monsoon: true, note: 'Highs still normally pass 100°F, and the official monsoon season runs through September 30.' },
  { m: 'October', hi: 89.2, lo: 65.6, note: 'The heat eases. Confirm patio seasons, trail conditions, and any storm repairs still waiting.' },
  { m: 'November', hi: 76.5, lo: 53.7, note: 'Outdoor time gets easier. Holiday travel can change availability and rates.' },
  { m: 'December', hi: 66.2, lo: 45.3, note: `Holiday periods can change prices quickly. ${busy}` },
];

export const seasons = [
  { id: 'winter', name: 'winter', check: 'Winter brings higher visitor demand. Rates, tables, and appointments can be harder to get.' },
  { id: 'spring', name: 'spring', check: 'Spring training and events add demand and traffic. Check dates before you book.' },
  { id: 'summer', name: 'summer', check: 'Normal highs pass 100°F from June through September. Plan early starts, shade, or an indoor alternative.' },
  { id: 'monsoon', name: 'monsoon season', check: 'June 15 to September 30 is the official monsoon season. Ask what happens if a storm disrupts the plan.' },
  { id: 'fall', name: 'fall', check: 'September highs still normally pass 100°F. By November the normal high is about 77°F.' },
];
