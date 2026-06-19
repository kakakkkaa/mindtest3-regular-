import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import Confetti from "./Confetti";

interface Props {
  /** 캡슐/콘페티 무드색 (19금이면 cherry) */
  color: string;
  spicy?: boolean;
  /** 리빌 완료 시 콜백 (결과 카드 등장) */
  onReveal: () => void;
  /** 캡슐 안에 보일 대표 이모지 */
  emoji: string;
}

type Phase = "drop" | "wobble" | "crack" | "done";

/**
 * 시그니처 "가챠 캡슐 리빌":
 * 캡슐이 위에서 또르르 떨어져 → 말랑 흔들 → 톡! 반으로 갈라지며 결과 등장 + 콘페티.
 * prefers-reduced-motion이면 애니 생략하고 즉시 onReveal.
 */
export default function CapsuleReveal({ color, spicy = false, onReveal, emoji }: Props) {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("drop");
  const [burst, setBurst] = useState(false);

  // onReveal을 ref로 고정 → 매 렌더마다 콜백이 새로 생겨도 타이머가 끊기지 않음
  const onRevealRef = useRef(onReveal);
  onRevealRef.current = onReveal;

  useEffect(() => {
    const fire = () => onRevealRef.current();
    if (reduce) {
      // 모션 끄기: 캡슐 애니 생략, 결과 카드 페이드인만
      const t = setTimeout(fire, 120);
      return () => clearTimeout(t);
    }
    const timers: ReturnType<typeof setTimeout>[] = [];
    timers.push(setTimeout(() => setPhase("wobble"), 650));
    timers.push(setTimeout(() => setPhase("crack"), 1150));
    timers.push(
      setTimeout(() => {
        setBurst(true);
        setPhase("done");
      }, 1450),
    );
    timers.push(setTimeout(fire, 1750));
    return () => timers.forEach(clearTimeout);
  }, [reduce]);

  if (reduce) {
    return (
      <div className="flex h-48 items-center justify-center">
        <div className="text-5xl">{emoji}</div>
      </div>
    );
  }

  return (
    <div className="relative flex h-64 items-center justify-center">
      {burst && <Confetti spicy={spicy} />}

      <motion.div
        initial={{ y: -260, scale: 0.8 }}
        animate={
          phase === "drop"
            ? { y: 0, scale: 1 }
            : phase === "wobble"
              ? { y: 0, rotate: [0, -8, 8, -5, 5, 0] }
              : phase === "crack"
                ? { scale: [1, 1.12, 1], y: 0 }
                : { opacity: 0, scale: 0.6, y: 10 }
        }
        transition={
          phase === "drop"
            ? { type: "spring", stiffness: 300, damping: 18 }
            : phase === "wobble"
              ? { duration: 0.45 }
              : { duration: 0.3 }
        }
        className="capsule-shell"
        style={{ background: "#fff" }}
      >
        {/* 위 반쪽: 무드색 */}
        <motion.div
          className="capsule-top"
          style={{ background: color }}
          animate={phase === "done" ? { y: -60, rotate: -12, opacity: 0 } : {}}
          transition={{ duration: 0.25 }}
        />
        <motion.div
          className="capsule-bottom"
          animate={phase === "done" ? { y: 60, opacity: 0 } : {}}
          transition={{ duration: 0.25 }}
        />
        <div className="absolute inset-0 z-[3] flex items-center justify-center text-4xl">
          {emoji}
        </div>
      </motion.div>
    </div>
  );
}
