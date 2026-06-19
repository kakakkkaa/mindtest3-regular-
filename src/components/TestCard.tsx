import { motion } from "framer-motion";
import { Lock } from "lucide-react";
import { CATEGORY_META, MOOD_VAR, type Test } from "../engine/types";

interface Props {
  test: Test;
  locked: boolean; // 성인 카드인데 게이트 미통과
  onClick: () => void;
}

/** 캡슐형 카드 — hover 시 살짝 들썩 */
export default function TestCard({ test, locked, onClick }: Props) {
  const meta = CATEGORY_META[test.category];
  const mood = MOOD_VAR[meta.mood];

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ rotate: 1.5, y: -3 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 400, damping: 18 }}
      className="jelly-btn capsule-card relative flex w-full flex-col items-center gap-2 p-5 text-center"
      style={{ border: `3px solid ${mood}` }}
      aria-label={locked ? `${meta.label} 19금 테스트 (잠김)` : test.teaser}
    >
      {/* 무드색 이모지 배경 */}
      <div
        className="relative flex h-16 w-16 items-center justify-center rounded-pill text-3xl"
        style={{ background: `${mood}22` }}
      >
        <span className={locked ? "locked-blur" : ""}>{test.emoji}</span>
        {locked && (
          <span className="absolute inset-0 flex items-center justify-center">
            <Lock size={22} color={mood} />
          </span>
        )}
      </div>

      <div className={`text-sm font-bold leading-snug ${locked ? "locked-blur" : ""}`}>
        {locked ? "19금 테스트" : test.teaser}
      </div>

      <div className="flex items-center gap-2 font-data text-[11px] text-ink/45">
        <span>#{test.id}</span>
        <span>·</span>
        <span>{test.estSec ?? 5}초</span>
      </div>

      <span
        className="rounded-pill px-2.5 py-0.5 text-[11px] font-bold text-white"
        style={{ background: mood }}
      >
        {meta.label}
      </span>
    </motion.button>
  );
}
