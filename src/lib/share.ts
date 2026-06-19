import { toPng } from "html-to-image";
import { encodeAnswer, type Answer } from "../engine/resultResolver";

/** 결과 재현용 공유 링크 생성 (#/r/:id?a=토큰) */
export function buildResultUrl(id: string, answer: Answer): string {
  const token = encodeAnswer(answer);
  const base = `${location.origin}${location.pathname}`;
  return `${base}#/r/${id}?a=${encodeURIComponent(token)}`;
}

/** 클립보드에 링크 복사 (성공 여부 반환) */
export async function copyLink(url: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(url);
    return true;
  } catch {
    // 폴백: 임시 textarea
    try {
      const ta = document.createElement("textarea");
      ta.value = url;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      return true;
    } catch {
      return false;
    }
  }
}

/** Web Share API (가능할 때만) */
export async function nativeShare(text: string, url: string): Promise<boolean> {
  if (!navigator.share) return false;
  try {
    await navigator.share({ title: "원픽 ONE PICK", text, url });
    return true;
  } catch {
    return false; // 사용자가 취소했거나 미지원
  }
}

export function canNativeShare(): boolean {
  return typeof navigator !== "undefined" && !!navigator.share;
}

/** 결과 카드 DOM을 PNG로 캡처해 다운로드 */
export async function saveAsImage(node: HTMLElement, filename = "onepick-result.png"): Promise<boolean> {
  try {
    const dataUrl = await toPng(node, {
      pixelRatio: 2,
      cacheBust: true,
      backgroundColor: "#FFF7FB",
    });
    const a = document.createElement("a");
    a.href = dataUrl;
    a.download = filename;
    a.click();
    return true;
  } catch (e) {
    console.error("이미지 저장 실패", e);
    return false;
  }
}
