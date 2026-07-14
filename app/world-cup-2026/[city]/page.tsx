import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, Plane, Calendar, Thermometer, Hotel, Train, Compass, ChevronLeft, Lightbulb, MapPinned, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { BreadcrumbSchema, FAQSchema, ArticleSchema } from "@/components/schema/json-ld";
import { worldCupCities, getWorldCupCityBySlug, getAllWorldCupCitySlugs } from "@/lib/data/world-cup-cities";
import { getCityContent } from "@/lib/data/world-cup-city-content";
import { getMonthMatrix } from "@/lib/aviasales";
import { DealCard } from "@/components/shared/deal-card";
import { CityFlightSearch } from "@/components/shared/city-flight-search";
import { createPageMetadata } from "@/lib/metadata";

export function generateStaticParams() {
  return getAllWorldCupCitySlugs().map((slug) => ({ city: slug }));
}

export function generateMetadata({ params }: { params: { city: string } }) {
  const city = getWorldCupCityBySlug(params.city);
  if (!city) return { title: "City Not Found" };
  return createPageMetadata({
    title: `World Cup 2026 ${city.name} Travel Guide: Flights, Stadium, Hotels & Tickets`,
    description: `Plan your trip to ${city.name} for the 2026 FIFA World Cup. Find cheap flights to ${city.airportCode}, ${city.stadium} info, hotel tips, fan guide, and things to do in ${city.name}.`,
    keywords: [
      `world cup 2026 ${city.name}`,
      `flights to ${city.name} world cup 2026`,
      `${city.stadium} world cup`,
      `${city.name} travel guide`,
      `cheap flights ${city.airportCode}`,
      `world cup 2026 host city ${city.name}`,
      `${city.name} hotels world cup`,
      `${city.name} stadium travel tips`,
    ],
    path: `/world-cup-2026/${city.slug}`,
  });
}

