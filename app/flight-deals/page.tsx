import { BreadcrumbSchema } from "@/components/schema/json-ld";
import { getActiveDeals, getUniqueOrigins, FlightDeal } from "@/lib/data/deals";
import { getPopularDeals } from "@/lib/aviasales";
import { DealsFilter } from "@/components/sections/deals-filter";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Today's Best Flight Deals | Cheap Flights & Mistake Fares",
  description:
    "Browse today's cheapest flight deals, mistake fares, and award redemptions. Updated with real-time prices from hundreds of airlines and top travel sites.",
  keywords: ["flight deals", "cheap flights", "mistake fares", "award redemptions", "today's deals"],
  path: "/flight-deals",
});

export const revalidate = 1800; // 30 minutes

async function getDeals(): Promise<FlightDeal[]> {
  // Fetch live prices from Aviasales for a curated list of popular routes.
  const popularResponse = await getPopularDeals({
    market: "us",
    currency: "usd",
    maxPerRoute: 1,
    monthsAhead: 1,
  });

  if (popularResponse.success && popularResponse.data.length > 0) {
    return popularResponse.data;
  }

  // Fallback to curated local deals if the API is empty or errors
  return getActiveDeals();
}

export default async function FlightDealsPage() {
  const deals = await getDeals();
  const origins = getUniqueOrigins();

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://flyfrequentflyer.com" },
          { name: "Flight Deals", url: "https://flyfrequentflyer.com/flight-deals" },
        ]}
      />
      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight mb-4">Today&apos;s Flight Deals</h1>
            <p className="text-lg text-muted-foreground">
              Live cheap flights pulled from Aviasales for popular routes. Prices and availability
              change quickly, so book soon!
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <DealsFilter origins={origins} initialDeals={deals} />
        </div>
      </section>
    </>
  );
}
