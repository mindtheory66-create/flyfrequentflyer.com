import { BreadcrumbSchema } from "@/components/schema/json-ld";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Affiliate Disclosure | How We Earn Commissions",
  description:
    "We may earn commissions from affiliate links at no extra cost to you. Learn how we partner with airlines, OTAs, and credit card issuers while staying FTC compliant.",
  keywords: ["affiliate disclosure", "ftc disclosure", "how we earn", "affiliate partners"],
  path: "/affiliate-disclosure",
});

export default function AffiliateDisclosurePage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://flyfrequentflyer.com" },
          {
            name: "Affiliate Disclosure",
            url: "https://flyfrequentflyer.com/affiliate-disclosure",
          },
        ]}
      />
      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <p className="text-sm text-muted-foreground mb-3">Last updated: June 25, 2026</p>
          <h1 className="text-4xl font-bold tracking-tight mb-6">Affiliate Disclosure</h1>
          <div className="prose max-w-none">
            <p>
              FlyFrequentFlyer.com participates in affiliate marketing programs. This means we may
              earn a commission when you click on certain links or make purchases through our
              partner websites, at no additional cost to you. This disclosure is provided to ensure
              transparency and to comply with the Federal Trade Commission&apos;s guidelines on
              endorsements and testimonials.
            </p>

            <h2>How Affiliate Links Work</h2>
            <p>
              When you click an affiliate link on our website, a tracking cookie may be placed on
              your browser. If you complete a qualifying action, such as booking a flight or applying
              for a credit card, the partner may pay us a referral commission. This revenue helps us
              maintain the website, produce in-depth guides, and keep our tools free for readers.
            </p>

            <h2>Our Affiliate Partners</h2>
            <p>
              We may earn commissions from a range of travel and financial brands, including but not
              limited to:
            </p>
            <ul>
              <li>
                Credit card issuers such as Chase, American Express, Capital One, Citi, and Bank of
                America.
              </li>
              <li>
                Online travel agencies and booking platforms such as Booking.com, Expedia, and
                Priceline.
              </li>
              <li>
                Flight search and affiliate platforms such as Aviasales, Skyscanner, Travelpayouts,
                and related travel partners.
              </li>
            </ul>

            <h2>Editorial Independence</h2>
            <p>
              Affiliate relationships do not influence our editorial content, rankings, or product
              recommendations. Our writers and editors independently evaluate credit cards, flight
              deals, and travel products based on factors such as value, features, fees, and reader
              relevance. We only recommend products and services that we believe offer genuine value.
            </p>

            <h2>No Additional Cost to You</h2>
            <p>
              Using our affiliate links does not increase the price you pay. In many cases, the
              pricing, offers, and terms available through our links are identical to those you would
              find by visiting the partner site directly.
            </p>

            <h2>Transparency on Every Page</h2>
            <p>
              Where appropriate, we clearly label affiliate links and placements so readers
              understand when a recommendation may generate revenue. Our goal is to maintain trust
              through honest, transparent communication.
            </p>

            <h2>Updates to This Disclosure</h2>
            <p>
              Our affiliate partnerships may change over time. We will update this disclosure as
              needed to reflect current relationships. The latest version will always be available on
              this page.
            </p>

            <h2>Questions?</h2>
            <p>
              If you have any questions about our affiliate relationships or how we handle sponsored
              content, please contact us at{" "}
              <a href="mailto:hello@flyfrequentflyer.com">hello@flyfrequentflyer.com</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
