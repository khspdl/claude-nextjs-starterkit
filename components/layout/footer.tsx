import Link from "next/link";
import { Separator } from "@/components/ui/separator";
import { siteConfig } from "@/config/site";
import { Code2, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <Code2 className="h-4 w-4 text-primary" />
            <span className="text-sm">{siteConfig.name}</span>
          </Link>
          <nav className="flex items-center gap-4 text-sm text-muted-foreground">
            <Link href={siteConfig.links.github} target="_blank" className="hover:text-foreground transition-colors">GitHub</Link>
            <Link href="https://nextjs.org" target="_blank" className="hover:text-foreground transition-colors">Next.js</Link>
            <Link href="https://ui.shadcn.com" target="_blank" className="hover:text-foreground transition-colors">shadcn/ui</Link>
          </nav>
        </div>
        <Separator className="my-6" />
        <p className="text-center text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} {siteConfig.name}. Made with{" "}
          <Heart className="inline-block h-3 w-3 text-red-500" /> using Next.js & shadcn/ui
        </p>
      </div>
    </footer>
  );
}
