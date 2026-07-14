import Link from "next/link";
import { ArrowRight, BadgePercent, Plane, CreditCard, Calculator, Sparkles, Globe, Trophy, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ArticleCard } from "@/components/shared/article-card";
import { DealCard } from "@/components/shared/deal-card";
import { CreditCardCard } from "@/components/shared/credit-card-comparison";
import { NewsletterForm } from "@/components/shared/newsletter-form";
import { FlightSearchForm } from "@/components/shared/flight-search-form";
import { OrganizationSchema, WebSiteSchema } from "@/components/schema/json-ld";
import { getLatestArticles } from "@/lib/data/articles";
import { getTopDeals, FlightDeal } from "@/lib/data/deals";
import { getPopularDeals } from "@/lib/aviasales";
import { getTopCreditCards } from "@/lib/data/credit-cards";
import { worldCupCities } from "@/lib/data/world-cup-cities";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Cheap Flights, Flight Deals & Credit Card Rewards",
  description:
    "Find cheap flights, real-time flight deals, credit card rewards, and miles hacking tips. Book affordable air tickets and maximize your travel rewards.",
  keywords: [
    "cheap flights",
    "flight deals",
    "credit card rewards",
    "travel hacking",
    "miles",
    "airfare",
    "book flights",
  ],
  path: "/",
});

async function getHomeDeals(): Promise<FlightDeal[]> {
  const popular = await getPopularDeals({ market: "us", currency: "usd", maxPerRoute: 1, monthsAhead: 1 });
  if (popular.success && popular.data.length > 0) {
    return popular.data.slice(0, 4);
  }
  return getTopDeals(4);
}

