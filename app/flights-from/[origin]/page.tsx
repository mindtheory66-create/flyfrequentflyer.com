import Link from "next/link";
import { notFound } from "next/navigation";
import { Plane, MapPin, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BreadcrumbSchema, FAQSchema, ArticleSchema } from "@/components/schema/json-ld";
import {
  getOriginCityBySlug,
  getAllOriginSlugs,
  getOriginContent,
} from "@/lib/data/flights-from-content";
import { popularAirports } from "@/lib/data/airports";
import { getLatestPrices } from "@/lib/aviasales";
import { DealCard } from "@/components/shared/deal-card";
import { OriginFlightSearch } from "@/components/shared/origin-flight-search";
import { createPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return getAllOriginSlugs().map((origin) => ({ origin }));
}

export function generateMetadata({ params }: { params: { origin: string } }) {
  const origin = getOriginCityBySlug(params.origin);
  if (!origin) return { title: "Origin Not Found" };
  return createPageMetadata({
    title: `Cheap Flights from ${origin.name} (${origin.airportCode}) | Deals & Search`,
    description: `Find cheap flights from ${origin.name} (${origin.airportCode}). Compare real-time deals, search routes, and book affordable air tickets from ${origin.name}.`,
    keywords: [
      `cheap flights from ${origin.name}`,
      `flights from ${origin.airportCode}`,
      `${origin.name} flight deals`,
      `air tickets from ${origin.name}`,
      `book flights from ${origin.name}`,
    ],
    path: `/flights-from/${origin.slug}`,
  });
}

export default async function FlightsFromPage({ params }: { params: { origin: string } }) {
  const origin = getOriginCityBySlug(params.origin);
  if (!origin) notFound();

  const content = getOriginContent(origin);

  const dealsResponse = await getLatestPrices({
    origin: origin.airportCode,
    periodType: "year",
    groupBy: "directions",
    sorting: "price",
    limit: 12,
    market: "us",
    currency: "usd",
  });
  const deals = dealsResponse.success ? dealsResponse.data : [];

  const topDestinations = popularAirports
    .filter((a) => a.code !== origin.airportCode)
    .slice(0, 12);

  return (
    <>
      <ArticleSchema
        title={`Cheap Flights from ${origin.name}`}
        description={`Find cheap flights from ${origin.name} (${origin.airportCode}). Compare real-time deals and book affordable air tickets.`}
        url={`https://flyfrequentflyer.com/flights-from/${origin.slug}`}
        publishedAt="2026-06-25"
        author="FlyFrequentFlyer Editorial"
        category="Flight Deals"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://flyfrequentflyer.com" },
          { name: "Flights From", url: "https://flyfrequentflyer.com/flight-deals" },
          { name: origin.name, url: `https://flyfrequentflyer.com/flights-from/${origin.slug}` },
        ]}
      />
      <FAQSchema faqs={content.faqs} />

      {/* Hero */}
      <section className="py-12 lg:py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <Badge variant="glow" className="mb-4">
              Flight Deals
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
              Cheap Flights from {origin.name}
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Search and compare real-time flight prices from {origin.name} ({origin.airportCode}) to
              destinations worldwide.
            </p>
          </div>
        </div>
      </section>

      {/* Search + Deals */}
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Plane className="h-5 w-5 text-primary" /> Search flights from {origin.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <OriginFlightSearch originCode={origin.airportCode} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Why book flights from {origin.name}?</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {content.overview}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-primary" /> Booking tips
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {content.bookingTips}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" /> Airport options
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{content.airportText}</p>
                </CardContent>
              </Card>
            </div>

            <aside className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Live deals from {origin.airportCode}</CardTitle>
                </CardHeader>
                <CardContent>
                  {deals.length > 0 ? (
                    <div className="space-y-4">
                      {deals.slice(0, 6).map((deal) => (
                        <DealCard key={deal.id} deal={deal} />
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      No live deals found right now. Use the search form to find current prices.
                    </p>
                  )}
                  <Button asChild className="w-full mt-4">
                    <Link href="/flight-deals">View all flight deals</Link>
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">Want fare alerts?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Get notified when prices drop from {origin.name} to your favorite destinations.
                  </p>
                  <Button asChild variant="outline" className="w-full">
                    <Link href="/contact">Contact us</Link>
                  </Button>
                </CardContent>
              </Card>
            </aside>
          </div>
        </div>
      </section>

      {/* Top destinations */}
      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold tracking-tight mb-6">
            Popular destinations from {origin.name}
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {topDestinations.map((dest) => (
              <a
                key={dest.code}
                href={`https://www.aviasales.com/search/${origin.airportCode}0107${dest.code}1?marker=743265&currency=usd`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-background border border-border/50 hover:border-primary/30 hover:shadow-md transition-all text-center"
              >
                <div className="font-semibold">
                  {origin.airportCode} → {dest.code}
                </div>
                <div className="text-xs text-muted-foreground">
                  {dest.city}, {dest.country}
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold tracking-tight mb-6">
            Frequently asked questions
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {content.faqs.map((faq, index) => (
              <AccordionItem key={index} value={`faq-${index}`}>
                <AccordionTrigger className="text-left hover:no-underline py-4">
                  <span className="font-medium">{faq.question}</span>
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-7 pb-4">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>
    </>
  );
}
