import { motion } from "framer-motion";
import { useState } from "react";
import type { Answer } from "../../engine/resultResolver";
import type { Test } from "../../engine/types";

interface Props {
  test: Test;
  moodColor: string;
  onAnswer: (a: Answer) => void;
}

/** 밸런스 2택 — 큰 버튼 둘, 가운데 VS */
export default function ThisOrThat({ test, moodColor, onAnswer }: Props) {
  const [picked, setPicked] = useState<string | null>(null);
  const opts = test.options ?? [];

  const choose = (key: string) => {
    if (picked) return;
    setPicked(key);
    setTimeout(() => onAnswer(key), 320);
  };

  return (
    <div className="relative flex flex-col gap-3 sm:flex-row">
      {opts.map((o, i) => {
        const isPicked = picked === o.key;
        const c = i === 0 ? moodColor : "var(--grape)";
        return (
          <motion.button
            key={o.key}
            type="button"
            onClick={() => choose(o.key)}
            whileTap={{ scale: 0.96 }}
            animate={isPicked ? { scale: [1, 1.05, 1] } : picked ? { opacity: 0.45 } : {}}
            className="jelly-btn flex flex-1 flex-col items-center justify-center gap-2 px-5 py-8 text-center text-[18px] font-bold text-white"
            style={{ background: c, minHeight: 140 }}
          >
            {o.label}
          </motion.button>
        );
      })}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 sm:block">
        <span className="font-display rounded-pill bg-white px-3 py-1 text-sm text-ink shadow-jelly">
          VS
        </span>
      </div>
    </div>
  );
}
