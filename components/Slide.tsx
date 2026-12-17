import FloatingTitle from "./FloatingTitle";

interface SlideProps {
  number: number;
  label?: string;
  title?: string;
  variant?: "title" | "content" | "section" | "qa";
  overflowVisible?: boolean;
  rightSlot?: React.ReactNode;
  children?: React.ReactNode;
}

const idx = (n: number) => String(n).padStart(2, "0");

/* ── SHARED CHROME ─────────────────────────────────────────────────── */

function TopBar({ n, label, light }: { n: number; label?: string; light?: boolean }) {
  const divider = light ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.06)";
  return (
    <div
      className="flex items-center gap-4 mb-10"
      style={{ borderBottom: `1px solid ${divider}`, paddingBottom: "1rem" }}
    >
      <span
        className="text-[11px] font-semibold tracking-[0.3em] uppercase"
        style={{ color: "#ff3d2e", fontFamily: "var(--font-body)" }}
      >
        {label ? `${idx(n)} — ${label}` : idx(n)}
      </span>
      <div className="flex-1 h-px" style={{ background: divider }} />
    </div>
  );
}

function BottomBar({ n, label, light }: { n: number; label?: string; light?: boolean }) {
  const color = light ? "rgba(0,0,0,0.25)" : "rgba(255,255,255,0.15)";
  const divider = light ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.06)";
  return (
    <div
      className="flex items-center justify-between pt-5 mt-auto"
      style={{ borderTop: `1px solid ${divider}` }}
    >
      <span
        className="text-[11px] tracking-[0.2em] uppercase"
        style={{ color, fontFamily: "var(--font-body)" }}
      >
        {label ?? "AI Is Not Bad"}
      </span>
      <span className="text-[11px]" style={{ color, fontFamily: "var(--font-body)" }}>
        {idx(n)}
      </span>
    </div>
  );
}

/* ── TITLE SLIDE ───────────────────────────────────────────────────── */

function TitleSlide({ number, label, title, children }: SlideProps) {
  return (
    <section
      className="slide relative min-h-screen flex flex-col px-8 md:px-16 lg:px-24 py-12 overflow-hidden"
      style={{ background: "#1c1b18" }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
        aria-hidden
      />
      {title && <FloatingTitle text={title} />}
      <span
        className="relative z-10 text-[11px] font-medium tracking-[0.25em] uppercase"
        style={{ color: "rgba(255,255,255,0.2)", fontFamily: "var(--font-body)" }}
      >
        {idx(number)}
      </span>
      <div className="relative z-10 flex-1 flex flex-col justify-end max-w-lg pb-2">
        <div className="accent-mark mb-5" />
        <div>{children}</div>
      </div>
    </section>
  );
}

/* ── SECTION BREAK ─────────────────────────────────────────────────── */

function SectionSlide({ number, label, title, children }: SlideProps) {
  return (
    <section
      className="slide relative min-h-screen flex flex-col items-center justify-center overflow-hidden px-8"
      style={{ background: "#f5f4ef" }}
    >
      <div
        className="ghost-index ghost-index--light absolute inset-0 flex items-center justify-center"
        aria-hidden
      >
        {idx(number)}
      </div>
      <div className="relative z-10 text-center fade-up">
        <span
          className="block text-[11px] font-semibold tracking-[0.35em] uppercase mb-5"
          style={{ color: "#ff3d2e", fontFamily: "var(--font-body)" }}
        >
          {label ?? `Section ${idx(number)}`}
        </span>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2.5rem, 6.5vw, 6.5rem)",
            lineHeight: 1.0,
            letterSpacing: "-0.03em",
            color: "#0c0c0c",
            fontWeight: 400,
          }}
        >
          {title}
        </h2>
        {children && (
          <p
            className="mt-5 max-w-sm mx-auto text-lg"
            style={{ color: "#888882", fontFamily: "var(--font-body)" }}
          >
            {children}
          </p>
        )}
      </div>
      <span
        className="absolute bottom-8 right-8 text-[11px]"
        style={{ color: "rgba(0,0,0,0.2)", fontFamily: "var(--font-body)" }}
      >
        {idx(number)}
      </span>
    </section>
  );
}

