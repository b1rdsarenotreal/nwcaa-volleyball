// Starting league: the NWCAA's founding schools with women's volleyball,
// in the 2030 season after women's athletic departments formed their own
// association. Schools, colors and conferences are the commissioner's
// founding list (the NWCAA Dynasty hub's js/directory.js, Dec. 2026);
// realign in the offseason, or before the first serve from each team page.
//
// Ratings: ATK (attack), SRV (serving and passing) and DEF (blocking and
// digging), 40–99. Stored internally as off / pit / def. Schools that were in
// AAU Volleyball keep its ratings (each program's 2025 season). The others
// come from the 2025 NCAA tournament (Wikipedia, "2025 NCAA Division I
// women's volleyball tournament"): Nebraska (1 seed, unbeaten until the
// regional final) 94, Kentucky (runner-up) 92, Louisville (2 seed, regional
// semifinal) 88, Creighton (3 seed, regional final) 87, TCU and Baylor (6
// seeds, second round) 80, BYU (5 seed) 78, Kansas State (second round) 77,
// Marquette (second round) and Tennessee (7 seed) 76, South Dakota State (7
// seed) 74, LIU (NEC champion) 62. Programs that missed the field are
// estimates from their usual level (55–74), Delaware State 45. Minnesota
// Duluth (Division II in real life) plays here at 60.

import { DEFAULT_LOGOS } from './logo-import.js?v=20261213184850';
import { foundingChanges, playsHere } from './founding.js?v=20261213184850';
// For the tests: the same module instance the app uses.
export { setFounding } from './founding.js?v=20261213184850';

export const START_YEAR = 2030;

// The NWCAA's conferences. Pac-10, Big Ten and WAC logos are the ones the
// owner picked for the AAU apps (linked); the rest are drawn for this
// dynasty (img/conf/, tools/nwcaa_conf_logos.py).
export const CONF_LOGO_LINKS = {
  wac: 'https://content.sportslogos.net/logos/153/4669/full/western_athletic_conference_logo_primary_19922010.png',
  bigten: 'https://content.sportslogos.net/logos/153/4661/full/big_ten_conference_logo_primary_20115933.png',
  pac10: 'https://content.sportslogos.net/logos/153/4945/full/pacific-10_conference_logo_wordmark_1995_sportslogosnet-1134.png',
};
const L = f => CONF_LOGO_LINKS[f] || `img/conf/${f}.svg`;
export const CONFERENCES = {
  "Pac-10": { abbr: "PAC", color: "#00539F", altColor: "#FFB81C", logo: L('pac10') },
  "Big 12": { abbr: "B12", color: "#C8102E", altColor: "#FFFFFF", logo: L('big12') },
  "SEC": { abbr: "SEC", color: "#0B2240", altColor: "#C99700", logo: L('sec') },
  "Big Ten": { abbr: "B1G", color: "#0088CE", altColor: "#FFFFFF", logo: L('bigten') },
  "ACC": { abbr: "ACC", color: "#013CA6", altColor: "#FFFFFF", logo: L('acc') },
  "Big East": { abbr: "BE", color: "#C4003E", altColor: "#FFFFFF", logo: L('bigeast') },
  "Northeast Conference": { abbr: "NEC", color: "#2E7D32", altColor: "#FFFFFF", logo: L('nec') },
  "Conference-USA": { abbr: "CUSA", color: "#6B2C91", altColor: "#FFFFFF", logo: L('cusa') },
  "WAC": { abbr: "WAC", color: "#008080", altColor: "#FFFFFF", logo: L('wac') },
};

