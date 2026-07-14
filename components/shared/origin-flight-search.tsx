"use client";

import { useState, FormEvent } from "react";
import { Plane, Calendar, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { popularAirports } from "@/lib/data/airports";

const PARTNER_MARKER = "743265";

export function OriginFlightSearch({ originCode }: { originCode: string }) {
  const today = new Date().toISOString().slice(0, 10);
  const [destination, setDestination] = useState("");
  const [date, setDate] = useState(today);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const destCode = destination.trim().toUpperCase();
    if (!destCode || !date) return;
    const dateCode = date.replace(/-/g, "").slice(4, 8);
    const url = new URL(`https://www.aviasales.com/search/${originCode}${dateCode}${destCode}1`);
    url.searchParams.set("marker", PARTNER_MARKER);
    url.searchParams.set("currency", "usd");
    window.open(url.toString(), "_blank", "noopener,noreferrer");
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-3 items-end">
      <div className="space-y-1.5">
        <Label className="text-xs text-muted-foreground">From</Label>
        <Input value={originCode} disabled className="bg-muted" />
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="origin-destination" className="text-xs text-muted-foreground">
          To
        </Label>
        <div className="relative">
          <Input
            id="origin-destination"
            list="origin-airports"
            placeholder="City or airport code"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="pl-9"
            autoComplete="off"
          />
          <Plane className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground rotate-90" />
        </div>
      </div>
      <div className="space-y-1.5">
        <Label htmlFor="origin-date" className="text-xs text-muted-foreground">
          Departure
        </Label>
        <div className="relative">
          <Input
            id="origin-date"
            type="date"
            min={today}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="pl-9"
          />
          <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        </div>
      </div>
      <Button type="submit" className="h-10">
        <Search className="mr-1 h-4 w-4" />
        Search
      </Button>
      <datalist id="origin-airports">
        {popularAirports.map((a) => (
          <option key={a.code} value={a.code}>
            {a.city} - {a.name}
          </option>
        ))}
      </datalist>
    </form>
  );
}
