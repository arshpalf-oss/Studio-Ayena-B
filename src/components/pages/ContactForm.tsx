"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowRight, Check } from "../Icons";

const topics = ["A specific piece", "A bespoke commission", "Private viewing", "Trade & interiors", "Aftercare"];

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [topic, setTopic] = useState(topics[0]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || message.trim().length < 10) {
      setError("Please add your name, a valid email and a short note.");
      return;
    }
    setError("");
    setSent(true);
  };

  if (sent) {
    return (
      <div className="flex flex-col items-start border border-ink/10 bg-parchment/40 p-8">
        <span className="grid size-12 place-items-center rounded-full border border-gold/40 text-gold">
          <Check className="size-5" />
        </span>
        <p className="mt-5 font-display text-[28px] leading-tight">Thank you, {name.split(" ")[0]}.</p>
        <p className="mt-2 max-w-[380px] text-[12.5px] leading-6 text-ink/60">
          Your enquiry is with the curator. You will hear from us within four
          hours — sooner if the atelier is quiet, which it rarely is.
        </p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setName("");
            setEmail("");
            setMessage("");
          }}
          className="mt-6 text-[10px] tracking-[0.16em] uppercase underline underline-offset-4"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="max-w-[560px]">
      <p className="eyebrow text-ink/40">Your enquiry</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {topics.map((entry) => (
          <button
            key={entry}
            type="button"
            onClick={() => setTopic(entry)}
            className={cn(
              "border px-3 py-1.5 text-[9px] tracking-[0.14em] uppercase transition-colors",
              topic === entry
                ? "border-ink bg-ink text-ivory"
                : "border-ink/15 text-ink/55 hover:border-ink/40",
            )}
          >
            {entry}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label>
          <span className="label">Name</span>
          <input
            className="field"
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
            aria-label="Your name"
          />
        </label>
        <label>
          <span className="label">Email</span>
          <input
            className="field"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            autoComplete="email"
            aria-label="Your email"
          />
        </label>
      </div>

      <label className="mt-5 block">
        <span className="label">The room, the wall, the idea</span>
        <textarea
          className="field resize-none"
          rows={5}
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="Dimensions, ceiling height, the piece you have been looking at…"
          aria-label="Message"
        />
      </label>

      {error && <p className="mt-2 text-[10px] text-clay">{error}</p>}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn group">
          Send to the curator
          <ArrowRight className="size-3.5 transition-transform duration-500 group-hover:translate-x-1" />
        </button>
        <p className="max-w-[220px] text-[9px] leading-4 text-ink/40">
          We reply personally. No mailing list is added without your consent.
        </p>
      </div>
    </form>
  );
}
