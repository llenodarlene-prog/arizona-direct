const roc = { label: 'Arizona Registrar of Contractors', url: 'https://roc.az.gov/before-hire' };
const adre = { label: 'Arizona Department of Real Estate public database', url: 'https://services.azre.gov/PdbWeb/' };
const care = { label: 'AZ Care Check, Arizona Department of Health Services', url: 'https://azcarecheck.azdhs.gov/' };
const city = { label: 'City of Scottsdale', url: 'https://www.scottsdaleaz.gov/about' };

export const categories = [
  {
    slug: 'food-scene', nav: 'Food Scene', field: 'coral', art: 'food', photo: 'hub-food',
    title: 'Scottsdale Food Guide by Occasion and Area',
    description: 'Find Scottsdale restaurants by occasion, neighborhood, price, dietary need, and reservation reality with current, practical local context.',
    h1: 'Scottsdale food choices with the details that matter',
    intro: 'Use the Arizona Direct Scottsdale food guide to compare restaurants by occasion, area, price, noise level, parking, dietary fit, and booking difficulty. We explain why a place fits, not only why it is popular.',
    teaser: 'Restaurants by occasion, area, price, and booking difficulty.',
    question: 'Where should I eat in Scottsdale?',
    answer: 'Choose by occasion and location first. Old Town suits visitors and nightlife, while central and north Scottsdale often offer easier access and quieter settings. Check current menus, reservations, parking, and seasonal patio conditions before booking.',
    story: {
      h: 'Find the Right Table',
      p: [
        'Scottsdale dining changes block by block. Old Town offers the greatest concentration and nightlife energy. Resort restaurants can deliver setting and service at a premium. Neighborhood spots may offer easier parking, quieter rooms, and stronger everyday value.',
        'Browse guides for date nights, business meals, celebrations, family dinners, group bookings, patios, brunch, and quick local favorites.',
      ],
    },
    checks: ['Current menu and public prices', 'Reservation requirements and cancellation policies', 'Parking, valet, and rideshare practicality', 'Patio shade and seasonal comfort', 'Dietary options and cross-contact disclaimers', 'Noise, group fit, and occasion', 'Geographic location and nearby alternatives'],
    starts: {
      h: 'Popular Starting Points',
      items: [
        ['Old Town dining', 'Walkable options across several distinct districts, with very different daytime and nightlife settings.'],
        ['North Scottsdale dining', 'Resort, golf, shopping, and neighborhood restaurants spread across a larger area.'],
        ['Special occasions', 'Restaurants compared by setting, service style, menu flexibility, and total expected spend.'],
        ['Practical favorites', 'Reliable choices for lunch, takeout, families, and weeknight meals.'],
      ],
    },
    cta: ['Choose the occasion before the restaurant', 'Browse Scottsdale Restaurant Guides'],
    finder: { phrase: 'where to eat', verb: 'book', pick: [1, 2, 3] },
  },
  {
    slug: 'real-estate', nav: 'Real Estate & Moving', field: 'berry', art: 'house', photo: 'hub-real-estate',
    title: 'Scottsdale Real Estate and Neighborhood Guide',
    description: 'Compare Scottsdale neighborhoods, housing types, ownership costs, and local market questions before renting, buying, or relocating.',
    h1: 'Understand Scottsdale real estate before you tour',
    intro: 'Arizona Direct explains the location, housing, cost, and lifestyle questions behind a move. Our Scottsdale real estate guide helps buyers, renters, and relocating households compare areas without confusing marketing language with verified facts.',
    teaser: 'Areas, housing types, costs, and what to ask before moving.',
    question: 'Is Scottsdale one housing market?',
    answer: 'No. Scottsdale contains distinct submarkets shaped by location, housing age, density, amenities, and desert access. Compare individual areas and properties rather than relying on a citywide average.',
    story: {
      h: 'Start With the Area, Not the Listing',
      p: [
        'Scottsdale extends roughly 31 miles from north to south. A home near Old Town offers a different daily routine from one near the Airpark, Shea corridor, or northern preserve. Travel patterns, lot size, housing age, community rules, and access to services can shift across the city.',
        'Our neighborhood guides connect the map to daily life. They cover housing mix, common tradeoffs, nearby commercial areas, outdoor access, and questions to investigate in person.',
      ],
    },
    checks: ['Official boundaries and municipality', 'Housing type and neighborhood character', 'Homeowners association considerations', 'Flood, drainage, heat, and desert exposure questions', 'Commute routes and practical drive times', 'Public market data and date of review', 'Arizona real-estate license records when professionals are named'],
    note: 'Arizona Direct provides general local information, not real-estate, legal, tax, lending, or investment advice. Verify property-specific details with qualified professionals and official records.',
    records: [adre, city],
    cta: ['Compare neighborhoods before comparing finishes', 'Explore Scottsdale Neighborhood Guides'],
    finder: { phrase: 'where to live', verb: 'tour', pick: [0, 3, 4] },
  },
  {
    slug: 'home-living', nav: 'Home & Living', field: 'plum', art: 'home', photo: 'hub-home',
    title: 'Scottsdale Home and Living Guide for Desert Conditions',
    description: 'Make smarter Scottsdale home decisions with guides to cooling, pools, roofs, landscaping, maintenance, and Arizona contractor checks.',
    h1: 'Run a Scottsdale home with desert conditions in mind',
    intro: 'Heat, sun, dust, monsoon storms, pools, and water use shape home decisions in Scottsdale. Our guides explain timing, price factors, contractor checks, and the questions to ask before approving work.',
    teaser: 'Cooling, pools, roofs, and landscapes in desert conditions.',
    question: 'How should I compare home-service quotes in Scottsdale?',
    answer: 'Give each provider the same written scope. Compare license status, materials, exclusions, permits, schedule, warranty, and total payment terms. The lowest estimate may omit important work.',
    story: {
      h: 'Home Advice Built for Arizona',
      p: [
        'Generic home advice can miss the conditions that drive cost and urgency here. Air-conditioning reliability can become a safety issue. Roofing and drainage deserve attention before monsoon storms. Landscape choices affect water, shade, maintenance, and plant survival.',
        'Arizona Direct turns those conditions into practical comparisons for owners, renters, and property managers.',
      ],
    },
    checks: ['Arizona Registrar of Contractors license records', 'Service area and travel charges', 'Estimate structure and common exclusions', 'Maintenance schedules and seasonal demand', 'Warranty language and cancellation terms', 'Water, energy, shade, and heat considerations'],
    before: { h: 'Before You Hire', p: "Confirm that the contractor's license classification covers the work. Compare written estimates on the same scope. Verify who will obtain permits, what the payment schedule covers, and how changes are approved." },
    records: [roc],
    cta: ['Check the scope before the price', 'Browse Home and Living Guides'],
    finder: { phrase: 'who should fix my home', verb: 'hire', pick: [0, 2, 1] },
  },
  {
    slug: 'wellness-beauty', nav: 'Wellness & Beauty', field: 'rose', art: 'wellness', photo: 'hub-wellness',
    title: 'Scottsdale Wellness and Beauty Guide',
    description: 'Compare Scottsdale spas, salons, fitness, and wellness services by credentials, price, policy, location, and practical fit.',
    h1: 'Book Scottsdale wellness and beauty services with context',
    intro: 'Compare Scottsdale spas, salons, studios, and wellness providers by service, credentials, price, location, and policy. Arizona Direct separates atmosphere from the details that affect safety, value, and fit.',
    teaser: 'Spas, salons, and studios by credentials, price, and policy.',
    question: 'How do I compare Scottsdale spa prices?',
    answer: 'Compare the full booking cost, not the treatment headline. Check session length, gratuity, facility fees, access to amenities, cancellation terms, and whether upgrades are required.',
    story: {
      h: 'Choose Beyond the Treatment Name',
      p: [
        'The same service label can cover different techniques, session lengths, products, and practitioner credentials. Resort spas, independent studios, medical settings, and membership concepts also use different price and cancellation models.',
        'Our guides make those differences visible before you book.',
      ],
    },
    checks: ['Provider and facility credentials where regulated', 'Published service length and starting price', 'Gratuity, facility, membership, and cancellation terms', 'Contraindications stated by the provider', 'Accessibility, parking, and appointment timing', 'Heat and sun considerations for relevant treatments'],
    note: 'Wellness content is educational and does not replace medical advice. Ask a licensed healthcare professional about conditions, medications, pregnancy, or treatment risks.',
    records: [care],
    cta: ['Know what the appointment includes', 'Browse Wellness and Beauty Guides'],
    finder: { phrase: 'which spa or salon to book', verb: 'book', pick: [0, 1, 2] },
  },
  {
    slug: 'things-to-do', nav: 'Things to Do', field: 'coral', art: 'trail', photo: 'hub-things',
    title: 'Things to Do in Scottsdale by Season and Area',
    description: 'Plan things to do in Scottsdale with heat-aware timing, location, cost, booking needs, and seasonal alternatives clearly explained.',
    h1: 'Things to do in Scottsdale, matched to the day',
    intro: 'Find things to do in Scottsdale by season, time, area, budget, and energy level. We include the practical details that can change a plan, from trail timing and parking to event traffic and advance booking.',
    teaser: 'Plans by season, time, area, budget, and energy level.',
    question: 'What is Scottsdale known for doing?',
    answer: 'Scottsdale is known for Sonoran Desert recreation, Old Town, arts, golf, resorts, dining, shopping, and major events. Choose activities by season and area because heat and distance can reshape the day.',
    story: {
      h: 'Plan for the Place and the Weather',
      p: [
        'Scottsdale combines museums, galleries, events, shopping, dining, parks, golf, and extensive Sonoran Desert access. The right plan depends on temperature, daylight, distance, and the people in your group.',
        'Summer activities often need early starts or indoor alternatives. Winter and spring can bring higher visitor demand. Trail plans require current conditions, water, sun protection, and honest ability checks.',
      ],
    },
    checks: ['Official hours, closures, permits, and ticket rules', 'Drive time, parking, transit, and trailhead access', 'Shade, water, exposure, and seasonal conditions', 'Age, mobility, and skill considerations', 'Event dates and advance booking needs', 'Nearby alternatives if plans change'],
    records: [{ label: 'McDowell Sonoran Preserve, City of Scottsdale', url: 'https://www.scottsdaleaz.gov/Preserve' }, { label: 'City of Scottsdale Transit System', url: 'https://www.scottsdaleaz.gov/transit-system' }],
    cta: ['Build a plan that works in real conditions', 'Find Things to Do'],
    finder: { phrase: 'what to do', verb: 'go', pick: [0, 1, 2] },
  },
  {
    slug: 'local-services', nav: 'Local Services', field: 'berry', art: 'van', photo: 'hub-services',
    title: 'Scottsdale Local Services Compared and Verified',
    description: 'Compare Scottsdale local services by coverage, licensing, price structure, availability, and fit before you call or book.',
    h1: 'Scottsdale local services with fewer unknowns',
    intro: 'Arizona Direct compares Scottsdale local services by coverage, credentials, price structure, response time, and practical fit. We show what to verify before you share information, approve work, or pay a deposit.',
    teaser: 'Coverage, licensing, price structure, and availability.',
    question: 'How do I verify a Scottsdale service provider?',
    answer: 'Confirm the legal business name, physical details, service area, and required Arizona license. Request a written scope and compare it with the official record before paying.',
    story: {
      h: 'A Local Number Is Not Enough',
      p: [
        'A provider may advertise in Scottsdale without being based nearby or serving every part of the city. North Scottsdale travel, gated access, after-hours work, and seasonal demand can affect availability and fees.',
        'Our service guides identify the relevant area, public credentials, pricing model, and questions that reveal hidden differences.',
      ],
    },
    checks: ['Service area and physical business information', 'License or registration records when applicable', 'Quote, deposit, cancellation, and travel-fee terms', 'Emergency and after-hours availability', 'Complaint or disciplinary sources where public', 'Clear signs of paid placement or referral compensation'],
    records: [roc],
    cta: ['Verify the provider behind the offer', 'Browse Local Service Guides'],
    finder: { phrase: 'which local service to call', verb: 'pay', pick: [0, 1, 2] },
  },
  {
    slug: 'business-professionals', nav: 'Business & Professionals', field: 'violet', art: 'office', photo: 'hub-business',
    title: 'Scottsdale Business and Professional Services Guide',
    description: 'Compare Scottsdale professional services by expertise, credentials, scope, fee model, and local fit for personal or business needs.',
    h1: 'Find Scottsdale professionals by fit, not visibility',
    intro: 'Compare Scottsdale professional services by relevant experience, credentials, scope, fee model, and communication. Arizona Direct helps residents and businesses prepare better questions before an introductory call.',
    teaser: 'Experience, credentials, scope, and fee models compared.',
    question: 'How should I compare professional services in Scottsdale?',
    answer: 'Define the assignment, risk, timeline, and budget first. Then compare relevant credentials, experience, scope, fee structure, communication, and who will perform the work.',
    story: {
      h: 'Match the Professional to the Assignment',
      p: [
        'A large firm, specialist, solo practitioner, and fractional provider can solve different versions of the same problem. The right choice depends on complexity, budget, urgency, risk, and how much ongoing support you need.',
        'Our guides define the engagement before comparing providers. They also identify regulated credentials and public records that readers can check independently.',
      ],
    },
    checks: ['Stated scope and areas of focus', 'Relevant Arizona licenses or registrations', 'Fee structure and consultation terms', 'Local office, remote service, and response expectations', 'Conflicts, limitations, and referral relationships', 'Useful preparation for the first conversation'],
    note: 'Directory and comparison content is general information. It does not create a professional relationship or replace legal, financial, medical, tax, or other individualized advice.',
    cta: ['Start the first call with better questions', 'Browse Professional Guides'],
    finder: { phrase: 'which professional to hire', verb: 'sign', pick: [0, 1, 2] },
  },
];

