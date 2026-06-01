import { MessageCircle, Signpost, Smile } from "lucide-react";

import { howViniyogWorksContent } from "@/config/site";
import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

const BORDER = "#CF2B70";

/* SVG canvas — circles centred at cx[0..2], radius r */
const W = 960;
const H = 320;
const CY = 160;         // vertical centre
const R = 100;          // circle radius
const CX = [160, 480, 800] as const;
const DIP = CY + 108;   // lowest point of the S-curve
const PEAK = CY - 108;  // highest point
const OFFSET = 5;       // circle 2 & 3 arcs start 5px left of the previous arc end

type WorkStep = (typeof howViniyogWorksContent.steps)[number];

function StepIcon({ icon }: { icon: WorkStep["icon"] }) {
  if (icon === "conversation")
    return <MessageCircle className="size-5 text-white" strokeWidth={2} fill="white" />;
  if (icon === "guidance")
    return <Signpost className="size-5 text-white" strokeWidth={2} />;
  return <Smile className="size-5 text-white" strokeWidth={2} />;
}

/**
 * Full path:
 *  • Enter from left at CY
 *  • Clockwise semicircle over circle 1
 *  • S-curve dipping DOWN to circle 2 (enters 5px left of c1 exit)
 *  • Counter-clockwise semicircle under circle 2 (exit is 5px right of c2 entry)
 *  • S-curve rising UP to circle 3 (enters 5px left of c2 exit)
 *  • Clockwise semicircle over circle 3
 *  • Exit right at CY
 */
function buildPath() {
  const [c1, c2, c3] = CX;

  // arc entry/exit x-coords with 5px offset on circles 2 & 3
  const c2L = c2 - R - OFFSET;   // circle 2 arc left entry
  const c2R = c2 + R + OFFSET;   // circle 2 arc right exit
  const c3L = c3 - R - OFFSET;   // circle 3 arc left entry

  return [
    `M 0 ${CY}`,
    // ── Circle 1: clockwise arc (sweep=1 in SVG = bottom semicircle when going L→R) ──
    `L ${c1 - R} ${CY}`,
    `A ${R} ${R} 0 0 1 ${c1 + R} ${CY}`,
    // ── S-curve dipping DOWN to circle 2 ──
    `C ${c1 + R + 60} ${DIP} ${c2L - 60} ${DIP} ${c2L} ${CY}`,
    // ── Circle 2: counter-clockwise arc (sweep=0 = top semicircle going L→R) ──
    `A ${R} ${R} 0 0 0 ${c2R} ${CY}`,
    // ── S-curve rising UP to circle 3 ──
    `C ${c2R + 60} ${PEAK} ${c3L - 60} ${PEAK} ${c3L} ${CY}`,
    // ── Circle 3: clockwise arc (same as circle 1) ──
    `A ${R} ${R} 0 0 1 ${c3 + R} ${CY}`,
    `L ${W} ${CY}`,
  ].join(" ");
}

function Arrow({ x, y, rotate }: { x: number; y: number; rotate: number }) {
  return (
    <path
      d="M0 0 L9 4.5 L0 9 Z"
      fill={BORDER}
      transform={`translate(${x},${y}) rotate(${rotate}, 4.5, 4.5)`}
    />
  );
}

function FlowPath() {
  const [c1, c2, c3] = CX;
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full lg:block"
      viewBox={`0 0 ${W} ${H}`}
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      <path
        d={buildPath()}
        stroke={BORDER}
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Arrow: exit of circle 1 → dipping down */}
      <Arrow x={c1 + R - 4} y={CY + 55} rotate={50} />
      {/* Arrow: exit of circle 2 → rising up (5px right offset) */}
      <Arrow x={c2 + R + OFFSET - 4} y={CY - 64} rotate={-50} />
      {/* Arrow: end of circle 3 → right */}
      <Arrow x={c3 + R - 2} y={CY - 4} rotate={0} />
    </svg>
  );
}

function StepCircle({ item }: { item: WorkStep }) {
  return (
    <article className="relative z-10 flex justify-center">
      <div
        className="flex size-[190px] flex-col items-center justify-center rounded-full bg-white px-4 text-center shadow-sm sm:size-[200px]"
        style={{ border: `1.5px solid ${BORDER}` }}
      >
        <div
          className="flex size-11 items-center justify-center rounded-xl"
          style={{
            background: `linear-gradient(135deg, ${item.gradient.from}, ${item.gradient.to})`,
            boxShadow: `0 6px 16px -4px ${item.gradient.to}66`,
          }}
        >
          <StepIcon icon={item.icon} />
        </div>

        <span
          className="mt-2 rounded-sm px-2 py-0.5 text-[10px] font-bold leading-none tracking-wide"
          style={{ color: item.stepColor, backgroundColor: item.stepBadgeBg }}
        >
          {item.step}
        </span>

        <h3 className="mt-1.5 text-[11px] font-bold leading-tight text-[#111827] sm:text-xs">
          {item.title}
        </h3>

        <p className="mt-1 max-w-[140px] text-[9.5px] leading-snug text-[#6B7280] sm:text-[10px]">
          {item.description}
        </p>
      </div>
    </article>
  );
}

export function HowViniyogWorksSection() {
  return (
    <section id="how-it-works" className={cn("bg-transparent", sectionStyles.padding)}>
      <div className={sectionStyles.container}>

        <h2 className="text-center text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl lg:text-4xl">
          {howViniyogWorksContent.heading}
        </h2>

        {/* Desktop: circles with SVG connecting path */}
        <div className={cn(sectionStyles.contentTop, "relative mx-auto hidden w-full max-w-[960px] lg:block")}>
          <div className="relative w-full" style={{ height: H }}>
            <FlowPath />
            <div className="absolute inset-0 grid grid-cols-3 items-center">
              {howViniyogWorksContent.steps.map((item) => (
                <StepCircle key={item.step} item={item} />
              ))}
            </div>
          </div>
        </div>

        {/* Mobile/tablet: vertical stack with connector */}
        <div className={cn(sectionStyles.contentTop, "flex flex-col items-center gap-4 lg:hidden")}>
          {howViniyogWorksContent.steps.map((item, i) => (
            <div key={item.step} className="flex flex-col items-center gap-3">
              <StepCircle item={item} />
              {i < howViniyogWorksContent.steps.length - 1 && (
                <div className="h-8 w-0.5 rounded-full" style={{ backgroundColor: BORDER }} />
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
