import { TransferPointsCalculator } from "@/components/sections/transfer-points-calculator";
import { BreadcrumbSchema, FAQSchema, HowToSchema } from "@/components/schema/json-ld";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Transfer Points Calculator: Maximize Credit Card Miles",
  description:
    "Simulate credit card point transfers to airline and hotel partners. See how transfer bonuses change your final miles balance and find the best redemptions.",
  keywords: [
    "transfer points calculator",
    "credit card points transfer",
    "chase transfer partners",
    "amex transfer bonus",
    "points to miles calculator",
  ],
  path: "/tools/transfer-points-calculator",
});

const faqs = [
  {
    question: "Which credit card points transfer to airlines?",
    answer:
      "Chase Ultimate Rewards, Amex Membership Rewards, Citi ThankYou Points, Capital One Miles, and Bilt Rewards all transfer to airline and hotel partners.",
  },
  {
    question: "What is a transfer bonus?",
    answer:
      "A transfer bonus gives you extra miles when you move points to a partner. Common bonuses range from 20% to 40% extra.",
  },
  {
    question: "Are transferred points reversible?",
    answer:
      "No. Once you transfer credit card points to an airline or hotel partner, the move is permanent. Only transfer when you are ready to book.",
  },
];

export default function TransferPointsCalculatorPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://flyfrequentflyer.com" },
          { name: "Transfer Points Calculator", url: "https://flyfrequentflyer.com/tools/transfer-points-calculator" },
        ]}
      />
      <HowToSchema
        title="How to Transfer Credit Card Points to Airline Miles"
        description="Simulate a points transfer with or without a bonus."
        steps={[
          "Enter the number of credit card points you want to transfer.",
          "Select the transfer ratio (usually 1:1).",
          "Add any transfer bonus percentage if a promotion is active.",
          "Calculate the final airline miles or hotel points you will receive.",
        ]}
        totalTime="PT2M"
      />
      <FAQSchema faqs={faqs} />

      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight mb-4">Transfer Points Calculator</h1>
            <p className="text-lg text-muted-foreground">
              See how many airline or hotel miles you&apos;ll receive when transferring credit card
              points, including promotional bonuses.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <TransferPointsCalculator />
        </div>
      </section>
    </>
  );
}
