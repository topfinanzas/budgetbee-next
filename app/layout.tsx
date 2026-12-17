import type React from "react";
import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import { Suspense } from "react";
import Script from "next/script";
import fs from "fs";
import path from "path";
import "./globals.css";
import GoogleAds from "@/components/analytics/google-ads";
import ActiveViewSPABridge from "@/components/analytics/activeview-spa-bridge";
import UtmPersister from "@/components/analytics/utm-persister";
import UtmLinkInjector from "@/components/analytics/utm-link-injector";
import UtmMonitor from "@/components/analytics/utm-monitor";
import AnalyticsValidationPanel from "@/components/analytics/validation-panel";
import ResourceHints from "@/components/resource-hints";
import NavigationProvider from "@/components/providers/navigation-provider";
import { JsonLd } from "@/components/seo/json-ld";
import {
  generateOrganizationSchema,
  generateWebSiteSchema,
  SEO_SITE,
} from "@/lib/seo";
{
  /*import PreloaderProvider from "@/components/providers/preloader-provider";*/
}
import ClientOnly from "@/components/ClientOnly";

// Use Google Fonts Montserrat - BudgetBee brand font
// Clean, modern geometric sans-serif perfect for financial content
const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "600", "700"],
  display: "swap",
  variable: "--font-montserrat",
  fallback: [
    "system-ui",
    "Segoe UI",
    "Roboto",
    "Helvetica",
    "Arial",
    "sans-serif",
  ],
});

// Read critical CSS at build time to inline it
let criticalCSS = "";
try {
  // Read the critical CSS file
  criticalCSS = fs.readFileSync(
    path.join(process.cwd(), "app/critical.css"),
    "utf8",
  );
} catch (e) {
  console.warn("Failed to read critical CSS:", e);
}

// Add viewport configuration
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(SEO_SITE.baseUrl),
  title: {
    template: SEO_SITE.titleTemplate,
    default: SEO_SITE.defaultTitle,
  },
  description: SEO_SITE.description,
  alternates: {
    canonical: SEO_SITE.baseUrl,
    languages: {
      [SEO_SITE.language]: SEO_SITE.baseUrl,
      en: SEO_SITE.baseUrl,
      "x-default": SEO_SITE.baseUrl,
    },
  },
  authors: [{ name: "BudgetBee Editorial Team", url: SEO_SITE.baseUrl }],
  publisher: SEO_SITE.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: SEO_SITE.defaultTitle,
    description: SEO_SITE.description,
    url: SEO_SITE.baseUrl,
    siteName: SEO_SITE.name,
    images: [
      {
        url: SEO_SITE.defaultImage,
        width: 1200,
        height: 630,
        alt: `${SEO_SITE.name} financial guides and solutions`,
      },
    ],
    locale: SEO_SITE.locale,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SEO_SITE.defaultTitle,
    description: SEO_SITE.description,
    images: [SEO_SITE.defaultImage],
  },
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  manifest: "/site.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-us">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function (w, d, s, l, i) {
    w[l] = w[l] || [];
    w[l].push({
      "gtm.start": new Date().getTime(),
      event: "gtm.js",
    });
    var f = d.getElementsByTagName(s)[0],
      j = d.createElement(s),
      dl = l != "dataLayer" ? "&l=" + l : "";
    j.async = true;
    j.src = "https://www.googletagmanager.com/gtm.js?id=" + i + dl;
    f.parentNode.insertBefore(j, f);
  })(window, document, "script", "dataLayer", "GTM-MP4CPT97");`,
          }}
        />
        <link
          rel="preload"
          as="script"
          href="https://securepubads.g.doubleclick.net/tag/js/gpt.js"
        />
        <script
          async
          src="https://securepubads.g.doubleclick.net/tag/js/gpt.js"
        ></script>
        <script
          id="activeview-script"
          async
          src="https://scr.actview.net/budgetbeepro.js"
        ></script>
        {/* Inline critical CSS for faster rendering */}
        <style
          dangerouslySetInnerHTML={{
            __html: criticalCSS,
          }}
        />
        <meta name="referrer" content="strict-origin-when-cross-origin" />
        <meta
          httpEquiv="Cache-Control"
          content="public, max-age=31536000, immutable"
        />

        {/* Preconnect to media domain to establish early connection */}
        <link
          rel="preconnect"
          href="https://media.topfinanzas.com"
          crossOrigin="anonymous"
        />

        <ClientOnly>
          <GoogleAds />
          <ActiveViewSPABridge />
        </ClientOnly>

        <ResourceHints />

        {/* Explicit favicon and manifest links with proper MIME types */}
        <link rel="icon" href="/favicon.png" type="image/png" />
        <link rel="icon" href="/favicon.ico" type="image/x-icon" />
        <link
          rel="apple-touch-icon"
          href="/apple-touch-icon.png"
          type="image/png"
        />
        <link
          rel="manifest"
          href="/site.webmanifest"
          type="application/manifest+json"
          crossOrigin="anonymous"
        />

        {/* Fallback api routes for browsers that might have issues with static files */}
        <link
          rel="alternate"
          href="/api/webmanifest"
          type="application/manifest+json"
        />
      </head>
      <body
        className={`${montserrat.variable} font-sans text-left sm:text-left`}
      >
        <noscript
          dangerouslySetInnerHTML={{
            __html: `<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-MP4CPT97" height="0" width="0" style="display:none;visibility:hidden"></iframe>`,
          }}
        />
        <JsonLd
          data={[generateOrganizationSchema(), generateWebSiteSchema()]}
        />
        {/*<PreloaderProvider
          defaultConfig={{
            duration: 4000,
            primaryColor: "#E7B739",
            secondaryColor: "#F0C955",
            backgroundColor: "#ffffff",
            showLogo: true,
            showProgress: true,
          }}
          showOnNavigation={true}
        >*/}
        <NavigationProvider>
          <Suspense fallback={null}>
            <UtmPersister />
            <UtmLinkInjector />

            {process.env.NODE_ENV === "development" && <UtmMonitor />}
            {process.env.NODE_ENV === "development" && (
              <AnalyticsValidationPanel />
            )}
          </Suspense>
          {children}
        </NavigationProvider>
        {/*</PreloaderProvider>*/}
        {/* TOP Genius video pilot: next/script appends it at the end of <body>;
            a raw <script async> would be hoisted to <head> by React 19.
            The id must not be "top-genius-video": the script mounts the player
            inside any element with that id. */}
        <Script
          id="top-genius-video-loader"
          src="https://top-genius.camilo-gomez.workers.dev/genius/genius-video.js"
          strategy="afterInteractive"
          data-pub="budgetbeepro.com"
        />
      </body>
    </html>
  );
}
