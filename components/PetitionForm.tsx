"use client";

import { useState } from "react";

type Stage = "idle" | "submitting" | "done";

const input: React.CSSProperties = {
  width: "100%",
  padding: "0.65rem 0.875rem",
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "2px",
  color: "#f0efe8",
  fontFamily: "var(--font-body)",
  fontSize: "0.9rem",
  outline: "none",
  boxSizing: "border-box",
};

export default function PetitionForm() {
  const [stage, setStage] = useState<Stage>("idle");
  const [name, setName]   = useState("");
  const [email, setEmail] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setStage("submitting");
    await new Promise(r => setTimeout(r, 1000));
    setStage("done");
  }

  if (stage === "done") {
    return (
      <div style={{ padding: "1.25rem", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "2px" }}>
        <p style={{ color: "#4ade80", fontFamily: "var(--font-body)", fontWeight: 600, marginBottom: "0.35rem" }}>
          ✓ Petition signed
        </p>
        <p style={{ color: "rgba(240,239,232,0.4)", fontFamily: "var(--font-body)", fontSize: "0.8rem" }}>
          Thank you, {name}. The data centers will be built.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
      <input
        style={input}
        placeholder="Your name"
        value={name}
        onChange={e => setName(e.target.value)}
        required
        disabled={stage === "submitting"}
      />
      <input
        style={input}
        type="email"
        placeholder="your@email.com"
        value={email}
        onChange={e => setEmail(e.target.value)}
        required
        disabled={stage === "submitting"}
      />
      <button
        type="submit"
        disabled={stage === "submitting"}
        style={{
          padding: "0.65rem 1.5rem",
          background: "rgba(255,255,255,0.08)",
          border: "1px solid rgba(255,255,255,0.15)",
          borderRadius: "2px",
          color: "#f0efe8",
          fontFamily: "var(--font-body)",
          fontWeight: 600,
          fontSize: "0.9rem",
          cursor: stage === "submitting" ? "wait" : "pointer",
          opacity: stage === "submitting" ? 0.6 : 1,
          transition: "opacity 0.15s",
          textAlign: "left",
        }}
      >
        {stage === "submitting" ? "Signing…" : "Sign the Petition →"}
      </button>
    </form>
  );
}
