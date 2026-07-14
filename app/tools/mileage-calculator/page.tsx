import { MileageCalculator } from "@/components/sections/mileage-calculator";
import { BreadcrumbSchema, FAQSchema, HowToSchema } from "@/components/schema/json-ld";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Mileage Calculator: Is Your Award Flight a Good Deal?",
  description:
    "Use our free airline mileage calculator to find the cents-per-point value of your miles. Decide whether to pay cash or redeem points for any flight.",
  keywords: [
    "mileage calculator",
    "miles value calculator",
    "points value calculator",
    "airline miles worth",
    "award ticket calculator",
  ],
  path: "/tools/mileage-calculator",
});

const faqs = [
  {
    question: "How much are airline miles worth?",
    answer:
      "Most airline miles are worth between 1.0 and 2.0 cents each. Premium cabin international awards often yield 3–7 cents per mile.",
  },
  {
    question: "Should I pay cash or use miles?",
    answer:
      "Use this calculator. If your redemption value is above 1.5 cents per mile (or your personal target), miles are usually the better choice.",
  },
  {
    question: "What is a good cents-per-mile value?",
    answer:
      "For domestic economy, aim for at least 1.2–1.5 cents per mile. For business or first class, 2.5+ cents per mile is excellent.",
  },
];

export default function MileageCalculatorPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://flyfrequentflyer.com" },
          { name: "Mileage Calculator", url: "https://flyfrequentflyer.com/tools/mileage-calculator" },
        ]}
      />
      <HowToSchema
        title="How to Calculate Airline Mile Value"
        description="Three steps to determine whether an award ticket is a good deal."
        steps={[
          "Enter the cash price of the flight you want to book.",
          "Enter the miles required and any taxes or fees.",
          "Divide the cash price minus taxes by the miles required to get cents per mile.",
        ]}
        totalTime="PT2M"
      />
      <FAQSchema faqs={faqs} />

      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tight mb-4">Mileage Value Calculator</h1>
            <p className="text-lg text-muted-foreground">
              Find out how much your airline miles are worth and whether an award ticket is a good
              deal.
            </p>
          </div>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <MileageCalculator />
        </div>
      </section>
    </>
  );
}
