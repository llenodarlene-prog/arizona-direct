// Ordered south to north, the way the city runs.
export const areas = [
  {
    id: 'southern', short: 'Southern', name: 'Southern Scottsdale',
    text: 'Established neighborhoods with access to Old Town, Papago-area destinations, Tempe, Phoenix, and major roads. Property age and block-level context deserve close attention.',
    check: 'Property age and block-level context matter here. Look closely at the exact address.',
  },
  {
    id: 'old-town', short: 'Old Town', name: 'Old Town Scottsdale',
    text: 'A concentrated mixed-use district for dining, nightlife, galleries, shopping, museums, events, and visitor activity. Individual Old Town districts differ, so guides should name the exact area.',
    check: 'Individual Old Town districts differ. Confirm which one, and how parking and rideshare work there.',
  },
  {
    id: 'central', short: 'Central and Shea', name: 'Central Scottsdale and the Shea corridor',
    text: 'Residential areas, everyday services, parks, medical access, and major east-west routes. Drive time varies with the destination and time of day.',
    check: 'Drive time varies with the destination and time of day. Test the route at the hour you will use it.',
  },
  {
    id: 'airpark', short: 'Airpark and Kierland', name: 'Greater Airpark and the Kierland area',
    text: 'A major employment and commercial zone around Scottsdale Airport, with offices, retail, restaurants, events, and nearby housing. Confirm whether a property or venue is inside Scottsdale or across a nearby city line.',
    check: 'Confirm whether the property or venue is inside Scottsdale or across a nearby city line.',
  },
  {
    id: 'north', short: 'North', name: 'North Scottsdale and the desert foothills',
    text: 'Lower-density communities, golf, resorts, trail access, and longer distances between destinations. Service coverage, gate access, and travel charges can affect home and appointment decisions.',
    check: 'Distances are longer here. Ask about service coverage, gate access, and travel charges.',
  },
];

export const nearby = [
  { id: 'paradise-valley', name: 'Paradise Valley', check: 'Paradise Valley is a separate incorporated town with its own government, not a Scottsdale neighborhood.' },
  { id: 'phoenix', name: 'Phoenix', check: 'Phoenix has its own public services and regulations. City limits can affect taxes, permits, and schools.' },
  { id: 'east-valley', name: 'the East Valley', check: 'Tempe, Mesa, Chandler, and Gilbert are separate cities. Name the exact one before comparing services or rules.' },
];
