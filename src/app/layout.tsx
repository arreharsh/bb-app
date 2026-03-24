import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BottomNav } from "@/components/BottomNav";
import { AppProvider } from "@/lib/context";
import { AuthProvider } from "@/lib/authContext";
import { DesktopHeader } from "@/components/DesktopHeader";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "BaddieBlush – Beauty Services Near You",
  description: "Book top makeup artists, hair stylists, nail artists and luxury salons near you. Premium beauty at your fingertips.",
  keywords: "beauty, makeup, hair, nails, salon, artist, booking, Mumbai",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1" />
        <meta name="theme-color" content="#ec4899" />
      </head>
      <body className="bg-gray-50 relative" style={{ fontFamily: "var(--font-jakarta)" }}>
        <AuthProvider>
          <AppProvider>
            {/* Desktop header — hidden on mobile */}
            <DesktopHeader />
            <main className="pb-24 lg:pb-0 min-h-screen desktop-main">
              {children}
            </main>
            <BottomNav />
          </AppProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
