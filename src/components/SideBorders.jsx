import React, { memo, useMemo } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";

// Deterministic Pseudo-Random Generator
function createRandom(seed) {
  let s = seed;
  return function () {
    s = Math.sin(s) * 10000;
    return s - Math.floor(s);
  };
}

function getForkAngles(x, y, parentExitAngle, rand, side, viewBoxWidth) {
  const sign = rand() > 0.5 ? 1 : -1;
  const split1 = (sign * (15 + rand() * 10) * Math.PI) / 180;
  const split2 = (-sign * (22 + rand() * 13) * Math.PI) / 180;

  let angle1 = parentExitAngle + split1;
  let angle2 = parentExitAngle + split2;

  if (side === "left" && x < 20) {
    angle1 = -Math.PI / 3 + (rand() - 0.5) * 0.3;
    angle2 = Math.PI / 3 + (rand() - 0.5) * 0.3;
  } else if (side === "right" && x > viewBoxWidth - 20) {
    angle1 = (2 * Math.PI) / 3 + (rand() - 0.5) * 0.3;
    angle2 = (4 * Math.PI) / 3 + (rand() - 0.5) * 0.3;
  }

  return [angle1, angle2];
}

function buildBranchNode(
  x0,
  y0,
  startAngle,
  level,
  rand,
  side,
  parentStart,
  branchIndex,
  viewBoxWidth
) {
  const lengthFactors = [0, 0.38, 0.24, 0.15, 0.09];
  const strokeWidths = [0, 1.4, 0.95, 0.65, 0.4];

  const scaleWidth = Math.max(160, viewBoxWidth);
  const length = scaleWidth * lengthFactors[level] * (0.5 + rand() * 1.0);
  const strokeWidth = strokeWidths[level];

  const L1 = length * 0.45;
  const L2 = length * 0.55;

  const midAngle = startAngle + (rand() - 0.5) * 0.45;
  const x_mid = x0 + L1 * Math.cos(midAngle);
  const y_mid = y0 + L1 * Math.sin(midAngle);

  const divSign = rand() > 0.5 ? 1 : -1;
  const startAngle2 = midAngle + (divSign * (15 + rand() * 10) * Math.PI) / 180;
  const endAngle = startAngle2 + (rand() - 0.5) * 0.45;

  const x_end = x_mid + L2 * Math.cos(endAngle);
  const y_end = y_mid + L2 * Math.sin(endAngle);

  const jitter = () => (rand() - 0.5) * 1.6;
  const cp1x = x0 + (L1 / 3) * Math.cos(startAngle) + jitter();
  const cp1y = y0 + (L1 / 3) * Math.sin(startAngle) + jitter();
  const cp2x = x_mid - (L1 / 3) * Math.cos(midAngle) + jitter();
  const cp2y = y_mid - (L1 / 3) * Math.sin(midAngle) + jitter();
  const cp3x = x_mid + (L2 / 3) * Math.cos(startAngle2) + jitter();
  const cp3y = y_mid + (L2 / 3) * Math.sin(startAngle2) + jitter();
  const cp4x = x_end - (L2 / 3) * Math.cos(endAngle) + jitter();
  const cp4y = y_end - (L2 / 3) * Math.sin(endAngle) + jitter();

  const d = `M ${x0.toFixed(1)},${y0.toFixed(1)} C ${cp1x.toFixed(1)},${cp1y.toFixed(1)} ${cp2x.toFixed(1)},${cp2y.toFixed(1)} ${x_mid.toFixed(1)},${y_mid.toFixed(1)} C ${cp3x.toFixed(1)},${cp3y.toFixed(1)} ${cp4x.toFixed(1)},${cp4y.toFixed(1)} ${x_end.toFixed(1)},${y_end.toFixed(1)}`;

  // Scroll progress range [scrollStart, scrollEnd] across 0..1
  const spanByLevel = [0, 0.22, 0.18, 0.14, 0.12];
  const stepByLevel = [0, 0, 0.14, 0.12, 0.1];
  const scrollStart = Math.min(0.86, parentStart + (stepByLevel[level] || 0));
  const scrollEnd = Math.min(0.99, scrollStart + (spanByLevel[level] || 0.15));

  const node = {
    id: `${side}-node-lvl${level}-${branchIndex}-${x0.toFixed(0)}-${y0.toFixed(0)}`,
    level,
    strokeWidth,
    d,
    x0,
    y0,
    scrollStart,
    scrollEnd,
    children: [],
  };

  if (level < 4) {
    const forkAngles = getForkAngles(x_end, y_end, endAngle, rand, side, viewBoxWidth);
    for (let i = 0; i < 2; i++) {
      node.children.push(
        buildBranchNode(
          x_end,
          y_end,
          forkAngles[i],
          level + 1,
          rand,
          side,
          scrollStart,
          branchIndex * 2 + i,
          viewBoxWidth
        )
      );
    }
  }

  return node;
}

