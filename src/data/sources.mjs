// Screenshots of the passage a guide relies on, taken from the source itself.
// In a guide, write ![What the passage says](source:key). The caption is built here.
// These are evidence. A brand or place still gets a real photo from brands.mjs.
// Crop to the passage, keep its words unchanged, and retake the shot when the source changes.
const TAKEN = '2027-01-02';
const s = (name, url, width, height, note = '', taken = TAKEN) => ({ name, url, width, height, note, taken });
export const sources = {
  'aps-rate': s("APS rate case page", "https://www.aps.com/en/Utility/Regulatory-and-Legal/Rate-case", 664, 690, "Your own bill can rise by more or less."),
  'limited-value': s("Arizona property tax law, section 42-13301", "https://www.azleg.gov/ars/42/13301.htm", 877, 178, "Part B adds that this value cannot pass the full cash value."),
  'llc-form': s("Arizona LLC law, section 29-3201", "https://www.azleg.gov/ars/29/03201.htm", 960, 978),
  'waymo-price': s("Waymo pricing page", "https://support.google.com/waymo/answer/9059184?hl=en", 832, 362, "The page names demand as a factor further down."),
  'str-limit': s("Scottsdale guide for visitors", "https://scottsdaleaz.gov/docs/default-source/scottsdaleaz/codes---ordinances/str/good-neighbor-guide---visitors.pdf?sfvrsn=5e7b2d96_2", 811, 184, "We wrapped the line to fit."),
  'aerogelic-price': s("Aerogelic Ballooning prices", "https://www.aerogelicballooning.com/hot-air-balloon-rides-cost", 896, 476, "These are sunrise flights. Sale prices can end at any time."),
  'ret-law': s("Arizona income tax law, section 43-1022", "https://www.azleg.gov/ars/43/01022.htm", 932, 178, "This is item 10 on the list of income you subtract from your Arizona total."),
  'county-power': s("Maricopa County utilities page", "https://www.maricopa.gov/1869/Electrical-Sewer-and-Water-Service", 841, 434),
  'chandler-pool': s("City of Chandler pool care page", "https://www.chandleraz.gov/residents/water/water-conservation/education-and-resources/for-residents/outdoor-water-savings/pool-care", 954, 909),
  'taliesin-prices': s("Frank Lloyd Wright Foundation tour page", "https://franklloydwright.org/taliesin-west-tours/", 976, 464, "Prices are for the audio tour."),
  'navajo-fee': s("Navajo Nation Parks tour page", "https://navajonationparks.org/guided-tour-operators/antelope-canyon-tour-operators/", 887, 682),
  'edd-sdi': s("California payroll tax rates", "https://edd.ca.gov/en/payroll_taxes/rates_and_withholding/", 837, 206),
  'hoa-fee': s("Arizona law on planned communities, section 33-1806", "https://www.azleg.gov/ars/33/01806.htm", 954, 682),
};
