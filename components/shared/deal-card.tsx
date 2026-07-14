import Link from "next/link";
import Image from "next/image";
import { Calendar, MapPin, Plane } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { FlightDeal } from "@/lib/data/deals";
import { getAirlineLogoUrl } from "@/lib/aviasales";

export function DealCard({ deal }: { deal: FlightDeal }) {
  const displayCurrency = deal.currency.toLowerCase() === "miles" || deal.type === "miles" ? "" : "$";

  return (
    <Card className="flex flex-col h-full overflow-hidden border border-border/50 hover:border-primary/30 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300 group">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between mb-3">
          <Badge variant={deal.type === "miles" ? "gradient" : "glow"}>
            {deal.type === "miles" ? "Award" : "Cash"}
          </Badge>
          <span className="text-xs text-muted-foreground flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {deal.expirationDate && deal.expirationDate !== "2099-12-31"
              ? `Until ${new Date(deal.expirationDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}`
              : "Live price"}
          </span>
        </div>
        <div className="flex items-center justify-between gap-2">
          <div className="text-center">
            <div className="text-xl font-bold">{deal.originCode}</div>
            <div className="text-xs text-muted-foreground truncate max-w-[100px]">{deal.origin}</div>
          </div>
          <div className="flex-1 flex items-center justify-center">
            <div className="h-px flex-1 bg-primary/30" />
            <Plane className="h-4 w-4 mx-2 text-primary rotate-90" aria-hidden="true" />
            <div className="h-px flex-1 bg-primary/30" />
          </div>
          <div className="text-center">
            <div className="text-xl font-bold">{deal.destinationCode}</div>
            <div className="text-xs text-muted-foreground truncate max-w-[100px]">{deal.destination}</div>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1">
        <div className="flex items-baseline gap-1 mb-3">
          {deal.type === "cash" ? (
            <>
              <span className="text-3xl font-bold text-primary">{displayCurrency}{deal.price.toLocaleString()}</span>
              <span className="text-sm text-muted-foreground">{deal.currency.toUpperCase()}</span>
            </>
          ) : (
            <>
              <span className="text-3xl font-bold text-primary">{deal.milesRequired?.toLocaleString()}</span>
              <span className="text-sm text-muted-foreground">miles</span>
            </>
          )}
        </div>
        <ul className="space-y-1.5 text-sm text-muted-foreground">
          <li className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-primary" />
            {deal.travelDates}
          </li>
          {deal.program && (
            <li className="flex items-center gap-2">
              <Plane className="h-3.5 w-3.5 text-accent-2" />
              {deal.program}
            </li>
          )}
          {deal.airline && (
            <li className="flex items-center gap-2">
              <div className="relative h-4 w-4 rounded-full overflow-hidden bg-muted">
                <Image
                  src={getAirlineLogoUrl(deal.airline)}
                  alt={deal.airline}
                  fill
                  className="object-contain"
                  unoptimized
                />
              </div>
              <span className="uppercase font-medium">{deal.airline}</span>
              {typeof deal.stops === "number" && (
                <span className="text-xs">({deal.stops === 0 ? "Nonstop" : `${deal.stops} stop${deal.stops > 1 ? "s" : ""}`})</span>
              )}
            </li>
          )}
        </ul>
        <div className="flex flex-wrap gap-1.5 mt-4">
          {deal.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full group-hover:shadow-lg group-hover:shadow-primary/20 transition-shadow">
          <Link href={deal.affiliateLink} target="_blank" rel="noopener noreferrer">
            View Deal
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
