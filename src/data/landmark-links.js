// Where the "Wikipedia" button on a landmark goes, keyed by city id, then by the
// landmark's name exactly as it appears in src/landmarks/.
//
// A value is either
//   - a Wikipedia article title, e.g. 'Tower Bridge'  (opens en.wikipedia.org/wiki/<title>)
//   - a full URL starting with http (opened as is, for places Wikipedia lacks)
//   - '' (empty): not filled in yet; the app falls back to a Wikipedia search for the name
//
// Entries marked CHECK matched a page but it may not be the right one.

export const LANDMARK_LINKS = {
  bangalore: {
    'Vidhana Soudha': 'Vidhana Soudha',
    'Lalbagh Glass House': 'Lal Bagh',
    'UB Tower': 'UB City',
    'Bangalore Palace': 'Bengaluru Palace',
    'ISKCON Temple': 'ISKCON Temple, Bengaluru',
    'Tipu Sultan’s Summer Palace': 'Tipu Sultan\'s Summer Palace',
    'Attara Kacheri': 'Attara Kacheri',
    'St. Mark’s Cathedral': 'St. Mark\'s Cathedral, Bengaluru',
    'Bull Temple': 'Dodda Basavana Gudi',
    'Chinnaswamy Stadium': 'M. Chinnaswamy Stadium',
    'Visvesvaraya Museum': 'Visvesvaraya Industrial and Technological Museum',
    'Tipu’s Fort Gate': 'Bangalore Fort',
  },
  bareilly: {
    'Alakhnath Temple': '', // TODO
    'Dargah-e-Ala Hazrat': 'Dargah Tajush Shariah',
    'Dhopeshwarnath Temple': '', // TODO
    'Madhi Nath Temple': '', // TODO
    'Tribati Nath Temple': '', // TODO
    'Bareilly Junction': 'Bareilly Junction railway station',
    'IVRI, Izatnagar': 'Indian Veterinary Research Institute',
    'Jhumka Chauraha': '', // TODO
    'Phoenix United Mall': '', // TODO
    'Ahichchhatra Ruins': 'Ahichchhatra',
    'Ramganga Bridge': '', // TODO
    'Bareilly Fort': '', // TODO
  },
  bolzano: {
    'Bolzano Cathedral': 'Bolzano Cathedral',
    'Walther Square': '', // TODO
    'Museion': 'Museion (Bolzano)',
    'South Tyrol Museum of Archaeology': 'South Tyrol Museum of Archaeology',
    'Runkelstein Castle': 'Runkelstein Castle',
    'Maretsch Castle': 'Maretsch Castle',
    'Monument to Victory': 'Bolzano Victory Monument',
    'Talvera Bridge': '', // TODO
    'Renon Cable Car': '', // TODO
    'Dominican Church': 'Chiesa dei Domenicani',
    'Franciscan Church': 'Franciscan Friary, Bolzano',
    'Druso Stadium': 'Stadio Druso',
  },
  chennai: {
    'Kapaleeshwarar Temple': 'Kapaleeshwarar Temple',
    'Marina Lighthouse': 'Chennai Lighthouse',
    'Chennai Central': 'Chennai Central railway station',
    'San Thome Basilica': 'St. Thomas Cathedral Basilica, Chennai',
    'Valluvar Kottam': 'Valluvar Kottam',
    'Ripon Building': 'Ripon Building',
    'Madras High Court': 'Madras High Court',
    'Fort St. George': 'Fort St. George',
    'Government Museum': 'Government Museum, Chennai',
    'M. A. Chidambaram Stadium': 'M. A. Chidambaram Stadium',
    'Ashtalakshmi Temple': 'Ashtalakshmi Temple, Chennai',
    'Anna Centenary Library': 'Anna Centenary Library',
  },
  indore: {
    'Rajwada Palace': 'Rajwada',
    'Gandhi Hall Clock Tower': '', // TODO
    'Lal Bagh Palace': 'Lalbagh Palace',
    'Khajrana Ganesh Temple': 'Khajrana Ganesh Temple',
    'Krishnapura Chhatris': 'Krishnapura Chhatri',
    'Kanch Mandir': 'Kanch Mandir',
    'Annapurna Temple': 'Annapurna Devi Mandir',
    'Central Museum': 'Indore Museum',
    'IIM Indore': 'Indian Institute of Management Indore',
    'Bada Ganpati': 'https://www.tripadvisor.in/Attraction_Review-g494941-d2615328-Reviews-Bada_Ganpati-Indore_Indore_District_Madhya_Pradesh.html',
    'Holkar Stadium': 'Holkar Stadium',
    'Indore Junction': 'Indore Junction railway station',
  },
  london: {
    'Elizabeth Tower (Big Ben)': 'Big Ben',
    'Houses of Parliament': 'Palace of Westminster',
    'London Eye': 'London Eye',
    'Tower Bridge': 'Tower Bridge',
    'St Paul’s Cathedral': 'St Paul\'s Cathedral',
    'The Shard': 'The Shard',
    'The Gherkin': 'The Gherkin',
    'Buckingham Palace': 'Buckingham Palace',
    'Nelson’s Column': 'Nelson\'s Column',
    'Tower of London': 'Tower of London',
    'BT Tower': 'BT Tower',
    'Westminster Abbey': 'Westminster Abbey',
  },
  melbourne: {
    'Eureka Tower': 'Eureka Tower',
    'Flinders Street Station': 'Flinders Street railway station',
    'Royal Exhibition Building': 'Royal Exhibition Building',
    'Shrine of Remembrance': 'Shrine of Remembrance',
    'Melbourne Cricket Ground': 'Melbourne Cricket Ground',
    'St Patrick’s Cathedral': 'St Patrick\'s Cathedral, Melbourne',
    'Rialto Towers': 'Rialto Towers',
    'Federation Square': 'Federation Square',
    'Queen Victoria Market': 'Queen Victoria Market',
    'Arts Centre Spire': 'Arts Centre Melbourne',
    'Princes Bridge': 'Princes Bridge',
    'Melbourne Star': 'Melbourne Star',
  },
  miltonkeynes: {
    'The Point': 'The Point, Milton Keynes',
    'Concrete Cows': 'Concrete Cows',
    'Snozone': 'Xscape (building)',
    'Church of Christ the Cornerstone': 'Church of Christ the Cornerstone',
    'Stadium MK': 'Stadium MK',
    'Bletchley Park': 'Bletchley Park',
    'Peace Pagoda': 'Peace Pagoda', // CHECK
    'centre:mk': 'Central Milton Keynes shopping centre',
    'Milton Keynes Theatre': 'Milton Keynes Theatre',
    'Bradwell Windmill': '', // TODO
    'Great Linford Manor': 'Linford Manor', // CHECK
    'The National Bowl': 'National Bowl',
  },
  montreal: {
    'Olympic Stadium': 'Olympic Stadium',
    'Notre-Dame Basilica': 'Notre-Dame Basilica (Montreal)',
    'Saint Joseph’s Oratory': 'Saint Joseph\'s Oratory',
    'Mount Royal Cross': 'Mount Royal Cross',
    'Place Ville Marie': 'Place Ville Marie',
    'Biosphere': 'Montreal Biosphere',
    'Habitat 67': 'Habitat 67',
    'Jacques Cartier Bridge': 'Jacques Cartier Bridge',
    'Old Port Clock Tower': 'Montreal Clock Tower',
    'Bonsecours Market': 'Bonsecours Market',
    'La Grande Roue': 'Grande roue de Montréal',
    'Farine Five Roses Sign': 'Five Roses Flour',
  },
  mumbai: {
    'Gateway of India': 'Gateway of India',
    'Taj Mahal Palace Hotel': 'Taj Mahal Palace Hotel',
    'Chhatrapati Shivaji Terminus': 'Chhatrapati Shivaji Terminus',
    'Bandra–Worli Sea Link': 'Bandra–Worli Sea Link',
    'Haji Ali Dargah': 'Haji Ali Dargah',
    'Rajabai Clock Tower': 'Rajabai Clock Tower',
    'Antilia': 'Antillia',
    'Bombay High Court': 'Bombay High Court',
    'BSE Tower': 'Phiroze Jeejeebhoy Towers',
    'Wankhede Stadium': 'Wankhede Stadium',
    'Siddhivinayak Temple': 'Siddhivinayak Temple, Mumbai',
    'Dhobi Ghat': 'Dhobi ghat',
  },
  nagpur: {
    'Deekshabhoomi': 'Deekshabhoomi',
    'Zero Mile Stone': 'Zero Mile Stone (Nagpur)',
    'Vidhan Bhavan': 'Vidhan Bhavan, Nagpur',
    'Sitabuldi Fort': 'Sitabuldi Fort',
    'Swaminarayan Temple': '', // TODO
    'Dragon Palace Temple': 'Dragon Palace Temple',
    'Ramtek Temple': 'Ramtek',
    'Raman Science Centre': 'Raman Science Centre',
    'Nagpur Railway Station': 'Nagpur Junction railway station',
    'Nagpur High Court': 'Madhya Pradesh High Court', // CHECK
    'VCA Stadium': 'Vidarbha Cricket Association Stadium',
    'Telangkhedi Hanuman Temple': '', // TODO
  },
  newdelhi: {
    'India Gate': 'India Gate',
    'Rashtrapati Bhavan': 'Rashtrapati Bhavan',
    'Red Fort': 'Red Fort',
    'Qutub Minar': 'Qutb Minar',
    'Lotus Temple': 'Lotus Temple',
    'Humayun’s Tomb': 'Humayun\'s tomb',
    'Jama Masjid': 'Jama Masjid, Delhi',
    'Akshardham': 'Swaminarayan Akshardham (Delhi)',
    'Parliament House': 'Parliament House, New Delhi',
    'Jantar Mantar': 'Jantar Mantar',
    'Connaught Place': 'Connaught Place, New Delhi',
    'Gurudwara Bangla Sahib': 'Gurdwara Bangla Sahib',
  },
  newyork: {
    'Empire State Building': 'Empire State Building',
    'Statue of Liberty': 'Statue of Liberty',
    'Chrysler Building': 'Chrysler Building',
    'One World Trade Center': 'One World Trade Center',
    'Brooklyn Bridge': 'Brooklyn Bridge',
    'Flatiron Building': 'Flatiron Building',
    'Grand Central Terminal': 'Grand Central Terminal',
    'Guggenheim Museum': 'Solomon R. Guggenheim Museum',
    'Central Park': 'Central Park',
    'Yankee Stadium': 'Yankee Stadium',
    '30 Rockefeller Plaza': '30 Rockefeller Plaza',
    'Metropolitan Museum of Art': 'Metropolitan Museum of Art',
  },
  paris: {
    'Eiffel Tower': 'Eiffel Tower',
    'Arc de Triomphe': 'Arc de Triomphe',
    'Notre-Dame': 'Notre-Dame de Paris',
    'Sacré-Cœur': 'Sacré-Cœur, Paris',
    'Louvre Pyramid': 'Louvre Pyramid',
    'Centre Pompidou': 'Centre Pompidou',
    'Musée d’Orsay': 'Musée d\'Orsay',
    'Les Invalides': 'Les Invalides',
    'Opéra Garnier': 'Palais Garnier',
    'Pont Neuf': 'Pont Neuf',
    'Montparnasse Tower': 'Tour Montparnasse',
    'Grande Roue': 'Grande Roue de Paris',
  },
  pune: {
    'Shaniwar Wada': 'Shaniwar Wada',
    'Parvati Temple': 'Parvati Temple',
    'Aga Khan Palace': 'Aga Khan Palace',
    'Sinhagad Fort': 'Sinhagad',
    'Dagdusheth Ganpati Temple': 'Dagadusheth Halwai Ganapati Temple',
    'Pune University': 'Savitribai Phule Pune University',
    'Pune Railway Station': 'Pune Junction railway station',
    'Vishrambaug Wada': 'Vishrambaug Wada',
    'Fergusson College': 'Fergusson College',
    'Shinde Chhatri': 'Shinde Chhatri',
    'Sambhaji Bridge': '', // TODO
    'Sarasbaug Ganpati Temple': 'Sarasbaug Ganpati',
  },
  sanjose: {
    'San José City Hall': 'San Jose City Hall',
    'Cathedral Basilica of St. Joseph': 'Cathedral Basilica of St. Joseph (San Jose, California)',
    'San José Light Tower': 'San Jose electric light tower',
    'SAP Center': 'SAP Center',
    'Winchester Mystery House': 'Winchester Mystery House',
    'The Tech Interactive': 'The Tech Interactive',
    'Rosicrucian Egyptian Museum': 'Rosicrucian Egyptian Museum',
    'Mission Santa Clara de Asís': 'Mission Santa Clara de Asís',
    'Levi’s Stadium': 'Levi\'s Stadium',
    'Lick Observatory': 'Lick Observatory',
    'Hotel De Anza': 'Hotel De Anza',
    'Fairmont San Jose': 'Signia Hilton San Jose',
  },
  toronto: {
    'CN Tower': 'CN Tower',
    'Rogers Centre': 'Rogers Centre',
    'Toronto City Hall': 'Toronto City Hall',
    'Gooderham (Flatiron) Building': 'Gooderham Building',
    'Casa Loma': 'Casa Loma',
    'Ontario Legislature': 'Legislative Assembly of Ontario',
    'Royal Ontario Museum': 'Royal Ontario Museum',
    'Union Station': 'Union Station (Toronto)',
    'First Canadian Place': 'First Canadian Place',
    'St. Lawrence Market': 'St. Lawrence Market',
    'Scotiabank Arena': 'Scotiabank Arena',
    'Old City Hall': 'Old City Hall (Toronto)',
  },
  vancouver: {
    'Canada Place': 'Canada Place',
    'Science World': 'Science World (Vancouver)',
    'Harbour Centre Lookout': 'Harbour Centre',
    'Lions Gate Bridge': 'Lions Gate Bridge',
    'BC Place': 'BC Place',
    'Gastown Steam Clock': 'Gastown',
    'Marine Building': 'Marine Building',
    'Vancouver Art Gallery': 'Vancouver Art Gallery',
    'Vancouver Public Library': 'Vancouver Public Library',
    'Christ Church Cathedral': 'Christ Church Cathedral (Vancouver)',
    'Stanley Park Totem Poles': '', // TODO
    'Vancouver Convention Centre': 'Vancouver Convention Centre',
  },
};

