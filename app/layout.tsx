import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/shared/header";
import { Footer } from "@/components/shared/footer";
import { Toaster } from "@/components/ui/sonner";
import { ThemeProvider } from "@/components/shared/theme-provider";
import { TravelpayoutsScript } from "@/components/shared/travelpayouts-script";
import Script from "next/script";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://flyfrequentflyer.com"),
  title: {
    default: "FlyFrequentFlyer.com | Affordable Flights & Miles Hacking",
    template: "%s | FlyFrequentFlyer.com",
  },
  description:
    "Your one-stop travel hacking guide for cheap flights, credit card rewards, and maximizing miles. Find today’s top flight deals and expert tips.",
  keywords: [
    "cheap flights",
    "flight deals",
    "travel hacking",
    "frequent flyer",
    "miles",
    "credit card rewards",
    "affordable air tickets",
  ],
  authors: [{ name: "FlyFrequentFlyer" }],
  creator: "FlyFrequentFlyer",
  publisher: "FlyFrequentFlyer",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://flyfrequentflyer.com",
    siteName: "FlyFrequentFlyer.com",
    title: "FlyFrequentFlyer.com | Affordable Flights & Miles Hacking",
    description:
      "Your one-stop travel hacking guide for cheap flights, credit card rewards, and maximizing miles.",
    images: ["/images/logo.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "FlyFrequentFlyer.com | Affordable Flights & Miles Hacking",
    description:
      "Your one-stop travel hacking guide for cheap flights, credit card rewards, and maximizing miles.",
    images: ["/images/logo.png"],
  },
  alternates: {
    canonical: "https://flyfrequentflyer.com",
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
    other: [
      { rel: "icon", type: "image/png", sizes: "192x192", url: "/icon-192x192.png" },
      { rel: "icon", type: "image/png", sizes: "512x512", url: "/icon-512x512.png" },
    ],
  },
  manifest: "/manifest.json",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <Script
          id="tpwl-wl-script"
          strategy="beforeInteractive"
          data-noptimize="1"
          data-cfasync="false"
          data-wpfc-render="false"
          seraph-accel-crit="1"
          data-no-defer="1"
          dangerouslySetInnerHTML={{
            __html: `(function () { var script = document.createElement("script"); script.async = 1; script.type = "module"; script.src = "https://tpwidg.com/wl_web/main.js?wl_id=19105"; document.head.appendChild(script); })();`,
          }}
        />
      </head>
      <body className={`${inter.variable} antialiased font-sans`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
          <TravelpayoutsScript />
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="flex-1 pt-16">{children}</main>
            <Footer />
          </div>
          <Toaster position="bottom-right" />
        </ThemeProvider>
      </body>
    </html>
  );
}
