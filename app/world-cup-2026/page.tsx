import Link from "next/link";
import { MapPin, Plane, Calendar, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BreadcrumbSchema, FAQSchema } from "@/components/schema/json-ld";
import { worldCupCities } from "@/lib/data/world-cup-cities";
import { getPopularDeals } from "@/lib/aviasales";
import { DealCard } from "@/components/shared/deal-card";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "World Cup 2026 Travel Guide: Cheap Flights, Tickets & Hotels",
  description:
    "Plan your 2026 FIFA World Cup trip with cheap flights, host city guides, ticket prices, hotel tips, and miles strategies for all 16 venues across the USA, Canada, and Mexico.",
  keywords: [
    "world cup 2026",
    "world cup 2026 travel",
    "world cup 2026 flights",
    "world cup 2026 host cities",
    "cheap flights world cup 2026",
    "world cup 2026 tickets",
  ],
  path: "/world-cup-2026",
});

const faqs = [
  {
    question: "When is the 2026 FIFA World Cup?",
    answer:
      "The 2026 FIFA World Cup runs from June 11 to July 19, 2026, with 48 teams playing 104 matches across 16 cities.",
  },
  {
    question: "What are the 2026 World Cup host cities?",
    answer:
      "There are 16 host cities: Atlanta, Boston, Dallas, Houston, Kansas City, Los Angeles, Miami, New York/New Jersey, Philadelphia, San Francisco Bay Area, and Seattle in the USA; Toronto and Vancouver in Canada; and Mexico City, Guadalajara, and Monterrey in Mexico.",
  },
  {
    question: "Where is the World Cup 2026 final?",
    answer:
      "The World Cup 2026 final will be played on July 19, 2026, at MetLife Stadium in East Rutherford, New Jersey.",
  },
  {
    question: "How can I find cheap flights to World Cup 2026?",
    answer:
      "Book 2–4 months in advance, be flexible with host cities, use low-cost carriers, search nearby airports, and pay with points or miles to avoid cash fare spikes.",
  },
];

export default async function WorldCup2026Page() {
  const dealsResponse = await getPopularDeals({ market: "us", currency: "usd", maxPerRoute: 1, monthsAhead: 1 });
  const deals = dealsResponse.success ? dealsResponse.data.slice(0, 3) : [];

  const usCities = worldCupCities.filter((c) => c.country === "USA");
  const caCities = worldCupCities.filter((c) => c.country === "Canada");
  const mxCities = worldCupCities.filter((c) => c.country === "Mexico");

  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://flyfrequentflyer.com" },
          { name: "World Cup 2026", url: "https://flyfrequentflyer.com/world-cup-2026" },
        ]}
      />
      <FAQSchema faqs={faqs} />

      {/* Hero */}
      <section className="py-16 lg:py-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <Badge variant="glow" className="mb-4">
              June 11 – July 19, 2026
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              World Cup 2026 Travel Guide
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Cheap flights, host city breakdowns, ticket strategies, and miles tips for the biggest
              soccer tournament in North America.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg">
                <Link href="/flight-deals">Find Flight Deals</Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link href="/blog/world-cup-2026-travel-guide">Read the Full Guide</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Key Stats */}
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Host Cities", value: "16" },
              { label: "Matches", value: "104" },
              { label: "Teams", value: "48" },
              { label: "Countries", value: "3" },
            ].map((stat) => (
              <Card key={stat.label} className="text-center">
                <CardContent className="pt-6">
                  <div className="text-3xl font-bold text-primary">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Host Cities */}
      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight mb-8">World Cup 2026 Host Cities</h2>

          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" /> United States
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
            {usCities.map((city) => (
              <CityCard key={city.slug} city={city} />
            ))}
          </div>

          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <MapPin className="h-5 w-5 text-secondary" /> Canada
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-8">
            {caCities.map((city) => (
              <CityCard key={city.slug} city={city} />
            ))}
          </div>

          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <MapPin className="h-5 w-5 text-accent" /> Mexico
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {mxCities.map((city) => (
              <CityCard key={city.slug} city={city} />
            ))}
          </div>
        </div>
      </section>

      {/* Live Deals */}
      {deals.length > 0 && (
        <section className="py-12 lg:py-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-8">
              <div>
                <h2 className="text-3xl font-bold tracking-tight">Live Flight Deals</h2>
                <p className="text-muted-foreground mt-2">Cheap flights to popular World Cup hub cities.</p>
              </div>
              <Button asChild variant="outline" className="hidden sm:flex">
                <Link href="/flight-deals">View all deals</Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {deals.map((deal) => (
                <DealCard key={deal.id} deal={deal} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Quick Links */}
      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight mb-8">World Cup 2026 Travel Resources</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ResourceCard
              title="Complete Travel Guide"
              description="Flights, tickets, hotels, and miles in one ultimate guide."
              href="/blog/world-cup-2026-travel-guide"
            />
            <ResourceCard
              title="Best Credit Cards"
              description="Maximize rewards and protections for your World Cup trip."
              href="/blog/best-credit-cards-world-cup-2026"
            />
            <ResourceCard
              title="Use Miles for Flights"
              description="Step-by-step strategy to book World Cup flights with points."
              href="/blog/use-airline-miles-world-cup-2026"
            />
            <ResourceCard
              title="Host City Comparison"
              description="Compare all 16 cities by cost, flights, and things to do."
              href="/blog/world-cup-2026-host-cities-guide"
            />
            <ResourceCard
              title="Tickets Guide"
              description="How to buy official tickets and avoid scams."
              href="/blog/world-cup-2026-tickets-guide"
            />
            <ResourceCard
              title="Flight Deals"
              description="Today's cheapest fares to World Cup hub cities."
              href="/flight-deals"
            />
          </div>
        </div>
      </section>
    </>
  );
}

function CityCard({ city }: { city: (typeof worldCupCities)[0] }) {
  const countryColors = {
    USA: "bg-primary/10 text-primary border-primary/20",
    Canada: "bg-secondary/10 text-secondary border-secondary/20",
    Mexico: "bg-accent/10 text-accent border-accent/20",
  };

  return (
    <Link href={`/world-cup-2026/${city.slug}`}>
      <Card className="h-full hover:border-primary/30 hover:shadow-lg transition-all group">
        <CardContent className="p-5">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h4 className="font-semibold group-hover:text-primary transition-colors">{city.name}</h4>
              <p className="text-xs text-muted-foreground">{city.stadium}</p>
            </div>
            <Badge variant="outline" className={countryColors[city.country]}>
              {city.country}
            </Badge>
          </div>
          <div className="space-y-2 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Plane className="h-3.5 w-3.5" />
              {city.airportCode}
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5" />
              {city.matchDates}
            </div>
          </div>
          <div className="mt-4 flex items-center text-sm font-medium text-primary">
            City guide <ChevronRight className="h-4 w-4 ml-1" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

function ResourceCard({ title, description, href }: { title: string; description: string; href: string }) {
  return (
    <Link href={href}>
      <Card className="h-full hover:border-primary/30 hover:shadow-lg transition-all group">
        <CardContent className="p-5">
          <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">{title}</h3>
          <p className="text-sm text-muted-foreground">{description}</p>
        </CardContent>
      </Card>
    </Link>
  );
}