// Where "Read more" should go for a landmark: { href, label }.
export function linkFor(cityId, name) {
  const value = LANDMARK_LINKS[cityId]?.[name]?.trim();
  if (!value) {
    const query = encodeURIComponent(`${name} ${CITY_HINT[cityId] ?? ''}`.trim());
    return { href: `https://en.wikipedia.org/w/index.php?search=${query}`, label: 'Search Wikipedia' };
  }
  if (/^https?:\/\//i.test(value)) {
    const wiki = /(^|\.)wikipedia\.org$/i.test(new URL(value).hostname);
    return { href: value, label: wiki ? 'Read on Wikipedia' : 'Read more' };
  }
  return { href: `https://en.wikipedia.org/wiki/${encodeURIComponent(value.replaceAll(' ', '_'))}`, label: 'Read on Wikipedia' };
}

// Added to fallback searches so e.g. "Bareilly Fort" is searched with its city.
const CITY_HINT = {
  bangalore: 'Bangalore', bareilly: 'Bareilly', bolzano: 'Bolzano', chennai: 'Chennai', indore: 'Indore',
  london: 'London', melbourne: 'Melbourne', miltonkeynes: 'Milton Keynes', montreal: 'Montreal', mumbai: 'Mumbai',
  nagpur: 'Nagpur', newdelhi: 'New Delhi', newyork: 'New York', paris: 'Paris', pune: 'Pune',
  sanjose: 'San Jose', toronto: 'Toronto', vancouver: 'Vancouver',
};
