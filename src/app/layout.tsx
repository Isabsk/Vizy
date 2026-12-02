import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vizy — LinkedIn visuals that feel like you",
  description:
    "Save your visual preferences and create polished LinkedIn post graphics and carousels in your style.",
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