const ScrollBranchPath = memo(function ScrollBranchPath({
  node,
  scrollYProgress,
  targetOpacity,
}) {
  const dashArray = node.level === 4 ? "4 1.5" : undefined;
  const pathLength = useTransform(
    scrollYProgress,
    [node.scrollStart, node.scrollEnd],
    [0, 1]
  );
  const opacity = useTransform(
    scrollYProgress,
    [node.scrollStart, Math.min(1, node.scrollStart + 0.05)],
    [0, targetOpacity]
  );

  return (
    <motion.path
      d={node.d}
      stroke="var(--accent)"
      strokeWidth={node.strokeWidth}
      strokeLinecap="round"
      strokeDasharray={dashArray}
      fill="none"
      style={{ pathLength, opacity }}
    />
  );
});

const RenderBranchNode = memo(function RenderBranchNode({
  node,
  scrollYProgress,
  reducedMotion,
}) {
  const dashArray = node.level === 4 ? "4 1.5" : undefined;
  const targetOpacity = node.level === 4 ? 0.65 : node.level >= 2 ? 0.75 : 0.85;

  const shouldAnimateSway = !reducedMotion && node.level <= 2;
  const baseSwayAmplitude = [0, 0.2, 0.4][node.level] || 0;
  const swayDuration = (node.level === 1 ? 22 : 16) + Math.sin(node.x0 + node.y0) * 2.0;

  const groupStyle = shouldAnimateSway
    ? {
        transformOrigin: `${node.x0.toFixed(1)}px ${node.y0.toFixed(1)}px`,
        transformBox: "view-box",
        "--sway-amp": `${baseSwayAmplitude}deg`,
        animation: `branch-sway ${swayDuration.toFixed(2)}s ease-in-out infinite alternate`,
      }
    : undefined;

  return (
    <g style={groupStyle}>
      {reducedMotion ? (
        <path
          d={node.d}
          stroke="var(--accent)"
          strokeWidth={node.strokeWidth}
          strokeLinecap="round"
          strokeDasharray={dashArray}
          fill="none"
          opacity={targetOpacity}
        />
      ) : (
        <ScrollBranchPath
          node={node}
          scrollYProgress={scrollYProgress}
          targetOpacity={targetOpacity}
        />
      )}
      {node.children.map((child) => (
        <RenderBranchNode
          key={child.id}
          node={child}
          scrollYProgress={scrollYProgress}
          reducedMotion={reducedMotion}
        />
      ))}
    </g>
  );
});

const BranchSide = memo(function BranchSide({ side, scrollYProgress, reducedMotion }) {
  const viewBoxWidth = 240;
  const viewBoxHeight = 1000;

  const systems = useMemo(() => {
    const allSystems = [];
    const branchCount = 16;

    for (let i = 0; i < branchCount; i++) {
      const seed = (side === "left" ? 23 : 59) * 1000 + i * 53;
      const rand = createRandom(seed);
      const interval = viewBoxHeight / branchCount;
      const yBase = interval * i + rand() * (interval * 0.7);
      const startX = side === "left" ? rand() * 10 : viewBoxWidth - rand() * 10;
      const initialAngle =
        side === "left"
          ? 0 + (rand() - 0.5) * 1.6
          : Math.PI + (rand() - 0.5) * 1.6;
      // Distribute start scroll progress from top (0.0) to lower viewport (0.45)
      const rootStart = (i / branchCount) * 0.42 + rand() * 0.08;

      allSystems.push(
        buildBranchNode(startX, yBase, initialAngle, 1, rand, side, rootStart, i, viewBoxWidth)
      );
    }
    return allSystems;
  }, [side]);

  return (
    <div
      className={`hidden md:block absolute top-0 bottom-0 w-44 lg:w-60 pointer-events-none select-none overflow-hidden ${
        side === "left" ? "left-0" : "right-0"
      }`}
      style={{
        opacity: 0.22,
        transform: "translate3d(0, 0, 0)",
      }}
      aria-hidden="true"
    >
      <svg
        width="100%"
        height="100%"
        viewBox={`0 0 ${viewBoxWidth} ${viewBoxHeight}`}
        preserveAspectRatio="none"
        className="w-full h-full"
      >
        <g>
          {systems.map((systemNode) => (
            <RenderBranchNode
              key={systemNode.id}
              node={systemNode}
              scrollYProgress={scrollYProgress}
              reducedMotion={reducedMotion}
            />
          ))}
        </g>
      </svg>
    </div>
  );
});

export default function SideBorders() {
  const { scrollYProgress } = useScroll();
  const reducedMotion = useReducedMotion();

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none z-0"
      aria-hidden="true"
    >
      <BranchSide
        side="left"
        scrollYProgress={scrollYProgress}
        reducedMotion={!!reducedMotion}
      />
      <BranchSide
        side="right"
        scrollYProgress={scrollYProgress}
        reducedMotion={!!reducedMotion}
      />
    </div>
  );
}
