import { Signpost, Smile, Users } from "lucide-react";

import { howViniyogWorksContent } from "@/config/site";
import { sectionStyles } from "@/lib/section-styles";
import { cn } from "@/lib/utils";

const MAGENTA = "#D12E67";

/**
 * SVG geometry — circle size in UI is 200px; viewBox maps 1px ≈ 1 unit.
 * Centers at 1/6, 1/2, 5/6 of 960 width for even spacing.
 */
const FLOW = {
  w: 960,
  h: 300,
  cy: 150,
  r: 100,
  cx: [160, 480, 800] as const,
  dipY: 248,
  peakY: 52,
} as const;

type WorkStep = (typeof howViniyogWorksContent.steps)[number];

function StepIcon({ icon }: { icon: WorkStep["icon"] }) {
  if (icon === "conversation") {
    return <Users className="size-5 text-white" strokeWidth={2} />;
  }
  if (icon === "guidance") {
    return <Signpost className="size-5 text-white" strokeWidth={2} />;
  }
  return <Smile className="size-5 text-white" strokeWidth={2} />;
}

function buildFlowPath() {
  const { cy, r, dipY, peakY, cx, w } = FLOW;
  const [c1, c2, c3] = cx;

  return [
    `M 8 ${cy}`,
    `L ${c1 - r} ${cy}`,
    `A ${r} ${r} 0 0 1 ${c1 + r} ${cy}`,
    `C ${c1 + r + 48} ${dipY} ${c2 - r - 48} ${dipY} ${c2 - r} ${cy}`,
    `A ${r} ${r} 0 0 0 ${c2 + r} ${cy}`,
    `C ${c2 + r + 48} ${peakY} ${c3 - r - 48} ${peakY} ${c3 - r} ${cy}`,
    `A ${r} ${r} 0 0 1 ${c3 + r} ${cy}`,
    `L ${w - 8} ${cy}`,
  ].join(" ");
}

function FlowArrow({
  x,
  y,
  rotate,
}: {
  x: number;
  y: number;
  rotate: number;
}) {
  return (
    <path
      d="M0 0 L7 3.5 L0 7 Z"
      fill={MAGENTA}
      transform={`translate(${x}, ${y}) rotate(${rotate})`}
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
        stroke={MAGENTA}
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Down between Step 1 & 2 */}
      <FlowArrow x={292} y={210} rotate={55} />
      {/* Up between Step 2 & 3 */}
      <FlowArrow x={640} y={78} rotate={-55} />
      {/* Down at end */}
      <FlowArrow x={918} y={150} rotate={0} />
    </svg>
  );
}

function StepCircle({ item }: { item: WorkStep }) {
  return (
    <article className="relative z-10 flex justify-center">
      <div
        className="flex size-[200px] flex-col items-center justify-center rounded-full border bg-[#F2F2F2] px-3 text-center shadow-sm"
        style={{ borderColor: MAGENTA, borderWidth: "1px" }}
      >
        <div
          className="flex size-11 items-center justify-center rounded-xl shadow-md"
          style={{
            background: `linear-gradient(to bottom, ${item.gradient.from}, ${item.gradient.to})`,
            boxShadow: `0 6px 16px -4px ${item.gradient.to}55`,
          }}
        >
          <StepIcon icon={item.icon} />
        </div>

        <span
          className="mt-2 rounded px-2 py-0.5 text-[10px] font-bold leading-none"
          style={{
            color: item.stepColor,
            backgroundColor: item.stepBadgeBg,
          }}
        >
          {item.step}
        </span>

        <h3 className="mt-1.5 text-xs font-bold leading-tight text-[#111827]">
          {item.title}
        </h3>

        <p className="mt-1 max-w-[150px] text-[10px] leading-snug text-[#4B5563]">
          {item.description}
        </p>
      </div>
    </article>
  );
}

export function HowViniyogWorksSection() {
  return (
    <section id="how-it-works" className={cn("bg-white", sectionStyles.padding)}>
      <div className={sectionStyles.container}>
        <div className="rounded-3xl bg-[#F2F2F2] px-4 py-10 sm:px-8 sm:py-12 lg:px-10 lg:py-14">
          <h2 className="text-center text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            {howViniyogWorksContent.heading}
          </h2>

          <div
            className={cn(
              sectionStyles.contentTop,
              "relative mx-auto hidden w-full max-w-[960px] lg:block"
            )}
          >
            <div className="relative h-[300px] w-full">
              <FlowPath />
              <div className="absolute inset-0 grid grid-cols-3 items-center">
                {howViniyogWorksContent.steps.map((item) => (
                  <StepCircle key={item.step} item={item} />
                ))}
              </div>
            </div>
          </div>

          <div
            className={cn(
              sectionStyles.contentTop,
              "flex flex-col items-center gap-8 lg:hidden"
            )}
          >
            {howViniyogWorksContent.steps.map((item) => (
              <StepCircle key={item.step} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
