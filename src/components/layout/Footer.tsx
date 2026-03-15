import { Heart, Sparkles } from "lucide-react";
import { siteConfig } from "@/data/portfolio";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border/60 bg-background/70 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-muted-foreground sm:flex-row">
        <p>
          © {year} {siteConfig.name}. Built with Next.js, TypeScript, and Tailwind.
        </p>
        <p className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="flex items-center gap-1">
            Crafted with <Heart className="h-4 w-4 text-rose-500" /> in Tunisia.
          </span>
        </p>
      </div>
    </footer>
  );
}
