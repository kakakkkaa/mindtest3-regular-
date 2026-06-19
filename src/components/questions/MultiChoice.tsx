import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { useState } from "react";
import type { Answer } from "../../engine/resultResolver";
import type { Test } from "../../engine/types";

interface Props {
  test: Test;
  moodColor: string;
  onAnswer: (a: Answer) => void;
}

/** 객관식 택1 — 탭 즉시 도장 "톡" 후 결과로 */
export default function MultiChoice({ test, moodColor, onAnswer }: Props) {
  const [picked, setPicked] = useState<string | null>(null);

  const choose = (key: string) => {
    if (picked) return;
    setPicked(key);
    setTimeout(() => onAnswer(key), 320);
  };

  return (
    <div className="flex flex-col gap-3">
      {test.options?.map((o) => {
        const isPicked = picked === o.key;
        return (
          <motion.button
            key={o.key}
            type="button"
            onClick={() => choose(o.key)}
            whileTap={{ scale: 0.96 }}
            animate={isPicked ? { scale: [1, 1.04, 1] } : {}}
            className="jelly-btn relative w-full bg-white px-5 py-4 text-left text-[17px] font-medium"
            style={isPicked ? { border: `3px solid ${moodColor}` } : { border: "3px solid transparent" }}
          >
            {o.label}
            {isPicked && (
              <motion.span
                initial={{ scale: 0, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 14 }}
                className="absolute right-4 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-pill text-white"
                style={{ background: moodColor }}
              >
                <Check size={16} strokeWidth={3} />
              </motion.span>
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
