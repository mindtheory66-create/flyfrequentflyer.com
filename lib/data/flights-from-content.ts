export type OriginCity = {
  slug: string;
  name: string;
  airportCode: string;
  country: string;
  region: string;
  description: string;
  nearbyAirports?: string[];
  knownFor: string;
};

export const originCities: OriginCity[] = [
  {
    slug: "new-york",
    name: "New York",
    airportCode: "NYC",
    country: "United States",
    region: "Northeast",
    description:
      "New York is one of the largest flight markets in the world. With three major airports and dozens of international carriers, it is an excellent starting point for cheap domestic and international flights.",
    nearbyAirports: ["JFK", "LGA", "EWR", "HPN"],
    knownFor: "competitive fares to Europe, Asia, and Latin America",
  },
  {
    slug: "los-angeles",
    name: "Los Angeles",
    airportCode: "LAX",
    country: "United States",
    region: "West Coast",
    description:
      "Los Angeles is a major gateway to Asia, the South Pacific, and Latin America. Heavy competition among airlines keeps fares relatively low on many long-haul routes.",
    nearbyAirports: ["LAX", "BUR", "LGB", "SNA"],
    knownFor: "strong deals to Asia, Mexico, and Hawaii",
  },
  {
    slug: "chicago",
    name: "Chicago",
    airportCode: "CHI",
    country: "United States",
    region: "Midwest",
    description:
      "Chicago sits in the middle of the country with two major airports and hub operations from United and American. It is a reliable origin for both domestic and transatlantic flights.",
    nearbyAirports: ["ORD", "MDW"],
    knownFor: "central location and frequent domestic connections",
  },
  {
    slug: "miami",
    name: "Miami",
    airportCode: "MIA",
    country: "United States",
    region: "Southeast",
    description:
      "Miami is the gateway to Latin America and the Caribbean. It also offers solid deals to Europe and strong competition on domestic routes to the Northeast and West Coast.",
    nearbyAirports: ["MIA", "FLL"],
    knownFor: "cheap flights to the Caribbean, Central America, and South America",
  },
  {
    slug: "dallas",
    name: "Dallas",
    airportCode: "DFW",
    country: "United States",
    region: "South",
    description:
      "Dallas is a major hub for American Airlines and a focus city for Southwest. It offers some of the cheapest flights within the United States and convenient connections worldwide.",
    nearbyAirports: ["DFW", "DAL"],
    knownFor: "low domestic fares and strong Mexico connectivity",
  },
  {
    slug: "seattle",
    name: "Seattle",
    airportCode: "SEA",
    country: "United States",
    region: "Pacific Northwest",
    description:
      "Seattle is an Alaska Airlines hub with growing international service. It is a smart origin for flights to Asia, Hawaii, and the West Coast.",
    knownFor: "good deals to Alaska, Hawaii, and Asia",
  },
  {
    slug: "boston",
    name: "Boston",
    airportCode: "BOS",
    country: "United States",
    region: "Northeast",
    description:
      "Boston offers strong transatlantic flight options and competitive fares to Europe. It is also a convenient origin for East Coast and Caribbean travel.",
    knownFor: "frequent deals to Europe and the Caribbean",
  },
  {
    slug: "san-francisco",
    name: "San Francisco",
    airportCode: "SFO",
    country: "United States",
    region: "West Coast",
    description:
      "San Francisco is a major tech and tourism hub with excellent Asia-Pacific connectivity. It also offers strong domestic service and seasonal deals to Europe.",
    nearbyAirports: ["SFO", "OAK", "SJC"],
    knownFor: "Asia-Pacific routes and West Coast connections",
  },
  {
    slug: "washington-dc",
    name: "Washington, D.C.",
    airportCode: "WAS",
    country: "United States",
    region: "Mid-Atlantic",
    description:
      "Washington, D.C. has three major airports and competitive fares to Europe, the Caribbean, and domestic business routes. It is a strong choice for East Coast travelers.",
    nearbyAirports: ["DCA", "IAD", "BWI"],
    knownFor: "competitive transatlantic fares and government route competition",
  },
  {
    slug: "denver",
    name: "Denver",
    airportCode: "DEN",
    country: "United States",
    region: "Mountain West",
    description:
      "Denver is a United Airlines hub and a growing Southwest focus city. Its central location makes it one of the best origins for domestic mountain and ski destinations.",
    knownFor: "cheap domestic flights and strong mountain west connectivity",
  },
];

export function getOriginCityBySlug(slug: string): OriginCity | undefined {
  return originCities.find((o) => o.slug === slug);
}

export function getAllOriginSlugs(): string[] {
  return originCities.map((o) => o.slug);
}

export type OriginContent = {
  overview: string;
  bookingTips: string;
  airportText: string;
  faqs: { question: string; answer: string }[];
};

export function getOriginContent(origin: OriginCity): OriginContent {
  const overview = `
${origin.description}

If you are looking for cheap flights from ${origin.name}, you are starting from one of the best-positioned cities in the United States. ${origin.name} is known for ${origin.knownFor}.

Use the search tools on this page to compare real-time prices, browse trending deals, and book your next trip with confidence.
  `.trim();

  const bookingTips = `
To find the lowest fares from ${origin.name}, start by searching at least two to three months before domestic travel and four to eight months before international trips. Prices from ${origin.name} tend to rise quickly during peak seasons, holidays, and major events.

Be flexible with your departure airport. ${origin.name} ${origin.nearbyAirports ? `has multiple airport options: ${origin.nearbyAirports.join(", ")}` : "may have alternate airports nearby"}. Sometimes flying from a nearby airport can save you hundreds of dollars.

Set fare alerts for your favorite destinations and consider using airline miles or credit card points for expensive long-haul flights. Programs such as Chase Ultimate Rewards, American Express Membership Rewards, and airline-specific miles can deliver excellent value from ${origin.name}.
  `.trim();

  const airportText = origin.nearbyAirports
    ? `When searching for flights from ${origin.name}, check all available airports: ${origin.nearbyAirports.join(", ")}. Comparing fares across these airports is one of the easiest ways to lower your ticket price.`
    : `When searching for flights from ${origin.name}, compare fares across nearby airports and consider positioning flights if your home airport has limited options.`;

  const faqs = [
    {
      question: `Which airport should I use for cheap flights from ${origin.name}?`,
      answer: airportText,
    },
    {
      question: `How far in advance should I book flights from ${origin.name}?`,
      answer: `For domestic flights, book one to three months in advance. For international flights, two to eight months ahead is usually best. Last-minute flights from ${origin.name} are often expensive.`,
    },
    {
      question: `What are the cheapest destinations from ${origin.name}?`,
      answer: `The cheapest destinations change with season and demand. Use the search form and live deals on this page to see current low fares from ${origin.name}.`,
    },
    {
      question: `Can I use miles for flights from ${origin.name}?`,
      answer: `Yes. ${origin.name} is served by most major airlines, so you can use miles from United MileagePlus, American AAdvantage, Delta SkyMiles, Alaska Mileage Plan, and transferable points programs.`,
    },
  ];

  return { overview, bookingTips, airportText, faqs };
}
