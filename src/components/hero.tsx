import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="bg-surface">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2">
        <div>
          <p className="flex items-center gap-2 text-xs font-bold tracking-widest text-muted-foreground uppercase">
            <span className="size-2 rounded-full bg-mint" />
            Digital transformation, designed for growth
          </p>

          <h1 className="mt-6 text-5xl font-semibold tracking-tight text-balance md:text-6xl">
            Build what moves your business <span className="text-muted-foreground">forward.</span></span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            SphereInnovate helps ambitious businesses turn strategy into high-performing
            websites, custom digital products and smarter growth systems.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#demo-lab" className="flex items-center gap-2 rounded-full bg-primary px-6 py-4 text-sm font-bold text-primary-foreground">
              Try the Demo Lab <ArrowRight className="size-4" />
            </a>
            <a href="#work" className="rounded-full border bg-white px-6 py-4 text-sm font-bold">
              Explore our work
            </a>
          </div>
        </div>

        <Image
          src="/brand/dots-mixed.png"
          alt=""
          width={1000}
          height={672}
          loading="eager"
          className="h-auto w-full"
        />
      </div>
    </section>
  );
}