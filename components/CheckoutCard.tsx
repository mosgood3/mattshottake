"use client";

import { useState } from "react";

function fmt4(v: string) {
  return v.replace(/\D/g, "").slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
}
function fmtExp(v: string) {
  const d = v.replace(/\D/g, "").slice(0, 4);
  return d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d;
}

const PRESETS = [5, 10, 25, 50];

const field: React.CSSProperties = {
  width: "100%",
  padding: "0.7rem 0.9rem",
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: "6px",
  color: "#f0efe8",
  fontFamily: "var(--font-body)",
  fontSize: "0.9rem",
  outline: "none",
  boxSizing: "border-box",
};

const lbl: React.CSSProperties = {
  display: "block",
  fontSize: "0.7rem",
  fontWeight: 600,
  letterSpacing: "0.06em",
  textTransform: "uppercase",
  color: "rgba(240,239,232,0.4)",
  fontFamily: "var(--font-body)",
  marginBottom: "0.3rem",
};

export default function CheckoutCard() {
  const [preset, setPreset]   = useState<number | null>(5);
  const [custom, setCustom]   = useState("");
  const [fields, setFields]   = useState({ name: "", number: "", expiry: "", cvc: "" });
  const [paying, setPaying]   = useState(false);
  const [paid, setPaid]       = useState(false);

  const amount = preset ?? (parseFloat(custom) || 0);
  const displayAmt = amount > 0 ? `$${Number.isInteger(amount) ? amount : amount.toFixed(2)}` : "$—";

  function set(k: keyof typeof fields, v: string) {
    setFields(f => ({ ...f, [k]: v }));
  }

  function handleCustomChange(v: string) {
    // allow digits and one decimal point
    const clean = v.replace(/[^\d.]/g, "").replace(/^(\d*\.?\d{0,2}).*/, "$1");
    setCustom(clean);
    setPreset(null);
  }

  async function pay(e: React.FormEvent) {
    e.preventDefault();
    if (amount <= 0) return;
    setPaying(true);
    await new Promise(r => setTimeout(r, 1800));
    setPaid(true);
    setPaying(false);
  }

  return (
    <div
      style={{
        height: "100%",
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: "10px",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      {/* Product header */}
      <div
        style={{
          padding: "1.5rem 2rem 1.25rem",
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "1rem",
        }}
      >
        <div>
          <span
            style={{
              display: "block",
              fontSize: "0.62rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: "#ff3d2e",
              fontFamily: "var(--font-body)",
              fontWeight: 600,
              marginBottom: "0.4rem",
            }}
          >
            One-time contribution
          </span>
          <p
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.1rem, 2vw, 1.4rem)",
              color: "#f0efe8",
              fontWeight: 400,
              lineHeight: 1.1,
            }}
          >
            Blue Back Square<br />Data Center Initiative
          </p>
        </div>

        {/* Live amount display */}
        <div style={{ textAlign: "right", flexShrink: 0 }}>
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(2rem, 4vw, 2.8rem)",
              lineHeight: 1,
              color: amount > 0 ? "#f0efe8" : "rgba(240,239,232,0.2)",
              letterSpacing: "-0.03em",
              transition: "color 0.15s",
            }}
          >
            {displayAmt}
          </span>
          <span style={{ display: "block", fontSize: "0.7rem", color: "rgba(240,239,232,0.3)", fontFamily: "var(--font-body)", marginTop: "0.15rem" }}>
            USD
          </span>
        </div>
      </div>

      {/* Form */}
      <div style={{ padding: "1.25rem 2rem 1.5rem", flex: 1, display: "flex", flexDirection: "column" }}>
        {paid ? (
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: "0.5rem",
              textAlign: "center",
            }}
          >
            <span style={{ fontSize: "2.5rem" }}>✓</span>
            <p style={{ color: "#4ade80", fontFamily: "var(--font-body)", fontWeight: 700, fontSize: "1.1rem" }}>
              Payment succeeded
            </p>
            <p style={{ color: "rgba(240,239,232,0.4)", fontFamily: "var(--font-body)", fontSize: "0.85rem" }}>
              {displayAmt} · Your server rack name is incoming.*
            </p>
          </div>
        ) : (
          <form onSubmit={pay} style={{ display: "flex", flexDirection: "column", gap: "0.85rem", flex: 1 }}>

            {/* Amount picker */}
            <div>
              <label style={lbl}>Amount</label>
              <div style={{ display: "flex", gap: "0.5rem" }}>
                {PRESETS.map(p => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => { setPreset(p); setCustom(""); }}
                    style={{
                      flex: 1,
                      padding: "0.55rem 0",
                      background: preset === p ? "#ff3d2e" : "rgba(255,255,255,0.05)",
                      border: `1px solid ${preset === p ? "#ff3d2e" : "rgba(255,255,255,0.1)"}`,
                      borderRadius: "6px",
                      color: preset === p ? "#fff" : "rgba(240,239,232,0.7)",
                      fontFamily: "var(--font-body)",
                      fontWeight: 600,
                      fontSize: "0.9rem",
                      cursor: "pointer",
                      transition: "all 0.12s",
                    }}
                  >
                    ${p}
                  </button>
                ))}
                {/* Custom input */}
                <div style={{ flex: 1, position: "relative" }}>
                  <span
                    style={{
                      position: "absolute",
                      left: "0.75rem",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "rgba(240,239,232,0.4)",
                      fontFamily: "var(--font-body)",
                      fontSize: "0.9rem",
                      pointerEvents: "none",
                    }}
                  >
                    $
                  </span>
                  <input
                    type="text"
                    inputMode="decimal"
                    placeholder="Other"
                    value={custom}
                    onChange={e => handleCustomChange(e.target.value)}
                    onFocus={() => setPreset(null)}
                    disabled={paying}
                    style={{
                      ...field,
                      paddingLeft: "1.5rem",
                      border: `1px solid ${preset === null && custom ? "#ff3d2e" : "rgba(255,255,255,0.1)"}`,
                    }}
                  />
                </div>
              </div>
            </div>

            <div>
              <label style={lbl}>Cardholder name</label>
              <input style={field} placeholder="Jane Smith"
                value={fields.name} onChange={e => set("name", e.target.value)}
                required disabled={paying} />
            </div>
            <div>
              <label style={lbl}>Card number</label>
              <input style={field} placeholder="1234 5678 9012 3456"
                value={fields.number} onChange={e => set("number", fmt4(e.target.value))}
                inputMode="numeric" required disabled={paying} />
            </div>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <div style={{ flex: 1 }}>
                <label style={lbl}>Expiry</label>
                <input style={field} placeholder="MM / YY"
                  value={fields.expiry} onChange={e => set("expiry", fmtExp(e.target.value))}
                  inputMode="numeric" required disabled={paying} />
              </div>
              <div style={{ flex: 1 }}>
                <label style={lbl}>CVC</label>
                <input style={field} placeholder="···"
                  value={fields.cvc} onChange={e => set("cvc", e.target.value.replace(/\D/g, "").slice(0, 4))}
                  inputMode="numeric" required disabled={paying} />
              </div>
            </div>

            <button
              type="submit"
              disabled={paying || amount <= 0}
              style={{
                marginTop: "auto",
                padding: "0.9rem",
                background: paying || amount <= 0 ? "rgba(255,255,255,0.08)" : "#ff3d2e",
                color: paying || amount <= 0 ? "rgba(240,239,232,0.3)" : "#fff",
                border: "none",
                borderRadius: "6px",
                fontFamily: "var(--font-body)",
                fontWeight: 700,
                fontSize: "1rem",
                cursor: paying ? "wait" : amount <= 0 ? "default" : "pointer",
                letterSpacing: "0.01em",
                transition: "all 0.15s",
              }}
              onMouseEnter={e => { if (!paying && amount > 0) e.currentTarget.style.transform = "translateY(-1px)"; }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; }}
            >
              {paying ? "Processing…" : `Pay ${displayAmt}`}
            </button>

            <p style={{ textAlign: "center", fontSize: "0.65rem", color: "rgba(240,239,232,0.25)", fontFamily: "var(--font-body)" }}>
              🔒 Secure · Encrypted · Completely real
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
