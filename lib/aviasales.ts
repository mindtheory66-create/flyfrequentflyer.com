// Aviasales / Travelpayouts Data API client
// Docs: https://support.travelpayouts.com/hc/en-us/articles/203955063

import { FlightDeal } from "@/lib/data/deals";

const API_TOKEN = process.env.AVIASALES_API_TOKEN;
const PARTNER_ID = process.env.AVIASALES_PARTNER_ID;
const API_URL = "https://api.travelpayouts.com/aviasales/v3";
const LEGACY_API_URL = "https://api.travelpayouts.com";

if (!API_TOKEN || !PARTNER_ID) {
  console.warn("AVIASALES_API_TOKEN or AVIASALES_PARTNER_ID is not set");
}

export type AviasalesApiResponse = {
  data: FlightDeal[];
  success: boolean;
  error?: string;
  currency: string;
};

function getHeaders(): HeadersInit {
  return {
    "X-Access-Token": API_TOKEN || "",
    Accept: "application/json",
    "Accept-Encoding": "gzip, deflate",
  };
}

function addPartnerMarker(linkOrPath: string): string {
  if (!linkOrPath || linkOrPath === "#") return "#";

  // If it's already a full URL
  if (linkOrPath.startsWith("http")) {
    const url = new URL(linkOrPath);
    url.searchParams.set("marker", PARTNER_ID || "");
    return url.toString();
  }

  // If it's a path like /search/XXX or /LON... prepend aviasales domain
  const cleanPath = linkOrPath.startsWith("/") ? linkOrPath : `/${linkOrPath}`;
  const url = new URL(`https://www.aviasales.com${cleanPath}`);
  url.searchParams.set("marker", PARTNER_ID || "");
  return url.toString();
}

function generateSearchLink(origin: string, destination: string, departureAt?: string): string {
  // Build a generic search link for the route
  const dep = departureAt ? departureAt.replace(/-/g, "").slice(0, 6) : "";
  const path = `/search/${origin}${dep}${destination}1`;
  return addPartnerMarker(path);
}

function formatTravelDates(departureAt?: string, returnAt?: string): string {
  if (!departureAt) return "Flexible dates";
  const dep = new Date(departureAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
  if (!returnAt) return dep;
  const ret = new Date(returnAt).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
  });
  return `${dep} – ${ret}`;
}

export function getAirlineLogoUrl(iataCode: string, size = 64): string {
  return `https://pics.avs.io/${size}/${size}/${iataCode}.png`;
}

// ===== API METHODS =====

/**
 * Get the cheapest tickets for specific dates (recommended replacement for v1/v2 methods)
 */
export async function getPricesForDates({
  origin,
  destination,
  departureAt,
  returnAt,
  unique = false,
  sorting = "price",
  direct = false,
  limit = 30,
  page = 1,
  oneWay = true,
  market = "us",
  currency = "usd",
}: {
  origin: string;
  destination: string;
  departureAt?: string;
  returnAt?: string;
  unique?: boolean;
  sorting?: "price" | "route" | "distance" | "duration";
  direct?: boolean;
  limit?: number;
  page?: number;
  oneWay?: boolean;
  market?: string;
  currency?: string;
}): Promise<AviasalesApiResponse> {
  const params = new URLSearchParams({
    origin,
    destination,
    currency,
    unique: unique.toString(),
    sorting,
    direct: direct.toString(),
    limit: limit.toString(),
    page: page.toString(),
    one_way: oneWay.toString(),
    market,
  });

  if (departureAt) params.set("departure_at", departureAt);
  if (returnAt) params.set("return_at", returnAt);

  const url = `${API_URL}/prices_for_dates?${params.toString()}`;

  try {
    const res = await fetch(url, {
      headers: getHeaders(),
      next: { revalidate: 1800 },
    });

    if (!res.ok) {
      throw new Error(`Aviasales API error: ${res.status} ${res.statusText}`);
    }

    const json = await res.json();

    if (!json.success || json.error) {
      return { data: [], success: false, error: json.error || "API returned error", currency };
    }

    const deals: FlightDeal[] = (json.data || []).map((item: Record<string, unknown>, index: number) => {
      const depAt = item.departure_at as string | undefined;
      const retAt = item.return_at as string | undefined;
      const searchPath = (item.link as string) || "";
      const stops = Number(item.transfers) || 0;
      const tags = ["Round-trip", stops === 0 ? "Nonstop" : stops === 1 ? "1 Stop" : `${stops} Stops`];

      return {
        id: `aviasales-pfd-${index}-${item.origin}-${item.destination}-${depAt || ""}`,
        origin: (item.origin_name as string) || (item.origin as string),
        originCode: item.origin as string,
        originAirport: item.origin_airport as string,
        destination: (item.destination_name as string) || (item.destination as string),
        destinationCode: item.destination as string,
        destinationAirport: item.destination_airport as string,
        price: Number(item.price) || 0,
        currency: json.currency || currency,
        departureAt: depAt,
        returnAt: retAt,
        travelDates: formatTravelDates(depAt, retAt),
        airline: item.airline as string,
        flightNumber: item.flight_number as string,
        stops,
        returnStops: Number(item.return_transfers) || 0,
        duration: Number(item.duration) || undefined,
        bookingLink: searchPath ? addPartnerMarker(searchPath) : generateSearchLink(item.origin as string, item.destination as string, depAt),
        affiliateLink: searchPath ? addPartnerMarker(searchPath) : generateSearchLink(item.origin as string, item.destination as string, depAt),
        foundAt: new Date().toISOString(),
        actual: true,
        source: "aviasales",
        type: "cash",
        tags,
      };
    });

    return { data: deals, success: true, currency: json.currency || currency };
  } catch (error) {
    console.error("Failed to fetch Aviasales prices_for_dates:", error);
    return {
      data: [],
      success: false,
      error: error instanceof Error ? error.message : "Failed to fetch prices",
      currency,
    };
  }
}

