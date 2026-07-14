export type WorldCupCity = {
  slug: string;
  name: string;
  country: "USA" | "Canada" | "Mexico";
  region: string;
  airportCode: string;
  airportName: string;
  airportCodes?: string[];
  stadium: string;
  stadiumCapacity: string;
  matchDates: string;
  highlights: string[];
  sideTrips: string[];
  whyGo: string;
  bestFor: string;
  cheapestOrigin?: string;
  averageFlightPrice?: string;
  hotelTip: string;
  transitTip: string;
  weather: string;
};

export const worldCupCities: WorldCupCity[] = [
  {
    slug: "atlanta",
    name: "Atlanta",
    country: "USA",
    region: "Georgia",
    airportCode: "ATL",
    airportName: "Hartsfield-Jackson Atlanta International Airport",
    stadium: "Mercedes-Benz Stadium",
    stadiumCapacity: "~71,000",
    matchDates: "June - July 2026",
    highlights: [
      "World's busiest airport with massive flight availability",
      "Iconic retractable-roof stadium",
      "Top-tier food and nightlife scene",
    ],
    sideTrips: ["Savannah", "Nashville", "Charleston", "Blue Ridge Mountains"],
    whyGo:
      "Atlanta is a Delta fortress hub with nonstop flights from almost every U.S. city. Hotels are plentiful and often cheaper than coastal host cities.",
    bestFor: "Fans from the South, Midwest, and anyone seeking flight flexibility",
    hotelTip: "Stay in Midtown or Buckhead for walkable dining; book early near downtown.",
    transitTip: "MARTA rail connects the airport to downtown and the stadium area.",
    weather: "Hot and humid in June/July; highs around 88-92°F (31-33°C).",
  },
  {
    slug: "boston",
    name: "Boston",
    country: "USA",
    region: "Massachusetts",
    airportCode: "BOS",
    airportName: "Boston Logan International Airport",
    stadium: "Gillette Stadium",
    stadiumCapacity: "~65,000",
    matchDates: "June - July 2026",
    highlights: [
      "Historic city with walkable downtown",
      "Strong European and transatlantic flight connections",
      "Beaches and coastal charm nearby",
    ],
    sideTrips: ["Cape Cod", "Newport, RI", "Portland, ME", "Martha's Vineyard"],
    whyGo:
      "Boston combines colonial history with modern amenities. It is a great entry point for international fans and a compact city for short trips.",
    bestFor: "International visitors and East Coast fans",
    hotelTip: "Consider Cambridge or Brookline for lower rates with quick transit access.",
    transitTip: "Take the MBTA commuter rail or drive to Foxborough; stadium parking is limited.",
    weather: "Mild to warm; highs 75-85°F (24-29°C).",
  },
  {
    slug: "dallas",
    name: "Dallas",
    country: "USA",
    region: "Texas",
    airportCode: "DFW",
    airportName: "Dallas/Fort Worth International Airport",
    airportCodes: ["DFW", "DAL"],
    stadium: "AT&T Stadium",
    stadiumCapacity: "~80,000",
    matchDates: "June - July 2026",
    highlights: [
      "Massive AT&T Stadium with one of the largest video boards in the world",
      "American Airlines and Southwest hubs drive competition",
      "Central U.S. location with affordable hotels",
    ],
    sideTrips: ["Austin", "San Antonio", "Oklahoma City", "Fort Worth Stockyards"],
    whyGo:
      "Dallas offers some of the cheapest flights and largest stadium capacity. It is a prime budget pick for World Cup travelers.",
    bestFor: "Budget-conscious fans and road-trippers",
    hotelTip: "Stay in Dallas, Fort Worth, or Arlington near the stadium for convenience.",
    transitTip: "Rental car recommended; public transit to AT&T Stadium is limited.",
    weather: "Very hot; highs 95-100°F (35-38°C). Stay hydrated.",
  },
  {
    slug: "houston",
    name: "Houston",
    country: "USA",
    region: "Texas",
    airportCode: "IAH",
    airportName: "George Bush Intercontinental Airport",
    airportCodes: ["IAH", "HOU"],
    stadium: "NRG Stadium",
    stadiumCapacity: "~72,000",
    matchDates: "June - July 2026",
    highlights: [
      "United Airlines hub with excellent Mexico connectivity",
      "Air-conditioned NRG Stadium",
      "NASA Space Center and great food scene",
    ],
    sideTrips: ["Austin", "Galveston", "New Orleans", "San Antonio"],
    whyGo:
      "Houston is a strong hub for flights to and from Mexico, making it ideal for fans attending matches in both countries.",
    bestFor: "Fans combining U.S. and Mexico host cities",
    hotelTip: "Downtown and Galleria areas have the most hotel options.",
    transitTip: "METRORail serves NRG Stadium on event days.",
    weather: "Hot and humid; highs 90-95°F (32-35°C).",
  },
  {
    slug: "kansas-city",
    name: "Kansas City",
    country: "USA",
    region: "Missouri / Kansas",
    airportCode: "MCI",
    airportName: "Kansas City International Airport",
    stadium: "Arrowhead Stadium",
    stadiumCapacity: "~76,000",
    matchDates: "June - July 2026",
    highlights: [
      "Lower overall trip cost than coastal cities",
      "Famous BBQ and passionate sports fans",
      "New airport terminal with modern facilities",
    ],
    sideTrips: ["St. Louis", "Omaha", "Branson", "Lake of the Ozarks"],
    whyGo:
      "Kansas City is one of the most affordable World Cup host cities. Fans get big-stadium energy without big-city prices.",
    bestFor: "Families and budget travelers",
    hotelTip: "Look in Overland Park or Country Club Plaza for value and dining.",
    transitTip: "Rental car or rideshare is easiest; limited stadium transit.",
    weather: "Warm and humid; highs 85-90°F (29-32°C).",
  },
  {
    slug: "los-angeles",
    name: "Los Angeles",
    country: "USA",
    region: "California",
    airportCode: "LAX",
    airportName: "Los Angeles International Airport",
    airportCodes: ["LAX", "BUR", "LGB", "SNA"],
    stadium: "SoFi Stadium",
    stadiumCapacity: "~70,000",
    matchDates: "June - July 2026",
    highlights: [
      "Iconic SoFi Stadium in Inglewood",
      "Beaches, Hollywood, and entertainment",
      "Massive international flight network",
    ],
    sideTrips: ["San Diego", "Santa Barbara", "Palm Springs", "Las Vegas"],
    whyGo:
      "Los Angeles is the ultimate vacation host city. Expect higher prices, but unmatched things to do between matches.",
    bestFor: "Fans wanting a full vacation experience",
    hotelTip: "Consider Santa Monica, Downtown LA, or Anaheim for better value than Inglewood.",
    transitTip: "SoFi Stadium runs shuttle services from nearby Metro stations on event days.",
    weather: "Pleasant and dry; highs 75-85°F (24-29°C).",
  },
  {
    slug: "miami",
    name: "Miami",
    country: "USA",
    region: "Florida",
    airportCode: "MIA",
    airportName: "Miami International Airport",
    airportCodes: ["MIA", "FLL"],
    stadium: "Hard Rock Stadium",
    stadiumCapacity: "~64,000",
    matchDates: "June - July 2026",
    highlights: [
      "Tropical atmosphere and Latin culture",
      "Beaches, nightlife, and cruise options",
      "Strong connections to Latin America",
    ],
    sideTrips: ["Florida Keys", "Orlando", "Nassau, Bahamas", "Everglades"],
    whyGo:
      "Miami brings beach vacation energy to the World Cup. It is a premium destination with premium prices, but unforgettable vibes.",
    bestFor: "Fans looking for sun, nightlife, and Latin flavor",
    hotelTip: "Fort Lauderdale and Doral offer cheaper alternatives to Miami Beach.",
    transitTip: "Brightline train connects Miami to Fort Lauderdale and West Palm Beach.",
    weather: "Hot, humid, and rainy; highs 88-92°F (31-33°C).",
  },
  {
    slug: "new-york",
    name: "New York / New Jersey",
    country: "USA",
    region: "New York / New Jersey",
    airportCode: "EWR",
    airportName: "Newark Liberty International Airport",
    airportCodes: ["JFK", "LGA", "EWR", "HPN"],
    stadium: "MetLife Stadium",
    stadiumCapacity: "~82,500",
    matchDates: "July 19, 2026 final",
    highlights: [
      "Hosts the 2026 World Cup Final",
      "Unmatched international flight options",
      "World-class dining, museums, and entertainment",
    ],
    sideTrips: ["Philadelphia", "Washington, D.C.", "Hudson Valley", "Hamptons"],
    whyGo:
      "New York/New Jersey is the grand finale destination. Hotels are expensive, but flight options are endless.",
    bestFor: "Fans attending the final and international visitors",
    hotelTip: "Jersey City and Hoboken offer easy PATH access to Manhattan and lower rates.",
    transitTip: "NJ Transit trains run directly to MetLife Stadium from Secaucus Junction.",
    weather: "Warm and humid; highs 80-88°F (27-31°C).",
  },
  {
    slug: "philadelphia",
    name: "Philadelphia",
    country: "USA",
    region: "Pennsylvania",
    airportCode: "PHL",
    airportName: "Philadelphia International Airport",
    stadium: "Lincoln Financial Field",
    stadiumCapacity: "~69,000",
    matchDates: "June - July 2026",
    highlights: [
      "American Airlines hub with good East Coast fares",
      "Historic sites like Independence Hall",
      "Cheaper than New York with close proximity",
    ],
    sideTrips: ["Washington, D.C.", "Baltimore", "New York City", "Amish Country"],
    whyGo:
      "Philadelphia is a smart value pick for East Coast fans. It is a short train ride from New York and D.C.",
    bestFor: "East Coast fans seeking value near NYC",
    hotelTip: "Center City has the best walkability; airport hotels are cheaper but less convenient.",
    transitTip: "SEPTA Broad Street Line serves the stadium area.",
    weather: "Warm and humid; highs 85-90°F (29-32°C).",
  },
  {
    slug: "san-francisco",
    name: "San Francisco Bay Area",
    country: "USA",
    region: "California",
    airportCode: "SFO",
    airportName: "San Francisco International Airport",
    airportCodes: ["SFO", "OAK", "SJC"],
    stadium: "Levi's Stadium",
    stadiumCapacity: "~68,500",
    matchDates: "June - July 2026",
    highlights: [
      "Tech hub with mild summer weather",
      "Wine country and coastal drives nearby",
      "Strong West Coast and Asia flight connections",
    ],
    sideTrips: ["Napa Valley", "Monterey", "Lake Tahoe", "Big Sur"],
    whyGo:
      "The Bay Area offers great weather and side-trip options. Levi's Stadium is in Santa Clara, about 45 miles south of San Francisco.",
    bestFor: "West Coast fans and wine/countryside lovers",
    hotelTip: "Santa Clara and San Jose hotels are closest to the stadium and often cheaper than San Francisco.",
    transitTip: "VTA light rail and Caltrain connect the stadium to the broader Bay Area.",
    weather: "Mild and dry; highs 70-80°F (21-27°C).",
  },
  {
    slug: "seattle",
    name: "Seattle",
    country: "USA",
    region: "Washington",
    airportCode: "SEA",
    airportName: "Seattle-Tacoma International Airport",
    stadium: "Lumen Field",
    stadiumCapacity: "~69,000",
    matchDates: "June - July 2026",
    highlights: [
      "Alaska Airlines hub with strong West Coast network",
      "Vibrant city with outdoor adventures nearby",
      "Close to Vancouver, another host city",
    ],
    sideTrips: ["Portland", "Vancouver", "Olympic National Park", "San Juan Islands"],
    whyGo:
      "Seattle is perfect for nature lovers. Combine World Cup matches with hiking, coffee culture, and a trip to Vancouver.",
    bestFor: "Pacific Northwest fans and nature enthusiasts",
    hotelTip: "Downtown Seattle is walkable; consider Bellevue for lower rates.",
    transitTip: "Link light rail connects SEA airport to downtown and stadium area.",
    weather: "Mild and dry; highs 70-78°F (21-26°C).",
  },
  {
    slug: "toronto",
    name: "Toronto",
    country: "Canada",
    region: "Ontario",
    airportCode: "YYZ",
    airportName: "Toronto Pearson International Airport",
    airportCodes: ["YYZ", "YTZ"],
    stadium: "BMO Field",
    stadiumCapacity: "~45,000",
    matchDates: "June - July 2026",
    highlights: [
      "Diverse city with great food and neighborhoods",
      "Easy access from Northeast U.S.",
      "Niagara Falls nearby",
    ],
    sideTrips: ["Niagara Falls", "Ottawa", "Montreal", "Prince Edward County"],
    whyGo:
      "Toronto is the easiest Canadian host city for U.S. fans. Air Canada Aeroplan and United offer plenty of award options.",
    bestFor: "Fans combining Canada sightseeing with soccer",
    hotelTip: "Downtown and Liberty Village are closest to BMO Field.",
    transitTip: "UP Express train connects Pearson airport to downtown in 25 minutes.",
    weather: "Warm and pleasant; highs 75-82°F (24-28°C).",
  },
  {
    slug: "vancouver",
    name: "Vancouver",
    country: "Canada",
    region: "British Columbia",
    airportCode: "YVR",
    airportName: "Vancouver International Airport",
    stadium: "BC Place",
    stadiumCapacity: "~54,500",
    matchDates: "June - July 2026",
    highlights: [
      "Stunning mountain and ocean scenery",
      "Walkable downtown with great food",
      "Close to Seattle and Whistler",
    ],
    sideTrips: ["Whistler", "Victoria", "Seattle", "Okanagan Valley"],
    whyGo:
      "Vancouver offers the most scenic World Cup backdrop. It is compact, walkable, and close to outdoor adventures.",
    bestFor: "Nature and outdoor enthusiasts",
    hotelTip: "Downtown Vancouver has excellent transit access; book early.",
    transitTip: "Canada Line train connects YVR to downtown in 25 minutes.",
    weather: "Mild and comfortable; highs 68-75°F (20-24°C).",
  },
  {
    slug: "guadalajara",
    name: "Guadalajara",
    country: "Mexico",
    region: "Jalisco",
    airportCode: "GDL",
    airportName: "Miguel Hidalgo y Costilla Guadalajara International Airport",
    stadium: "Estadio Akron",
    stadiumCapacity: "~48,000",
    matchDates: "June - July 2026",
    highlights: [
      "Lower costs than Mexico City",
      "Birthplace of mariachi and tequila",
      "Colonial architecture and vibrant culture",
    ],
    sideTrips: ["Tequila", "Puerto Vallarta", "Lake Chapala", "Tlaquepaque"],
    whyGo:
      "Guadalajara delivers authentic Mexican culture at a lower price than the capital. Great for budget travelers.",
    bestFor: "Budget travelers who love Mexican culture",
    hotelTip: "Centro Histórico and Zapopan offer charm and convenience.",
    transitTip: "Uber and taxis are affordable; public transit is limited for tourists.",
    weather: "Warm and rainy season starts; highs 82-88°F (28-31°C).",
  },
  {
    slug: "mexico-city",
    name: "Mexico City",
    country: "Mexico",
    region: "CDMX",
    airportCode: "MEX",
    airportName: "Mexico City International Airport",
    airportCodes: ["MEX", "NLU"],
    stadium: "Estadio Azteca",
    stadiumCapacity: "~87,000",
    matchDates: "June - July 2026",
    highlights: [
      "Historic Estadio Azteca",
      "World-class museums, food, and culture",
      "Massive stadium capacity",
    ],
    sideTrips: ["Teotihuacan", "Puebla", "Cuernavaca", "Toluca"],
    whyGo:
      "Mexico City is a cultural powerhouse. It offers the biggest stadium experience and some of the best food in North America.",
    bestFor: "Fans wanting a deep cultural experience",
    hotelTip: "Roma, Condesa, and Polanco are safe, walkable neighborhoods.",
    transitTip: "Metro and Metrobús are cheap; Uber works well for late nights.",
    weather: "Rainy season with afternoon showers; highs 75-80°F (24-27°C).",
  },
  {
    slug: "monterrey",
    name: "Monterrey",
    country: "Mexico",
    region: "Nuevo León",
    airportCode: "MTY",
    airportName: "Monterrey International Airport",
    stadium: "Estadio BBVA",
    stadiumCapacity: "~53,500",
    matchDates: "June - July 2026",
    highlights: [
      "Modern city close to Texas",
      "Stunning mountain backdrop",
      "Short flight from Dallas and Houston",
    ],
    sideTrips: ["Santiago, NL", "García Caves", "Saltillo", "Dallas, TX"],
    whyGo:
      "Monterrey is the easiest Mexican host city for Texas-based fans. It combines modern infrastructure with quick access.",
    bestFor: "Fans from Texas and the South",
    hotelTip: "San Pedro Garza García and Valle Oriente are modern and safe.",
    transitTip: "Rideshares and taxis are the easiest way to reach Estadio BBVA.",
    weather: "Hot and dry; highs 95-100°F (35-38°C).",
  },
];

export function getWorldCupCityBySlug(slug: string): WorldCupCity | undefined {
  return worldCupCities.find((c) => c.slug === slug);
}

export function getWorldCupCitiesByCountry(country: string): WorldCupCity[] {
  return worldCupCities.filter((c) => c.country.toLowerCase() === country.toLowerCase());
}

export function getAllWorldCupCitySlugs(): string[] {
  return worldCupCities.map((c) => c.slug);
}
