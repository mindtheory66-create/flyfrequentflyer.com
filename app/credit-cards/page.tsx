import { CreditCardComparison, CreditCardCard } from "@/components/shared/credit-card-comparison";
import { BreadcrumbSchema } from "@/components/schema/json-ld";
import { creditCards } from "@/lib/data/credit-cards";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Best Travel Credit Cards 2026: Top Bonuses & Perks Compared",
  description:
    "Compare the best travel credit cards for 2026. See top welcome bonuses, annual fees, rewards rates, and find the perfect card for free flights and hotel stays.",
  keywords: [
    "best travel credit cards 2026",
    "credit card rewards",
    "travel credit card comparison",
    "welcome bonus",
  ],
  path: "/credit-cards",
});

export default function CreditCardsPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://flyfrequentflyer.com" },
          { name: "Credit Cards", url: "https://flyfrequentflyer.com/credit-cards" },
        ]}
      />
      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight mb-4">Best Travel Credit Cards</h1>
            <p className="text-lg text-muted-foreground">
              Compare top travel rewards cards, maximize welcome bonuses, and find the perfect card
              for your spending habits.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Comparison Table (desktop) */}
          <div className="hidden lg:block mb-16">
            <h2 className="text-2xl font-bold mb-6">Quick Comparison</h2>
            <CreditCardComparison cards={creditCards} />
          </div>

          {/* Cards Grid */}
          <h2 className="text-2xl font-bold mb-6">Featured Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {creditCards.map((card) => (
              <CreditCardCard key={card.id} card={card} />
            ))}
          </div>

          <p className="text-sm text-muted-foreground mt-10">
            Affiliate disclosure: FlyFrequentFlyer.com earns commissions from card issuers when you
            apply through our links. Offers are subject to change and terms apply.
          </p>
        </div>
      </section>
    </>
  );
}