/**
 * Get latest cheap prices for a period (good for general deals page)
 */
export async function getLatestPrices({
  origin,
  destination,
  beginningOfPeriod,
  periodType = "year",
  groupBy = "directions",
  oneWay = true,
  sorting = "price",
  limit = 30,
  page = 1,
  market = "us",
  currency = "usd",
}: {
  origin?: string;
  destination?: string;
  beginningOfPeriod?: string;
  periodType?: "year" | "month" | "day";
  groupBy?: "dates" | "directions";
  oneWay?: boolean;
  sorting?: "price" | "route" | "distance_unit_price" | "trip_duration";
  limit?: number;
  page?: number;
  market?: string;
  currency?: string;
} = {}): Promise<AviasalesApiResponse> {
  const params = new URLSearchParams({
    currency,
    period_type: periodType,
    group_by: groupBy,
    one_way: oneWay.toString(),
    sorting,
    limit: limit.toString(),
    page: page.toString(),
    market,
  });

  if (origin) params.set("origin", origin);
  if (destination) params.set("destination", destination);
  if (beginningOfPeriod) params.set("beginning_of_period", beginningOfPeriod);

  const url = `${API_URL}/get_latest_prices?${params.toString()}`;

  try {
    const res = await fetch(url, {
      headers: getHeaders(),
      next: { revalidate: 1800 },
    });

    if (!res.ok) {
      throw new Error(`Aviasales API error: ${res.status} ${res.statusText}`);
    }

    const json = await res.json();

    if (!json.success || json.error) {
      return { data: [], success: false, error: json.error || "API returned error", currency };
    }

    const deals: FlightDeal[] = (json.data || []).map((item: Record<string, unknown>, index: number) => {
      const depAt = item.depart_date as string | undefined;
      const retAt = item.return_date as string | undefined;
      const stops = Number(item.number_of_changes) || 0;
      const tags = [stops === 0 ? "Nonstop" : stops === 1 ? "1 Stop" : `${stops} Stops`];

      return {
        id: `aviasales-glp-${index}-${item.origin}-${item.destination}-${depAt || ""}`,
        origin: item.origin as string,
        originCode: item.origin as string,
        destination: item.destination as string,
        destinationCode: item.destination as string,
        price: Number(item.value) || 0,
        currency: json.currency || currency,
        departureAt: depAt,
        returnAt: retAt,
        travelDates: formatTravelDates(depAt, retAt),
        airline: item.airline as string,
        stops,
        duration: Number(item.duration) || undefined,
        bookingLink: generateSearchLink(item.origin as string, item.destination as string, depAt),
        affiliateLink: generateSearchLink(item.origin as string, item.destination as string, depAt),
        foundAt: item.found_at as string,
        actual: item.actual as boolean,
        source: "aviasales",
        type: "cash",
        tags,
      };
    });

    return { data: deals, success: true, currency: json.currency || currency };
  } catch (error) {
    console.error("Failed to fetch Aviasales get_latest_prices:", error);
    return {
      data: [],
      success: false,
      error: error instanceof Error ? error.message : "Failed to fetch deals",
      currency,
    };
  }
}

