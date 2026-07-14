import { BreadcrumbSchema } from "@/components/schema/json-ld";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Terms of Service | Use Our Site Responsibly",
  description:
    "Read our Terms of Service, including disclaimers, affiliate disclosures, liability limits, intellectual property, and rules for using our flight deals and tools.",
  keywords: ["terms of service", "disclaimer", "affiliate disclosure", "liability"],
  path: "/terms-of-service",
});

export default function TermsOfServicePage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://flyfrequentflyer.com" },
          { name: "Terms of Service", url: "https://flyfrequentflyer.com/terms-of-service" },
        ]}
      />
      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <p className="text-sm text-muted-foreground mb-3">Last updated: June 25, 2026</p>
          <h1 className="text-4xl font-bold tracking-tight mb-6">Terms of Service</h1>
          <div className="prose max-w-none">
            <p>
              Please read these Terms of Service carefully before using FlyFrequentFlyer.com. By
              accessing or using this website, you agree to be bound by these terms. If you do not
              agree with any part of these terms, you should discontinue use of the site immediately.
            </p>

            <h2>Acceptance of Terms</h2>
            <p>
              These Terms of Service constitute a legally binding agreement between you and
              FlyFrequentFlyer.com regarding your access to and use of the website, content, tools,
              and services provided through the site.
            </p>

            <h2>Eligibility</h2>
            <p>
              By using this website, you represent that you are at least 18 years old or have
              reached the age of majority in your jurisdiction, and that you have the legal capacity
              to enter into this agreement.
            </p>

            <h2>Intellectual Property</h2>
            <p>
              All content on FlyFrequentFlyer.com, including articles, guides, calculators, images,
              graphics, logos, and code, is the property of FlyFrequentFlyer.com or its content
              suppliers and is protected by copyright, trademark, and other intellectual property
              laws. You may not reproduce, distribute, modify, republish, or commercially exploit our
              content without prior written permission.
            </p>

            <h2>Use of Content</h2>
            <p>
              All content on this site is provided for informational and educational purposes only.
              It does not constitute professional financial, legal, or travel advice. You are
              responsible for verifying any information before acting on it.
            </p>

            <h2>Affiliate Links and Advertising</h2>
            <p>
              Some links on this website are affiliate links. We may earn a commission when you
              click on these links or make a purchase through our partners, at no additional cost to
              you. Our affiliate relationships are disclosed on our{" "}
              <a href="/affiliate-disclosure">Affiliate Disclosure</a> page.
            </p>

            <h2>Third-Party Links</h2>
            <p>
              This website may contain links to third-party websites or services that are not owned
              or controlled by FlyFrequentFlyer.com. We are not responsible for the content, privacy
              practices, or terms of service of any third-party site.
            </p>

            <h2>Financial Disclaimer</h2>
            <p>
              Credit card offers, interest rates, annual fees, and rewards terms are subject to
              change without notice. Always review the official terms and conditions of the issuer
              before applying for any financial product. We are not responsible for financial
              decisions you make based on our content.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              FlyFrequentFlyer.com is provided on an &ldquo;as is&rdquo; and &ldquo;as
              available&rdquo; basis. To the fullest extent permitted by law, we disclaim all
              warranties and are not liable for any direct, indirect, incidental, consequential, or
              punitive damages arising from your use of or inability to use the website.
            </p>

            <h2>Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless FlyFrequentFlyer.com, its owners, affiliates,
              and contributors from any claims, damages, liabilities, costs, or expenses arising out
              of your use of the website or violation of these terms.
            </p>

            <h2>Changes to These Terms</h2>
            <p>
              We reserve the right to modify these Terms of Service at any time. Continued use of the
              website after changes are posted constitutes your acceptance of the updated terms. We
              encourage you to review this page periodically.
            </p>

            <h2>Governing Law</h2>
            <p>
              These Terms of Service are governed by and construed in accordance with the laws of the
              United States and the State of Delaware, without regard to conflict of law principles.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have any questions about these Terms of Service, please contact us at{" "}
              <a href="mailto:hello@flyfrequentflyer.com">hello@flyfrequentflyer.com</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
