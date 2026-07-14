"use client";

import { useState } from "react";
import { ArrowRightLeft, Info } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const transferPartners: Record<string, { ratio: number; bonus: number; program: string }> = {
  chase_ua: { ratio: 1, bonus: 0, program: "Chase → United MileagePlus" },
  chase_hyatt: { ratio: 1, bonus: 0, program: "Chase → World of Hyatt" },
  chase_ba: { ratio: 1, bonus: 0, program: "Chase → British Airways Avios" },
  amex_delta: { ratio: 1, bonus: 0, program: "Amex → Delta SkyMiles" },
  amex_va: { ratio: 1, bonus: 0, program: "Amex → Virgin Atlantic Flying Club" },
  amex_anonymous: { ratio: 1, bonus: 0, program: "Amex → ANA Mileage Club" },
  capone_avianca: { ratio: 1, bonus: 0, program: "Capital One → Avianca LifeMiles" },
  capone_ac: { ratio: 1, bonus: 0, program: "Capital One → Air Canada Aeroplan" },
  citi_aa: { ratio: 1, bonus: 0, program: "Citi → American Airlines AAdvantage" },
  citi_tk: { ratio: 1, bonus: 0, program: "Citi → Turkish Airlines Miles&Smiles" },
};

export function TransferPointsCalculator() {
  const [points, setPoints] = useState("");
  const [partner, setPartner] = useState("chase_ua");
  const [bonus, setBonus] = useState("");

  const pointsNum = parseFloat(points) || 0;
  const bonusPercent = parseFloat(bonus) || 0;
  const partnerData = transferPartners[partner];
  const baseMiles = pointsNum * partnerData.ratio;
  const bonusMiles = Math.floor(baseMiles * (bonusPercent / 100));
  const totalMiles = baseMiles + bonusMiles;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ArrowRightLeft className="h-5 w-5 text-primary" />
            Transfer Details
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="points">Credit card points</Label>
            <Input
              id="points"
              type="number"
              min="0"
              placeholder="e.g. 50000"
              value={points}
              onChange={(e) => setPoints(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="partner">Transfer partner</Label>
            <Select value={partner} onValueChange={setPartner}>
              <SelectTrigger id="partner">
                <SelectValue placeholder="Select partner" />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(transferPartners).map(([key, data]) => (
                  <SelectItem key={key} value={key}>
                    {data.program}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="bonus">Transfer bonus (%)</Label>
            <Input
              id="bonus"
              type="number"
              min="0"
              placeholder="e.g. 25"
              value={bonus}
              onChange={(e) => setBonus(e.target.value)}
            />
          </div>
          <Button
            variant="outline"
            className="w-full"
            onClick={() => {
              setPoints("");
              setBonus("");
              setPartner("chase_ua");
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
            <p className="text-sm text-muted-foreground">Total miles/points received</p>
            <p className="text-4xl font-bold text-primary">
              {totalMiles > 0 ? totalMiles.toLocaleString() : "N/A"}
            </p>
          </div>
          {pointsNum > 0 && (
            <div className="flex items-start gap-2 text-sm">
              <Info className="h-4 w-4 text-primary shrink-0 mt-0.5" />
              <p>
                Transferring {pointsNum.toLocaleString()} points to {partnerData.program.split("→")[1].trim()}{" "}
                {bonusPercent > 0 && `with a ${bonusPercent}% bonus`}.
              </p>
            </div>
          )}
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>
              <span className="font-medium text-foreground">Base miles:</span>{" "}
              {baseMiles > 0 ? baseMiles.toLocaleString() : "N/A"}
            </p>
            <p>
              <span className="font-medium text-foreground">Bonus miles:</span>{" "}
              {bonusMiles > 0 ? bonusMiles.toLocaleString() : "0"}
            </p>
          </div>
          <div className="rounded-lg bg-background p-4 text-sm text-muted-foreground">
            <p className="font-medium text-foreground mb-1">Tip</p>
            <p>
              Wait for transfer bonuses (often 20–40%) to stretch your points further on partner
              programs.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
