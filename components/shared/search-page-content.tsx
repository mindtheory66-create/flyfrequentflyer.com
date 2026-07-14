import Link from "next/link";
import { Compass, Bell, Radar } from "lucide-react";
import { DealCard } from "./deal-card";
import { FlightDeal } from "@/lib/data/deals";
import { Button } from "@/components/ui/button";

export function SearchPageContent({ initialDeals }: { initialDeals: FlightDeal[] }) {
  return (
    <>
      {/* Hero / Search */}
      <section className="relative overflow-hidden pt-12 pb-16 lg:pt-16 lg:pb-24 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-8">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Find cheap flights from hundreds of airlines
            </h1>
            <p className="text-lg text-muted-foreground">
              Compare real-time flight prices below and book your next trip directly with our
              trusted partners.
            </p>
          </div>

          <div className="max-w-5xl mx-auto">
            <div id="tpwl-search" />
            <div id="tpwl-tickets" className="mt-8" />
          </div>
        </div>
      </section>

      {/* Live deals */}
      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-2xl lg:text-3xl font-bold tracking-tight">Trending cheap flights</h2>
              <p className="text-muted-foreground mt-1">
                Real-time deals from popular U.S. departure cities.
              </p>
            </div>
            <Button asChild variant="ghost" className="hidden sm:flex">
              <Link href="/flight-deals">View all deals</Link>
            </Button>
          </div>

          {initialDeals.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {initialDeals.slice(0, 8).map((deal) => (
                <DealCard key={deal.id} deal={deal} />
              ))}
            </div>
          ) : (
            <p className="text-muted-foreground">
              No live deals available at the moment. Use the search widget above to find real-time
              prices for your route.
            </p>
          )}
        </div>
      </section>

      {/* Travel pro cards */}
      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl lg:text-3xl font-bold tracking-tight mb-8">For travel pros</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-background border border-border/50 hover:border-primary/30 transition-all">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Compass className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Explore</h3>
              <p className="text-sm text-muted-foreground">
                Discover destinations that fit your budget with our curated flight deals and city
                guides.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-background border border-border/50 hover:border-primary/30 transition-all">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Bell className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Price Alerts</h3>
              <p className="text-sm text-muted-foreground">
                Subscribe to our newsletter and get notified when flight prices drop on your favorite
                routes.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-background border border-border/50 hover:border-primary/30 transition-all">
              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Radar className="h-6 w-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Deal Tracker</h3>
              <p className="text-sm text-muted-foreground">
                We monitor airfares across major routes so you do not have to check prices manually.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
