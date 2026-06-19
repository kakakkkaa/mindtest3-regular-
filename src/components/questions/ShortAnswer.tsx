import { useState } from "react";
import type { Answer } from "../../engine/resultResolver";
import type { Test } from "../../engine/types";

interface Props {
  test: Test;
  moodColor: string;
  onAnswer: (a: Answer) => void;
}

/** 한 줄 주관식 — 입력 후 리플렉션 결과 */
export default function ShortAnswer({ test, moodColor, onAnswer }: Props) {
  const [text, setText] = useState("");
  const trimmed = text.trim();

  const submit = () => {
    if (!trimmed) return;
    onAnswer(trimmed);
  };

  return (
    <div className="flex flex-col gap-5">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && submit()}
        placeholder={test.placeholder}
        maxLength={40}
        autoFocus
        className="w-full rounded-blob bg-white px-5 py-4 text-center text-[18px] font-medium shadow-jelly outline-none"
        style={{ border: `3px solid ${trimmed ? moodColor : "transparent"}` }}
        aria-label={test.question}
      />

      <button
        type="button"
        onClick={submit}
        disabled={!trimmed}
        className="jelly-btn w-full py-4 text-[17px] font-bold text-white transition-opacity disabled:opacity-40"
        style={{ background: moodColor }}
      >
        이 단어로 결과 보기 🎁
      </button>
    </div>
  );
}
