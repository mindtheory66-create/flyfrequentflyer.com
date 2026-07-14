export type FlightDeal = {
  id: string;
  origin: string;
  originCode: string;
  originAirport?: string;
  destination: string;
  destinationCode: string;
  destinationAirport?: string;
  price: number;
  currency: string;
  travelDates: string;
  departureAt?: string;
  returnAt?: string;
  bookingLink: string;
  affiliateLink: string;
  expirationDate?: string;
  type: "cash" | "miles";
  milesRequired?: number;
  program?: string;
  status?: "active" | "expired";
  image?: string;
  tags: string[];
  airline?: string;
  flightNumber?: string;
  stops: number;
  returnStops?: number;
  duration?: number;
  actual?: boolean;
  foundAt?: string;
  source?: string;
};

const PARTNER_ID = process.env.AVIASALES_PARTNER_ID || "743265";

function buildAffiliateLink(originCode: string, destinationCode: string, departureAt?: string): string {
  const dep = departureAt ? departureAt.replace(/-/g, "").slice(0, 6) : "";
  const path = `/search/${originCode}${dep}${destinationCode}1`;
  return `https://www.aviasales.com${path}?marker=${PARTNER_ID}`;
}

export const flightDeals: FlightDeal[] = [
  {
    id: "d1",
    origin: "New York",
    originCode: "NYC",
    destination: "Lisbon",
    destinationCode: "LIS",
    price: 387,
    currency: "USD",
    travelDates: "Sep–Nov 2026",
    departureAt: "2026-10-01",
    bookingLink: buildAffiliateLink("NYC", "LIS", "2026-10-01"),
    affiliateLink: buildAffiliateLink("NYC", "LIS", "2026-10-01"),
    expirationDate: "2026-07-15",
    type: "cash",
    status: "active",
    tags: ["Europe", "Round-trip"],
    stops: 0,
  },
  {
    id: "d2",
    origin: "Los Angeles",
    originCode: "LAX",
    destination: "Tokyo",
    destinationCode: "NRT",
    price: 645,
    currency: "USD",
    travelDates: "Oct–Dec 2026",
    departureAt: "2026-11-01",
    bookingLink: buildAffiliateLink("LAX", "NRT", "2026-11-01"),
    affiliateLink: buildAffiliateLink("LAX", "NRT", "2026-11-01"),
    expirationDate: "2026-07-20",
    type: "cash",
    status: "active",
    tags: ["Asia", "Round-trip"],
    stops: 1,
  },
  {
    id: "d3",
    origin: "Chicago",
    originCode: "ORD",
    destination: "Cancun",
    destinationCode: "CUN",
    price: 268,
    currency: "USD",
    travelDates: "Aug–Nov 2026",
    departureAt: "2026-09-01",
    bookingLink: buildAffiliateLink("ORD", "CUN", "2026-09-01"),
    affiliateLink: buildAffiliateLink("ORD", "CUN", "2026-09-01"),
    expirationDate: "2026-07-10",
    type: "cash",
    status: "active",
    tags: ["Beach", "Round-trip"],
    stops: 0,
  },
  {
    id: "d4",
    origin: "San Francisco",
    originCode: "SFO",
    destination: "Paris",
    destinationCode: "CDG",
    price: 520,
    currency: "USD",
    travelDates: "Sep–Oct 2026",
    departureAt: "2026-09-20",
    bookingLink: buildAffiliateLink("SFO", "CDG", "2026-09-20"),
    affiliateLink: buildAffiliateLink("SFO", "CDG", "2026-09-20"),
    expirationDate: "2026-07-25",
    type: "cash",
    status: "active",
    tags: ["Europe", "Round-trip"],
    stops: 1,
  },
  {
    id: "d5",
    origin: "Boston",
    originCode: "BOS",
    destination: "Dublin",
    destinationCode: "DUB",
    price: 410,
    currency: "USD",
    travelDates: "Aug–Dec 2026",
    departureAt: "2026-10-01",
    bookingLink: buildAffiliateLink("BOS", "DUB", "2026-10-01"),
    affiliateLink: buildAffiliateLink("BOS", "DUB", "2026-10-01"),
    expirationDate: "2026-07-12",
    type: "cash",
    status: "active",
    tags: ["Europe", "Round-trip"],
    stops: 0,
  },
  {
    id: "d6",
    origin: "Miami",
    originCode: "MIA",
    destination: "Madrid",
    destinationCode: "MAD",
    price: 455,
    currency: "USD",
    travelDates: "Sep–Nov 2026",
    departureAt: "2026-10-15",
    bookingLink: buildAffiliateLink("MIA", "MAD", "2026-10-15"),
    affiliateLink: buildAffiliateLink("MIA", "MAD", "2026-10-15"),
    expirationDate: "2026-07-18",
    type: "cash",
    status: "active",
    tags: ["Europe", "Round-trip"],
    stops: 1,
  },
  {
    id: "d7",
    origin: "Seattle",
    originCode: "SEA",
    destination: "Honolulu",
    destinationCode: "HNL",
    price: 35000,
    currency: "miles",
    travelDates: "Jan–Mar 2027",
    departureAt: "2027-02-01",
    bookingLink: buildAffiliateLink("SEA", "HNL", "2027-02-01"),
    affiliateLink: buildAffiliateLink("SEA", "HNL", "2027-02-01"),
    expirationDate: "2026-08-01",
    type: "miles",
    milesRequired: 35000,
    program: "Alaska Mileage Plan",
    status: "active",
    tags: ["Hawaii", "Award"],
    stops: 0,
  },
  {
    id: "d8",
    origin: "Dallas",
    originCode: "DFW",
    destination: "London",
    destinationCode: "LHR",
    price: 45000,
    currency: "miles",
    travelDates: "Oct–Dec 2026",
    departureAt: "2026-11-01",
    bookingLink: buildAffiliateLink("DFW", "LHR", "2026-11-01"),
    affiliateLink: buildAffiliateLink("DFW", "LHR", "2026-11-01"),
    expirationDate: "2026-08-15",
    type: "miles",
    milesRequired: 45000,
    program: "American AAdvantage",
    status: "active",
    tags: ["Europe", "Award"],
    stops: 1,
  },
];

export function getActiveDeals(): FlightDeal[] {
  return flightDeals.filter((d) => d.status === "active");
}

export function getDealsByOrigin(origin: string): FlightDeal[] {
  if (!origin || origin === "all") return getActiveDeals();
  return getActiveDeals().filter(
    (d) => d.origin.toLowerCase() === origin.toLowerCase() || d.originCode.toLowerCase() === origin.toLowerCase()
  );
}

export function getUniqueOrigins(): string[] {
  return Array.from(new Set(getActiveDeals().map((d) => d.origin))).sort();
}

export function getTopDeals(limit = 4): FlightDeal[] {
  return getActiveDeals().slice(0, limit);
}
