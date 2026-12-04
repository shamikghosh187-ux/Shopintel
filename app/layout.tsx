import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ShopIntel — Shop smarter. Live better.",
  description:
    "Discover categories, compare options and make better-informed shopping decisions with ShopIntel.",
  applicationName: "ShopIntel",
  icons: {
    icon: [{ url: "/icon.svg?v=4", type: "image/svg+xml" }],
    shortcut: ["/icon.svg?v=4"],
    apple: [{ url: "/icon.svg?v=4" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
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
