import { Code, Compass, Megaphone, Monitor, Palette } from "lucide-react";

const services = [
  { Icon: Monitor, title: "Web design & development", text: "Fast, clear websites that turn visitors into enquiries." },
  { Icon: Code, title: "Custom software & automation", text: "Web and mobile tools that remove manual work." },
  { Icon: Compass, title: "Growth strategy & consulting", text: "A focused technology roadmap tied to your goals." },
  { Icon: Palette, title: "Branding", text: "An identity that makes your business recognisable." },
  { Icon: Megaphone, title: "Digital marketing", text: "Campaigns and content that bring the right people to you." },
];

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
      <h2 className="text-4xl font-semibold tracking-tight">Digital capability that compounds.</h2>
      <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {services.map(({ Icon, title, text }) => (
          <article key={title} className="rounded-3xl border bg-surface p-8">
            <Icon className="size-6" />
            <h3 className="mt-10 text-xl font-semibold">{title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}