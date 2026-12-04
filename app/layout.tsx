import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "ShopIntel — Make every purchase a smarter one", description: "Discover, compare and make confident shopping decisions with ShopIntel." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