/* ── Q&A SLIDE ─────────────────────────────────────────────────────── */

function QASlide({ number, label, title, rightSlot, children }: SlideProps) {
  return (
    <section
      className="slide relative min-h-screen flex flex-col px-8 md:px-16 lg:px-24 py-12 overflow-hidden"
      style={{ background: "#f5f4ef" }}
    >
      {!rightSlot && (
        <div
          className="ghost-index ghost-index--light absolute right-0 bottom-0 translate-x-1/4 translate-y-1/4"
          style={{ fontSize: "clamp(220px, 42vw, 500px)" }}
          aria-hidden
        >
          ?
        </div>
      )}

      <span
        className="text-[11px] font-medium tracking-[0.25em] uppercase fade-up"
        style={{ color: "rgba(0,0,0,0.25)", fontFamily: "var(--font-body)" }}
      >
        {idx(number)}
      </span>

      <div
        style={{
          display: "flex",
          gap: "3rem",
          flex: 1,
          minHeight: 0,
          alignItems: "stretch",
        }}
      >
        {/* Left — text */}
        <div
          style={{
            width: rightSlot ? "44%" : "100%",
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            position: "relative",
            zIndex: 10,
          }}
        >
          <div className="accent-mark mb-8 fade-up" style={{ animationDelay: "0.05s" }} />
          <h2
            className="fade-up"
            style={{
              fontFamily:    "var(--font-display)",
              fontSize:      "clamp(3.5rem, 9vw, 9rem)",
              lineHeight:    0.93,
              letterSpacing: "-0.03em",
              color:         "#0c0c0c",
              fontWeight:    400,
              animationDelay: "0.1s",
            }}
          >
            {title ?? "Questions?"}
          </h2>
          <div className="mt-10 fade-up" style={{ animationDelay: "0.2s" }}>
            {children}
          </div>
        </div>

        {/* Right — slot */}
        {rightSlot && (
          <div style={{ flex: 1, position: "relative" }}>
            {rightSlot}
          </div>
        )}
      </div>

    </section>
  );
}

/* ── CONTENT SLIDE (default) ───────────────────────────────────────── */

function ContentSlide({ number, label, title, overflowVisible, rightSlot, children }: SlideProps) {
  return (
    <section
      className="slide relative min-h-screen flex flex-col px-8 md:px-16 lg:px-24 py-12"
      style={{ background: "#1c1b18", overflow: overflowVisible ? "visible" : "hidden" }}
    >
      <TopBar n={number} label={label} />

      {/* Two-column body */}
      <div
        style={{
          display: "flex",
          gap: "3rem",
          flex: 1,
          minHeight: 0,
          alignItems: "stretch",
        }}
      >
        {/* Left — title + content */}
        <div
          style={{
            width: rightSlot ? "44%" : "100%",
            flexShrink: 0,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
          }}
        >
          {title && (
            <h2
              className="fade-up"
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "clamp(1.8rem, 3.8vw, 4rem)",
                lineHeight: 1.05,
                letterSpacing: "-0.025em",
                color: "#f0efe8",
                fontWeight: 400,
                marginBottom: "1.5rem",
              }}
            >
              {title}
            </h2>
          )}
          <div
            className="fade-up"
            style={{ animationDelay: "0.1s", flex: 1, display: "flex", flexDirection: "column" }}
          >
            {children}
          </div>
        </div>

        {/* Right — image / card slot */}
        <div
          style={{
            flex: 1,
            position: "relative",
            overflow: overflowVisible ? "visible" : "hidden",
            borderRadius: rightSlot ? "4px" : 0,
          }}
        >
          {rightSlot}
        </div>
      </div>

    </section>
  );
}

/* ── ROUTER ────────────────────────────────────────────────────────── */

export default function Slide(props: SlideProps) {
  switch (props.variant) {
    case "title":   return <TitleSlide {...props} />;
    case "section": return <SectionSlide {...props} />;
    case "qa":      return <QASlide {...props} />;
    default:        return <ContentSlide {...props} />;
  }
}
