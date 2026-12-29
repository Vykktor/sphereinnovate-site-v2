const concepts = [
  { tag: "Fintech", title: "A clearer path from interest to account activation", colour: "bg-cyan/25" },
  { tag: "Logistics", title: "One operational view for a distributed team", colour: "bg-mint/25" },
  { tag: "B2B services", title: "Expertise translated into qualified conversations", colour: "bg-navy/15" },
];

const values = [
  ["Clarity", "Straight answers and visible decisions."],
  ["Ownership", "Senior attention from brief to launch."],
  ["Momentum", "Focused phases that keep work moving."],
];

export function Work() {
  return (
    <section id="work" className="scroll-mt-24 bg-surface py-24">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-4xl font-semibold tracking-tight">Ideas made tangible.</h2>
        <p className="mt-4 max-w-xl text-muted-foreground">
          Concept work showing how we approach different industries. Client results will be added as projects launch.
        </p>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {concepts.map((c) => (
            <article key={c.tag} className="overflow-hidden rounded-3xl bg-white">
              <div className={`h-48 ${c.colour}`} />
              <div className="p-8">
                <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase">{c.tag} · Concept</p>
                <h3 className="mt-3 text-xl font-semibold">{c.title}</h3>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-white p-10">
          <h3 className="text-3xl font-semibold">We’ll publish proof, not placeholders.</h3>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {values.map(([name, text]) => (
              <div key={name} className="rounded-2xl bg-surface p-5">
                <p className="font-semibold">{name}</p>
                <p className="mt-2 text-sm text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}