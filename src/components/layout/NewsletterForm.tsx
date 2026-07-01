"use client";

import { useState, type FormEvent } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <p className="text-sm text-gold">Thank you — welcome to the ritual.</p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Your email"
        className="w-full min-w-0 rounded-full border border-cream/15 bg-transparent px-4 py-2.5 text-sm text-cream placeholder:text-cream/35 focus:border-gold focus:outline-none"
      />
      <button
        type="submit"
        className="shrink-0 rounded-full bg-gold px-4 py-2.5 text-sm font-medium text-bg transition-transform hover:scale-105"
      >
        Join
      </button>
    </form>
  );
}
