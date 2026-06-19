import { create } from "zustand";

interface SessionState {
  /** 18+ 게이트 통과 여부 (세션 한정). sessionStorage에 동기화. */
  adultUnlocked: boolean;
  unlockAdult: () => void;
  lockAdult: () => void;
}

const SS_KEY = "onepick.adultUnlocked";

function readInitial(): boolean {
  try {
    return sessionStorage.getItem(SS_KEY) === "true";
  } catch {
    return false;
  }
}

export const useSession = create<SessionState>((set) => ({
  adultUnlocked: readInitial(),
  unlockAdult: () => {
    try {
      sessionStorage.setItem(SS_KEY, "true");
    } catch {
      /* sessionStorage 불가 환경 무시 */
    }
    set({ adultUnlocked: true });
  },
  lockAdult: () => {
    try {
      sessionStorage.removeItem(SS_KEY);
    } catch {
      /* noop */
    }
    set({ adultUnlocked: false });
  },
}));
