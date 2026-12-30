import { DemoLab } from "@/components/demo-lab";
import { Services } from "@/components/services";
import { Work } from "@/components/work";
import { Hero } from "@/components/hero";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <DemoLab />
        <Services />
        <Work />
      </main>
    </>
  );
}