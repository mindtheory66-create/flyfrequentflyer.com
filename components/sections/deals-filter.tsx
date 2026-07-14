"use client";

import { useState, useMemo } from "react";
import { DealCard } from "@/components/shared/deal-card";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FlightDeal } from "@/lib/data/deals";

export function DealsFilter({
  origins,
  initialDeals,
}: {
  origins: string[];
  initialDeals: FlightDeal[];
}) {
  const [origin, setOrigin] = useState("all");

  const filteredDeals = useMemo(() => {
    if (origin === "all") return initialDeals;
    return initialDeals.filter(
      (d) => d.origin.toLowerCase() === origin.toLowerCase() || d.originCode.toLowerCase() === origin.toLowerCase()
    );
  }, [origin, initialDeals]);

  return (
    <>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-8">
        <div className="w-full sm:w-64">
          <Label htmlFor="origin-filter" className="mb-2 block text-sm font-medium">
            Filter by origin
          </Label>
          <Select value={origin} onValueChange={setOrigin}>
            <SelectTrigger id="origin-filter" className="w-full">
              <SelectValue placeholder="All origins" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All origins</SelectItem>
              {origins.map((o) => (
                <SelectItem key={o} value={o}>
                  {o}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <p className="text-sm text-muted-foreground mt-0 sm:mt-7">
          Showing {filteredDeals.length} deal{filteredDeals.length !== 1 ? "s" : ""}
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredDeals.map((deal) => (
          <DealCard key={deal.id} deal={deal} />
        ))}
      </div>
      {filteredDeals.length === 0 && (
        <div className="text-center py-16">
          <p className="text-muted-foreground">No deals found for this origin. Try another city.</p>
        </div>
      )}
    </>
  );
}
