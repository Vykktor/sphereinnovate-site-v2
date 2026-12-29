"use client";

import { DemoPreview } from "@/components/demo-preview";
import { useState } from "react";
import { Monitor, Smartphone, Tablet } from "lucide-react";

const industries = ["Fintech", "Logistics", "B2B services", "Healthcare"];
const goals = ["Generate qualified leads", "Sell products online", "Book more appointments"];
const devices = [
  { name: "Desktop", Icon: Monitor },
  { name: "Tablet", Icon: Tablet },
  { name: "Phone", Icon: Smartphone },
];

const label = "mt-8 mb-3 text-xs font-bold tracking-widest text-muted-foreground uppercase";
const box = "w-full rounded-xl border bg-white p-4 text-sm font-semibold";

export function DemoLab() {
  const [industry, setIndustry] = useState(industries[0]);
  const [company, setCompany] = useState("");
  const [goal, setGoal] = useState(goals[0]);
  const [device, setDevice] = useState("Desktop");

  return (
    <section id="demo-lab" className="mx-auto max-w-7xl scroll-mt-24 px-6 py-24">
      <h2 className="text-4xl font-semibold tracking-tight">Explore your website idea.</h2>

      <div className="mt-8 grid gap-8 lg:grid-cols-[360px_1fr]">
        <div className="rounded-3xl bg-surface p-6">
          <p className={label}>1 · Choose an industry</p>
          <div className="grid grid-cols-2 gap-2">
            {industries.map((item) => (
              <button
                key={item}
                onClick={() => setIndustry(item)}
                className={`${box} ${industry === item ? "!bg-navy text-white" : ""}`}
              >
                {item}
              </button>
            ))}
          </div>

          <p className={label}>2 · Add your company</p>
          <input
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Your company"
            aria-label="Company name"
            className={box}
          />

          <p className={label}>3 · Select a goal</p>
          <select value={goal} onChange={(e) => setGoal(e.target.value)} aria-label="Goal" className={box}>
            {goals.map((item) => (
              <option key={item}>{item}</option>
            ))}
          </select>

          <p className={label}>4 · Preview a device</p>
          <div className="flex gap-2">
            {devices.map(({ name, Icon }) => (
              <button
                key={name}
                onClick={() => setDevice(name)}
                aria-label={name}
                className={`${box} flex justify-center ${device === name ? "!bg-primary text-white" : ""}`}
              >
                <Icon className="size-4" />
              </button>
            ))}
          </div>
        </div>

        <div className="flex min-h-96 items-center justify-center rounded-3xl bg-surface p-6">
            <DemoPreview industry={industry} company={company} goal={goal} device={device} />
        </div>
      </div>
    </section>
  );
}