/**
 * Get special offers (abnormally low prices) for a route
 */
export async function getSpecialOffers({
  origin,
  destination,
  airline,
  locale = "en",
  currency = "usd",
  market = "us",
  limit = 30,
}: {
  origin?: string;
  destination?: string;
  airline?: string;
  locale?: string;
  currency?: string;
  market?: string;
  limit?: number;
} = {}): Promise<AviasalesApiResponse> {
  const params = new URLSearchParams({
    locale,
    currency,
    market,
    limit: limit.toString(),
  });

  if (origin) params.set("origin", origin);
  if (destination) params.set("destination", destination);
  if (airline) params.set("airline", airline);

  const url = `${API_URL}/get_special_offers?${params.toString()}`;

  try {
    const res = await fetch(url, {
      headers: getHeaders(),
      next: { revalidate: 1800 },
    });

    if (!res.ok) {
      throw new Error(`Aviasales API error: ${res.status} ${res.statusText}`);
    }

    const json = await res.json();

    if (!json.success || json.error) {
      return { data: [], success: false, error: json.error || "API returned error", currency };
    }

    const deals: FlightDeal[] = (json.data || []).map((item: Record<string, unknown>, index: number) => {
      const searchPath = (item.link as string) || "";
      const tags = ["Special Offer", "Round-trip"];

      return {
        id: `aviasales-so-${index}-${item.origin}-${item.destination}`,
        origin: (item.origin_name as string) || (item.origin as string),
        originCode: item.origin as string,
        originAirport: item.origin_airport as string,
        destination: (item.destination_name as string) || (item.destination as string),
        destinationCode: item.destination as string,
        destinationAirport: item.destination_airport as string,
        price: Number(item.price) || 0,
        currency: json.currency || currency,
        departureAt: item.departure_at as string,
        returnAt: item.return_at as string,
        travelDates: formatTravelDates(item.departure_at as string, item.return_at as string),
        airline: item.airline as string,
        flightNumber: item.flight_number as string,
        stops: 0,
        duration: Number(item.duration) || undefined,
        bookingLink: searchPath ? addPartnerMarker(searchPath) : "#",
        affiliateLink: searchPath ? addPartnerMarker(searchPath) : "#",
        foundAt: new Date().toISOString(),
        actual: true,
        source: "aviasales",
        type: "cash",
        tags,
      };
    });

    return { data: deals, success: true, currency: json.currency || currency };
  } catch (error) {
    console.error("Failed to fetch Aviasales get_special_offers:", error);
    return {
      data: [],
      success: false,
      error: error instanceof Error ? error.message : "Failed to fetch offers",
      currency,
    };
  }
}

/**
 * Search tickets by price range (good for "deals under $X" widgets)
 */
