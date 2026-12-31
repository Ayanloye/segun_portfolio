"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy email address");

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Copied");
    } catch {
      setLabel(email);
    }
    setTimeout(() => setLabel("Copy email address"), 4000);
  }

  return (
    <button type="button" className="button button-quiet" onClick={copy}>
      {label === "Copied" ? <Check size={17} /> : <Copy size={17} />}
      <span aria-live="polite">{label}</span>
    </button>
  );
}
