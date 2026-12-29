import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const links = ["Services", "Demo Lab", "About", "Work", "Insights"];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-white">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-6">
        <Link href="/">
          <Image
            src="/brand/logo-on-light.png"
            alt="SphereInnovate"
            width={1200}
            height={304}
            loading="eager"
            className="h-10 w-auto"
          />
        </Link>

        <nav className="hidden gap-8 text-sm font-semibold text-muted-foreground lg:flex">
          {links.map((label) => (
            <a key={label} href={`#${label.toLowerCase().replace(" ", "-")}`}>
              {label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="flex items-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-bold text-primary-foreground"
        >
          Book a consultation <ArrowRight className="size-4" />
        </a>
      </div>
    </header>
  );
}