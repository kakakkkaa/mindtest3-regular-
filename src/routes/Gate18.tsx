import { motion } from "framer-motion";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useSession } from "../store/session";

export default function Gate18() {
  const nav = useNavigate();
  const [params] = useSearchParams();
  const unlockAdult = useSession((s) => s.unlockAdult);
  const next = params.get("next");

  const enter = () => {
    unlockAdult();
    if (next) nav(`/t/${next}`, { replace: true });
    else nav("/", { replace: true });
  };

  return (
    <div className="mx-auto flex min-h-full max-w-md flex-col items-center justify-center px-5 text-center">
      <motion.div
        initial={{ scale: 0.85, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 280, damping: 16 }}
        className="capsule-card w-full p-8"
        style={{ border: "3px solid var(--cherry)" }}
      >
        <div className="mb-3 text-6xl">🔞</div>
        <h1 className="mb-3 font-display text-[24px]" style={{ color: "var(--cherry)" }}>
          이 테스트는 19금
        </h1>
        <p className="mb-2 text-[16px] text-ink/80">
          연애·친밀 주제가 포함돼요.
          <br />
          만 19세 이상인가요?
        </p>
        <p className="mb-7 text-xs text-ink/45">재미용 테스트예요. 심리·의학적 진단이 아닙니다.</p>

        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={enter}
            className="jelly-btn w-full py-4 text-[17px] font-bold text-white"
            style={{ background: "var(--cherry)" }}
          >
            19세 이상이에요 → 입장
          </button>
          <button
            type="button"
            onClick={() => nav("/", { replace: true })}
            className="jelly-btn w-full bg-white py-3.5 text-[16px] font-bold text-ink/70"
          >
            돌아가기
          </button>
        </div>
      </motion.div>
    </div>
  );
}
