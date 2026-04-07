import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://example.com"),
  title: "Dedicated Digital Marketing Team in 72 Hours",
  description:
    "Scale fast with a dedicated digital marketing team. Paid ads, creative, content strategy, and transparent pricing with a risk-free trial.",
  keywords: [
    "digital marketing team",
    "paid ads management",
    "growth marketing",
    "seo landing page"
  ],
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    title: "Dedicated Digital Marketing Team in 72 Hours",
    description:
      "Performance-driven marketing team powered by AI, automation and data-backed strategy.",
    type: "website",
    images: [
      {
        url: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1200&q=80",
        width: 1200,
        height: 630,
        alt: "Dedicated marketing team"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Dedicated Digital Marketing Team in 72 Hours",
    description:
      "Performance-driven marketing team powered by AI, automation and data-backed strategy."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