// [school, conference, abbr, mascot, color, altColor, OVR]
// OVR is split into ATK / SRV / DEF a few points apart (see seedTeams).
const T = [
  ["Stanford", "Pac-10", "STAN", "Cardinal", "#8C1515", "#FFFFFF", 89],
  ["California", "Pac-10", "CAL", "Golden Bears", "#003262", "#FDB515", 64],
  ["UCLA", "Pac-10", "UCLA", "Bruins", "#2D68C4", "#F2A900", 78],
  ["USC", "Pac-10", "USC", "Trojans", "#990000", "#FFC72C", 82],
  ["Oregon", "Pac-10", "ORE", "Ducks", "#154733", "#FEE123", 71],
  ["Arizona", "Pac-10", "ARIZ", "Wildcats", "#0C234B", "#AB0520", 76],
  ["Arizona State", "Pac-10", "ASU", "Sun Devils", "#8C1D40", "#FFC627", 86],
  ["Utah", "Pac-10", "UTAH", "Utes", "#CC0000", "#FFFFFF", 73],
  ["BYU", "Pac-10", "BYU", "Cougars", "#002E5D", "#FFFFFF", 78],
  ["Texas", "Big 12", "TEX", "Longhorns", "#BF5700", "#FFFFFF", 92],
  ["Texas A&M", "Big 12", "TAMU", "Aggies", "#500000", "#FFFFFF", 93],
  ["Oklahoma", "Big 12", "OU", "Sooners", "#841617", "#FDF9D8", 70],
  ["Nebraska", "Big 12", "NEB", "Cornhuskers", "#E41C38", "#FFFFFF", 94],
  ["Arkansas", "SEC", "ARK", "Razorbacks", "#9D2235", "#FFFFFF", 72],
  ["Ohio State", "Big Ten", "OSU", "Buckeyes", "#BB0000", "#666666", 72],
  ["Michigan", "Big Ten", "MICH", "Wolverines", "#00274C", "#FFCB05", 77],
  ["Wisconsin", "Big Ten", "WIS", "Badgers", "#C5050C", "#FFFFFF", 89],
  ["Minnesota", "Big Ten", "MINN", "Golden Gophers", "#7A0019", "#FFCC33", 83],
  ["Iowa", "Big Ten", "IOWA", "Hawkeyes", "#000000", "#FFCD00", 63],
  ["Northwestern", "Big Ten", "NU", "Wildcats", "#4E2A84", "#FFFFFF", 64],
  ["Notre Dame", "Big Ten", "ND", "Fighting Irish", "#0C2340", "#C99700", 67],
  ["Penn State", "Big Ten", "PSU", "Nittany Lions", "#041E42", "#FFFFFF", 80],
  ["Maryland", "ACC", "MD", "Terrapins", "#E03A3E", "#FFD520", 66],
  ["Florida", "SEC", "FLA", "Gators", "#0021A5", "#FA4616", 78],
  ["Florida State", "ACC", "FSU", "Seminoles", "#782F40", "#CEB888", 71],
  ["Georgia", "SEC", "UGA", "Bulldogs", "#BA0C2F", "#000000", 70],
  ["LSU", "SEC", "LSU", "Tigers", "#461D7C", "#FDD023", 70],
  ["Tennessee", "SEC", "TENN", "Lady Vols", "#FF8200", "#58595B", 76],
  ["Alabama", "SEC", "ALA", "Crimson Tide", "#9E1B32", "#FFFFFF", 64],
  ["Auburn", "SEC", "AUB", "Tigers", "#0C2340", "#E87722", 69],
  ["Kentucky", "SEC", "UK", "Wildcats", "#0033A0", "#FFFFFF", 92],
  ["Louisville", "ACC", "LOU", "Cardinals", "#AD0000", "#000000", 88],
  ["South Carolina", "SEC", "SC", "Gamecocks", "#73000A", "#000000", 68],
  ["Clemson", "ACC", "CLEM", "Tigers", "#F56600", "#522D80", 66],
  ["North Carolina", "ACC", "UNC", "Tar Heels", "#7BAFD4", "#13294B", 79],
  ["Duke", "ACC", "DUKE", "Blue Devils", "#00539B", "#FFFFFF", 67],
  ["Virginia", "ACC", "UVA", "Cavaliers", "#232D4B", "#F84C1E", 63],
  ["NC State", "ACC", "NCST", "Wolfpack", "#CC0000", "#000000", 68],
  ["Boston College", "Big East", "BC", "Eagles", "#98002E", "#BC9B6A", 60],
  ["UConn", "Big East", "CONN", "Huskies", "#000E2F", "#FFFFFF", 69],
  ["Villanova", "Big East", "NOVA", "Wildcats", "#00205B", "#13B5EA", 65],
  ["Creighton", "Big East", "CREI", "Bluejays", "#005CA9", "#FFFFFF", 87],
  ["Marquette", "Big East", "MARQ", "Golden Eagles", "#003366", "#FFCC00", 76],
  ["Gonzaga", "WAC", "GONZ", "Bulldogs", "#041E42", "#C8102E", 60],
  ["Dayton", "Big East", "DAY", "Flyers", "#CE1141", "#004B8D", 70],
  ["Princeton", "Northeast Conference", "PRIN", "Tigers", "#E77500", "#000000", 68],
  ["Harvard", "Northeast Conference", "HARV", "Crimson", "#A51C30", "#FFFFFF", 57],
  ["Northeastern", "Northeast Conference", "NEU", "Huskies", "#C8102E", "#000000", 56],
  ["Colgate", "Northeast Conference", "COLG", "Raiders", "#821019", "#FFFFFF", 62],
  ["Delaware", "Northeast Conference", "DEL", "Blue Hens", "#00539F", "#FFD200", 64],
  ["James Madison", "Conference-USA", "JMU", "Dukes", "#450084", "#CBB677", 67],
  ["Old Dominion", "Conference-USA", "ODU", "Monarchs", "#003057", "#7C878E", 60],
  ["Liberty", "Conference-USA", "LIB", "Flames", "#002D62", "#C41230", 66],
  ["Florida Gulf Coast", "Conference-USA", "FGCU", "Eagles", "#00285E", "#009CDE", 66],
  ["Rice", "Conference-USA", "RICE", "Owls", "#00205B", "#C1C6C8", 74],
  ["South Dakota State", "Conference-USA", "SDST", "Jackrabbits", "#0033A0", "#FFD100", 74],
  ["Minnesota Duluth", "Conference-USA", "UMD", "Bulldogs", "#7A0019", "#FFCC33", 60],
  ["Hawaii", "WAC", "HAW", "Rainbow Wahine", "#024731", "#FFFFFF", 74],
  ["Long Beach State", "WAC", "LBSU", "Beach", "#000000", "#FFC72A", 70],
  ["Pepperdine", "WAC", "PEPP", "Waves", "#00205B", "#EE7623", 72],
  ["Loyola Marymount", "WAC", "LMU", "Lions", "#AB0C2F", "#00205B", 68],
  ["San Diego State", "WAC", "SDSU", "Aztecs", "#A6192E", "#000000", 63],
  ["UC Santa Barbara", "WAC", "UCSB", "Gauchos", "#003660", "#FEBC11", 64],
  ["UC Irvine", "WAC", "UCI", "Anteaters", "#0064A4", "#FFD200", 60],
  ["San Jose State", "WAC", "SJSU", "Spartans", "#0055A2", "#E5A823", 60],
  ["Baylor", "Big 12", "BU", "Bears", "#154734", "#FFB81C", 80],
  ["TCU", "Big 12", "TCU", "Horned Frogs", "#4D1979", "#FFFFFF", 80],
  ["Texas Tech", "Big 12", "TTU", "Red Raiders", "#CF4044", "#000000", 68],
  ["Kansas State", "Big 12", "KSU", "Wildcats", "#512888", "#D1D1D1", 77],
  ["Denver", "Conference-USA", "DEN", "Pioneers", "#8B2332", "#8B6F4B", 68],
  ["Long Island", "Northeast Conference", "LIU", "Sharks", "#69B3E7", "#FFC72C", 62],
  ["California Baptist", "Conference-USA", "CBU", "Lancers", "#002554", "#A37400", 58],
  ["San Francisco", "WAC", "SFU", "Dons", "#FDBB30", "#00543C", 58],
  ["Delaware State", "Northeast Conference", "DSU", "Hornets", "#CC2131", "#3A9BD9", 45],
  ["Cincinnati", "Big East", "CINCY", "Bearcats", "#E00122", "#000000", 70],
];

