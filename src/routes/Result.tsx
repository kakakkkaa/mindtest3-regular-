import { AnimatePresence, motion } from "framer-motion";
import { Copy, Download, Home, RefreshCw, Share2 } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { Link, Navigate, useNavigate, useParams, useSearchParams } from "react-router-dom";
import CapsuleReveal from "../components/CapsuleReveal";
import ResultCard from "../components/ResultCard";
import { getTest } from "../data/index";
import { decodeAnswer, resolveResult } from "../engine/resultResolver";
import { CATEGORY_META, MOOD_VAR } from "../engine/types";
import { buildResultUrl, canNativeShare, copyLink, nativeShare, saveAsImage } from "../lib/share";

export default function Result() {
  const { id = "" } = useParams();
  const [params] = useSearchParams();
  const nav = useNavigate();
  const cardRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const test = getTest(id);
  const answer = useMemo(() => {
    const token = params.get("a");
    return token ? decodeAnswer(token) : null;
  }, [params]);

  const result = useMemo(
    () => (test && answer !== null ? resolveResult(test, answer) : null),
    [test, answer],
  );

  if (!test) return <Navigate to="/" replace />;
  if (answer === null || !result) return <Navigate to={`/t/${id}`} replace />;

  const mood = MOOD_VAR[CATEGORY_META[test.category].mood];
  const shareUrl = buildResultUrl(test.id, answer);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 1800);
  };

  const onCopy = async () => flash((await copyLink(shareUrl)) ? "링크 복사 완료! 🔗" : "복사 실패 😢");
  const onShare = async () => {
    const ok = await nativeShare(test.shareText, shareUrl);
    if (!ok) onCopy();
  };
  const onSave = async () => {
    if (!cardRef.current) return;
    flash("이미지 만드는 중… 📸");
    const ok = await saveAsImage(cardRef.current, `onepick-${test.id}.png`);
    flash(ok ? "이미지 저장 완료! 🖼️" : "저장 실패 😢");
  };

  return (
    <div className="mx-auto flex min-h-full max-w-md flex-col px-4 pb-16 pt-8">
      {!revealed ? (
        <CapsuleReveal
          color={mood}
          spicy={test.isAdult}
          emoji={test.emoji}
          onReveal={() => setRevealed(true)}
        />
      ) : (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 260, damping: 18 }}
          >
            <ResultCard ref={cardRef} test={test} result={result} moodColor={mood} />

            {/* 공유 문구 */}
            <p className="mt-5 text-center text-[15px] font-medium text-ink/65">“{test.shareText}”</p>

            {/* 공유 액션 */}
            <div className="mt-4 grid grid-cols-3 gap-2">
              {canNativeShare() ? (
                <ActionBtn onClick={onShare} icon={<Share2 size={18} />} label="공유" color={mood} />
              ) : (
                <ActionBtn onClick={onCopy} icon={<Copy size={18} />} label="링크" color={mood} />
              )}
              <ActionBtn onClick={onCopy} icon={<Copy size={18} />} label="링크복사" color={mood} />
              <ActionBtn onClick={onSave} icon={<Download size={18} />} label="이미지" color={mood} />
            </div>

            {/* 다시 / 다른 테스트 */}
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => nav(`/t/${test.id}`)}
                className="jelly-btn flex items-center justify-center gap-1.5 bg-white py-3 text-sm font-bold"
              >
                <RefreshCw size={16} /> 다시하기
              </button>
              <Link
                to="/"
                className="jelly-btn flex items-center justify-center gap-1.5 py-3 text-sm font-bold text-white"
                style={{ background: "var(--grape)" }}
              >
                <Home size={16} /> 다른 테스트
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      )}

      {/* 토스트 */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed inset-x-0 bottom-6 z-50 mx-auto w-fit rounded-pill bg-ink px-5 py-2.5 text-sm font-bold text-white shadow-jelly"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ActionBtn({
  onClick,
  icon,
  label,
  color,
}: {
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  color: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="jelly-btn flex flex-col items-center justify-center gap-1 bg-white py-3 text-xs font-bold"
      style={{ color }}
    >
      {icon}
      {label}
    </button>
  );
}
