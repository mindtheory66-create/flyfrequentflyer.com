import Link from "next/link";
import { Star, Check, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { CreditCard } from "@/lib/data/credit-cards";

export function CreditCardComparison({ cards }: { cards: CreditCard[] }) {
  return (
    <div className="overflow-x-auto -mx-4 px-4">
      <table className="w-full min-w-[900px] border-collapse rounded-xl overflow-hidden border border-border/50">
        <thead className="bg-muted/80">
          <tr className="border-b border-border/50">
            <th className="text-left py-4 px-4 font-semibold">Card</th>
            <th className="text-left py-4 px-4 font-semibold">Annual Fee</th>
            <th className="text-left py-4 px-4 font-semibold">Welcome Bonus</th>
            <th className="text-left py-4 px-4 font-semibold">Best For</th>
            <th className="text-left py-4 px-4 font-semibold">Rating</th>
            <th className="text-left py-4 px-4 font-semibold">Action</th>
          </tr>
        </thead>
        <tbody>
          {cards.map((card) => (
            <tr key={card.id} className="border-b border-border/50 hover:bg-muted/30 transition-colors">
              <td className="py-4 px-4">
                <div className="font-semibold">{card.name}</div>
                <div className="text-sm text-muted-foreground">{card.issuer}</div>
              </td>
              <td className="py-4 px-4">
                {card.annualFee === 0 ? (
                  <Badge variant="glow">No annual fee</Badge>
                ) : (
                  <span className="font-medium text-primary">${card.annualFee}</span>
                )}
              </td>
              <td className="py-4 px-4 max-w-xs">
                <p className="text-sm text-muted-foreground">{card.welcomeBonus}</p>
              </td>
              <td className="py-4 px-4">
                <Badge variant="outline">{card.bestFor}</Badge>
              </td>
              <td className="py-4 px-4">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">{card.rating}</span>
                </div>
              </td>
              <td className="py-4 px-4">
                <Button asChild size="sm" variant="outline">
                  <Link href={card.affiliateLink} target="_blank" rel="noopener noreferrer">
                    Apply <ExternalLink className="ml-1 h-3 w-3" />
                  </Link>
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CreditCardCard({ card }: { card: CreditCard }) {
  return (
    <Card className="flex flex-col h-full overflow-hidden border border-border/50 hover:border-accent-2/30 hover:shadow-xl hover:shadow-accent-2/10 transition-all duration-300 group">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-semibold">{card.name}</h3>
            <p className="text-sm text-muted-foreground">{card.issuer}</p>
          </div>
          <div className="flex items-center gap-1 shrink-0 bg-yellow-50 dark:bg-yellow-900/20 px-2 py-1 rounded-full">
            <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
            <span className="font-medium text-sm">{card.rating}</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col">
        <div className="mb-4">
          <p className="text-2xl font-bold text-primary">
            {card.annualFee === 0 ? "No annual fee" : `$${card.annualFee}`}
          </p>
          <p className="text-xs text-muted-foreground">Annual fee</p>
        </div>
        <div className="mb-4">
          <p className="text-sm font-medium">Welcome Bonus</p>
          <p className="text-sm text-muted-foreground">{card.welcomeBonus}</p>
        </div>
        <div className="mb-4 flex-1">
          <p className="text-sm font-medium mb-2">Key Benefits</p>
          <ul className="space-y-1.5">
            {card.keyBenefits.slice(0, 3).map((benefit, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                <Check className="h-4 w-4 text-green-500 shrink-0 mt-0.5" />
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
        <Badge variant="glow" className="w-fit mb-4">
          {card.bestFor}
        </Badge>
        <Button asChild className="w-full mt-auto group-hover:shadow-lg group-hover:shadow-accent-2/20 transition-shadow">
          <Link href={card.affiliateLink} target="_blank" rel="noopener noreferrer">
            Apply Now <ExternalLink className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </CardContent>
    </Card>
  );
}
