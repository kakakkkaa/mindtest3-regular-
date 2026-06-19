import { useState } from "react";
import type { Answer } from "../../engine/resultResolver";
import type { Test } from "../../engine/types";

interface Props {
  test: Test;
  moodColor: string;
  onAnswer: (a: Answer) => void;
}

/** 슬라이더 — 0~max 값, 구간별 결과 */
export default function ScaleItem({ test, moodColor, onAnswer }: Props) {
  const min = test.min ?? 0;
  const max = test.max ?? 100;
  const [value, setValue] = useState(Math.round((min + max) / 2));
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div className="flex flex-col gap-6">
      <div className="text-center">
        <span className="font-data text-5xl font-bold" style={{ color: moodColor }}>
          {value}
        </span>
        <span className="ml-1 font-data text-2xl text-ink/50">{test.unit}</span>
      </div>

      <div className="px-1">
        <input
          type="range"
          min={min}
          max={max}
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          aria-label={test.question}
          className="w-full cursor-pointer appearance-none rounded-pill"
          style={{
            height: 14,
            background: `linear-gradient(to right, ${moodColor} ${pct}%, rgba(43,37,64,.12) ${pct}%)`,
          }}
        />
        <div className="mt-2 flex justify-between font-data text-xs text-ink/45">
          <span>{min}{test.unit}</span>
          <span>{max}{test.unit}</span>
        </div>
      </div>

      <button
        type="button"
        onClick={() => onAnswer(value)}
        className="jelly-btn w-full py-4 text-[17px] font-bold text-white"
        style={{ background: moodColor }}
      >
        결과 보기 🎁
      </button>

      <style>{`
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 30px; height: 30px;
          border-radius: 999px;
          background: #fff;
          border: 4px solid ${moodColor};
          box-shadow: 0 4px 10px rgba(43,37,64,.25);
          cursor: pointer;
        }
        input[type="range"]::-moz-range-thumb {
          width: 30px; height: 30px;
          border-radius: 999px;
          background: #fff;
          border: 4px solid ${moodColor};
          box-shadow: 0 4px 10px rgba(43,37,64,.25);
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}
