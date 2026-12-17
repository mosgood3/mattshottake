"use client";

import { useState } from "react";
import PetitionForm from "./PetitionForm";

export default function PetitionTrigger() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        style={{
          alignSelf: "flex-start",
          padding: "0.7rem 1.6rem",
          background: "transparent",
          border: "1px solid rgba(255,255,255,0.18)",
          borderRadius: "2px",
          color: "#f0efe8",
          fontFamily: "var(--font-body)",
          fontWeight: 600,
          fontSize: "0.9rem",
          cursor: "pointer",
          letterSpacing: "0.01em",
          transition: "border-color 0.15s",
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.4)"; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.18)"; }}
      >
        Sign the Petition →
      </button>

      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.72)",
            backdropFilter: "blur(6px)",
            zIndex: 200,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: "#1c1b18",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: "10px",
              padding: "2rem 2rem 1.75rem",
              width: "min(440px, 90vw)",
              position: "relative",
              boxShadow: "0 24px 64px rgba(0,0,0,0.5)",
            }}
          >
            <button
              onClick={() => setOpen(false)}
              style={{
                position: "absolute",
                top: "1rem",
                right: "1rem",
                background: "none",
                border: "none",
                color: "#555550",
                fontSize: "1.4rem",
                cursor: "pointer",
                lineHeight: 1,
                padding: "0.2rem 0.4rem",
              }}
            >
              ×
            </button>
            <p
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.4rem",
                color: "#f0efe8",
                marginBottom: "0.35rem",
                fontWeight: 400,
              }}
            >
              We, the people, demand more data centers.
            </p>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "0.8rem",
                color: "rgba(240,239,232,0.35)",
                marginBottom: "1.5rem",
                lineHeight: 1.6,
              }}
            >
              Specifically at Blue Back Square. Specifically starting now.
            </p>
            <PetitionForm />
          </div>
        </div>
      )}
    </>
  );
}