export default async function HomePage() {
  const latestArticles = getLatestArticles(3);
  const topDeals = await getHomeDeals();
  const topCards = getTopCreditCards(3);

  return (
    <>
      <OrganizationSchema />
      <WebSiteSchema />

      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-20 lg:pt-28 lg:pb-28">
        <div className="absolute inset-0 bg-primary/5" />
        <div className="absolute inset-0 bg-grid-pattern opacity-60" />
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/20 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent-2/15 rounded-full blur-[100px] animate-pulse-slow" style={{ animationDelay: '2s' }} />
        
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 max-w-2xl">
              <Link
                href="/world-cup-2026"
                className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-1.5 text-sm font-medium text-primary hover:bg-primary/20 transition-colors"
              >
                <Trophy className="h-4 w-4" />
                World Cup 2026 Travel Hub
              </Link>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1]">
                <span className="text-primary">Fly More.</span>
                <br />
                <span className="text-primary">Spend Less.</span>
                <br />
                <span className="text-foreground">Maximize Miles.</span>
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-xl">
                Discover cheap flights, maximize credit card rewards, and travel farther for less
                with our expert guides and AI-curated deals.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild size="lg" className="h-12 px-8 text-base">
                  <Link href="/world-cup-2026">
                    World Cup 2026 Guide <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-12 px-8 text-base">
                  <Link href="/flight-deals">Browse Flight Deals</Link>
                </Button>
              </div>
              <div className="flex flex-wrap items-center gap-6 text-sm text-muted-foreground pt-2">
                <span className="flex items-center gap-1.5">
                  <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
                  Live deals updated
                </span>
                <span className="flex items-center gap-1.5">
                  <Plane className="h-4 w-4 text-primary" /> Curated fares
                </span>
                <span className="flex items-center gap-1.5">
                  <CreditCard className="h-4 w-4 text-accent-2" /> Card comparisons
                </span>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <div className="absolute inset-0 bg-primary/10 rounded-3xl blur-3xl" />
              <div className="relative">
                <FlightSearchForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* World Cup 2026 Promo */}
      <section className="py-16 lg:py-20 bg-muted/30 border-y border-border/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 mb-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2 text-primary font-medium mb-3">
                <Trophy className="h-5 w-5" />
                <span className="text-sm uppercase tracking-wider">June 11 – July 19, 2026</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">
                Plan Your World Cup 2026 Trip
              </h2>
              <p className="text-lg text-muted-foreground">
                16 cities, 104 matches, and endless ways to save. Get cheap flights, host city guides,
                ticket tips, and miles strategies for the biggest tournament in North America.
              </p>
            </div>
            <Button asChild size="lg">
              <Link href="/world-cup-2026">
                Explore Host Cities <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8 gap-3">
            {worldCupCities.slice(0, 16).map((city) => (
              <Link
                key={city.slug}
                href={`/world-cup-2026/${city.slug}`}
                className="flex items-center gap-2 px-3 py-2 rounded-lg bg-background border border-border/50 hover:border-primary/30 hover:shadow-sm transition-all text-sm"
              >
                <MapPin className="h-3.5 w-3.5 text-primary shrink-0" />
                <span className="truncate">{city.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Today's Top Flight Deals */}
      <section className="py-16 lg:py-24 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 text-primary font-medium mb-2">
                <Globe className="h-4 w-4" />
                <span className="text-sm uppercase tracking-wider">Live Deals</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">Today&apos;s Top Flight Deals</h2>
              <p className="text-muted-foreground mt-2">Live cheap fares pulled from Aviasales for popular routes.</p>
            </div>
            <Button asChild variant="ghost" className="hidden sm:flex">
              <Link href="/flight-deals">
                View all deals <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topDeals.map((deal) => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </div>
          <div className="mt-6 sm:hidden">
            <Button asChild variant="outline" className="w-full">
              <Link href="/flight-deals">View all deals</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features / Why Choose Us */}
      <section className="py-16 lg:py-24 bg-muted/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-dot-pattern opacity-30" />
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mb-4">Your Travel Hacking Toolkit</h2>
            <p className="text-muted-foreground">Everything you need to book cheaper flights and maximize rewards.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="relative group p-6 rounded-2xl bg-background border border-border/50 hover:border-primary/30 transition-all hover:shadow-lg hover:shadow-primary/10">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <BadgePercent className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Curated Flight Deals</h3>
              <p className="text-sm text-muted-foreground">Hand-picked cheap fares and mistake fares from the US to destinations worldwide.</p>
            </div>
            <div className="relative group p-6 rounded-2xl bg-background border border-border/50 hover:border-accent-2/30 transition-all hover:shadow-lg hover:shadow-accent-2/10">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <CreditCard className="h-6 w-6 text-accent-2" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Credit Card Rewards</h3>
              <p className="text-sm text-muted-foreground">Compare welcome bonuses, earning rates, and find the best card for your travel goals.</p>
            </div>
            <div className="relative group p-6 rounded-2xl bg-background border border-border/50 hover:border-accent/30 transition-all hover:shadow-lg hover:shadow-accent/10">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Calculator className="h-6 w-6 text-accent" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Miles Calculators</h3>
              <p className="text-sm text-muted-foreground">Calculate the value of your miles and simulate credit card point transfers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Articles */}
      <section className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 text-accent-2 font-medium mb-2">
                <Sparkles className="h-4 w-4" />
                <span className="text-sm uppercase tracking-wider">Latest Guides</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">Latest Articles</h2>
              <p className="text-muted-foreground mt-2">Strategies, news, and tips to travel smarter.</p>
            </div>
            <Button asChild variant="ghost" className="hidden sm:flex">
              <Link href="/blog">
                Read more <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestArticles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* Best Credit Cards */}
      <section className="py-16 lg:py-24 bg-muted/30 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-accent/10 rounded-full blur-[80px]" />
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <div className="flex items-center gap-2 text-accent font-medium mb-2">
                <CreditCard className="h-4 w-4" />
                <span className="text-sm uppercase tracking-wider">Rewards</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">Best Credit Cards for Travelers</h2>
              <p className="text-muted-foreground mt-2">Top picks to earn points and unlock travel perks.</p>
            </div>
            <Button asChild variant="ghost" className="hidden sm:flex">
              <Link href="/credit-cards">
                Compare all <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topCards.map((card) => (
              <CreditCardCard key={card.id} card={card} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary" />
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="container relative mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-white">Ready to start travel hacking?</h2>
          <p className="text-white/80 max-w-2xl mx-auto mb-8">
            Get our free cheat sheet and never overpay for flights again. We’ll send you the best
            deals, tools, and card offers every week.
          </p>
          <div className="max-w-md mx-auto">
            <NewsletterForm inline />
          </div>
        </div>
      </section>
    </>
  );
}
