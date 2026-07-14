import { BreadcrumbSchema } from "@/components/schema/json-ld";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Privacy Policy | How We Protect Your Data",
  description:
    "Learn how FlyFrequentFlyer collects, uses, and protects your personal information when you browse flight deals, read travel guides, or subscribe to alerts.",
  keywords: ["privacy policy", "data protection", "personal information"],
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://flyfrequentflyer.com" },
          { name: "Privacy Policy", url: "https://flyfrequentflyer.com/privacy-policy" },
        ]}
      />
      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <p className="text-sm text-muted-foreground mb-3">Last updated: June 25, 2026</p>
          <h1 className="text-4xl font-bold tracking-tight mb-6">Privacy Policy</h1>
          <div className="prose max-w-none">
            <p>
              FlyFrequentFlyer.com is committed to protecting your privacy. This Privacy Policy
              explains what information we collect, how we use it, and the measures we take to keep
              it secure. By using this website, you agree to the practices described in this policy.
            </p>

            <h2>Information We Collect</h2>
            <p>We collect limited information to operate and improve the website:</p>
            <ul>
              <li>
                <strong>Email address:</strong> When you subscribe to our newsletter, submit a
                contact form, or communicate with our editorial team.
              </li>
              <li>
                <strong>Usage data:</strong> Pages visited, time spent on site, referral sources,
                device type, and general location information collected through analytics tools.
              </li>
              <li>
                <strong>Cookies and similar technologies:</strong> We use cookies to enhance user
                experience, remember preferences, analyze traffic, and serve relevant affiliate
                offers.
              </li>
            </ul>

            <h2>How We Use Your Information</h2>
            <p>We use the information we collect for the following purposes:</p>
            <ul>
              <li>To send newsletters, deal alerts, and travel tips to subscribers.</li>
              <li>To respond to reader questions, feedback, and partnership inquiries.</li>
              <li>To analyze website traffic and improve our content, tools, and user experience.</li>
              <li>To display relevant affiliate offers and measure their performance.</li>
              <li>To detect and prevent fraud, abuse, or technical issues.</li>
            </ul>

            <h2>Third-Party Services</h2>
            <p>
              We rely on trusted third-party providers for hosting, analytics, email delivery,
              advertising, and affiliate tracking. These providers may process limited personal data
              on our behalf and are contractually obligated to protect it. Examples include email
              service providers, analytics platforms, and travel affiliate networks.
              <strong> We do not sell your email address or personal information to third parties.</strong>
            </p>

            <h2>Cookies and Tracking</h2>
            <p>
              Cookies are small files stored on your device that help us recognize returning visitors
              and understand how users interact with the site. You can manage or disable cookies
              through your browser settings. Please note that disabling cookies may affect certain
              features of the website.
            </p>

            <h2>Data Retention</h2>
            <p>
              We retain personal information only for as long as necessary to fulfill the purposes
              described in this policy, comply with legal obligations, resolve disputes, and enforce
              our agreements. Newsletter subscribers may request deletion of their data at any time.
            </p>

            <h2>Data Security</h2>
            <p>
              We implement reasonable technical and organizational safeguards to protect your
              information from unauthorized access, disclosure, alteration, or destruction. However,
              no method of transmission over the internet is completely secure, and we cannot
              guarantee absolute security.
            </p>

            <h2>Children&apos;s Privacy</h2>
            <p>
              FlyFrequentFlyer.com is not directed to children under the age of 13, and we do not
              knowingly collect personal information from children. If you believe a child has
              provided us with personal information, please contact us so we can delete it.
            </p>

            <h2>Your Privacy Rights</h2>
            <p>
              Depending on your location, you may have the right to access, correct, delete, or
              restrict the processing of your personal information. You may also unsubscribe from our
              newsletter at any time by clicking the unsubscribe link in any email we send.
            </p>

            <h2>Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time to reflect changes in our
              practices, technology, or legal requirements. The updated policy will be posted on this
              page with a revised effective date.
            </p>

            <h2>Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy or how we handle your data, please
              contact us at{" "}
              <a href="mailto:hello@flyfrequentflyer.com">hello@flyfrequentflyer.com</a>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
