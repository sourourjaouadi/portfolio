import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { TooltipProvider } from "@/components/ui/tooltip";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sourour Jaouadi | Cybersecurity & AI Automation Engineer",
  description:
    "Portfolio of Sourour Jaouadi, an ICT engineering student building AI automation systems, ML pipelines, and cybersecurity tools.",
  metadataBase: new URL("https://your-domain.com"),
  openGraph: {
    title: "Sourour Jaouadi | Cybersecurity & AI Automation Engineer",
    description:
      "Security-first AI automation, ML pipelines, and production-grade tooling.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={cn("min-h-screen", inter.variable, manrope.variable)}>
      <body className="min-h-screen bg-background font-sans antialiased text-foreground">
        <ThemeProvider>
          <TooltipProvider>{children}</TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
