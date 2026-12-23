import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Arya (Pelioro) — Independent Vulnerability Researcher";
const description = "Published CVEs, systems projects and field notes from Muhammad Arya Arjuna Habibullah, a vulnerability researcher based in Indonesia.";
export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://arya.tkjt3yapera.my.id"),
  title, description,
  authors: [{name: "Muhammad Arya Arjuna Habibullah"}],
  openGraph: { title, description, type: "website", images: [{url: "/assets/rooftop.webp", width: 1672, height: 941, alt: "A researcher working on a rooftop overlooking Jakarta at dusk"}] },
  twitter: {card: "summary_large_image", title, description, images: ["/assets/rooftop.webp"]},
};
export const viewport: Viewport = {themeColor: "#090a20", colorScheme: "dark"};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-scroll-behavior="smooth">
    <head>
      <link rel="preload" as="font" type="font/woff2" href="/assets/fonts/pixel.woff2" crossOrigin="anonymous"/>
    </head>
    <body>{children}</body>
  </html>;
}