// Home arenas: [arena, city]. Every one can be edited on the team page.
export const SITES = {
  "Stanford": ["Maples Pavilion", "Stanford, Calif."],
  "California": ["Haas Pavilion", "Berkeley, Calif."],
  "UCLA": ["Pauley Pavilion", "Los Angeles, Calif."],
  "USC": ["Galen Center", "Los Angeles, Calif."],
  "Oregon": ["Matthew Knight Arena", "Eugene, Ore."],
  "Arizona": ["McKale Center", "Tucson, Ariz."],
  "Arizona State": ["Desert Financial Arena", "Tempe, Ariz."],
  "Utah": ["Jon M. Huntsman Center", "Salt Lake City, Utah"],
  "BYU": ["Smith Fieldhouse", "Provo, Utah"],
  "Texas": ["Gregory Gymnasium", "Austin, Texas"],
  "Texas A&M": ["Reed Arena", "College Station, Texas"],
  "Oklahoma": ["McCasland Field House", "Norman, Okla."],
  "Nebraska": ["Bob Devaney Sports Center", "Lincoln, Neb."],
  "Arkansas": ["Barnhill Arena", "Fayetteville, Ark."],
  "Ohio State": ["Covelli Center", "Columbus, Ohio"],
  "Michigan": ["Cliff Keen Arena", "Ann Arbor, Mich."],
  "Wisconsin": ["UW Field House", "Madison, Wis."],
  "Minnesota": ["Maturi Pavilion", "Minneapolis, Minn."],
  "Iowa": ["Xtream Arena", "Iowa City, Iowa"],
  "Northwestern": ["Welsh-Ryan Arena", "Evanston, Ill."],
  "Notre Dame": ["Purcell Pavilion", "Notre Dame, Ind."],
  "Penn State": ["Rec Hall", "University Park, Pa."],
  "Maryland": ["XFINITY Pavilion", "College Park, Md."],
  "Florida": ["Exactech Arena", "Gainesville, Fla."],
  "Florida State": ["Tully Gymnasium", "Tallahassee, Fla."],
  "Georgia": ["Ramsey Center", "Athens, Ga."],
  "LSU": ["Pete Maravich Assembly Center", "Baton Rouge, La."],
  "Tennessee": ["Thompson–Boling Arena", "Knoxville, Tenn."],
  "Alabama": ["Foster Auditorium", "Tuscaloosa, Ala."],
  "Auburn": ["Neville Arena", "Auburn, Ala."],
  "Kentucky": ["Memorial Coliseum", "Lexington, Ky."],
  "Louisville": ["L&N Federal Credit Union Arena", "Louisville, Ky."],
  "South Carolina": ["Carolina Volleyball Center", "Columbia, S.C."],
  "Clemson": ["Jervey Gym", "Clemson, S.C."],
  "North Carolina": ["Carmichael Arena", "Chapel Hill, N.C."],
  "Duke": ["Cameron Indoor Stadium", "Durham, N.C."],
  "Virginia": ["Memorial Gymnasium", "Charlottesville, Va."],
  "NC State": ["Reynolds Coliseum", "Raleigh, N.C."],
  "Boston College": ["Power Gym", "Chestnut Hill, Mass."],
  "UConn": ["Gampel Pavilion", "Storrs, Conn."],
  "Villanova": ["Jake Nevin Field House", "Villanova, Pa."],
  "Creighton": ["D. J. Sokol Arena", "Omaha, Neb."],
  "Marquette": ["Al McGuire Center", "Milwaukee, Wis."],
  "Gonzaga": ["Charlotte Y. Martin Centre", "Spokane, Wash."],
  "Dayton": ["Frericks Center", "Dayton, Ohio"],
  "Princeton": ["Dillon Gym", "Princeton, N.J."],
  "Harvard": ["Malkin Athletic Center", "Cambridge, Mass."],
  "Northeastern": ["Cabot Center", "Boston, Mass."],
  "Colgate": ["Cotterell Court", "Hamilton, N.Y."],
  "Delaware": ["Bob Carpenter Center", "Newark, Del."],
  "James Madison": ["Convocation Center", "Harrisonburg, Va."],
  "Old Dominion": ["Chartway Arena", "Norfolk, Va."],
  "Liberty": ["Liberty Arena", "Lynchburg, Va."],
  "Florida Gulf Coast": ["Alico Arena", "Fort Myers, Fla."],
  "Rice": ["Tudor Fieldhouse", "Houston, Texas"],
  "South Dakota State": ["First Bank and Trust Arena", "Brookings, S.D."],
  "Minnesota Duluth": ["Romano Gymnasium", "Duluth, Minn."],
  "Hawaii": ["Stan Sheriff Center", "Honolulu, Hawaii"],
  "Long Beach State": ["Walter Pyramid", "Long Beach, Calif."],
  "Pepperdine": ["Firestone Fieldhouse", "Malibu, Calif."],
  "Loyola Marymount": ["Gersten Pavilion", "Los Angeles, Calif."],
  "San Diego State": ["Peterson Gym", "San Diego, Calif."],
  "UC Santa Barbara": ["Robertson Gymnasium", "Santa Barbara, Calif."],
  "UC Irvine": ["Bren Events Center", "Irvine, Calif."],
  "San Jose State": ["Spartan Gym", "San Jose, Calif."],
  "Baylor": ["Ferrell Center", "Waco, Texas"],
  "TCU": ["University Recreation Center", "Fort Worth, Texas"],
  "Texas Tech": ["United Supermarkets Arena", "Lubbock, Texas"],
  "Kansas State": ["Ahearn Field House", "Manhattan, Kansas"],
  "Denver": ["Hamilton Gymnasium", "Denver, Colorado"],
  "Long Island": ["Steinberg Wellness Center", "Long Island, New York"],
  "California Baptist": ["Van Dyne Gym", "Riverside, Calif."],
  "San Francisco": ["Sobrato Center", "San Francisco, Calif."],
  "Delaware State": ["Memorial Hall", "Dover, Delaware"],
  "Cincinnati": ["Fifth Third Arena", "Cincinnati, Ohio"],
};

