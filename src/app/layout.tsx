import type { Metadata, Viewport } from "next";
import "@fontsource-variable/playfair-display/wght.css";
import "@fontsource-variable/playfair-display/wght-italic.css";
import "@fontsource-variable/manrope/wght.css";
import "@fontsource/cormorant-garamond/500-italic.css";
import "leaflet/dist/leaflet.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Discover Makandawa — Where Nature Tells Its Story",
  description:
    "An immersive digital guide to Makandawa Forest Reserve, Kitulgala, Sri Lanka — biodiversity, responsible tourism, research and conservation. A university tourism campaign.",
  openGraph: {
    title: "Discover Makandawa — Where Nature Tells Its Story",
    description:
      "Explore the biodiversity, beauty and hidden treasures of Kitulgala's lowland rainforest.",
    type: "website",
    images: ["/media/poster.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#091a15",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