export async function searchByPriceRange({
  origin,
  destination,
  valueMin,
  valueMax,
  oneWay = true,
  direct = false,
  locale = "en",
  currency = "usd",
  market = "us",
  limit = 30,
  page = 1,
}: {
  origin: string;
  destination: string;
  valueMin?: number;
  valueMax?: number;
  oneWay?: boolean;
  direct?: boolean;
  locale?: string;
  currency?: string;
  market?: string;
  limit?: number;
  page?: number;
}): Promise<AviasalesApiResponse> {
  const params = new URLSearchParams({
    origin,
    destination,
    one_way: oneWay.toString(),
    direct: direct.toString(),
    locale,
    currency,
    market,
    limit: limit.toString(),
    page: page.toString(),
  });

  if (valueMin !== undefined) params.set("value_min", valueMin.toString());
  if (valueMax !== undefined) params.set("value_max", valueMax.toString());

  const url = `${API_URL}/search_by_price_range?${params.toString()}`;

  try {
    const res = await fetch(url, {
      headers: getHeaders(),
      next: { revalidate: 1800 },
    });

    if (!res.ok) {
      throw new Error(`Aviasales API error: ${res.status} ${res.statusText}`);
    }

    const json = await res.json();

    if (!json.success || json.error) {
      return { data: [], success: false, error: json.error || "API returned error", currency };
    }

    const deals: FlightDeal[] = (json.data || []).map((item: Record<string, unknown>, index: number) => {
      const searchPath = (item.link as string) || "";
      const depAt = item.departure_at as string | undefined;
      const stops = Number(item.transfers) || 0;
      const tags = [stops === 0 ? "Nonstop" : stops === 1 ? "1 Stop" : `${stops} Stops`];

      return {
        id: `aviasales-sbpr-${index}-${item.origin_code}-${item.destination_code}`,
        origin: (item.origin_name as string) || (item.origin_code as string),
        originCode: item.origin_code as string,
        originAirport: item.origin_airport as string,
        destination: (item.destination_name as string) || (item.destination_code as string),
        destinationCode: item.destination_code as string,
        destinationAirport: item.destination_airport as string,
        price: Number(item.price) || 0,
        currency: json.currency || currency,
        departureAt: depAt,
        travelDates: formatTravelDates(depAt, undefined),
        airline: item.airline as string,
        stops,
        duration: Number(item.duration) || undefined,
        bookingLink: searchPath ? addPartnerMarker(searchPath) : generateSearchLink(item.origin_code as string, item.destination_code as string, depAt),
        affiliateLink: searchPath ? addPartnerMarker(searchPath) : generateSearchLink(item.origin_code as string, item.destination_code as string, depAt),
        foundAt: new Date().toISOString(),
        actual: true,
        source: "aviasales",
        type: "cash",
        tags,
      };
    });

    return { data: deals, success: true, currency: json.currency || currency };
  } catch (error) {
    console.error("Failed to fetch Aviasales search_by_price_range:", error);
    return {
      data: [],
      success: false,
      error: error instanceof Error ? error.message : "Failed to fetch search results",
      currency,
    };
  }
}

/**
 * Get calendar of prices for a month (good for price calendars)
 */
export async function getMonthMatrix({
  origin,
  destination,
  month,
  tripDuration,
  oneWay = true,
  market = "us",
  currency = "usd",
  limit = 31,
}: {
  origin: string;
  destination: string;
  month: string; // YYYY-MM-DD
  tripDuration?: number;
  oneWay?: boolean;
  market?: string;
  currency?: string;
  limit?: number;
}): Promise<AviasalesApiResponse> {
  const params = new URLSearchParams({
    origin,
    destination,
    month,
    currency,
    market,
    limit: limit.toString(),
    one_way: oneWay.toString(),
    show_to_affiliates: "true",
  });

  if (tripDuration) params.set("trip_duration", tripDuration.toString());

  const url = `${LEGACY_API_URL}/v2/prices/month-matrix?${params.toString()}`;

  try {
    const res = await fetch(url, {
      headers: getHeaders(),
      next: { revalidate: 1800 },
    });

    if (!res.ok) {
      throw new Error(`Aviasales API error: ${res.status} ${res.statusText}`);
    }

    const json = await res.json();

    if (!json.success || json.error) {
      return { data: [], success: false, error: json.error || "API returned error", currency };
    }

    const deals: FlightDeal[] = (json.data || []).map((item: Record<string, unknown>, index: number) => {
      const depAt = item.depart_date as string | undefined;
      const retAt = item.return_date as string | undefined;
      const stops = Number(item.number_of_changes) || 0;
      const tags = [stops === 0 ? "Nonstop" : stops === 1 ? "1 Stop" : `${stops} Stops`];

      return {
        id: `aviasales-mm-${index}-${item.origin}-${item.destination}-${depAt || ""}`,
        origin: item.origin as string,
        originCode: item.origin as string,
        destination: item.destination as string,
        destinationCode: item.destination as string,
        price: Number(item.value) || 0,
        currency: json.currency || currency,
        departureAt: depAt,
        returnAt: retAt,
        travelDates: formatTravelDates(depAt, retAt),
        airline: item.airline as string,
        stops,
        bookingLink: generateSearchLink(item.origin as string, item.destination as string, depAt),
        affiliateLink: generateSearchLink(item.origin as string, item.destination as string, depAt),
        foundAt: item.found_at as string,
        actual: item.actual as boolean,
        source: "aviasales",
        type: "cash",
        tags,
      };
    });

    return { data: deals, success: true, currency: json.currency || currency };
  } catch (error) {
    console.error("Failed to fetch Aviasales month-matrix:", error);
    return {
      data: [],
      success: false,
      error: error instanceof Error ? error.message : "Failed to fetch calendar",
      currency,
    };
  }
}

