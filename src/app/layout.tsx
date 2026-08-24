import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/context";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MobileNav } from "@/components/layout/MobileNav";
import { siteConfig } from "@/config/site";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.name} - Understand Your Health. Protect Your Future.`,
    template: `%s | ${siteConfig.name}`
  },
  description: siteConfig.description.en,
  keywords: ["Ethiopia health education", "Afaan Oromoo health", "Amharic medical hub", "Malaria Ethiopia", "Diabetes prevention", "Maternal care Ethiopia", "FAYYAA"],
  authors: [{ name: "FAYYAA HealthTech Team" }],
  metadataBase: new URL("https://fayyaa-health.et"),
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description.en,
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`${inter.className} flex flex-col min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 antialiased`}>
        <LanguageProvider>
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <MobileNav />
        </LanguageProvider>
      </body>
    </html>
  );
}
