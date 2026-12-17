interface HoseSegmentProps {
  edge: "bottom" | "top";
}

export default function HoseSegment({ edge }: HoseSegmentProps) {
  const isBottom = edge === "bottom";

  /*
   * Total pipe height: 400px
   * 220px sits inside the image (the "clamp" portion)
   * 180px extends beyond the image edge toward the other slide
   *
   * edge="bottom" (slide 9 — BBS After):
   *   bottom: -180  → pipe top is 220px above image bottom (well inside image)
   *                    pipe bottom is 180px below image (into the gap)
   *
   * edge="top" (slide 10 — Reservoir):
   *   top: -180     → pipe top is 180px above image top (from the gap)
   *                    pipe bottom is 220px below image top (well inside image)
   */
  const H  = 400;
  const W  = 36;
  const cx = W / 2; // 18
  const OVERLAP = 180; // how far it extends past the image edge

  const gId = `pipeG-${edge}`;

  return (
    <div
      aria-hidden
      style={{
        position: "absolute",
        right: 0,
        transform: "translateX(50%)",
        ...(isBottom ? { bottom: -OVERLAP } : { top: -OVERLAP }),
        width: W,
        height: H,
        zIndex: 20,
        pointerEvents: "none",
      }}
    >
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} overflow="visible">
        <defs>
          <linearGradient id={gId} gradientUnits="userSpaceOnUse"
            x1="0" y1="0" x2={W} y2="0">
            <stop offset="0%"   stopColor="#0d0d0d" />
            <stop offset="22%"  stopColor="#3d3d3d" />
            <stop offset="42%"  stopColor="#6c6c6c" />
            <stop offset="58%"  stopColor="#6c6c6c" />
            <stop offset="78%"  stopColor="#3d3d3d" />
            <stop offset="100%" stopColor="#0d0d0d" />
          </linearGradient>
        </defs>

        {/* Drop shadow */}
        <line x1={cx} y1={0} x2={cx} y2={H}
          stroke="rgba(0,0,0,0.55)" strokeWidth={28} />

        {/* Pipe body */}
        <line x1={cx} y1={0} x2={cx} y2={H}
          stroke={`url(#${gId})`} strokeWidth={24} />

        {/* Dark inner channel */}
        <line x1={cx} y1={0} x2={cx} y2={H}
          stroke="#070707" strokeWidth={14} />

        {/* Animated water flowing downward (data center → reservoir) */}
        <line x1={cx} y1={0} x2={cx} y2={H}
          stroke="#4ec9e8" strokeWidth={9}
          strokeDasharray="14 22"
          className="pipe-flow" />

        {/* Specular highlight */}
        <line x1={cx - 9} y1={0} x2={cx - 9} y2={H}
          stroke="rgba(255,255,255,0.08)" strokeWidth={3} />

        {/*
         * Flanges:
         *   - One at the CLAMP END (deep inside the image) — where the pipe meets the building/reservoir
         *   - One at the MID-POINT (at the image edge) — where the pipe exits the image frame
         *   - NO flange at the far end (extends toward the other slide, looks seamless)
         */}
        {isBottom ? (
          <>
            {/* Clamp fitting — top of pipe, deep inside image */}
            <rect x={cx - 16} y={0} width={32} height={14} rx={2} fill="#2a2a2a" />
            <rect x={cx - 13} y={2} width={26} height={10} rx={1} fill="#505050" />
            <line x1={cx - 12} y1={7} x2={cx + 12} y2={7}
              stroke="rgba(255,255,255,0.1)" strokeWidth={1} />
            {/* Exit flange — at the image bottom edge (H - OVERLAP = 220px) */}
            <rect x={cx - 16} y={H - OVERLAP - 7} width={32} height={14} rx={2} fill="#2a2a2a" />
            <rect x={cx - 13} y={H - OVERLAP - 5} width={26} height={10} rx={1} fill="#505050" />
          </>
        ) : (
          <>
            {/* Entry flange — at the image top edge (OVERLAP = 180px) */}
            <rect x={cx - 16} y={OVERLAP - 7} width={32} height={14} rx={2} fill="#2a2a2a" />
            <rect x={cx - 13} y={OVERLAP - 5} width={26} height={10} rx={1} fill="#505050" />
            {/* Clamp fitting — bottom of pipe, deep inside image */}
            <rect x={cx - 16} y={H - 14} width={32} height={14} rx={2} fill="#2a2a2a" />
            <rect x={cx - 13} y={H - 12} width={26} height={10} rx={1} fill="#505050" />
            <line x1={cx - 12} y1={H - 7} x2={cx + 12} y2={H - 7}
              stroke="rgba(255,255,255,0.1)" strokeWidth={1} />
          </>
        )}
      </svg>
    </div>
  );
}
