import Slide from "@/components/Slide";

export default function Presentation() {
  return (
    <main>
      {/* ─── 01 · TITLE ───────────────────────────────────────────── */}
      <Slide number={1} variant="title" title="AI Is Not Bad." label="A Hot Take">
        <p
          className="text-xl max-w-lg"
          style={{ color: "rgba(240,239,232,0.5)", fontFamily: "var(--font-body)" }}
        >
          A comprehensive, peer-reviewed,{" "}
          <em style={{ fontFamily: "var(--font-display)", color: "#ff3d2e", fontStyle: "italic" }}>
            data-driven
          </em>{" "}
          analysis.
        </p>
        <p
          className="mt-6 text-sm"
          style={{ color: "rgba(240,239,232,0.25)", fontFamily: "var(--font-body)" }}
        >
          Presented by: Matthew Gregory Osgood &nbsp;·&nbsp; 12/17/2026
        </p>
      </Slide>

      {/* ─── 02 · AGENDA ──────────────────────────────────────────── */}
      <Slide number={2} label="Agenda" title="Today's Agenda">
        <ul className="max-w-xl">
          <li className="bullet">The Problem Statement</li>
          <li className="bullet">Historical Context</li>
          <li className="bullet">Key Arguments (3)</li>
          <li className="bullet">Addressing Common Concerns</li>
          <li className="bullet">Data &amp; Evidence</li>
          <li className="bullet">Conclusion</li>
          <li className="bullet">Q&amp;A</li>
        </ul>
        <p className="source">Note: slides subject to change. Please do not print.</p>
      </Slide>

      {/* ─── 03 · SECTION: THE PROBLEM ────────────────────────────── */}
      <Slide number={3} variant="section" label="Section One" title="The Problem">
        People keep saying AI is bad.
      </Slide>

      {/* ─── 04 · WHY PEOPLE THINK AI IS BAD ─────────────────────── */}
      <Slide number={4} label="The Problem" title="Why Do People Think AI Is Bad?">
        <ul className="max-w-xl mb-10">
          <li className="bullet">[CONCERN #1 — e.g. &quot;AI will take our jobs&quot;]</li>
          <li className="bullet">[CONCERN #2]</li>
          <li className="bullet">[CONCERN #3]</li>
        </ul>

        <div className="pull-quote max-w-xl">
          <p
            className="text-2xl leading-snug"
            style={{ fontFamily: "var(--font-display)", color: "#f0efe8" }}
          >
            &ldquo;[Pull quote from someone being dramatic about AI.]&rdquo;
          </p>
          <p className="mt-3 text-sm" style={{ color: "#666660", fontFamily: "var(--font-body)" }}>
            — [Source], [Date]
          </p>
        </div>
      </Slide>

      {/* ─── 05 · SECTION: HISTORICAL CONTEXT ────────────────────── */}
      <Slide number={5} variant="section" label="Section Two" title="Historical Context">
        This has happened before.
      </Slide>

      {/* ─── 06 · EVERY TECH WAS "BAD" ────────────────────────────── */}
      <Slide number={6} label="Historical Context" title="Every Technology Was Supposedly Bad">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-3xl">
          {[
            { tech: "[Technology #1]", year: "[Year]", fear: "[What people feared]", outcome: "[What actually happened]" },
            { tech: "[Technology #2]", year: "[Year]", fear: "[What people feared]", outcome: "[What actually happened]" },
            { tech: "[Technology #3]", year: "[Year]", fear: "[What people feared]", outcome: "[What actually happened]" },
            { tech: "AI", year: "Now", fear: "[Current fear]", outcome: "???" },
          ].map((row, i) => (
            <div
              key={i}
              className="p-5 rounded-sm"
              style={{ background: "#242320", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              <div
                className="text-sm font-medium mb-2"
                style={{ fontFamily: "var(--font-display)", color: "#f0efe8" }}
              >
                {row.tech}{" "}
                <span style={{ color: "#666660", fontWeight: 400, fontSize: "0.75rem" }}>
                  ({row.year})
                </span>
              </div>
              <div
                className="text-xs mb-1"
                style={{ color: "#ff3d2e", fontFamily: "var(--font-body)" }}
              >
                Fear: {row.fear}
              </div>
              <div
                className="text-xs"
                style={{ color: "#888882", fontFamily: "var(--font-body)" }}
              >
                Reality: {row.outcome}
              </div>
            </div>
          ))}
        </div>
        <p className="source">Source: History. The whole thing.</p>
      </Slide>

      {/* ─── 07 · SECTION: THE ARGUMENTS ─────────────────────────── */}
      <Slide number={7} variant="section" label="Section Three" title="The Arguments">
        Three of them. Very compelling.
      </Slide>

      {/* ─── 08 · ARGUMENT 1 ──────────────────────────────────────── */}
      <Slide number={8} label="Argument 1" title="[Your First Argument Here]">
        <ul className="max-w-xl">
          <li className="bullet">[Main point]</li>
          <li className="bullet">
            [Supporting point]
            <ul className="mt-2">
              <li className="subbullet">[Sub-point if needed]</li>
            </ul>
          </li>
          <li className="bullet">[Clincher]</li>
        </ul>
        <p className="source">Source: [Where you got this]</p>
      </Slide>

      {/* ─── 09 · ARGUMENT 2 ──────────────────────────────────────── */}
      <Slide number={9} label="Argument 2" title="[Your Second Argument Here]">
        <ul className="max-w-xl">
          <li className="bullet">[Main point]</li>
          <li className="bullet">
            [Supporting point]
            <ul className="mt-2">
              <li className="subbullet">[Sub-point if needed]</li>
            </ul>
          </li>
          <li className="bullet">[Clincher]</li>
        </ul>
        <div className="placeholder-box mt-8 max-w-xl" style={{ height: 200 }}>
          [ CHART / IMAGE OPTIONAL ]
        </div>
        <p className="source">Source: [Where you got this]</p>
      </Slide>

      {/* ─── 10 · ARGUMENT 3 ──────────────────────────────────────── */}
      <Slide number={10} label="Argument 3" title="[Your Third Argument Here]">
        <ul className="max-w-xl">
          <li className="bullet">[Main point]</li>
          <li className="bullet">
            [Supporting point]
            <ul className="mt-2">
              <li className="subbullet">[Sub-point if needed]</li>
            </ul>
          </li>
          <li className="bullet">[Clincher]</li>
        </ul>
        <p className="source">Source: [Where you got this]</p>
      </Slide>

      {/* ─── 11 · SECTION: ADDRESSING CONCERNS ───────────────────── */}
      <Slide number={11} variant="section" label="Section Four" title="Addressing Concerns">
        Valid points. Addressed below.
      </Slide>

      {/* ─── 12 · REBUTTALS ───────────────────────────────────────── */}
      <Slide number={12} label="Rebuttals" title="Common Objections &amp; Responses">
        <div className="max-w-3xl">
          {[
            ["[Concern 1]", "[Response 1]"],
            ["[Concern 2]", "[Response 2]"],
            ["[Concern 3]", "[Response 3]"],
            ["[Concern 4]", "[Response 4]"],
          ].map(([concern, response], i) => (
            <div
              key={i}
              className="flex gap-8 py-5"
              style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
            >
              <div className="flex-1 min-w-0">
                <span
                  className="block text-[10px] font-semibold tracking-[0.3em] uppercase mb-2"
                  style={{ color: "#ff3d2e", fontFamily: "var(--font-body)" }}
                >
                  Concern
                </span>
                <p style={{ fontFamily: "var(--font-display)", color: "#f0efe8", fontSize: "1.05rem" }}>
                  {concern}
                </p>
              </div>
              <div className="flex-1 min-w-0">
                <span
                  className="block text-[10px] font-semibold tracking-[0.3em] uppercase mb-2"
                  style={{ color: "#888882", fontFamily: "var(--font-body)" }}
                >
                  Response
                </span>
                <p style={{ fontFamily: "var(--font-body)", color: "#aaa", fontSize: "1rem" }}>
                  {response}
                </p>
              </div>
            </div>
          ))}
        </div>
        <p className="source">Note: some concerns may be valid. Those are not covered today.</p>
      </Slide>

      {/* ─── 13 · DATA ────────────────────────────────────────────── */}
      <Slide number={13} label="Evidence" title="The Data">
        <div className="placeholder-box max-w-2xl" style={{ height: 300 }}>
          [ CHART / GRAPH / IMAGE GOES HERE ]
        </div>
        <p className="source mt-3">[Chart title] · Source: [Source]</p>
      </Slide>

      {/* ─── 14 · SECTION: CONCLUSION ─────────────────────────────── */}
      <Slide number={14} variant="section" label="Section Five" title="Conclusion">
        AI is not bad.
      </Slide>

      {/* ─── 15 · KEY TAKEAWAYS ───────────────────────────────────── */}
      <Slide number={15} label="Conclusion" title="Key Takeaways">
        <ul className="max-w-xl mb-10">
          <li className="bullet">[Takeaway 1 — restate your strongest argument]</li>
          <li className="bullet">[Takeaway 2]</li>
          <li className="bullet">[Takeaway 3]</li>
          <li className="bullet">AI is not bad.</li>
        </ul>

        <div className="pull-quote max-w-xl">
          <p
            className="text-2xl leading-snug"
            style={{ fontFamily: "var(--font-display)", color: "#f0efe8" }}
          >
            &ldquo;[Closing quote or call to action.]&rdquo;
          </p>
          <p className="mt-3 text-sm" style={{ color: "#666660", fontFamily: "var(--font-body)" }}>
            — [Attribution]
          </p>
        </div>
      </Slide>

      {/* ─── 16 · Q&A ─────────────────────────────────────────────── */}
      <Slide number={16} variant="qa" title="Questions?" label="Thank you">
        <p
          className="text-xl max-w-lg"
          style={{ color: "#888882", fontFamily: "var(--font-body)" }}
        >
          Thank you for coming to this presentation.
        </p>
        <p
          className="mt-5 text-sm"
          style={{ color: "#aaa", fontFamily: "var(--font-body)" }}
        >
          Follow-up questions:{" "}
          <span style={{ color: "#ff3d2e" }}>[your email]</span>
        </p>
        <p
          className="mt-10 text-xs max-w-md"
          style={{ color: "rgba(0,0,0,0.3)", fontFamily: "var(--font-body)" }}
        >
          Disclaimer: views expressed are the presenter&apos;s own. AI was used in
          the making of this presentation. That&apos;s kind of the point.
        </p>
      </Slide>
    </main>
  );
}
