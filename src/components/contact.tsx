"use client";

import { FormEvent, useState } from "react";

const field = "w-full rounded-xl border p-4 text-sm";

export function Contact() {
  const [status, setStatus] = useState("");

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", "PASTE-YOUR-KEY-HERE");
    data.append("subject", "New project enquiry");
    setStatus("Sending...");

    try {
      const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const result = await response.json();
      if (!result.success) throw new Error();
      setStatus("Thank you. Your message has been sent.");
      form.reset();
    } catch {
      setStatus("Sorry, that didn't send. Please try again.");
    }
  }

  return (
    <>
      <section id="contact" className="scroll-mt-24 bg-navy py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
          <h2 className="text-5xl font-semibold tracking-tight text-white">Let’s make your next move visible.</h2>
          <form onSubmit={send} className="space-y-4 rounded-3xl bg-white p-8">
            <input name="name" required placeholder="Your name" aria-label="Your name" className={field} />
            <input name="email" type="email" required placeholder="Your email" aria-label="Your email" className={field} />
            <textarea name="message" required rows={4} placeholder="What should change?" aria-label="Message" className={field} />
            <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} />
            <button disabled={status === "Sending..."} className="rounded-full bg-primary px-6 py-4 text-sm font-bold text-white">
              Send message
            </button>
            <p role="status" className="text-sm">{status}</p>
          </form>
        </div>
      </section>
      <footer className="bg-primary px-6 py-10 text-center text-sm text-white">
        © {new Date().getFullYear()} SphereInnovate · Lagos · Global · Innovate. Transform. Thrive.
      </footer>
    </>
  );
}