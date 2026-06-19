import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

const COLORS = ["#FF6FB5", "#8B5CF6", "#5AC8FA", "#3DD9B0", "#FFD23F"];

interface Props {
  /** 19금 결과면 하트/불꽃 섞기 */
  spicy?: boolean;
  count?: number;
}

/** 가벼운 SVG 콘페티 — 결과 등장 시 팡 */
export default function Confetti({ spicy = false, count = 14 }: Props) {
  const reduce = useReducedMotion();

  const pieces = useMemo(
    () =>
      Array.from({ length: count }).map((_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.15,
        rotate: Math.random() * 360,
        color: COLORS[i % COLORS.length],
        size: 8 + Math.random() * 8,
        drift: (Math.random() - 0.5) * 120,
        // spicy면 일부를 하트/불꽃 이모지로
        emoji: spicy && i % 3 === 0 ? (i % 2 === 0 ? "❤️" : "🔥") : null,
      })),
    [count, spicy],
  );

  if (reduce) return null;

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((p) => (
        <motion.div
          key={p.id}
          className="confetti-piece"
          style={{ left: `${p.left}%` }}
          initial={{ y: -20, opacity: 1, rotate: p.rotate }}
          animate={{ y: "115%", x: p.drift, opacity: [1, 1, 0], rotate: p.rotate + 220 }}
          transition={{ duration: 1.1 + Math.random() * 0.5, delay: p.delay, ease: "easeOut" }}
        >
          {p.emoji ? (
            <span style={{ fontSize: p.size + 4 }}>{p.emoji}</span>
          ) : (
            <span
              style={{
                display: "block",
                width: p.size,
                height: p.size * 0.6,
                background: p.color,
                borderRadius: 3,
              }}
            />
          )}
        </motion.div>
      ))}
    </div>
  );
}
