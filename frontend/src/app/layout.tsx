import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";
import Navbar from "@/components/Navbar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "StartupDeals | Exclusive SaaS Benefits for Startups",
  description: "Get exclusive deals and partnerships on premium SaaS tools. Cloud credits, marketing tools, analytics platforms, and more for startup founders and indie hackers.",
  keywords: ["startup", "deals", "SaaS", "benefits", "cloud credits", "startup perks"],
  authors: [{ name: "StartupDeals" }],
  openGraph: {
    title: "StartupDeals | Exclusive SaaS Benefits for Startups",
    description: "Get exclusive deals and partnerships on premium SaaS tools.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} antialiased mesh-bg min-h-screen`}>
        <AuthProvider>
          <Navbar />
          <main className="pt-16 lg:pt-20">
            {children}
          </main>
        </AuthProvider>
      </body>
    </html>
  );
}
