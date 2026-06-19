import { forwardRef } from "react";
import type { Result, Test } from "../engine/types";

interface Props {
  test: Test;
  result: Result;
  moodColor: string;
}

/** 결과 제목·본문 카드. ref로 캡처(이미지 저장) 대상이 된다. */
const ResultCard = forwardRef<HTMLDivElement, Props>(({ test, result, moodColor }, ref) => {
  return (
    <div
      ref={ref}
      className="capsule-card relative mx-auto w-full max-w-md overflow-hidden p-7"
      style={{ border: `3px solid ${moodColor}` }}
    >
      {/* 무드색 헤더 바 */}
      <div className="absolute inset-x-0 top-0 h-2" style={{ background: moodColor }} />

      <div className="mb-3 flex items-center justify-between">
        <span className="font-data text-xs text-ink/50">#{test.id}</span>
        <span
          className="rounded-pill px-3 py-1 text-xs font-bold text-white"
          style={{ background: moodColor }}
        >
          {test.title}
        </span>
      </div>

      <div className="mb-4 text-center text-6xl">{test.emoji}</div>

      <h2 className="mb-3 text-center font-display text-[28px] leading-tight" style={{ color: moodColor }}>
        {result.title}
      </h2>

      <p className="whitespace-pre-line text-center text-[17px] text-ink/85">{result.body}</p>

      <div className="mt-5 border-t border-ink/10 pt-3 text-center font-data text-xs text-ink/40">
        원픽 ONE PICK · 고민 말고, 원픽.
      </div>
    </div>
  );
});

ResultCard.displayName = "ResultCard";
export default ResultCard;
