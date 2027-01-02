// Photos of the brand or place itself. Website screenshots are not used here.
// In a guide, write ![What the picture shows](brand:key). The caption is built here.
// Every photo needs a license that allows commercial use, since some guides carry
// affiliate links. Each file is cropped to 1000 by 625 in public/brands/<key>.webp.
const BY2 = ['CC BY 2.0', 'https://creativecommons.org/licenses/by/2.0/'];
const BY3 = ['CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0/'];
const BY4 = ['CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/'];
const SA2 = ['CC BY-SA 2.0', 'https://creativecommons.org/licenses/by-sa/2.0/'];
const SA3 = ['CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/'];
const SA4 = ['CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/'];
const PD = ['public domain'];
const commons = (file) => `https://commons.wikimedia.org/wiki/File:${file}`;
const flickr = (path) => `https://www.flickr.com/photos/${path}/`;
const b = (name, url, by, photo, license, note = '') => ({ name, url, by, photo, license, note });
const aerial = (name, url) => b(name, url, 'USGS and USDA NAIP', 'https://imagery.nationalmap.gov/arcgis/rest/services/USGSNAIPImagery/ImageServer', PD, 'seen from the air');
export const brands = {
  tpc: b('TPC Scottsdale', 'https://tpc.com/scottsdale/golf/', 'Gage Skidmore', commons('Waste_Management_Phoenix_Open_(51876358748).jpg'), SA2, 'during the 2022 Phoenix Open'),
  troon: b('Troon North Golf Club', 'https://www.troonnorthgolf.com/', 'Jeff Shewan', flickr('62643310@N05/11975950576'), BY2),
  grayhawk: aerial('Grayhawk Golf Club', 'https://grayhawkgolf.com/'),
  wekopa: b('We-Ko-Pa Golf Club', 'https://wekopa.com/saguaro-course/', 'Bernard Gagnon', commons('We-Ko-Pa_Golf_Club_(Cholla)_no_3.jpg'), SA3, 'on hole 3 of the Cholla Course'),
  talking: aerial('Talking Stick Golf Club', 'https://www.talkingstickgolfclub.com/'),
  mccormick: b('McCormick Ranch Golf Club', 'https://mccormickranchgolf.com/golf/', 'Dru Bloomfield', flickr('athomeinscottsdale/3915117259'), BY2, 'with Camelback Mountain behind'),
  papago: aerial('Papago Golf Club', 'https://www.papagogolfclub.com/'),
  short: aerial('The Short Course at Mountain Shadows', 'https://mountainshadows.com/golf/'),
  continental: aerial('Continental Golf Club', 'https://arcisgolf.com/clubs/continental-golf-club/home'),
  barrett: b('Barrett-Jackson', 'https://www.barrett-jackson.com/2027-scottsdale', 'Rbdesimone', commons('Scottsdale_2018_Lot_3010_-_2017_Ford_GT.jpg'), SA4, 'at the 2018 Scottsdale auction'),
  wmpo: b('WM Phoenix Open', 'https://www.wmphoenixopen.com/', 'Gage Skidmore', commons('Waste_Management_Phoenix_Open_(51876358748).jpg'), SA2, 'in February 2022'),
  arabian: b('Scottsdale Arabian Horse Show', 'https://www.scottsdaleshow.com/', 'Montanabw', commons('Show_hack_Scottsdale_2_(10).jpg'), SA4, 'in February 2017'),
  giants: b('San Francisco Giants spring training', 'https://www.mlb.com/giants/spring-training', '5of7', commons('Scottsdale_Stadium.jpg'), SA2, 'at Scottsdale Stadium'),
  taliesin: b('Taliesin West', 'https://franklloydwright.org/taliesin-west/', 'Teemu008', flickr('43943756@N07/16987324889'), SA2),
  'taliesin-steps': b('Taliesin West', 'https://franklloydwright.org/taliesin-west/', 'Artotem', flickr('27698646@N04/4131800675'), BY2),
  preserve: b('McDowell Sonoran Preserve', 'https://www.scottsdaleaz.gov/preserve', 'Dru Bloomfield', flickr('14544437@N07/5048699935'), BY2, 'at the Gateway entrance'),
  camelback: b('Camelback Mountain', 'https://www.phoenix.gov/parks/trails/locations/camelback-mountain', 'laszlo-photo', flickr('laszlo-photo/306728114'), BY2, 'looking out from the summit'),
  slide: b('Slide Rock State Park', 'https://azstateparks.com/slide-rock/', 'Coconino National Forest', flickr('coconinonationalforest/26150836039'), PD, 'in October 2017'),
  redrock: b('Red Rock State Park', 'https://azstateparks.com/red-rock/', 'wenzday01', flickr('42139271@N00/3108564776'), SA2, 'before the current closure'),
  srp: b('Theodore Roosevelt Dam, which SRP operates', 'https://www.srpnet.com/', 'Nicholas Hartmann', commons('Roosevelt_Dam,_Arizona.jpg'), SA4),
  aps: b('Palo Verde Generating Station, which APS operates', 'https://www.aps.com/', 'Cuhlik', commons('PaloVerdeNuclearGeneratingStation.jpg'), PD, 'seen from the air'),
  maricopa: b('Maricopa County Courthouse', 'https://www.maricopa.gov/', 'Visitor7', commons('Maricopa_County_Courthouse-1.jpg'), SA3),
  'az-capitol': b('Arizona State Capitol', 'https://az.gov/', 'Wars', commons('AZ_State_Capitol_Building_80635.JPG'), SA3),
  waymo: b('Waymo', 'https://waymo.com/rides/phoenix/', 'Dllu', commons('Waymo_Jaguar_I-Pace_in_San_Francisco_2023_dllu.jpg'), BY4, 'in San Francisco in 2023'),
  'old-town': b('Old Town Scottsdale', 'https://www.experiencescottsdale.com/', 'Dru Bloomfield', commons('Old_town_scottsdale_sign.jpg'), BY2, 'in August 2009'),
  'valley-ho': b('Hotel Valley Ho', 'https://www.hotelvalleyho.com/', 'Binksternet', commons('HotelValleyHo-at-dawn.jpg'), SA3, 'in December 2009'),
  'balloon-anthem': b('Anthem', 'https://www.anthemcouncil.com/', 'D Guisinger', commons('Hot_Air_Balloon_10_(2891968831).jpg'), BY2, 'with balloons in February 2005'),
  'anthem-aerial': b('Anthem', 'https://www.anthemcouncil.com/', 'D Guisinger', commons('Hot_Air_Balloon_12_(2892811068).jpg'), BY2, 'from the air in February 2005'),
  gilbert: b('Gilbert', 'https://www.gilbertaz.gov/', 'Cygnusloop99', commons('Gilbert_Watertower_-_NEC_-_2009-09-14.jpg'), SA3, 'water tower in September 2009'),
  yuma: b('Yuma', 'https://www.visityuma.com/', 'Ken Lund', commons('Downtown_Yuma_Arizona_(3).jpg'), SA2, 'in February 2010'),
  payson: b('Payson', 'https://adventurepayson.com/', 'Richard N Horne', commons('Green_Valley_Park,_Payson_Arizona.jpg'), SA4, 'at Green Valley Park in July 2020'),
  'antelope-ladder': b('Lower Antelope Canyon', 'https://navajonationparks.org/guided-tour-operators/antelope-canyon-tour-operators/', 'Glysiak', commons('Antelope_Canyon_-_the_ladder.jpg'), SA3, 'in September 2011'),
  'horseshoe-bend': b('Horseshoe Bend', 'https://www.nps.gov/glca/planyourvisit/horseshoe-bend.htm', 'National Park Service', commons('Glen_Canyon_National_Recreation_Area_P1013147.jpg'), PD),
  'salt-river': aerial('Salt River Fields', 'https://saltriverfields.com/'),
  montezuma: b('Montezuma Castle National Monument', 'https://www.nps.gov/moca/index.htm', 'Sharlot Hart, National Park Service', 'https://www.nps.gov/moca/index.htm', PD),
  chapel: b('Chapel of the Holy Cross', 'https://chapeloftheholycross.com/', 'Nheyob', commons('Chapel_of_the_Holy_Cross_(Sedona,_Arizona),_exterior_and_landscape.jpg'), SA3),
  shuttle: b('Sedona Shuttle', 'https://sedonashuttle.com/trailhead-shuttle', 'Giuseppe Milo', flickr('87690240@N03/25328917544'), BY2, 'stops near Cathedral Rock, shown here'),
  'bark-scorpion': b('Arizona bark scorpion', 'https://azpoison.com/venom/scorpions', 'Gary M. Stolz, U.S. Fish and Wildlife Service', commons('Arizona_bark_scorpion_centruroides_sculpturatus.jpg'), PD),
  'bark-scorpion-uv': b('Arizona bark scorpion', 'https://azpoison.com/venom/scorpions', 'Therringshaw', commons('Arizona_Bark_Scorpion_under_blacklight.jpg'), BY4, 'under a blacklight in June 2015'),
  'tonto-bridge': b('Tonto Natural Bridge State Park', 'https://azstateparks.com/tonto/', 'Aznaturalist', commons('Tonto-Natural-Bridge_south-opening.jpg'), SA3, 'in September 2013, before the current closure'),
  jerome: b('Jerome', 'https://azstateparks.com/jerome/', 'Mike McBey', commons('Jerome_Arizona_(27544564988).jpg'), BY2),
  'casa-grande': b('Casa Grande Ruins National Monument', 'https://www.nps.gov/cagr/index.htm', 'Goldmoney10', commons('Casa_Grand_Ruins_14.jpg'), PD, 'in October 2024'),
  'meteor-crater': b('Meteor Crater', 'https://meteorcrater.com/', 'dconvertini', commons('Barringer_Meteor_Crater,_Arizona,_USA_2024_11.jpg'), SA2, 'in May 2024'),
  'petrified-forest': b('Petrified Forest National Park', 'https://www.nps.gov/pefo/index.htm', 'dconvertini', commons('Petrified_Forest_National_Park,_Blue_Mesa,_Arizona,_USA.jpg'), SA2, 'at Blue Mesa in May 2024'),
  'arts-district': b('Scottsdale Arts District', 'https://www.experiencescottsdale.com/', "Bobak Ha'Eri", commons('20080409-ScottsdaleAZ-ArtsDistrict.jpg'), BY3, 'in Old Town in April 2008'),
  'renfest': b('Arizona Renaissance Festival', 'https://arizona.renfestinfo.com/', 'ksblack99', commons('Joust_Strike_(13831706613).jpg'), PD, 'in March 2014'),
  'saguaro-lake': b('Saguaro Lake', 'https://www.fs.usda.gov/r03/tonto/recreation/saguaro-lake', '2candle', commons('Saguaro_Lake-Arizona-and_marina.jpg'), SA3, 'and its marina in March 2007'),
  'saguaro-lake-boat': b('Saguaro Lake', 'https://www.fs.usda.gov/r03/tonto/recreation/saguaro-lake', 'Nicholas Hartmann', commons('Saguaro_Lake_boating_1.jpg'), SA4, 'in April 2017'),
  'desert-garden': b('Desert Botanical Garden', 'https://dbg.org/', 'Bernard Gagnon', commons('Cacti,_Desert_Botanical_Garden.jpg'), SA3, 'in February 2009'),
  'desert-garden-organ-pipe': b('Desert Botanical Garden', 'https://dbg.org/', 'Dave Pape', commons('Stenocereus_thurberi_-_Desert_Botanical_Garden.jpg'), PD, 'in March 2007'),
  'picacho-peak': b('Picacho Peak', 'https://azstateparks.com/picacho/', 'Kevin Dooley', commons('Picacho_Peak.jpg'), BY2, 'in March 2009'),
  'tucson': b('Downtown Tucson', 'https://www.visittucson.org/', 'Davin Brumwell', commons('Downtown_Tucson_2013.JPG'), SA4, 'from the west in January 2013'),
  'flagstaff-snow': b('Flagstaff', 'https://www.flagstaffarizona.org/', 'Coincidence Cafe', commons('Snowy_street_Flagstaff_January_2019.jpg'), BY2, 'in January 2019'),
  flagstaff: b('Downtown Flagstaff', 'https://www.flagstaffarizona.org/', 'Christopher Amrich', commons('Downtown_Flagstaff_(7177849494).jpg'), SA2, 'in May 2012'),
  snowbowl: b('Arizona Snowbowl', 'https://www.snowbowl.ski/', 'Frederick Dennstedt', commons('Snowbowl_Skilift,_2008.jpg'), SA2, 'in December 2008'),
  'railroad-park': b('McCormick-Stillman Railroad Park', 'https://www.therailroadpark.com/', 'Richard N Horne', commons('The_McCormick-Stillman_Railroad_Park_in_Scottsdale,_Arizona.jpg'), SA4, 'in December 2022'),
  'butterfly-wonderland': b('Butterfly Wonderland', 'https://www.butterflywonderland.com/', 'Richard N Horne', commons('Butterfly_Wonderland_Scottsdale_Arizona.jpg'), SA4, 'in July 2022'),
};
