import Link from "next/link";
import { Plane, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BreadcrumbSchema, FAQSchema } from "@/components/schema/json-ld";
import { originCities } from "@/lib/data/flights-from-content";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Cheap Flights From Major U.S. Cities: Deals, Airports & Tips",
  description:
    "Find cheap flights from New York, Los Angeles, Chicago, Miami, Dallas, Seattle, and more U.S. cities. Compare deals, airports, and booking tips for each origin.",
  keywords: [
    "cheap flights from",
    "flights from us cities",
    "cheap flights from new york",
    "cheap flights from los angeles",
    "flight deals by city",
  ],
  path: "/flights-from",
});

const faqs = [
  {
    question: "Which U.S. city has the cheapest flights?",
    answer:
      "New York, Los Angeles, Chicago, Miami, and Dallas usually have the cheapest flights because of high competition and multiple airports. Fares still depend on route, season, and how far ahead you book.",
  },
  {
    question: "How can I find cheap flights from my city?",
    answer:
      "Search with flexible dates, compare nearby airports, set fare alerts, and check our city-specific pages for live deals and airport tips.",
  },
  {
    question: "Do nearby airports really save money?",
    answer:
      "Yes. Flying from a secondary airport can often cut costs, especially in markets like New York (JFK/LGA/EWR), Chicago (ORD/MDW), and Los Angeles (LAX/BUR/LGB/SNA).",
  },
];

export default function FlightsFromHubPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://flyfrequentflyer.com" },
          { name: "Flights From", url: "https://flyfrequentflyer.com/flights-from" },
        ]}
      />
      <FAQSchema faqs={faqs} />

      <section className="py-12 lg:py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <Badge variant="secondary" className="mb-4">
              <Plane className="h-3.5 w-3.5 mr-1" />
              U.S. Origin Guides
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-5">
              Cheap Flights From Major U.S. Cities
            </h1>
            <p className="text-lg text-muted-foreground">
              Compare real-time flight deals, airport options, and money-saving tips for the
              busiest departure cities in the United States.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {originCities.map((city) => (
              <Card key={city.slug} className="group hover:shadow-lg transition-shadow">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-xl font-bold">{city.name}</h2>
                      <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <MapPin className="h-3.5 w-3.5" />
                        {city.airportCode} · {city.region}
                      </p>
                    </div>
                    <Badge variant="outline">{city.airportCode}</Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mb-5 flex-1">{city.description}</p>
                  <Button asChild variant="outline" className="w-full group-hover:bg-primary group-hover:text-primary-foreground">
                    <Link href={`/flights-from/${city.slug}`}>
                      Find flights from {city.name}
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl text-center">
          <h2 className="text-2xl font-bold mb-4">Not sure where to start?</h2>
          <p className="text-muted-foreground mb-6">
            Use our flight search to compare prices from your nearest airport, or browse our blog for
            step-by-step cheap flight strategies.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild>
              <Link href="/search">Search Flights</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/blog">Read Travel Guides</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
