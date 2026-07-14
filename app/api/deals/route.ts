import { NextResponse } from "next/server";
import { getActiveDeals, getDealsByOrigin, getUniqueOrigins, FlightDeal } from "@/lib/data/deals";
import { getLatestPrices, getSpecialOffers, getPopularDeals } from "@/lib/aviasales";

export const revalidate = 1800; // 30 minutes

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const origin = searchParams.get("origin") || undefined;
  const destination = searchParams.get("destination") || undefined;
  const source = searchParams.get("source") || "latest"; // latest | special | popular

  try {
    let apiResponse;

    if (source === "special") {
      apiResponse = await getSpecialOffers({
        origin,
        destination,
        currency: "usd",
        market: "us",
        limit: 30,
      });
    } else if (source === "popular" || (!origin && !destination)) {
      apiResponse = await getPopularDeals({
        market: "us",
        currency: "usd",
        maxPerRoute: 1,
        monthsAhead: 1,
      });
    } else {
      apiResponse = await getLatestPrices({
        origin,
        destination,
        periodType: "year",
        groupBy: "directions",
        sorting: "price",
        limit: 30,
        market: "us",
        currency: "usd",
      });
    }

    const dynamicDeals: FlightDeal[] = apiResponse.success ? apiResponse.data : [];

    // Fallback to local deals if API returns empty
    const fallbackDeals: FlightDeal[] = origin ? getDealsByOrigin(origin) : getActiveDeals();

    return NextResponse.json({
      deals: dynamicDeals.length > 0 ? dynamicDeals : fallbackDeals,
      count: dynamicDeals.length > 0 ? dynamicDeals.length : fallbackDeals.length,
      origin: origin || "all",
      destination: destination || "all",
      source: source,
      sources: ["aviasales", "local"],
      localOrigins: getUniqueOrigins(),
      fetchedAt: new Date().toISOString(),
      apiError: apiResponse.error || null,
    });
  } catch (error) {
    const fallbackDeals = origin ? getDealsByOrigin(origin) : getActiveDeals();

    return NextResponse.json({
      deals: fallbackDeals,
      count: fallbackDeals.length,
      origin: origin || "all",
      destination: destination || "all",
      source: "local",
      sources: ["local"],
      localOrigins: getUniqueOrigins(),
      fetchedAt: new Date().toISOString(),
      apiError: error instanceof Error ? error.message : "Unknown error",
    });
  }
}
