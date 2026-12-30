// Screenshots of official pages, used to identify a place a guide discusses.
// In a guide, write ![What the picture shows](brand:key). The caption is built here.
// Replace the image and `on` together when a page is captured again.
const b = (name, url, on = '2026-12-30') => ({ name, url, on });
export const brands = {
  tpc: b('TPC Scottsdale', 'https://tpc.com/scottsdale/golf/'),
  troon: b('Troon North Golf Club', 'https://www.troonnorthgolf.com/'),
  grayhawk: b('Grayhawk Golf Club', 'https://grayhawkgolf.com/'),
  wekopa: b('We-Ko-Pa Golf Club', 'https://wekopa.com/saguaro-course/'),
  talking: b('Talking Stick Golf Club', 'https://www.talkingstickgolfclub.com/'),
  mccormick: b('McCormick Ranch Golf Club', 'https://mccormickranchgolf.com/golf/'),
  papago: b('Papago Golf Club', 'https://www.papagogolfclub.com/'),
  short: b('The Short Course at Mountain Shadows', 'https://mountainshadows.com/golf/'),
  continental: b('Continental Golf Club', 'https://arcisgolf.com/clubs/continental-golf-club/home'),
  barrett: b('Barrett-Jackson', 'https://www.barrett-jackson.com/2027-scottsdale'),
  wmpo: b('WM Phoenix Open', 'https://www.wmphoenixopen.com/'),
  arabian: b('Scottsdale Arabian Horse Show', 'https://www.scottsdaleshow.com/'),
  giants: b('San Francisco Giants spring training', 'https://www.mlb.com/giants/spring-training'),
  taliesin: b('Taliesin West', 'https://franklloydwright.org/taliesin-west/'),
  preserve: b('McDowell Sonoran Preserve', 'https://www.scottsdaleaz.gov/preserve'),
  camelback: b('Camelback Mountain', 'https://www.phoenix.gov/parks/trails/locations/camelback-mountain'),
  slide: b('Slide Rock State Park', 'https://azstateparks.com/slide-rock/'),
  redrock: b('Red Rock State Park', 'https://azstateparks.com/red-rock/'),
  shuttle: b('Sedona Shuttle', 'https://sedonashuttle.com/trailhead-shuttle'),
};
