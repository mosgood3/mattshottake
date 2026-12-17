import Image from "next/image";
import Slide from "@/components/Slide";
import HoseSegment from "@/components/HoseSegment";
import CheckoutCard from "@/components/CheckoutCard";
import PetitionTrigger from "@/components/PetitionTrigger";
import BouncingAvatars from "@/components/BouncingAvatars";

const h2Style: React.CSSProperties = {
  fontFamily: "var(--font-display)",
  fontSize: "clamp(1.8rem, 3.8vw, 4rem)",
  lineHeight: 1.05,
  letterSpacing: "-0.025em",
  color: "#f0efe8",
  fontWeight: 400,
  marginBottom: "1.25rem",
};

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
      <Slide
        number={2}
        label="Agenda"
        rightSlot={
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "relative", width: "75%", height: "65%", borderRadius: "8px", overflow: "hidden" }}>
              <Image
                src="/handhsake.jpg"
                alt="Handshake"
                fill
                sizes="40vw"
                quality={90}
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        }
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h2 className="fade-up" style={h2Style}>The Problem Statement</h2>
          <ul className="mb-10">
            <li className="bullet">AI is taking our jobs</li>
            <li className="bullet">AI is spreading misinformation</li>
            <li className="bullet">AI is consuming too much water</li>
          </ul>
          <div
            className="pl-5"
            style={{ borderLeft: "2px solid rgba(255,255,255,0.08)" }}
          >
            <p
              className="text-sm uppercase tracking-widest font-semibold mb-3"
              style={{ color: "#ff3d2e", fontFamily: "var(--font-body)" }}
            >
              Then
            </p>
            <ul>
              <li className="bullet">Our plan: help build AI</li>
              <li className="bullet">How you can help</li>
            </ul>
          </div>
        </div>
      </Slide>

      {/* ─── 03 · SECTION: THE PROBLEM ────────────────────────────── */}
      <Slide number={3} variant="section" label="Section One" title="The Problem">
        People keep saying AI is bad.
      </Slide>

      {/* ─── 04 · CONCERN 1: JOBS ─────────────────────────────────── */}
      <Slide
        number={4}
        label="Concern #1"
        rightSlot={
          <div style={{ position: "relative", height: "100%", borderRadius: "8px", overflow: "hidden", background: "#fff", display: "flex", alignItems: "center", justifyContent: "center", padding: "1rem" }}>
            <Image
              src="/jobschart.png"
              alt="Theoretical AI capability vs observed usage by occupational category"
              fill
              sizes="55vw"
              quality={90}
              style={{ objectFit: "contain", padding: "1rem" }}
            />
          </div>
        }
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h2 className="fade-up" style={h2Style}>AI Is Taking Our Jobs</h2>
          <ul>
            <li className="bullet">McKinsey estimates up to 30% of hours worked could be automated by 2030</li>
            <li className="bullet">White-collar work is now on the table: lawyers, analysts, writers</li>
            <li className="bullet">Entry-level roles are disappearing before people can even get started</li>
          </ul>
        </div>
      </Slide>

      {/* ─── 05 · MORE TIME FOR SCROLLING ─────────────────────────── */}
      <Slide
        number={5}
        label="Actually Though"
        rightSlot={
          <div style={{ display: "flex", gap: "1rem", height: "100%" }}>
            {/* Before — X */}
            <div style={{ flex: 1, position: "relative", borderRadius: "4px", overflow: "hidden" }}>
              <Image
                src="/before.jpeg"
                alt="Before AI"
                fill
                sizes="27vw"
                quality={90}
                style={{ objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(255,61,46,0.45)",
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  padding: "1rem",
                }}
              >
                <span style={{ fontSize: "2rem", lineHeight: 1, color: "#fff", fontWeight: 700, fontFamily: "var(--font-body)", letterSpacing: "0.05em", textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}>2023</span>
                <span style={{ fontSize: "2.5rem", lineHeight: 1, color: "#fff", fontWeight: 900, textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}>✕</span>
              </div>
            </div>
            {/* After — check */}
            <div style={{ flex: 1, position: "relative", borderRadius: "4px", overflow: "hidden" }}>
              <Image
                src="/after.jpeg"
                alt="After AI"
                fill
                sizes="27vw"
                quality={90}
                style={{ objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(74,222,128,0.35)",
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  padding: "1rem",
                }}
              >
                <span style={{ fontSize: "2rem", lineHeight: 1, color: "#fff", fontWeight: 700, fontFamily: "var(--font-body)", letterSpacing: "0.05em", textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}>2026</span>
                <span style={{ fontSize: "2.5rem", lineHeight: 1, color: "#fff", fontWeight: 900, textShadow: "0 2px 12px rgba(0,0,0,0.5)" }}>✓</span>
              </div>
            </div>
          </div>
        }
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h2 className="fade-up" style={h2Style}>More Time for Scrolling</h2>
          <ul>
            <li className="bullet">An 8-hour workday can be condensed to about 2 hours with AI</li>
            <li className="bullet">The other 6 hours are yours</li>
            <li className="bullet">More time to scroll reels or do recreational drugs with your friends</li>
            <li className="bullet">These jobs were boring anyway</li>
          </ul>
        </div>
      </Slide>

      {/* ─── 06 · CONCERN 2: MISINFORMATION ──────────────────────── */}
      <Slide
        number={6}
        label="Concern #2"
        rightSlot={
          <div style={{ display: "flex", gap: "1rem", height: "100%", alignItems: "center" }}>
            {/* Original image — full height, no white space */}
            <div style={{ flex: 1, position: "relative", height: "100%", borderRadius: "6px", overflow: "hidden" }}>
              <Image src="/original.jpg" alt="Original" fill sizes="27vw" quality={90} style={{ objectFit: "cover" }} />
            </div>
            {/* Arrow */}
            <svg width="48" height="24" viewBox="0 0 48 24" fill="none" style={{ flexShrink: 0 }}>
              <line x1="0" y1="12" x2="36" y2="12" stroke="rgba(240,239,232,0.4)" strokeWidth="2" strokeDasharray="4 3" />
              <polygon points="36,5 48,12 36,19" fill="rgba(240,239,232,0.4)" />
            </svg>
            {/* Instagram post card — same size, no phone chrome */}
            <div style={{ flex: 1, height: "100%", background: "#fff", borderRadius: "6px", overflow: "hidden", display: "flex", flexDirection: "column" }}>
              {/* Header */}
              <div style={{ padding: "10px 12px", display: "flex", alignItems: "center", gap: "8px", borderBottom: "1px solid #efefef", flexShrink: 0 }}>
                <div style={{ width: "32px", height: "32px", borderRadius: "50%", flexShrink: 0, background: "linear-gradient(45deg, #f09433, #dc2743, #bc1888)", padding: "2px" }}>
                  <div style={{ width: "100%", height: "100%", borderRadius: "50%", background: "#fff", overflow: "hidden", position: "relative" }}>
                    <Image src="/me.png" alt="avatar" fill sizes="32px" style={{ objectFit: "cover" }} />
                  </div>
                </div>
                <span style={{ fontSize: "13px", fontWeight: 700, color: "#000", flex: 1, fontFamily: "var(--font-body)" }}>mattosgood7</span>
                <span style={{ fontSize: "18px", color: "#000", letterSpacing: "2px" }}>···</span>
              </div>
              {/* Image — fills remaining space */}
              <div style={{ flex: 1, position: "relative", minHeight: 0 }}>
                <Image src="/meschool.jpeg" alt="Me in school" fill sizes="27vw" quality={90} style={{ objectFit: "cover" }} />
              </div>
              {/* Footer */}
              <div style={{ padding: "10px 12px 12px", flexShrink: 0 }}>
                <div style={{ display: "flex", gap: "10px", marginBottom: "6px" }}>
                  <span style={{ fontSize: "20px" }}>🤍</span>
                  <span style={{ fontSize: "20px" }}>💬</span>
                  <span style={{ marginLeft: "auto", fontSize: "20px" }}>🔖</span>
                </div>
                <p style={{ fontSize: "13px", fontWeight: 700, color: "#000", margin: "0 0 3px", fontFamily: "var(--font-body)" }}>1,247 likes</p>
                <p style={{ fontSize: "12px", color: "#000", margin: 0, fontFamily: "var(--font-body)", lineHeight: 1.4 }}>
                  <strong>mattosgood7</strong> before AI wrote my papers 📚
                </p>
              </div>
            </div>
          </div>
        }
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h2 className="fade-up" style={h2Style}>AI Is Spreading Misinformation</h2>
          <ul>
            <li className="bullet">Deepfakes, hallucinations, AI-generated fake news</li>
            <li className="bullet">It&apos;s getting harder to tell what&apos;s real</li>
            <li className="bullet">Bad actors can scale propaganda faster than ever</li>
          </ul>
        </div>
      </Slide>

      {/* ─── 07 · FOR CONTEXT: HUMANS ─────────────────────────────── */}
      <Slide
        number={7}
        label="For Context"
        rightSlot={
          <Image
            src="/uncle.png"
            alt="Your uncle"
            fill
            sizes="55vw"
            quality={90}
            style={{ objectFit: "contain", borderRadius: "4px" }}
          />
        }
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h2 className="fade-up" style={h2Style}>Have You Ever Talked To A Family Member?</h2>
          <ul>
            <li className="bullet">We all have that one uncle</li>
            <li className="bullet">And it&apos;s not just him: your friends, your coworkers, your group chats — nobody actually knows what is going on, and everyone is saying it with full confidence</li>
            <li className="bullet">Studies show humans spread misinformation at a rate <strong style={{ color: "#f0efe8" }}>7x higher</strong> than AI, and with significantly more confidence</li>
            <li className="bullet">AI gets corrected. Your uncle does not.</li>
          </ul>
        </div>
      </Slide>

      {/* ─── 08 · CONCERN 3: WATER ────────────────────────────────── */}
      <Slide
        number={8}
        label="Concern #3"
        rightSlot={
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "relative", width: "75%", height: "70%", borderRadius: "8px", overflow: "hidden" }}>
              <Image
                src="/water.webp"
                alt="Water consumption"
                fill
                sizes="40vw"
                quality={90}
                style={{ objectFit: "cover" }}
              />
            </div>
          </div>
        }
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h2 className="fade-up" style={h2Style}>AI Is Consuming Too Much Water</h2>
          <ul>
            <li className="bullet">Training GPT-4 is estimated to have consumed ~700,000 liters of water</li>
            <li className="bullet">Data centers use water for cooling, billions of gallons annually</li>
            <li className="bullet">Microsoft&apos;s water usage jumped 34% in one year</li>
          </ul>
        </div>
      </Slide>

      {/* ─── 09 · WATER COMPARISON ────────────────────────────────── */}
      <Slide
        number={9}
        label="For Context"
        rightSlot={
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: "1.5rem 0.5rem", gap: "1.5rem" }}>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(240,239,232,0.4)" }}>
              US Annual Water Withdrawals by Sector
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "2rem", width: "100%" }}>
              {/* Pie chart via conic-gradient */}
              <div style={{
                width: "340px",
                height: "340px",
                borderRadius: "50%",
                flexShrink: 0,
                background: `conic-gradient(
                  #f97316 0% 41%,
                  #22c55e 41% 78%,
                  #38bdf8 78% 90%,
                  #a78bfa 90% 96%,
                  #94a3b8 96% 99.85%,
                  #fbbf24 99.85% 99.985%,
                  #ff3d2e 99.985% 100%
                )`,
                boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
              }} />
              {/* Legend */}
              <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", flex: 1 }}>
                {([
                  { label: "Thermoelectric", pct: 41, color: "#f97316" },
                  { label: "Agriculture", pct: 37, color: "#22c55e" },
                  { label: "Public Supply", pct: 12, color: "#38bdf8" },
                  { label: "Industrial", pct: 6, color: "#a78bfa" },
                  { label: "Mining & Other", pct: 3.85, color: "#94a3b8" },
                  { label: "All Data Centers", pct: 0.15, color: "#fbbf24" },
                  { label: "AI Only", pct: 0.02, color: "#ff3d2e" },
                ] as { label: string; pct: number; color: string }[]).map(({ label, pct, color }) => (
                  <div key={label} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                    <div style={{ width: "10px", height: "10px", borderRadius: "2px", background: color, flexShrink: 0 }} />
                    <span style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", color: pct < 1 ? "#ff3d2e" : "rgba(240,239,232,0.6)" }}>
                      {label}: <strong style={{ color: pct < 1 ? "#ff3d2e" : "#f0efe8" }}>{pct < 0.1 ? "<0.1%" : `${pct}%`}</strong>
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <p style={{ fontSize: "0.55rem", color: "rgba(240,239,232,0.18)", fontFamily: "var(--font-body)" }}>
              Source: USGS 2015 · Lawrence Berkeley National Lab · IEA 2023
            </p>
          </div>
        }
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h2 className="fade-up" style={h2Style}>AI Is a Rounding Error</h2>
          <ul>
            <li className="bullet">The US withdraws enough water every day to fill <strong style={{ color: "#f0efe8" }}>487,000 Olympic swimming pools</strong>, which is 322 billion gallons a day</li>
            <li className="bullet">All data centers combined: less than 0.15% of that</li>
            <li className="bullet">AI specifically: approximately 0.02%</li>
            <li className="bullet">Agriculture uses more water before 9am than AI does all year</li>
          </ul>
        </div>
      </Slide>

      {/* ─── 10 · SECTION: THE PLAN ───────────────────────────────── */}
      <Slide number={10} variant="section" label="Section Two" title="The Plan">
        We need to help build AI. Obviously.
      </Slide>

      {/* ─── 10 · BBS TODAY ───────────────────────────────────────── */}
      <Slide
        number={11}
        label="Before"
        rightSlot={
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "relative", width: "75%", height: "65%", borderRadius: "8px", overflow: "hidden" }}>
              <Image
                src="/BBS.jpg"
                alt="Blue Back Square today"
                fill
                sizes="40vw"
                quality={90}
                style={{ objectFit: "cover" }}
                priority
              />
            </div>
          </div>
        }
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h2 className="fade-up" style={h2Style}>Blue Back Square: Today</h2>
          <ul>
            <li className="bullet">500,000 sq ft of retail, dining, and office space</li>
            <li className="bullet">Home to a REI, Barnes &amp; Noble, and a Crate &amp; Barrel that nobody asked for</li>
            <li className="bullet">1,400 parking spaces, 4 million annual visitors, and somehow <strong style={{ color: "#f0efe8" }}>nobody is parking or buying anything</strong></li>
          </ul>
        </div>
      </Slide>

      {/* ─── 11 · BBS AFTER ───────────────────────────────────────── */}
      <Slide
        number={12}
        label="After"
        overflowVisible
        rightSlot={
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "relative", width: "75%", height: "65%", borderRadius: "8px", overflow: "visible" }}>
              <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: "8px" }}>
                <Image
                  src="/BBSRevised.png"
                  alt="Blue Back Square after the data center initiative"
                  fill
                  sizes="40vw"
                  quality={90}
                  style={{ objectFit: "cover" }}
                />
              </div>
              <HoseSegment edge="bottom" />
            </div>
          </div>
        }
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h2 className="fade-up" style={h2Style}>Blue Back Square: The Vision</h2>
          <ul>
            <li className="bullet"><strong style={{ color: "#f0efe8" }}>48,000 NVIDIA H100 GPUs</strong>, where the Crate &amp; Barrel used to be</li>
            <li className="bullet"><strong style={{ color: "#f0efe8" }}>12 megawatts</strong> of power draw, billed to the town of West Hartford</li>
            <li className="bullet">REI converted to a <strong style={{ color: "#f0efe8" }}>400-rack server floor</strong>, the climbing wall stays</li>
            <li className="bullet">Barnes &amp; Noble becomes the <strong style={{ color: "#f0efe8" }}>primary cooling tower</strong>. The books are fine</li>
          </ul>
        </div>
      </Slide>

      {/* ─── 12 · WEST HARTFORD RESERVOIR ────────────────────────── */}
      <Slide
        number={13}
        label="The Source"
        overflowVisible
        rightSlot={
          <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ position: "relative", width: "75%", height: "65%", borderRadius: "8px", overflow: "visible" }}>
              <div style={{ position: "absolute", inset: 0, overflow: "hidden", borderRadius: "8px" }}>
                <Image
                  src="/weharez.jpg"
                  alt="West Hartford Reservoir"
                  fill
                  sizes="40vw"
                  quality={90}
                  style={{ objectFit: "cover" }}
                />
              </div>
              <HoseSegment edge="top" />
            </div>
          </div>
        }
      >
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h2 className="fade-up" style={h2Style}>West Hartford Reservoir</h2>
          <ul>
            <li className="bullet">Holds <strong style={{ color: "#f0efe8" }}>2.2 billion gallons</strong>, more than enough to keep the Blue Back Square data center running at full capacity</li>
            <li className="bullet">At our projected cooling demand, the reservoir can supply the facility for <strong style={{ color: "#f0efe8" }}>decades</strong> without putting a dent in it</li>
            <li className="bullet">Water temp is roughly <strong style={{ color: "#f0efe8" }}>50°F year-round</strong>, which is perfect for cooling</li>
            <li className="bullet">It is time for Connecticut to <strong style={{ color: "#f0efe8" }}>do something big</strong></li>
          </ul>
        </div>
      </Slide>

      {/* ─── 13 · DONATE ──────────────────────────────────────────── */}
      <Slide number={14} label="How You Can Help" rightSlot={<CheckoutCard />}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <h2 className="fade-up" style={{ ...h2Style, marginBottom: "2rem" }}>
            Build the Blue Back Square Data Center
          </h2>
          <PetitionTrigger />
        </div>
      </Slide>

      {/* ─── 14 · THE END ─────────────────────────────────────────── */}
      <Slide number={15} variant="qa" title="The End." label="Thank you" rightSlot={<BouncingAvatars />}>
        <p
          className="text-xl max-w-lg"
          style={{ color: "#888882", fontFamily: "var(--font-body)" }}
        >
          Thank you for coming to my TED Talk.
        </p>
        <p
          className="mt-5 text-sm"
          style={{ color: "#555", fontFamily: "var(--font-body)" }}
        >
          Follow-up questions:{" "}
          <span style={{ color: "#ff3d2e" }}>mattosgood7@gmail.com</span>
        </p>
      </Slide>

    </main>
  );
}
