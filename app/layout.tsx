import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DearWhoever — Leave a little of yourself somewhere",
  description:
    "A little piece of you. Somewhere in the world. Leave a personal message in a real place and let a stranger find it.",
  openGraph: {
    title: "DearWhoever — A little piece of you. Somewhere in the world.",
    description:
      "Leave a little of yourself somewhere, and let a stranger find it."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