// Popular US departure cities and international routes used to populate the deals page
const POPULAR_ORIGINS = ["NYC", "LAX", "CHI", "MIA", "BOS", "SFO", "DFW", "SEA", "WAS", "LAS"];

const POPULAR_ROUTES: Array<{ origin: string; destination: string }> = [
  { origin: "NYC", destination: "LON" },
  { origin: "NYC", destination: "PAR" },
  { origin: "NYC", destination: "ROM" },
  { origin: "LAX", destination: "TYO" },
  { origin: "LAX", destination: "BKK" },
  { origin: "SFO", destination: "CDG" },
  { origin: "SFO", destination: "LIS" },
  { origin: "MIA", destination: "MAD" },
  { origin: "MIA", destination: "BOG" },
  { origin: "BOS", destination: "DUB" },
  { origin: "CHI", destination: "CUN" },
  { origin: "SEA", destination: "HNL" },
  { origin: "DFW", destination: "LHR" },
  { origin: "WAS", destination: "FCO" },
  { origin: "LAS", destination: "OGG" },
];

function getNextMonthFirstDay(monthsAhead = 1): string {
  const date = new Date();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() + monthsAhead);
  return date.toISOString().slice(0, 10);
}

/**
 * Build a broad deals feed by querying the cheapest prices on a curated list of
 * popular routes. Uses month-matrix to get the best date in the upcoming month.
 */
export async function getPopularDeals({
  market = "us",
  currency = "usd",
  maxPerRoute = 1,
  monthsAhead = 1,
}: {
  market?: string;
  currency?: string;
  maxPerRoute?: number;
  monthsAhead?: number;
} = {}): Promise<AviasalesApiResponse> {
  const month = getNextMonthFirstDay(monthsAhead);

  // Query routes sequentially to stay well below Aviasales rate limits.
  const results: AviasalesApiResponse[] = [];
  for (const route of POPULAR_ROUTES) {
    try {
      const result = await getMonthMatrix({
        origin: route.origin,
        destination: route.destination,
        month,
        oneWay: true,
        market,
        currency,
        limit: maxPerRoute,
      });
      results.push(result);
    } catch (err) {
      results.push({
        data: [],
        success: false,
        error: err instanceof Error ? err.message : "Request failed",
        currency,
      });
    }
  }

  const deals: FlightDeal[] = [];
  const errors: string[] = [];

  for (const result of results) {
    if (result.success && result.data.length > 0) {
      deals.push(...result.data);
    } else if (result.error) {
      errors.push(result.error);
    }
  }

  // Sort by price ascending and dedupe by route
  const seen = new Set<string>();
  const uniqueDeals = deals
    .sort((a, b) => a.price - b.price)
    .filter((d) => {
      const key = `${d.originCode}-${d.destinationCode}-${d.departureAt || ""}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

  return {
    data: uniqueDeals,
    success: uniqueDeals.length > 0,
    error: uniqueDeals.length === 0 && errors.length > 0 ? errors.join("; ") : undefined,
    currency,
  };
}

/**
 * Get the cheapest deals from a list of major US origins using get_latest_prices.
 */
export async function getCheapestFromMajorOrigins({
  market = "us",
  currency = "usd",
  limitPerOrigin = 5,
}: {
  market?: string;
  currency?: string;
  limitPerOrigin?: number;
} = {}): Promise<AviasalesApiResponse> {
  const results = await Promise.all(
    POPULAR_ORIGINS.map((origin) =>
      getLatestPrices({
        origin,
        periodType: "year",
        groupBy: "directions",
        sorting: "price",
        limit: limitPerOrigin,
        market,
        currency,
      }).catch((err): AviasalesApiResponse => ({
        data: [],
        success: false,
        error: err instanceof Error ? err.message : "Request failed",
        currency,
      }))
    )
  );

  const deals: FlightDeal[] = [];
  const errors: string[] = [];

  for (const result of results) {
    if (result.success && result.data.length > 0) {
      deals.push(...result.data);
    } else if (result.error) {
      errors.push(result.error);
    }
  }

  const seen = new Set<string>();
  const uniqueDeals = deals
    .sort((a, b) => a.price - b.price)
    .filter((d) => {
      const key = `${d.originCode}-${d.destinationCode}-${d.departureAt || ""}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });

  return {
    data: uniqueDeals,
    success: uniqueDeals.length > 0,
    error: uniqueDeals.length === 0 && errors.length > 0 ? errors.join("; ") : undefined,
    currency,
  };
}