export default async function CityPage({ params }: { params: { city: string } }) {
  const city = getWorldCupCityBySlug(params.city);
  if (!city) notFound();

  const content = getCityContent(city);

  // Fetch live deals to this city for next month
  const nextMonth = "2026-07-01";
  const origin =
    city.airportCode === "EWR" || city.airportCode === "JFK" || city.airportCode === "LGA"
      ? "LAX"
      : city.country === "USA"
      ? "NYC"
      : "LAX";
  const dealsResponse = await getMonthMatrix({
    origin,
    destination: city.airportCode,
    month: nextMonth,
    oneWay: true,
    market: "us",
    currency: "usd",
    limit: 3,
  });
  const deals = dealsResponse.success ? dealsResponse.data : [];

  const relatedCities = worldCupCities
    .filter((c) => c.country === city.country && c.slug !== city.slug)
    .slice(0, 4);

  const allFaqs = [
    {
      question: `Which airport do I fly into for World Cup 2026 in ${city.name}?`,
      answer: `Fly into ${city.airportName} (${city.airportCode})${
        city.airportCodes
          ? ` or one of the nearby airports: ${city.airportCodes.filter((c) => c !== city.airportCode).join(", ")}`
          : ""
      }.`,
    },
    {
      question: `What stadium hosts matches in ${city.name}?`,
      answer: `${city.stadium} hosts World Cup 2026 matches in ${city.name}. It has a capacity of ${city.stadiumCapacity}.`,
    },
    {
      question: `What is the weather like in ${city.name} during the World Cup?`,
      answer: city.weather,
    },
    {
      question: `Where should I stay in ${city.name} for the World Cup?`,
      answer: city.hotelTip,
    },
    ...content.extraFaqs,
  ];

  return (
    <>
      <ArticleSchema
        title={`World Cup 2026 ${city.name} Travel Guide`}
        description={`Plan your trip to ${city.name} for the 2026 FIFA World Cup. Find cheap flights, stadium info, hotels, and travel tips for ${city.stadium}.`}
        url={`https://flyfrequentflyer.com/world-cup-2026/${city.slug}`}
        publishedAt="2026-06-25"
        author="FlyFrequentFlyer Editorial"
        category="World Cup 2026"
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://flyfrequentflyer.com" },
          { name: "World Cup 2026", url: "https://flyfrequentflyer.com/world-cup-2026" },
          { name: city.name, url: `https://flyfrequentflyer.com/world-cup-2026/${city.slug}` },
        ]}
      />
      <FAQSchema faqs={allFaqs} />

      {/* Hero */}
      <section className="py-12 lg:py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Button asChild variant="ghost" className="mb-6">
            <Link href="/world-cup-2026">
              <ChevronLeft className="mr-1 h-4 w-4" /> Back to World Cup 2026
            </Link>
          </Button>
          <div className="max-w-4xl">
            <Badge variant="glow" className="mb-4">
              World Cup 2026 Host City
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4">
              World Cup 2026 {city.name} Travel Guide
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Find cheap flights to {city.airportCode}, explore {city.stadium}, and plan your complete
              stay in {city.name}.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Info */}
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
            <InfoCard icon={<Plane className="h-5 w-5" />} label="Airport" value={city.airportCode} />
            <InfoCard icon={<MapPin className="h-5 w-5" />} label="Stadium" value={city.stadium} />
            <InfoCard icon={<Calendar className="h-5 w-5" />} label="Matches" value={city.matchDates} />
            <InfoCard icon={<Thermometer className="h-5 w-5" />} label="Weather" value={city.weather} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Compass className="h-5 w-5 text-primary" /> Overview
                  </CardTitle>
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
                    <Plane className="h-5 w-5 text-primary" /> Flights to {city.name}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {content.flights}
                  </p>
                  <CityFlightSearch destination={city.airportCode} destinationName={city.name} />
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPinned className="h-5 w-5 text-primary" /> Stadium & Match Info
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {content.stadium}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Hotel className="h-5 w-5 text-primary" /> Where to Stay
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {content.hotels}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Train className="h-5 w-5 text-primary" /> Things to Do & Side Trips
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                    {content.thingsToDo}
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Suggested 3-Day Itinerary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {content.itinerary.map((item) => (
                      <div key={item.day} className="border-l-2 border-primary/30 pl-4">
                        <div className="font-semibold text-primary">{item.day}: {item.title}</div>
                        <p className="text-sm text-muted-foreground">{item.activities}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-primary" /> Fan Tips for {city.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {content.fanTips.map((tip, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Live Flight Deals</CardTitle>
                </CardHeader>
                <CardContent>
                  {deals.length > 0 ? (
                    <div className="space-y-4">
                      {deals.map((deal) => (
                        <DealCard key={deal.id} deal={deal} />
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground mb-4">
                      No live deals found right now. Search for flights to {city.airportCode} using the
                      form on the left.
                    </p>
                  )}
                  <Button asChild className="w-full mt-4">
                    <Link
                      href={`https://www.aviasales.com/search/${origin}0107${city.airportCode}1?marker=743265`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Search Flights to {city.airportCode}
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>More {city.country} Host Cities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {relatedCities.map((c) => (
                      <Link
                        key={c.slug}
                        href={`/world-cup-2026/${c.slug}`}
                        className="flex items-center justify-between group"
                      >
                        <span className="group-hover:text-primary transition-colors">{c.name}</span>
                        <Badge variant="outline">{c.airportCode}</Badge>
                      </Link>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="border-primary/20 bg-primary/5">
                <CardContent className="p-6">
                  <h3 className="font-semibold mb-2">Need help planning?</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Get weekly World Cup flight deals, hotel alerts, and fan tips delivered to your
                    inbox.
                  </p>
                  <Button asChild className="w-full">
                    <Link href="/contact">Contact our team</Link>
                  </Button>
                </CardContent>
              </Card>
            </aside>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h2 className="text-2xl lg:text-3xl font-bold tracking-tight mb-6">
            Frequently Asked Questions About {city.name}
          </h2>
          <Accordion type="single" collapsible className="w-full">
            {allFaqs.map((faq, index) => (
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

function InfoCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center gap-2 text-primary mb-1">{icon}</div>
        <div className="text-xs text-muted-foreground uppercase tracking-wide">{label}</div>
        <div className="font-semibold">{value}</div>
      </CardContent>
    </Card>
  );
}
