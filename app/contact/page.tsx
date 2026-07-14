import { Mail, MapPin, PenTool, Handshake } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BreadcrumbSchema } from "@/components/schema/json-ld";
import { siteConfig } from "@/lib/data/site";
import { createPageMetadata } from "@/lib/metadata";

export const metadata = createPageMetadata({
  title: "Contact Us | Flight Deals & Travel Rewards Help",
  description:
    "Get in touch with our travel hacking experts. Ask about flight deals, credit card rewards, airline miles, partnerships, or content corrections.",
  keywords: ["contact flyfrequentflyer", "flight deals help", "travel rewards support"],
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "https://flyfrequentflyer.com" },
          { name: "Contact", url: "https://flyfrequentflyer.com/contact" },
        ]}
      />
      <section className="py-12 lg:py-16 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <h1 className="text-4xl font-bold tracking-tight mb-4">Contact Us</h1>
          <p className="text-lg text-muted-foreground mb-10">
            We welcome reader questions, correction requests, media inquiries, and partnership
            proposals. Our editorial team reviews every message and responds as quickly as possible.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-primary" />
                  General Email
                </CardTitle>
              </CardHeader>
              <CardContent>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-primary hover:underline underline-offset-4"
                >
                  {siteConfig.email}
                </a>
                <p className="text-sm text-muted-foreground mt-2">
                  Best for reader questions, feedback, and general inquiries. We typically respond
                  within two business days.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Audience
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  FlyFrequentFlyer.com serves travelers based in the United States who are looking
                  for domestic and international flight deals, credit card rewards guidance, and
                  travel hacking strategies.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PenTool className="h-5 w-5 text-primary" />
                  Corrections
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  Accuracy matters to us. If you believe an article contains an error or outdated
                  information, please send the article link, the details in question, and any
                  supporting sources.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Handshake className="h-5 w-5 text-primary" />
                  Partnerships
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  For affiliate, advertising, or media partnership opportunities, please include a
                  brief description of your brand, proposed collaboration, and relevant contact
                  details.
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-10 p-6 rounded-xl border border-border bg-card">
            <h2 className="text-xl font-semibold mb-2">Response Times</h2>
            <p className="text-muted-foreground">
              We aim to respond to all inquiries within two business days. Complex research or
              partnership requests may take slightly longer. For urgent matters, please make the
              subject line of your email clear so we can prioritize it appropriately.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