export const places = {
  slug: 'places', nav: 'Cities & Neighborhoods', field: 'violet', art: 'places', photo: 'hub-places',
  title: 'Scottsdale Neighborhoods and Arizona City Guides',
  description: 'Understand Scottsdale neighborhoods and nearby Arizona cities through boundaries, daily life, costs, travel patterns, and local tradeoffs.',
  h1: 'Scottsdale neighborhoods and Arizona places explained clearly',
  intro: 'Location changes almost every local decision. Arizona Direct explains official boundaries, nearby commercial areas, travel patterns, housing context, and practical tradeoffs across Scottsdale and Arizona.',
  teaser: 'Boundaries, daily life, travel patterns, and tradeoffs.',
  question: 'Is Paradise Valley part of Scottsdale?',
  answer: 'No. Paradise Valley is a separate incorporated town between parts of Phoenix and Scottsdale. Arizona Direct labels it separately whenever boundaries affect the decision.',
  checks: ['Official city, town, or planning-area context', 'Practical location and nearby activity centers', 'Housing and daily-life considerations', 'Transportation and common drive patterns', 'Local services and recreation', 'Seasonal, heat, and event effects', 'Questions to investigate before visiting or moving'],
  records: [
    { label: 'City of Scottsdale, character area plans', url: 'https://www.scottsdaleaz.gov/long-range-planning/character-area-plans' },
    { label: 'Town of Paradise Valley, basic town facts', url: 'https://www.paradisevalleyaz.gov/455/Basic-Town-Facts' },
  ],
  cta: ['Choose the area before the option', 'Explore Arizona Place Guides'],
};

export const hubs = [...categories, places];
