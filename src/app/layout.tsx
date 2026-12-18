import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { Analytics } from "@vercel/analytics/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SITE_URL } from "@/lib/site-url";
import { GA_ID, isAnalyticsEnabled } from "@/lib/analytics";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Изучаем ИИ слой за слоем",
    template: "%s — Изучаем ИИ слой за слоем",
  },
  description:
    "Интерактивный визуальный путеводитель по устройству ИИ с самых основ. Изучайте нейронные сети, трансформеры и современный ИИ через живые эксперименты.",
  openGraph: {
    type: "website",
    siteName: "Изучаем ИИ слой за слоем",
    title: "Изучаем ИИ слой за слоем",
    description:
      "Интерактивный визуальный путеводитель по устройству ИИ с самых основ.",
    images: ["/og/site.png"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Изучаем ИИ слой за слоем",
    description:
      "Интерактивный визуальный путеводитель по устройству ИИ с самых основ.",
    images: ["/og/site.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Load at the top of the page. Otherwise the browser restores the old
            scroll position on reload, and because widgets stream in and grow
            the page afterwards, that restore drifts down onto a widget. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{history.scrollRestoration='manual'}catch(e){}`,
          }}
        />
        <SiteHeader />
        {children}
        <Analytics />
      </body>
      {isAnalyticsEnabled() && (
        <GoogleAnalytics
          gaId={GA_ID}
          debugMode={process.env.NEXT_PUBLIC_VERCEL_ENV === "preview"}
        />
      )}
    </html>
  );
}
