import { motion } from "framer-motion";
import { useState } from "react";
import type { Answer } from "../../engine/resultResolver";
import type { Test } from "../../engine/types";

interface Props {
  test: Test;
  moodColor: string;
  onAnswer: (a: Answer) => void;
}

/** 이미지(이모지) 고르기 — 2×N 그리드 */
export default function ImageChoice({ test, moodColor, onAnswer }: Props) {
  const [picked, setPicked] = useState<string | null>(null);

  const choose = (key: string) => {
    if (picked) return;
    setPicked(key);
    setTimeout(() => onAnswer(key), 320);
  };

  return (
    <div className="grid grid-cols-2 gap-3">
      {test.options?.map((o) => {
        const isPicked = picked === o.key;
        return (
          <motion.button
            key={o.key}
            type="button"
            onClick={() => choose(o.key)}
            whileTap={{ scale: 0.95 }}
            whileHover={{ rotate: 1.5 }}
            animate={isPicked ? { scale: [1, 1.06, 1] } : picked ? { opacity: 0.45 } : {}}
            className="jelly-btn flex aspect-square flex-col items-center justify-center gap-2 bg-white p-3"
            style={isPicked ? { border: `3px solid ${moodColor}` } : { border: "3px solid transparent" }}
          >
            <span className="text-5xl">{o.image}</span>
            <span className="text-center text-sm font-bold leading-tight">{o.label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
