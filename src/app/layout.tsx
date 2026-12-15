import "@once-ui-system/core/css/styles.css";
import "@once-ui-system/core/css/tokens.css";
import "@/resources/custom.css";

import classNames from "classnames";
import {
  Background,
  Column,
  Flex,
  Opacity,
  SpacingToken,
} from "@once-ui-system/core";
import {
  baseURL,
  effects,
  fonts,
  style,
  dataStyle,
  home,
} from "@/resources";
import Script from "next/script";
import { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Providers } from "@/components/Providers";
import { protectJson } from "@/lib/contact";

export const metadata: Metadata = {
  title: "SEO Консултант България | Stanchev Digital",
  description:
    "Професионален SEO консултант в България: SEO оптимизация, линк билдинг и SEO анализ. Повишете позициите си в Google с доказани услуги.",
  keywords: [
    "seo консултант",
    "seo фирми",
    "линк билдинг стратегия",
    "seo оптимизация",
    "как да си направя сайт",
    "link building цена",
    "seo оптимизация цена",
    "seo цена",
  ],
  metadataBase: new URL(baseURL),
  authors: [{ name: "Станчев", url: baseURL }],
  creator: "Stanchev Digital",
  publisher: "Stanchev Digital",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "bg_BG",
    url: baseURL,
    siteName: "Stanchev Digital - Професионални SEO Услуги България",
    title: "SEO Консултант България | Stanchev Digital",
    description:
      "Професионален SEO консултант в България: SEO оптимизация, линк билдинг и SEO анализ. Повишете позициите си в Google с доказани услуги.",
    images: [
      {
        url: "https://stanchev.bg/images/og/og.jpg",
        width: 1200,
        height: 630,
        alt: "Stanchev Digital - Професионални SEO услуги България",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@stanchev_seo",
    creator: "@stanchev_seo",
    title: "SEO Консултант България | Stanchev Digital",
    description:
      "Професионален SEO консултант в България: SEO оптимизация, линк билдинг и SEO анализ. Повишете позициите си в Google с доказани услуги.",
    images: ["https://stanchev.bg/images/og/og.jpg"],
  },
  alternates: {
    canonical: baseURL,
  },
  verification: {
    google: "your-google-verification-code",
  },
  category: "SEO Services",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="bg"
      suppressHydrationWarning
      data-theme="dark"
      style={{ colorScheme: "dark" }}
      data-brand={style.brand}
      data-accent={style.accent}
      data-neutral={style.neutral}
      data-solid={style.solid}
      data-solid-style={style.solidStyle}
      data-border={style.border}
      data-surface={style.surface}
      data-transition={style.transition}
      data-scaling={style.scaling}
      data-viz-style={dataStyle.variant}
      className={classNames(
        fonts.heading.variable,
        fonts.body.variable,
        fonts.label.variable,
        fonts.code.variable
      )}
    >
      <body className="page-background flex flex-col items-center min-h-screen">
        <script type="application/ld+json" dangerouslySetInnerHTML={{
            __html: protectJson(JSON.stringify({
              "@context": "https://schema.org",
              "@type": "ProfessionalService",
              "@id": "https://stanchev.bg/#org",
              name: "Stanchev Digital",
              description:
                "SEO консултант в София. SEO оптимизация, GEO, линк билдинг и SEO анализ. Работа онлайн с клиенти от цяла България и лични срещи в София.",
              hasMap: "https://maps.app.goo.gl/5hor1DWPhB2gbG2RA",
              openingHoursSpecification: [
                { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:30", closes: "16:30" },
              ],
              url: "https://stanchev.bg",
              logo: "https://stanchev.bg/images/og/og.jpg",
              image: "https://stanchev.bg/images/og/og.jpg",
              telephone: "+359898509650",
              email: "seo@stanchev.bg",
              address: {
                "@type": "PostalAddress",
                addressLocality: "София",
                addressRegion: "София-град",
                addressCountry: "BG",
              },
              geo: {
                "@type": "GeoCoordinates",
                latitude: "42.6977",
                longitude: "23.3219",
              },
              areaServed: [
                { "@type": "City", name: "София" },
                { "@type": "Country", name: "България" },
              ],
              hasOfferCatalog: {
                "@type": "OfferCatalog",
                name: "SEO услуги",
                itemListElement: [
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO оптимизация", serviceType: "SEO оптимизация", provider: { "@id": "https://stanchev.bg/#org" }, areaServed: { "@type": "Country", name: "България" } } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Линк билдинг", serviceType: "Линк билдинг", provider: { "@id": "https://stanchev.bg/#org" }, areaServed: { "@type": "Country", name: "България" } } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO консултация", serviceType: "SEO консултация", provider: { "@id": "https://stanchev.bg/#org" }, areaServed: { "@type": "Country", name: "България" } } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO анализ", serviceType: "SEO анализ", provider: { "@id": "https://stanchev.bg/#org" }, areaServed: { "@type": "Country", name: "България" } } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Оптимизация на сайт", serviceType: "Оптимизация на сайт", provider: { "@id": "https://stanchev.bg/#org" }, areaServed: { "@type": "Country", name: "България" } } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO одит", serviceType: "SEO одит", provider: { "@id": "https://stanchev.bg/#org" }, areaServed: { "@type": "Country", name: "България" } } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "On-page оптимизация", serviceType: "On-page оптимизация", provider: { "@id": "https://stanchev.bg/#org" }, areaServed: { "@type": "Country", name: "България" } } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Off-page оптимизация", serviceType: "Off-page оптимизация", provider: { "@id": "https://stanchev.bg/#org" }, areaServed: { "@type": "Country", name: "България" } } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "Keyword research", serviceType: "Keyword research", provider: { "@id": "https://stanchev.bg/#org" }, areaServed: { "@type": "Country", name: "България" } } },
                  { "@type": "Offer", itemOffered: { "@type": "Service", name: "SEO копирайтинг", serviceType: "SEO копирайтинг", provider: { "@id": "https://stanchev.bg/#org" }, areaServed: { "@type": "Country", name: "България" } } },
                ],
              },
              sameAs: [
                "https://maps.app.goo.gl/5hor1DWPhB2gbG2RA",
                "https://github.com/stantchev/",
                "https://www.linkedin.com/in/stantcheff/",
                "https://dev.to/stanchev",
              ],
              founder: {
                "@type": "Person",
                name: "Станчев",
                jobTitle: "SEO консултант, SEO специалист и уеб разработчик",
                email: "seo@stanchev.bg",
                url: "https://stanchev.bg/za-men",
              },
            })),
          }}
        />
        <Script id="theme-init" strategy="beforeInteractive">{`
          (function () {
            try {
              const root = document.documentElement;
              const config = ${JSON.stringify({
                brand: style.brand,
                accent: style.accent,
                neutral: style.neutral,
                solid: style.solid,
                "solid-style": style.solidStyle,
                border: style.border,
                surface: style.surface,
                transition: style.transition,
                scaling: style.scaling,
                "viz-style": dataStyle.variant,
              })};
              Object.entries(config).forEach(([k, v]) =>
                root.setAttribute("data-" + k, v)
              );
              
              try { localStorage.setItem("data-theme", "dark"); } catch (_) {}
              root.setAttribute("data-theme", "dark");
            } catch (e) {
              console.error(e);
              document.documentElement.setAttribute("data-theme", "dark");
            }
          })();
        `}</Script>

          <Providers>
            <Background
              position="fixed"
              mask={effects.mask}
              gradient={{
                ...effects.gradient,
                opacity: effects.gradient.opacity as Opacity,
              }}
              dots={{
                ...effects.dots,
                opacity: effects.dots.opacity as Opacity,
                size: effects.dots.size as SpacingToken,
              }}
              grid={{
                ...effects.grid,
                opacity: effects.grid.opacity as Opacity,
              }}
              lines={{
                ...effects.lines,
                opacity: effects.lines.opacity as Opacity,
                size: effects.lines.size as SpacingToken,
              }}
            />
            <Header />
            <main
              className="main-content"
              style={{
                width: "100%",
                maxWidth: "1200px",
                margin: "0 auto",
                padding: "0 24px",
                minHeight: "calc(100vh - 120px)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                paddingTop: "24px",
              }}
            >
              {children}
            </main>
            <Footer />
          </Providers>
      </body>
    </html>
  );
}
