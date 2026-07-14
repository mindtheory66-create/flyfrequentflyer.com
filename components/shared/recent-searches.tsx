"use client";

import { useState, useEffect } from "react";
import { Plane, Plus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import type { SearchParams } from "./flight-search-form";

const STORAGE_KEY = "flyfrequentflyer_recent_searches";

export function useRecentSearches() {
  const [searches, setSearches] = useState<SearchParams[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SearchParams[];
        setSearches(parsed.slice(0, 5));
      }
    } catch {
      // ignore parsing errors
    }
  }, []);

  const addSearch = (params: SearchParams) => {
    setSearches((prev) => {
      const next = [params, ...prev.filter((s) => s.origin !== params.origin || s.destination !== params.destination || s.departureDate !== params.departureDate)].slice(0, 5);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });
  };

  return { searches, addSearch };
}

function formatSearchDate(departureDate: string, returnDate: string, tripType: string): string {
  const dep = new Date(departureDate).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  if (tripType === "oneway" || !returnDate) return dep;
  const ret = new Date(returnDate).toLocaleDateString("en-US", { month: "short", day: "numeric" });
  return `${dep} - ${ret}`;
}

export function RecentSearches({ searches }: { searches: SearchParams[] }) {
  if (searches.length === 0) return null;

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-bold tracking-tight">Your recent searches</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {searches.map((s, i) => (
          <a
            key={i}
            href={buildSearchUrl(s)}
            target="_blank"
            rel="noopener noreferrer"
            className="block group"
          >
            <Card className="h-full border-border/50 hover:border-primary/30 hover:shadow-md transition-all">
              <CardContent className="p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                    <Plane className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">
                      {s.origin} <span className="text-muted-foreground">to</span> {s.destination}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatSearchDate(s.departureDate, s.returnDate, s.tripType)} · {s.adults} adult
                      {s.adults > 1 ? "s" : ""}
                    </p>
                  </div>
                </div>
                <div className="h-8 w-8 rounded-full border border-border flex items-center justify-center text-muted-foreground group-hover:border-primary group-hover:text-primary transition-colors">
                  <Plus className="h-4 w-4" />
                </div>
              </CardContent>
            </Card>
          </a>
        ))}
      </div>
    </div>
  );
}

function buildSearchUrl(params: SearchParams): string {
  const origin = params.origin.trim().toUpperCase();
  const destination = params.destination.trim().toUpperCase();
  const dep = params.departureDate.replace(/-/g, "").slice(4, 8); // MMDD
  const adults = Math.max(1, Math.min(9, params.adults));
  let path: string;
  if (params.tripType === "oneway" || !params.returnDate) {
    path = `/search/${origin}${dep}${destination}${adults}`;
  } else {
    const ret = params.returnDate.replace(/-/g, "").slice(4, 8);
    path = `/search/${origin}${dep}${destination}${ret}${origin}${adults}`;
  }
  const url = new URL(`https://www.aviasales.com${path}`);
  url.searchParams.set("marker", "743265");
  url.searchParams.set("currency", "usd");
  return url.toString();
}
