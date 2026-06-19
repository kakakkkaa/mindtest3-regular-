import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useNavigate, useParams } from "react-router-dom";
import ImageChoice from "../components/questions/ImageChoice";
import MultiChoice from "../components/questions/MultiChoice";
import Ranking from "../components/questions/Ranking";
import ScaleItem from "../components/questions/ScaleItem";
import ShortAnswer from "../components/questions/ShortAnswer";
import ThisOrThat from "../components/questions/ThisOrThat";
import { getTest } from "../data/index";
import { encodeAnswer, type Answer } from "../engine/resultResolver";
import { CATEGORY_META, MOOD_VAR } from "../engine/types";
import { useSession } from "../store/session";

export default function Test() {
  const { id = "" } = useParams();
  const nav = useNavigate();
  const adultUnlocked = useSession((s) => s.adultUnlocked);
  const test = getTest(id);
  const [started, setStarted] = useState(false);

  if (!test) return <Navigate to="/" replace />;
  // 성인 테스트인데 게이트 미통과 → 게이트로
  if (test.isAdult && !adultUnlocked) {
    return <Navigate to={`/gate?next=${encodeURIComponent(id)}`} replace />;
  }

  const mood = MOOD_VAR[CATEGORY_META[test.category].mood];

  const handleAnswer = (a: Answer) => {
    nav(`/r/${test.id}?a=${encodeURIComponent(encodeAnswer(a))}`);
  };

  const renderer = () => {
    const props = { test, moodColor: mood, onAnswer: handleAnswer };
    switch (test.format) {
      case "multi_choice":
        return <MultiChoice {...props} />;
      case "this_or_that":
        return <ThisOrThat {...props} />;
      case "image_choice":
        return <ImageChoice {...props} />;
      case "ranking":
        return <Ranking {...props} />;
      case "scale":
        return <ScaleItem {...props} />;
      case "short_answer":
        return <ShortAnswer {...props} />;
    }
  };

  return (
    <div className="mx-auto min-h-full max-w-md px-4 pb-16 pt-5">
      <Link to="/" className="mb-4 inline-flex items-center gap-1 text-sm text-ink/50">
        <ArrowLeft size={16} /> 다른 테스트
      </Link>

      <AnimatePresence mode="wait">
        {!started ? (
          <motion.div
            key="intro"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col items-center pt-16 text-center"
          >
            <div className="mb-4 text-7xl">{test.emoji}</div>
            <span
              className="mb-3 rounded-pill px-3 py-1 text-xs font-bold text-white"
              style={{ background: mood }}
            >
              {CATEGORY_META[test.category].label}
            </span>
            <p className="mb-8 text-[19px] font-bold text-ink/80">{test.teaser}</p>
            <button
              type="button"
              onClick={() => setStarted(true)}
              className="jelly-btn w-full py-4 text-[18px] font-bold text-white"
              style={{ background: mood }}
            >
              시작하기
            </button>
            <p className="mt-3 font-data text-xs text-ink/40">예상 {test.estSec ?? 5}초 · 문제 단 1개</p>
          </motion.div>
        ) : (
          <motion.div
            key="question"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2 }}
          >
            <h1 className="mb-6 text-center font-display text-[24px] leading-snug">{test.question}</h1>
            {renderer()}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
