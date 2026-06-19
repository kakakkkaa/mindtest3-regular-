import type { Result, Test } from "./types";

/**
 * 사용자 답(answer)을 받아 결과 Result를 산출한다.
 *
 * answer 포맷(형식별):
 * - per_option (multi_choice·this_or_that·image_choice): 선택한 option.key (string)
 * - per_order (ranking): 사용자가 정렬한 key 배열(string[]) — [0]이 1순위
 * - range (scale): 슬라이더 숫자값 (number)
 * - reflection (short_answer): 입력 문자열 (string)
 */
export type Answer = string | string[] | number;

export function resolveResult(test: Test, answer: Answer): Result | null {
  switch (test.resultMode) {
    case "per_option": {
      const key = answer as string;
      const opt = test.options?.find((o) => o.key === key);
      return opt?.result ?? null;
    }

    case "per_order": {
      const order = answer as string[];
      const topKey = order?.[0];
      if (!topKey) return null;
      return test.topResults?.[topKey] ?? null;
    }

    case "range": {
      const value = Number(answer);
      const ranges = [...(test.ranges ?? [])].sort((a, b) => a.upTo - b.upTo);
      // 값이 가장 작은 upTo 이하인 첫 구간
      const hit = ranges.find((r) => value <= r.upTo);
      return hit?.result ?? ranges[ranges.length - 1]?.result ?? null;
    }

    case "reflection": {
      if (!test.reflection) return null;
      const input = String(answer ?? "").trim();
      // 입력 단어를 결과 문구에 끼워넣어 개인화 ({입력} 치환)
      const body = test.reflection.body.replaceAll("{입력}", input || "그 단어");
      return { title: test.reflection.title, body };
    }

    default:
      return null;
  }
}

/** 공유 링크용: 답을 짧은 토큰으로 직렬화/역직렬화 */
export function encodeAnswer(answer: Answer): string {
  if (Array.isArray(answer)) return "o:" + answer.join("-");
  if (typeof answer === "number") return "n:" + answer;
  return "s:" + encodeURIComponent(String(answer));
}

export function decodeAnswer(token: string): Answer {
  if (token.startsWith("o:")) return token.slice(2).split("-").filter(Boolean);
  if (token.startsWith("n:")) return Number(token.slice(2));
  if (token.startsWith("s:")) return decodeURIComponent(token.slice(2));
  // 폴백: 단순 문자열
  return token;
}
