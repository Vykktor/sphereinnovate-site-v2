const headlines: Record<string, string> = {
  Fintech: "Move money with more confidence.",
  Logistics: "Every delivery, clearly in view.",
  "B2B services": "Turn expertise into new business.",
  Healthcare: "Care that is easier to reach.",
};

const widths: Record<string, string> = {
  Desktop: "max-w-3xl",
  Tablet: "max-w-lg",
  Phone: "max-w-xs",
};

type Props = { industry: string; company: string; goal: string; device: string };

export function DemoPreview({ industry, company, goal, device }: Props) {
  return (
    <div className={`w-full overflow-hidden rounded-3xl border-8 border-primary bg-primary text-left text-white transition-all duration-500 ${widths[device]}`}>
      <div className="bg-white p-4 text-sm font-bold text-primary">
        {company || "Your company"}
      </div>
      <div className="bg-navy px-6 py-16">
        <p className="text-xs font-bold tracking-widest text-cyan uppercase">{industry} · Concept preview</p>
        <p className="mt-4 text-3xl font-semibold tracking-tight">{headlines[industry]}</p>
        <span className="mt-8 inline-block rounded-full bg-cyan px-5 py-3 text-xs font-bold text-primary">
          {goal}
        </span>
      </div>
    </div>
  );
}