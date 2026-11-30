import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Sora } from "next/font/google";
import { siteConfig } from "@/config/mentoria";
import { bootstrapScript } from "@/lib/mentoria/tracking";
import "./mentoria.css";

const sora = Sora({ subsets: ["latin"], variable: "--font-sora", weight: ["500", "600", "700", "800"], display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

const url = `${siteConfig.siteUrl}${siteConfig.path}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: siteConfig.seo.title,
  description: siteConfig.seo.description,
  alternates: { canonical: url },
  robots: { index: true, follow: true },
  openGraph: {
    title: siteConfig.seo.title,
    description: siteConfig.seo.description,
    url,
    siteName: siteConfig.brand.name,
    locale: "pt_BR",
    type: "website",
  },
  twitter: { card: "summary_large_image", title: siteConfig.seo.title, description: siteConfig.seo.description },
};

export const viewport: Viewport = {
  themeColor: "#05090D",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function MentoriaRootLayout({ children }: { children: React.ReactNode }) {
  const gtm = siteConfig.tracking.gtmId;
  return (
    <html lang="pt-BR" className={`${sora.variable} ${inter.variable}`}>
      <body>
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
          {gtm ? (
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${gtm}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="gtm"
            />
          ) : null}
        </noscript>
        {children}
        <Script id="mnt-tracking" strategy="afterInteractive">
          {bootstrapScript()}
        </Script>
      </body>
    </html>
  );
}
