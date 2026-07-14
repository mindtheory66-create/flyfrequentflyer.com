"use client";

import { useState, useEffect, FormEvent } from "react";
import { Plane, Calendar, Users, ArrowRightLeft, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { popularAirports } from "@/lib/data/airports";

const PARTNER_MARKER = "743265";

type TripType = "roundtrip" | "oneway";
type CabinClass = "economy" | "business" | "first";

export type SearchParams = {
  origin: string;
  destination: string;
  departureDate: string;
  returnDate: string;
  tripType: TripType;
  adults: number;
  cabinClass: CabinClass;
};

function formatDateForUrl(dateString: string): string {
  if (!dateString) return "";
  const parts = dateString.split("-");
  return `${parts[2]}${parts[1]}`;
}

function buildAviasalesSearchUrl(params: SearchParams): string {
  const origin = params.origin.trim().toUpperCase();
  const destination = params.destination.trim().toUpperCase();
  const dep = formatDateForUrl(params.departureDate);
  const adults = Math.max(1, Math.min(9, params.adults));

  let path: string;
  if (params.tripType === "oneway" || !params.returnDate) {
    path = `/search/${origin}${dep}${destination}${adults}`;
  } else {
    const ret = formatDateForUrl(params.returnDate);
    path = `/search/${origin}${dep}${destination}${ret}${origin}${adults}`;
  }

  const url = new URL(`https://www.aviasales.com${path}`);
  url.searchParams.set("marker", PARTNER_MARKER);
  url.searchParams.set("currency", "usd");
  if (params.cabinClass !== "economy") {
    url.searchParams.set("trip_class", params.cabinClass === "business" ? "C" : "F");
  }
  return url.toString();
}

export function FlightSearchForm({
  compact = false,
  onSearch,
}: {
  compact?: boolean;
  onSearch?: (params: SearchParams) => void;
}) {
  const today = new Date().toISOString().slice(0, 10);
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [departureDate, setDepartureDate] = useState(today);
  const [returnDate, setReturnDate] = useState("");
  const [tripType, setTripType] = useState<TripType>("roundtrip");
  const [adults, setAdults] = useState(1);
  const [cabinClass, setCabinClass] = useState<CabinClass>("economy");
  const [error, setError] = useState("");

  useEffect(() => {
    if (tripType === "oneway") {
      setReturnDate("");
    } else if (!returnDate) {
      const nextWeek = new Date();
      nextWeek.setDate(nextWeek.getDate() + 7);
      setReturnDate(nextWeek.toISOString().slice(0, 10));
    }
  }, [tripType, returnDate]);

  const handleSwap = () => {
    setOrigin(destination);
    setDestination(origin);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const originCode = origin.trim().toUpperCase();
    const destinationCode = destination.trim().toUpperCase();

    if (!originCode || !destinationCode) {
      setError("Please enter both origin and destination.");
      return;
    }
    if (originCode === destinationCode) {
      setError("Origin and destination cannot be the same.");
      return;
    }
    if (!departureDate) {
      setError("Please select a departure date.");
      return;
    }
    if (tripType === "roundtrip" && returnDate && returnDate < departureDate) {
      setError("Return date must be on or after departure date.");
      return;
    }

    const params: SearchParams = {
      origin: originCode,
      destination: destinationCode,
      departureDate,
      returnDate,
      tripType,
      adults,
      cabinClass,
    };

    if (onSearch) {
      onSearch(params);
    }

    const url = buildAviasalesSearchUrl(params);
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <Card className="p-4 sm:p-6 shadow-xl border-border/50 bg-background">
      {!compact && (
        <div className="flex items-center gap-2 mb-4">
          <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-white">
            <Plane className="h-4 w-4" />
          </div>
          <h2 className="text-lg font-semibold">Search flights</h2>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Trip type toggle */}
        <div className="flex gap-1 p-1 bg-muted rounded-lg w-fit">
          {[
            { key: "roundtrip", label: "Round-trip" },
            { key: "oneway", label: "One-way" },
          ].map((opt) => (
            <button
              key={opt.key}
              type="button"
              onClick={() => setTripType(opt.key as TripType)}
              className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
                tripType === opt.key
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Route inputs */}
        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-3 items-end">
          <div className="space-y-1.5">
            <Label htmlFor="origin" className="text-xs text-muted-foreground">
              From
            </Label>
            <div className="relative">
              <Input
                id="origin"
                list="airports"
                placeholder="City or airport code"
                value={origin}
                onChange={(e) => setOrigin(e.target.value)}
                className="pl-9 h-12"
                autoComplete="off"
              />
              <Plane className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="icon"
            onClick={handleSwap}
            className="rounded-full h-10 w-10 mx-auto"
            aria-label="Swap origin and destination"
          >
            <ArrowRightLeft className="h-4 w-4" />
          </Button>

          <div className="space-y-1.5">
            <Label htmlFor="destination" className="text-xs text-muted-foreground">
              To
            </Label>
            <div className="relative">
              <Input
                id="destination"
                list="airports"
                placeholder="City or airport code"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="pl-9 h-12"
                autoComplete="off"
              />
              <Plane className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground rotate-90" />
            </div>
          </div>
        </div>

        <datalist id="airports">
          {popularAirports.map((a) => (
            <option key={a.code} value={a.code}>
              {a.city} ({a.country}) - {a.name}
            </option>
          ))}
        </datalist>

        {/* Dates, passengers, class */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <div className="space-y-1.5">
            <Label htmlFor="departure" className="text-xs text-muted-foreground">
              Departure
            </Label>
            <div className="relative">
              <Input
                id="departure"
                type="date"
                min={today}
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
                className="pl-9 h-12"
              />
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
          </div>

          {tripType === "roundtrip" && (
            <div className="space-y-1.5">
              <Label htmlFor="return" className="text-xs text-muted-foreground">
                Return
              </Label>
              <div className="relative">
                <Input
                  id="return"
                  type="date"
                  min={departureDate || today}
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="pl-9 h-12"
                />
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              </div>
            </div>
          )}

          <div className="space-y-1.5">
            <Label htmlFor="passengers" className="text-xs text-muted-foreground">
              Passengers
            </Label>
            <div className="relative">
              <select
                id="passengers"
                value={adults}
                onChange={(e) => setAdults(Number(e.target.value))}
                className="w-full h-12 pl-9 pr-3 rounded-md border border-input bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {Array.from({ length: 9 }, (_, i) => i + 1).map((n) => (
                  <option key={n} value={n}>
                    {n} adult{n > 1 ? "s" : ""}
                  </option>
                ))}
              </select>
              <Users className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="cabin" className="text-xs text-muted-foreground">
              Cabin class
            </Label>
            <select
              id="cabin"
              value={cabinClass}
              onChange={(e) => setCabinClass(e.target.value as CabinClass)}
              className="w-full h-12 px-3 rounded-md border border-input bg-background text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="economy">Economy</option>
              <option value="business">Business</option>
              <option value="first">First</option>
            </select>
          </div>
        </div>

        {error && <p className="text-sm text-destructive">{error}</p>}

        <Button type="submit" size="lg" className="w-full h-12 text-base">
          <Search className="mr-2 h-4 w-4" />
          Search flights
        </Button>

        <p className="text-xs text-center text-muted-foreground">
          You will be redirected to Aviasales to see real-time prices and book your flight.
        </p>
      </form>
    </Card>
  );
}
