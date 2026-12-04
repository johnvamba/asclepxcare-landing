import type { Metadata, Viewport } from "next";
import "@fontsource-variable/source-serif-4/opsz.css";
import "@fontsource-variable/source-serif-4/opsz-italic.css";
import "@fontsource/barlow/400.css";
import "@fontsource/barlow/500.css";
import "@fontsource/barlow/600.css";
import "@fontsource/barlow/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "./globals.css";
import { site } from "@/site.config";

const description =
  "Care coordination for chronic care, remote monitoring, transitions and behavioral health. Care plans, worklists, alert thresholds, 23 Medicare programs with billing rules, a patient portal and a FHIR R5/R4 API.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "AsclepXCare · Care coordination, documented to the minute", template: "%s · AsclepXCare" },
  description,
  openGraph: {
    title: "AsclepXCare · Care coordination, documented to the minute",
    description,
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "AsclepXCare" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#f4f4f4" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
