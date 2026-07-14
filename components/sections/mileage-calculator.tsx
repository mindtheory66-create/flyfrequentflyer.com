"use client";

import { useState } from "react";
import { Calculator, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export function MileageCalculator() {
  const [ticketPrice, setTicketPrice] = useState("");
  const [milesRequired, setMilesRequired] = useState("");
  const [taxesFees, setTaxesFees] = useState("");

  const price = parseFloat(ticketPrice) || 0;
  const miles = parseFloat(milesRequired) || 0;
  const taxes = parseFloat(taxesFees) || 0;

  const netCashValue = Math.max(price - taxes, 0);
  const centsPerMile = miles > 0 ? (netCashValue / miles) * 100 : 0;

  let verdict = "";
  if (centsPerMile >= 2) verdict = "Excellent redemption!";
  else if (centsPerMile >= 1.5) verdict = "Good redemption.";
  else if (centsPerMile > 0) verdict = "Below average. Consider paying cash.";

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="h-5 w-5 text-primary" />
            Inputs
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="ticket-price">Cash ticket price ($)</Label>
            <Input
              id="ticket-price"
              type="number"
              min="0"
              placeholder="e.g. 450"
              value={ticketPrice}
              onChange={(e) => setTicketPrice(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="miles-required">Miles required</Label>
            <Input
              id="miles-required"
              type="number"
              min="0"
              placeholder="e.g. 35000"
              value={milesRequired}
              onChange={(e) => setMilesRequired(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="taxes-fees">Award taxes & fees ($)</Label>
            <Input
              id="taxes-fees"
              type="number"
              min="0"
              placeholder="e.g. 50"
              value={taxesFees}
              onChange={(e) => setTaxesFees(e.target.value)}
            />
          </div>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => {
              setTicketPrice("");
              setMilesRequired("");
              setTaxesFees("");
            }}
          >
            Reset
          </Button>
        </CardContent>
      </Card>

      <Card className="bg-primary/5 border-primary/20">
        <CardHeader>
          <CardTitle>Result</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <p className="text-sm text-muted-foreground">Value per mile</p>
            <p className="text-4xl font-bold text-primary">
              {centsPerMile > 0 ? `${centsPerMile.toFixed(2)}¢` : "N/A"}
            </p>
          </div>
          {verdict && (
            <div className="flex items-start gap-2 text-sm">
              <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <p className="font-medium">{verdict}</p>
            </div>
          )}
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>
              <span className="font-medium text-foreground">Net cash value:</span> $
              {netCashValue.toLocaleString()}
            </p>
            <p>
              <span className="font-medium text-foreground">Miles used:</span>{" "}
              {miles > 0 ? miles.toLocaleString() : "N/A"}
            </p>
          </div>
          <div className="rounded-lg bg-background p-4 text-sm text-muted-foreground">
            <p className="font-medium text-foreground mb-1">Rule of thumb</p>
            <p>
              Most U.S. airline miles are worth 1.2–1.5¢ each. Premium cabin and partner awards
              often exceed 2¢ per mile.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
