import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vizy — Design your next idea",
  description:
    "Turn your creative brief into a polished design with curated layouts, colors, typography, and components.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
