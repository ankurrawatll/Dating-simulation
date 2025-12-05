import type { Metadata } from "next";
import "./globals.css";
import RouteCleanup from "@/components/RouteCleanup";
import BottomNav from "@/components/BottomNav";

export const metadata: Metadata = {
  title: "AI Dating - Find Your Perfect AI Companion",
  description: "Experience meaningful connections with AI companions powered by advanced AI technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <RouteCleanup />
        {children}
        <BottomNav />
      </body>
    </html>
  );
}

