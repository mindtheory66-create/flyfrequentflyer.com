import { WorldCupCity } from "./world-cup-cities";

export type CityContent = {
  overview: string;
  flights: string;
  stadium: string;
  hotels: string;
  thingsToDo: string;
  itinerary: { day: string; title: string; activities: string }[];
  fanTips: string[];
  extraFaqs: { question: string; answer: string }[];
};

function joinList(items: string[]): string {
  if (items.length <= 1) return items[0] || "";
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

export function getCityContent(city: WorldCupCity): CityContent {
  const otherAirports = city.airportCodes
    ? city.airportCodes.filter((c) => c !== city.airportCode)
    : [];

  const overview = `
${city.name} is one of the most exciting host cities for the 2026 FIFA World Cup. ${city.whyGo}

Fans who choose ${city.name} will enjoy ${joinList(city.highlights.map((h) => h.toLowerCase()))}. The city is best known for ${city.bestFor.toLowerCase()}.

The tournament runs from June 11 to July 19, 2026, and ${city.name} will host matches at ${city.stadium}. With a capacity of ${city.stadiumCapacity}, the stadium is expected to deliver an electric atmosphere for every game.

Weather during the event will be ${city.weather.toLowerCase()} Visitors should pack accordingly and plan outdoor activities for the cooler parts of the day.
  `.trim();

  const flights = `
The main gateway to ${city.name} for the World Cup is ${city.airportName} (${city.airportCode}).
${otherAirports.length > 0 ? `Other nearby airports you can consider include ${joinList(otherAirports)}.` : ""}

For the best flight prices, start searching as soon as the match schedule is confirmed. June and July are peak summer travel months in North America, so demand will be high. Booking three to six months in advance usually delivers the lowest fares.

Fans traveling from the United States should compare flights from their home airport to ${city.airportCode} using Google Flights, Skyscanner, or the search tools on this site. If prices are high from your city, look at connecting through a major hub such as Atlanta, Dallas, Denver, or Chicago.

International visitors should also check award availability. Programs such as United MileagePlus, American AAdvantage, Delta SkyMiles, Air Canada Aeroplan, and Avianca LifeMiles can offer strong value for flights to ${city.name}.

${city.cheapestOrigin ? `Historically, some of the cheapest flights to ${city.name} depart from ${city.cheapestOrigin}.` : ""} ${city.averageFlightPrice ? `Average round-trip flight prices for the World Cup period are expected to be around ${city.averageFlightPrice}.` : ""}
  `.trim();

  const stadium = `
${city.stadium} will host the World Cup 2026 matches in ${city.name}. The stadium has a capacity of ${city.stadiumCapacity} and is expected to draw massive crowds throughout the tournament.

${city.transitTip}

Arrive at the stadium at least two hours before kickoff on match days. Security lines, fan zones, and concessions will be busy, especially for knockout-stage games. If you are driving, pre-book parking if possible, or use official park-and-ride locations.

The match schedule for ${city.name} is listed as ${city.matchDates}. Specific fixtures will be confirmed after the final draw, so subscribe to alerts and follow official FIFA announcements.
  `.trim();

  const hotels = `
Finding the right place to stay is one of the most important parts of planning your World Cup trip. ${city.hotelTip}

For budget travelers, consider hostels, vacation rentals, or hotels farther from the city center with good transit links. Mid-range travelers will find solid value in business hotels and well-known chains near downtown or near the airport. Luxury seekers can book high-end properties in the city center or near waterfront and entertainment districts.

No matter your budget, book accommodation as early as possible. Hotel prices in host cities often spike once the match schedule is released. Flexible cancellation policies are valuable in case your team advances to a different city.
  `.trim();

  const thingsToDo = `
${city.name} offers far more than soccer. Top highlights include ${joinList(city.highlights.map((h) => h.toLowerCase()))}.

If you have extra days, consider side trips to ${joinList(city.sideTrips)}. These destinations are close enough for a day trip or an overnight stay and will give you a fuller North American travel experience.

Food lovers will find plenty to enjoy. Each host city has its own culinary identity, from local street food to fine dining. Ask locals for recommendations, make reservations when possible, and be prepared for busy restaurants during the tournament.
  `.trim();

  const itinerary = [
    {
      day: "Day 1",
      title: "Arrival and city orientation",
      activities: `Land at ${city.airportName}, check into your hotel, and spend the afternoon exploring downtown ${city.name}. Enjoy a relaxed dinner and review the match-day schedule.`,
    },
    {
      day: "Day 2",
      title: "Match day experience",
      activities: `Head to ${city.stadium} early to enjoy the fan zone, pick up merchandise, and soak up the atmosphere. Watch the match, then celebrate with other fans in the city center.`,
    },
    {
      day: "Day 3",
      title: "Explore or take a side trip",
      activities: `Visit one of the city highlights or take a day trip to ${city.sideTrips[0] || "a nearby destination"}. This is also a good day to sample local food and pick up souvenirs.`,
    },
  ];

  const fanTips = [
    "Book flights and hotels as early as possible once your match dates are confirmed.",
    "Download the official FIFA World Cup app for schedules, tickets, and transit updates.",
    "Bring a portable phone charger and a water bottle for long match days.",
    "Use public transit on match days to avoid traffic and expensive parking.",
    "Follow local alcohol and bag policies at the stadium to avoid delays at security.",
    "Have a backup plan if your team advances to a different host city.",
  ];

  const extraFaqs = [
    {
      question: `How do I get from ${city.airportCode} to ${city.stadium}?`,
      answer: `${city.transitTip}`,
    },
    {
      question: `What is the best neighborhood to stay in ${city.name} for the World Cup?`,
      answer: `${city.hotelTip}`,
    },
    {
      question: `What else can I do in ${city.name} between matches?`,
      answer: `You can explore ${joinList(city.highlights.map((h) => h.toLowerCase()))}, or take side trips to ${joinList(city.sideTrips)}.`,
    },
    {
      question: `When should I book flights to ${city.name} for World Cup 2026?`,
      answer: `Start monitoring fares at least six months in advance. Prices typically rise as the tournament approaches, especially for popular match dates.`,
    },
  ];

  return { overview, flights, stadium, hotels, thingsToDo, itinerary, fanTips, extraFaqs };
}
