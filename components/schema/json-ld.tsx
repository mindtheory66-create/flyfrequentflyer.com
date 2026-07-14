type JsonLdProps = {
  data: Record<string, unknown> | Record<string, unknown>[];
};

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "FlyFrequentFlyer.com",
    url: "https://flyfrequentflyer.com",
    logo: "https://flyfrequentflyer.com/images/logo.png",
    sameAs: [
      "https://twitter.com/FlyFrequentFlyr",
    ],
  };
  return <JsonLd data={data} />;
}

export function WebSiteSchema() {
  const data = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "FlyFrequentFlyer.com",
    url: "https://flyfrequentflyer.com",
    potentialAction: {
      "@type": "SearchAction",
      target: "https://flyfrequentflyer.com/blog?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };
  return <JsonLd data={data} />;
}

export function BreadcrumbSchema({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
  return <JsonLd data={data} />;
}

export function ArticleSchema({
  title,
  description,
  url,
  image,
  publishedAt,
  updatedAt,
  author,
  category,
}: {
  title: string;
  description: string;
  url: string;
  image?: string;
  publishedAt: string;
  updatedAt?: string;
  author: string;
  category: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    image: image ? [image] : undefined,
    url,
    datePublished: publishedAt,
    dateModified: updatedAt || publishedAt,
    author: {
      "@type": "Organization",
      name: author,
      url: "https://flyfrequentflyer.com",
    },
    publisher: {
      "@type": "Organization",
      name: "FlyFrequentFlyer.com",
      logo: {
        "@type": "ImageObject",
        url: "https://flyfrequentflyer.com/images/logo.png",
      },
    },
    articleSection: category,
  };
  return <JsonLd data={data} />;
}

export function FAQSchema({
  faqs,
}: {
  faqs: { question: string; answer: string }[];
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
  return <JsonLd data={data} />;
}

export function HowToSchema({
  title,
  description,
  steps,
  totalTime,
}: {
  title: string;
  description: string;
  steps: string[];
  totalTime?: string;
}) {
  const data = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: title,
    description,
    totalTime,
    step: steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      text: step,
    })),
  };
  return <JsonLd data={data} />;
}