// Names the logo lists may know a school by.
export const LOGO_ALIASES = { 'UConn': 'Connecticut', 'Long Island': 'LIU', 'Hawaii': "Hawai'i", 'Minnesota Duluth': 'Minnesota Duluth' };

// Head coaches: each program's real head coach for the 2025–26 season
// (AAU Volleyball's list, checked October 2026, and for the other schools
// their athletics sites, conference releases and the NCAA's coaching records,
// Dec. 2026). Not found, so the job starts open (hire on the Coaches page):
// LSU, Gonzaga, Long Beach State, TCU, Denver, Delaware State. By 2030 some will have moved on; rename
// anyone on the Coaches page.
export const COACHES = {
  "Stanford": "Kevin Hambly",
  "California": "Jen Malcom",
  "UCLA": "Matt Werle",
  "USC": "Brad Keller",
  "Oregon": "Trent Kersten",
  "Arizona": "Charita Stubbs",
  "Arizona State": "JJ Van Niel",
  "Utah": "Alyssa D'Errico",
  "BYU": "Heather Olmstead",
  "Texas": "Jerritt Elliott",
  "Texas A&M": "Jamie Morrison",
  "Oklahoma": "Aaron Mansfield",
  "Nebraska": "Dani Busboom Kelly",
  "Arkansas": "Jason Watson",
  "Ohio State": "Jen Flynn Oldenburg",
  "Michigan": "Erin Virtue",
  "Wisconsin": "Kelly Sheffield",
  "Minnesota": "Keegan Cook",
  "Iowa": "Jim Barnes",
  "Northwestern": "Tim Nollan",
  "Notre Dame": "Salima Rockwell",
  "Penn State": "Katie Schumacher-Cawley",
  "Maryland": "Adam Hughes",
  "Florida": "Ryan Theis",
  "Florida State": "Chris Poole",
  "Georgia": "Tom Black",
  "Tennessee": "Eve Rackham",
  "Alabama": "Rashinda Reed",
  "Auburn": "Brent Crouch",
  "Kentucky": "Craig Skinner",
  "Louisville": "Dan Meske",
  "South Carolina": "Sarah Rumely Noble",
  "Clemson": "Jackie Simpson Kirr",
  "North Carolina": "Mike Schall",
  "Duke": "Ahen Kim",
  "Virginia": "Shannon Wells",
  "NC State": "Megan Wargo-Kearney",
  "Boston College": "Justin Kennedy",
  "UConn": "Ellen Herman-Kimball",
  "Villanova": "Josh Steinbach",
  "Creighton": "Brian Rosen",
  "Marquette": "Tom Mendoza",
  "Dayton": "Tim Horsmon",
  "Princeton": "Sabrina King",
  "Harvard": "Jennifer Weiss",
  "Northeastern": "Brendan McGourn",
  "Colgate": "Ryan Baker",
  "Delaware": "Kimberly Lambert",
  "James Madison": "Lauren Steinbrecher",
  "Old Dominion": "Fred Chao",
  "Liberty": "Jeremy White",
  "Florida Gulf Coast": "Thais Baziquetto-Allen",
  "Rice": "Genny Volpe",
  "South Dakota State": "Dan Georgalas",
  "Minnesota Duluth": "Jim Boos",
  "Hawaii": "Robyn Ah Mow",
  "Pepperdine": "Scott Wong",
  "Loyola Marymount": "Kolby O'Donnell",
  "San Diego State": "Brent Hilliard",
  "UC Santa Barbara": "Michael Henchy",
  "UC Irvine": "Ashlie Hain",
  "San Jose State": "Todd Kress",
  "Baylor": "Ryan McGuyre",
  "Texas Tech": "Tony Graystone",
  "Kansas State": "Jason Mansfield",
  "Long Island": "Tony Trifonov",
  "California Baptist": "Trevor Johnson",
  "San Francisco": "Diogo Silva",
  "Cincinnati": "Danijela Tomić",
};

