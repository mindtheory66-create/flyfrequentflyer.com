import type { Metadata } from "next";

const SITE_URL = "https://flyfrequentflyer.com";
const DEFAULT_OG_IMAGE = "/images/logo.png";

export function createPageMetadata({
  title,
  description,
  keywords,
  path,
  ogImage = DEFAULT_OG_IMAGE,
  ogType = "website",
  publishedTime,
  modifiedTime,
  authors,
  section,
  tags,
}: {
  title: string;
  description: string;
  keywords?: string[];
  path?: string;
  ogImage?: string;
  ogType?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string | string[];
  section?: string;
  tags?: string[];
}): Metadata {
  const url = path ? `${SITE_URL}${path}` : SITE_URL;
  const authorList = authors
    ? Array.isArray(authors)
      ? authors.map((name) => ({ name }))
      : [{ name: authors }]
    : undefined;

  return {
    title: {
      absolute: title,
    },
    description,
    keywords,
    authors: authorList,
    openGraph: {
      type: ogType,
      url,
      title,
      description,
      siteName: "FlyFrequentFlyer.com",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(section ? { section } : {}),
      ...(tags ? { tags } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    alternates: {
      canonical: url,
    },
    robots: "index, follow",
  };
}
