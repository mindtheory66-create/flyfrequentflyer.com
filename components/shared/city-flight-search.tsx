"use client";

import { useState, FormEvent } from "react";
import { Plane, Calendar, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { popularAirports } from "@/lib/data/airports";

const PARTNER_MARKER = "743265";

export function CityFlightSearch({ destination, destinationName }: { destination: string; destinationName: string }) {
  const today = new Date().toISOString().slice(0, 10);
  const [origin, setOrigin] = useState("");
  const [date, setDate] = useState(today);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const originCode = origin.trim().toUpperCase();
    if (!originCode || !date) return;
    const dateCode = date.replace(/-/g, "").slice(4, 8);
    const url = new URL(`https://www.aviasales.com/search/${originCode}${dateCode}${destination}1`);
    url.searchParams.set("marker", PARTNER_MARKER);
    url.searchParams.set("currency", "usd");
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  };

  const majorOrigins = ["NYC", "LAX", "CHI", "MIA", "DFW", "SEA", "BOS", "SFO", "WAS", "DEN"];

  return (
    <div className="space-y-6">
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-3 items-end">
        <div className="space-y-1.5">
          <Label htmlFor="city-origin" className="text-xs text-muted-foreground">
            From
          </Label>
          <div className="relative">
            <Input
              id="city-origin"
              list="city-airports"
              placeholder="City or airport code"
              value={origin}
              onChange={(e) => setOrigin(e.target.value)}
              className="pl-9"
              autoComplete="off"
            />
            <Plane className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="city-date" className="text-xs text-muted-foreground">
            Departure date
          </Label>
          <div className="relative">
            <Input id="city-date" type="date" min={today} value={date} onChange={(e) => setDate(e.target.value)} className="pl-9" />
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          </div>
        </div>
        <Button type="submit" className="h-10">
          <Search className="mr-1 h-4 w-4" />
          Search
        </Button>
        <datalist id="city-airports">
          {popularAirports.map((a) => (
            <option key={a.code} value={a.code}>
              {a.city} - {a.name}
            </option>
          ))}
        </datalist>
      </form>

      <div>
        <p className="text-sm font-medium mb-3">Popular origins to {destinationName}</p>
        <div className="flex flex-wrap gap-2">
          {majorOrigins.map((code) => (
            <Button
              key={code}
              variant="outline"
              size="sm"
              onClick={() => {
                const dateCode = date.replace(/-/g, "").slice(4, 8);
                const url = new URL(`https://www.aviasales.com/search/${code}${dateCode}${destination}1`);
                url.searchParams.set("marker", PARTNER_MARKER);
                url.searchParams.set("currency", "usd");
                window.open(url.toString(), "_blank", "noopener,noreferrer");
              }}
            >
              {code} → {destination}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