function hashName(s) { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; return h; }

export function makeTeam({ school, conference, abbr, mascot = '', coach = '', coachId = null, color = '#555555', altColor = '#dddddd', off = 65, pit = 65, def = 65, stadium, city }) {
  const known = SITES[school] || [];
  return {
    school, conference, abbr: abbr || school.replace(/[^A-Za-z ]/g, '').split(/\s+/).map(w => w[0]).join('').slice(0, 4).toUpperCase(),
    mascot, coach, coachId, color, altColor, off, pit, def, base: { off, pit, def }, logoOverride: null,
    stadium: stadium || known[0] || '', city: city || known[1] || '',
  };
}

// Gives a team its home arena from SITES if it has none yet (older saves).
export function fillSite(t) {
  if (t.stadium !== undefined && t.city !== undefined) return;
  const known = SITES[t.school] || [];
  t.stadium ??= known[0] || '';
  t.city ??= known[1] || '';
}

// OVR → ATK / SRV / DEF: each team leans a little one way (a big attacking
// team, a ball-control team, a blocking team), keeping the same OVR.
export function splitOvr(school, ovr) {
  const h = hashName(school);
  const a = (h % 7) - 3, b = ((h >>> 4) % 5) - 2;
  const off = ovr + a, pit = ovr + b, def = Math.round(ovr - (0.4 * a + 0.3 * b) / 0.3);
  const c = x => Math.max(40, Math.min(99, x));
  return { off: c(off), pit: c(pit), def: c(def) };
}

