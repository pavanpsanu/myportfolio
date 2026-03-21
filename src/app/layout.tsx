import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Background } from "@/components/ui/Background";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Pavan P Sanu | Cloud & DevOps Engineer",
  description: "Portfolio of Pavan P Sanu - Senior Cloud DevOps Engineer | Migration Automation Specialist | AI/LLM Integration Engineer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${inter.className} relative min-h-screen antialiased text-slate-200`}>
        <Background />
        <Navbar />
        <main className="relative z-10 flex flex-col min-h-screen pt-24">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
