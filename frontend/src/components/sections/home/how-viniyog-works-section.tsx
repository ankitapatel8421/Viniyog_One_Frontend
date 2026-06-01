import { MessageCircle, Signpost, Smile } from "lucide-react";

import { howViniyogWorksContent } from "@/config/site";
import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

/* Matches Figma spec: Primary/600 border color */
const BORDER = "#CF2B70";

const FLOW = {
  w: 960,
  h: 300,
  cy: 150,
  r: 100,
  cx: [160, 480, 800] as const,
  dipY: 252,
  peakY: 48,
} as const;

type WorkStep = (typeof howViniyogWorksContent.steps)[number];

function StepIcon({ icon }: { icon: WorkStep["icon"] }) {
  if (icon === "conversation")
    return <MessageCircle className="size-5 text-white" strokeWidth={2} fill="white" />;
  if (icon === "guidance")
    return <Signpost className="size-5 text-white" strokeWidth={2} />;
  return <Smile className="size-5 text-white" strokeWidth={2} />;
}

function buildFlowPath() {
  const { cy, r, dipY, peakY, cx, w } = FLOW;
  const [c1, c2, c3] = cx;
  return [
    `M 8 ${cy}`,
    `L ${c1 - r} ${cy}`,
    `A ${r} ${r} 0 0 1 ${c1 + r} ${cy}`,
    `C ${c1 + r + 60} ${dipY} ${c2 - r - 60} ${dipY} ${c2 - r} ${cy}`,
    `A ${r} ${r} 0 0 0 ${c2 + r} ${cy}`,
    `C ${c2 + r + 60} ${peakY} ${c3 - r - 60} ${peakY} ${c3 - r} ${cy}`,
    `A ${r} ${r} 0 0 1 ${c3 + r} ${cy}`,
    `L ${w - 8} ${cy}`,
  ].join(" ");
}

function ArrowHead({ x, y, rotate }: { x: number; y: number; rotate: number }) {
  return (
    <path
      d="M0 0 L8 4 L0 8 Z"
      fill={BORDER}
      transform={`translate(${x},${y}) rotate(${rotate})`}
    />
  );
}

function FlowPath() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 z-20 hidden h-full w-full lg:block"
      viewBox={`0 0 ${FLOW.w} ${FLOW.h}`}
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      <path
        d={buildFlowPath()}
        stroke={BORDER}
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Arrow: going down between circle 1→2 */}
      <ArrowHead x={290} y={214} rotate={58} />
      {/* Arrow: going up between circle 2→3 */}
      <ArrowHead x={638} y={74} rotate={-58} />
      {/* Arrow: at end of path */}
      <ArrowHead x={916} y={146} rotate={0} />
    </svg>
  );
}

function StepCircle({ item }: { item: WorkStep }) {
  return (
    <article className="relative z-10 flex justify-center">
      <div
        className="flex size-[190px] flex-col items-center justify-center rounded-full bg-[#F3F4F6] px-4 text-center sm:size-[200px]"
        style={{ border: `1.5px solid ${BORDER}` }}
      >
        {/* Gradient icon box */}
        <div
          className="flex size-11 items-center justify-center rounded-xl"
          style={{
            background: `linear-gradient(135deg, ${item.gradient.from}, ${item.gradient.to})`,
            boxShadow: `0 6px 16px -4px ${item.gradient.to}66`,
          }}
        >
          <StepIcon icon={item.icon} />
        </div>

        {/* Step label */}
        <span
          className="mt-2 rounded-sm px-2 py-0.5 text-[10px] font-bold leading-none tracking-wide"
          style={{ color: item.stepColor, backgroundColor: item.stepBadgeBg }}
        >
          {item.step}
        </span>

        {/* Title */}
        <h3 className="mt-1.5 text-[11px] font-bold leading-tight text-[#111827] sm:text-xs">
          {item.title}
        </h3>

        {/* Description */}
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

        {/* Container with 2px #CF2B70 border — matches Figma spec */}
        <div
          className="rounded-3xl bg-[#F3F4F6] px-4 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14"
          style={{ border: `2px solid ${BORDER}` }}
        >
          <h2 className="text-center text-2xl font-bold tracking-tight text-[#111827] sm:text-3xl lg:text-4xl">
            {howViniyogWorksContent.heading}
          </h2>

          {/* Desktop: 3 circles with SVG connecting path */}
          <div className={cn(sectionStyles.contentTop, "relative mx-auto hidden w-full max-w-[960px] lg:block")}>
            <div className="relative h-[300px] w-full">
              <FlowPath />
              <div className="absolute inset-0 grid grid-cols-3 items-center">
                {howViniyogWorksContent.steps.map((item) => (
                  <StepCircle key={item.step} item={item} />
                ))}
              </div>
            </div>
          </div>

          {/* Mobile/tablet: vertical stack */}
          <div className={cn(sectionStyles.contentTop, "flex flex-col items-center gap-6 lg:hidden")}>
            {howViniyogWorksContent.steps.map((item, i) => (
              <div key={item.step} className="flex flex-col items-center gap-2">
                <StepCircle item={item} />
                {i < howViniyogWorksContent.steps.length - 1 && (
                  <div className="h-6 w-0.5 rounded-full" style={{ backgroundColor: BORDER }} />
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
