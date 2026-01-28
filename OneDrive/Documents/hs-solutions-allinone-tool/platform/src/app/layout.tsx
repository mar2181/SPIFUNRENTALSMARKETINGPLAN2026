import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { AppSidebar } from "@/components/app-sidebar";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HS Solutions | All-In-One",
  description: "Advanced marketing and automation platform.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-body antialiased",
          outfit.variable,
          inter.variable
        )}
      >
        <div className="flex min-h-screen">
          <AppSidebar />
          <main className="flex-1 overflow-auto relative flex flex-col">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
