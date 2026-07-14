import { SearchPageContent } from "@/components/shared/search-page-content";
import { BreadcrumbSchema } from "@/components/schema/json-ld";
import { getPopularDeals } from "@/lib/aviasales";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Search Cheap Flights | Compare Real-Time Airfare",
  description:
    "Search and compare cheap flights across hundreds of airlines. Find the lowest real-time prices, check availability, and book your next trip in seconds.",
  keywords: [
    "search flights",
    "cheap flights",
    "flight prices",
    "book flights",
    "airfare search",
    "real time flight deals",
  ],
  path: "/search",
});

export default async function SearchPage() {
  const deals = await getPopularDeals({ market: "us", currency: "usd", maxPerRoute: 1, monthsAhead: 1 });

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://flyfrequentflyer.com" },
          { name: "Search Flights", url: "https://flyfrequentflyer.com/search" },
        ]}
      />
      <SearchPageContent initialDeals={deals.success ? deals.data : []} />
    </>
  );
}
