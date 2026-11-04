import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dearwhoever.resonance.org.in"),
  title: "Dear Whoever — Leave a Message for Someone to Find",
  description:
    "Leave a personal message in a real place and let a stranger find it. Dear Whoever turns a few thoughtful words into a small moment of connection.",
  applicationName: "Dear Whoever",
  alternates: {
    canonical: "/"
  },
  robots: {
    index: true,
    follow: true
  },
  openGraph: {
    type: "website",
    url: "https://dearwhoever.resonance.org.in",
    siteName: "Dear Whoever",
    locale: "en_US",
    title: "Dear Whoever — Leave a Message for Someone to Find",
    description:
      "Leave a personal message in a real place and let a stranger find it. A small moment of connection, somewhere in the world."
  },
  twitter: {
    card: "summary",
    title: "Dear Whoever — Leave a Message for Someone to Find",
    description:
      "Leave a personal message in a real place and let a stranger find it."
  }
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://dearwhoever.resonance.org.in/#organization",
      name: "Dear Whoever",
      url: "https://dearwhoever.resonance.org.in"
    },
    {
      "@type": "WebSite",
      "@id": "https://dearwhoever.resonance.org.in/#website",
      name: "Dear Whoever",
      url: "https://dearwhoever.resonance.org.in",
      publisher: {
        "@id": "https://dearwhoever.resonance.org.in/#organization"
      },
      inLanguage: "en"
    },
    {
      "@type": "WebPage",
      "@id": "https://dearwhoever.resonance.org.in/#webpage",
      url: "https://dearwhoever.resonance.org.in",
      name: "Dear Whoever — Leave a Message for Someone to Find",
      description:
        "Leave a personal message in a real place and let a stranger find it.",
      isPartOf: {
        "@id": "https://dearwhoever.resonance.org.in/#website"
      },
      inLanguage: "en"
    }
  ]
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