// One league: every NWCAA sport is a women's sport. `side` stays 'women' so
// the code matches the AAU apps.
export const SIDES = {
  women: { label: "Women's", name: 'NWCAA Volleyball' },
  men: { label: "Women's", name: 'NWCAA Volleyball' },
};
export const sideOf = () => 'women';

// A school the commissioner adds on NWCAA Dynasty's Membership page starts
// at this rating in each category.
export const NEW_SCHOOL_RATING = 60;

// The starting teams: T, with the commissioner's founding-list changes from
// NWCAA Dynasty on top (js/founding.js): schools moved, restyled, added
// (at NEW_SCHOOL_RATING) or taken out (no conference, or not playing
// volleyball).
export function seedTeams() {
  const teams = {};
  for (const [school, conference, abbr, mascot, color, altColor, ovr] of T) {
    teams[school] = makeTeam({ school, conference, abbr, mascot, coach: COACHES[school] || '', color, altColor, ...splitOvr(school, ovr) });
    // The AAU Dynasty's logos win over the automatic logo lists.
    teams[school].logoOverride = DEFAULT_LOGOS[school] || null;
  }
  for (const [school, x] of Object.entries(foundingChanges().schools)) {
    if (!playsHere(x)) { delete teams[school]; continue; }
    const t = teams[school] ||= makeTeam({ school, conference: x.conference, coach: '', off: NEW_SCHOOL_RATING, pit: NEW_SCHOOL_RATING, def: NEW_SCHOOL_RATING });
    t.conference = x.conference;
    for (const k of ['abbr', 'mascot', 'color', 'altColor']) if (x[k]) t[k] = x[k];
    if (x.city && !SITES[school]) t.city = x.city;
    if (x.logo) t.logoOverride = x.logo;
    else t.logoOverride ??= DEFAULT_LOGOS[school] || null;
  }
  return teams;
}
// The conferences: data.js's, with the founding list's new or restyled ones.
export function conferencesFor() {
  const out = JSON.parse(JSON.stringify(CONFERENCES));
  for (const [c, x] of Object.entries(foundingChanges().conferences)) out[c] = { ...(out[c] || {}), abbr: x.abbr || out[c]?.abbr || c.slice(0, 4).toUpperCase(), color: x.color || out[c]?.color || '#5b2a86', altColor: x.altColor || out[c]?.altColor || '#ffffff', ...(x.logo ? { logo: x.logo } : {}) };
  return out;
}
