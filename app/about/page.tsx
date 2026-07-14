import { BreadcrumbSchema } from "@/components/schema/json-ld";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "About Us | Cheap Flights & Travel Rewards Experts",
  description:
    "Meet the team behind FlyFrequentFlyer. We help U.S. travelers find cheap flights, compare credit card rewards, and maximize airline miles with independent, expert guides.",
  keywords: ["about flyfrequentflyer", "cheap flights experts", "travel rewards", "miles hacking"],
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://flyfrequentflyer.com" },
          { name: "About", url: "https://flyfrequentflyer.com/about" },
        ]}
      />
      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <p className="text-sm text-muted-foreground mb-3">Last updated: June 25, 2026</p>
          <h1 className="text-4xl font-bold tracking-tight mb-6">About FlyFrequentFlyer.com</h1>
          <div className="prose max-w-none">
            <p>
              FlyFrequentFlyer.com is an independent travel intelligence platform built for U.S.
              travelers who want to fly more often while spending less money. We combine expert
              research, real-time flight data, credit card analysis, and interactive planning tools
              to help you make confident, well-informed travel decisions.
            </p>

            <h2>Our Mission</h2>
            <p>
              We believe that affordable travel should be accessible to everyone. Our mission is to
              demystify airline pricing, credit card rewards, and frequent flyer programs so that
              everyday travelers can book better flights, earn more miles, and stretch their travel
              budgets further.
            </p>

            <h2>What We Cover</h2>
            <ul>
              <li>
                <strong>Flight deals and mistake fares:</strong> Curated cheap flight alerts and
                data-backed deal recommendations for domestic and international routes.
              </li>
              <li>
                <strong>Credit card rewards analysis:</strong> Unbiased comparisons of travel rewards
                cards, welcome bonuses, and points transfer strategies.
              </li>
              <li>
                <strong>Airline news and loyalty programs:</strong> Timely updates on devaluations,
                elite status changes, and award chart adjustments.
              </li>
              <li>
                <strong>Destination and event guides:</strong> Practical planning advice for major
                events such as the 2026 FIFA World Cup, plus budget-friendly city guides.
              </li>
              <li>
                <strong>Interactive tools:</strong> Mileage value calculators and transfer partner
                tools that simplify complex loyalty math.
              </li>
            </ul>

            <h2>Editorial Independence and Accuracy</h2>
            <p>
              Our editorial team independently researches every article, credit card review, and
              deal recommendation. While we participate in affiliate programs with select credit
              card issuers and travel partners, these commercial relationships do not influence our
              editorial opinions or product rankings. We recommend products only when we believe they
              deliver genuine value to our readers.
            </p>
            <p>
              We regularly update guides to reflect new airline policies, credit card offers, and
              market conditions. If you spot an error or outdated detail, please contact us so we can
              investigate and correct it.
            </p>

            <h2>How We Source Data</h2>
            <p>
              Flight pricing and availability data displayed on this site comes from trusted partner
              APIs and affiliate platforms, including Aviasales. Prices are subject to change and
              should always be verified on the final booking site before purchase. Our editorial
              commentary is based on publicly available information, issuer terms, and industry best
              practices.
            </p>

            <h2>Who We Serve</h2>
            <p>
              FlyFrequentFlyer.com is designed for travelers based in the United States, from casual
              vacation planners to experienced points and miles enthusiasts. Whether you are booking
              your first international trip or optimizing a complex award redemption, our goal is to
              give you clear, actionable guidance.
            </p>

            <h2>Get in Touch</h2>
            <p>
              Have a question, correction, or partnership idea? Visit our{" "}
              <a href="/contact">Contact page</a> or email us directly at{" "}
              <a href="mailto:hello@flyfrequentflyer.com">hello@flyfrequentflyer.com</a>. We read
              every message and aim to respond within two business days.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
