// Stock photography from Pexels, stored in public/photos at two widths.
// Unless a record has `shows`, it is not a place named in the guide, and the caption says so.
const p = (slug, id) => `https://www.pexels.com/photo/${slug}-${id}/`;
const g = (alt, page, by) => ({ alt, page, by, w: 1400, small: 720, h: 933 });
const t = (alt, page, by) => ({ alt, page, by, w: 1100, small: 640, h: 1222 });
export const photos = {
  hero: { alt: 'Saguaro cacti in the Sonoran Desert under a golden evening sky', page: p('saguaro-cacti-in-the-sonoran-desert', 4656946), by: 'Nate Hovee', w: 2000, small: 1000, h: 1333 },
  night: { alt: 'Saguaro cacti under a violet night sky in Arizona', page: p('starry-desert-night-with-cacti-in-arizona', 28893792), w: 2000, small: 1000, h: 1125 },
  'best-restaurants': g('A plated dish beside a glass of white wine', p('gourmet-dish-with-wine-in-fine-dining-setting', 32083423), 'Valeria Boltneva'),
  'old-town-restaurants': g('Wooden tables on a restaurant patio strung with lights at dusk', p('wooden-table-and-benches-in-outdoor-patio', 12331458), 'Nairod Reyes'),
  'patio-restaurants': g('Garden restaurant tables under string lights at night', p('a-restaurant-in-garden-illuminated-with-string-lights', 9843184), 'Constantine Kim'),
  'things-to-do': g('Saguaro cacti across open desert with mountains behind', p('cacti-in-desert', 18388309)),
  'without-a-car': g('Palm trees beside a midcentury building on a sunny street', p('photo-of-people-walking-near-the-palm-trees', 2961963)),
  'grand-canyon': g('Red rock layers of the Grand Canyon from the rim', p('landscape-of-the-grand-canyon-national-park-arizona-united-states', 17087015), 'I Bautista'),
  golf: { ...g('A golfer watching a tee shot between two palm trunks in Scottsdale', p('golfer-s-tee-shot-at-scottsdale-golf-course', 39480844), 'Tom Jackson'), shows: ' of a Scottsdale course we have not identified' },
  sedona: { ...g('Red sandstone cliffs lit by low sun in Sedona', p('red-rock-formation-in-sedona-arizona', 2387616)), shows: ' of red rocks in Sedona' },
  'spring-training': g('A baseball player rounding a base in front of a full stand', p('baseball-player-number-14-chasing-goal-on-baseball-field', 209804)),
  'power-bills': g('Tall power line towers on red desert rock under a wide sky', p('power-lines', 1579363)),
  'property-tax': g('A single-story house with a wide driveway and palm trunks, seen from above', p('an-aerial-shot-of-a-house-with-a-driveway', 10854909)),
  'arizona-llc': g('A business owner filling in a form beside packing boxes and a laptop', p('woman-sitting-among-cardboard-boxes-and-writing-on-a-piece-of-paper-on-a-desk-with-a-laptop', 7857531)),
  waymo: { ...g('A white self-driving car with roof sensors on a city street', p('autonomous-self-driving-car-on-urban-street', 35076289)), shows: ' of a self-driving car, not taken in the Phoenix area' },
  balloon: g('A colorful hot air balloon filling with air at sunrise', p('hot-air-balloon', 9791189)),
  bachelorette: g('Friends in sun hats and flower garlands laughing at a pool party', p('people-talking-and-laughing', 7294041)),
  'sedona-from-phoenix': { ...g('Tall red sandstone towers in Sedona under a pale sky', p('natural-red-rocks-formation-in-sedona-national-park', 6332524)), shows: ' of red rocks in Sedona' },
  seasons: g('A tall saguaro among green desert plants under a blue sky', p('cactus-in-a-desert', 11879216)),
  hikes: g('A hiker with a backpack walking through desert brush in low sun', p('woman-with-backpack-walking-among-bushes', 20522730), 'Alex Moliski'),
  'cost-of-living': g('A couple working through household bills with a calculator', p('couple-looking-at-their-bills', 6964105), 'Mikhail Nilov'),
  neighborhoods: g('Aerial view of a residential neighborhood in the Phoenix area', p('aerial-view-of-residential-neighborhood-in-arizona', 34873755)),
  'where-to-stay': g('A shaded terrace overlooking a pool, palms and mountains', p('luxury-residence-with-swimming-pool-in-tropical-country', 9173341)),
  'scottsdale-phoenix': g('Saguaro silhouettes at sunset with mountain ridges behind', p('silhouette-of-cactus-during-sunset', 12407096)),
  movers: g('Two movers carrying boxes into a bright empty room', p('two-men-carrying-boxes', 7464687), 'RDNE Stock project'),
  contractors: g('Two people reading construction plans inside a house under renovation', p('man-and-woman-looking-at-the-construction-plan', 8961295), 'Mikael Blomkvist'),
  hvac: g('A technician checking an outdoor air conditioning unit with gauges', p('man-checking-an-air-conditioner', 5463575), 'José Andrés Pacheco Cortes'),
  'property-management': g('One person handing a set of keys to another', p('giving-keys-to-a-buyer', 7642004), 'Alena Darmel'),
  moving: g('An agent handing house keys to a couple outside a home', p('an-agent-handing-the-key-to-the-owners', 8470805)),
  'med-spa': g('A clinician performing a facial treatment in a bright clinic', p('a-woman-in-white-shirt-lying-on-bed-while-having-facial-treatment', 4586741)),
  'spa-day': g('A rolled towel and candle on a massage table', p('cozy-spa-massage-table-with-candle-and-decor', 35884499)),
  airport: g('A traveler pulling a suitcase outside an airport terminal', p('stylish-woman-with-suitcase-and-bag-walking-on-street-near-modern-airport-terminal', 3885493)),
  'business-license': g('An open sign hanging in a shop window', p('open-sign-of-a-store', 19418844), 'Tim Mossholder'),
  'estate-planning': g('A hand signing a document on a desk', p('a-person-signing-a-contract', 8815849), 'Kampus Production'),
  'hub-food': t('Small plated dishes waiting in a dim restaurant kitchen', p('gourmet-dining-experience-with-elegant-plating', 38431749), 'Klaudia Rak'),
  'hub-real-estate': t('A house terrace with a lit pool at dusk', p('view-of-the-mountains-at-sunset-from-the-terrace-with-a-swimming-pool', 24805042)),
  'hub-home': t('A couple holding floor plans in a room under renovation', p('a-man-and-a-woman-looking-at-a-floor-plan', 6474478), 'Tima Miroshnichenko'),
  'hub-wellness': t('A quiet treatment room with a made massage table', p('serene-spa-interior-with-massage-table-and-candle', 35884502)),
  'hub-things': t('Saguaro and barrel cacti on a desert slope', p('cacti-in-the-desert', 19874667)),
  'hub-services': t('A mover carrying stacked boxes through a house', p('men-carrying-boxes-inside-the-house', 7464232), 'RDNE Stock project'),
  'hub-business': t('Two people signing papers at a wooden table', p('a-person-signing-a-contract', 7641842), 'Alena Darmel'),
  'hub-places': t('A tall saguaro in front of a desert hill', p('green-saguaro-cactus-on-brown-field', 4061938)),
};
export const src = (name, wide = true) => `/photos/${name}-${wide ? photos[name].w : photos[name].small}.webp`;
// A guide's front matter image is /photos/<name>-1400.webp; this finds its record.
export const nameOf = (image) => String(image ?? '').match(/^\/photos\/(.+)-\d+\.webp$/)?.[1];
