import { motion } from "framer-motion";
import { Dices, Info } from "lucide-react";
import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import CategoryChips from "../components/CategoryChips";
import TestCard from "../components/TestCard";
import { TESTS, TOTAL } from "../data/index";
import { CATEGORY_META, type Category } from "../engine/types";
import { pickRandom } from "../lib/shuffle";
import { useSession } from "../store/session";

export default function Home() {
  const nav = useNavigate();
  const adultUnlocked = useSession((s) => s.adultUnlocked);
  const [active, setActive] = useState<Category | "all">("all");

  // 실제로 존재하는 카테고리만 칩으로
  const categories = useMemo(() => {
    const present = new Set(TESTS.map((t) => t.category));
    return (Object.keys(CATEGORY_META) as Category[]).filter((c) => present.has(c));
  }, []);

  const filtered = useMemo(
    () => (active === "all" ? TESTS : TESTS.filter((t) => t.category === active)),
    [active],
  );

  const openTest = (id: string, isAdult: boolean) => {
    if (isAdult && !adultUnlocked) {
      nav(`/gate?next=${encodeURIComponent(id)}`);
    } else {
      nav(`/t/${id}`);
    }
  };

  const randomPick = () => {
    const pool = adultUnlocked ? TESTS : TESTS.filter((t) => !t.isAdult);
    const t = pickRandom(pool);
    if (t) openTest(t.id, t.isAdult);
  };

  return (
    <div className="mx-auto min-h-full max-w-2xl px-4 pb-16 pt-8">
      {/* 헤더 */}
      <header className="mb-6 text-center">
        <motion.h1
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: "spring", stiffness: 300, damping: 16 }}
          className="font-display text-[34px] leading-none"
        >
          <span style={{ color: "var(--grape)" }}>원</span>
          <span style={{ color: "var(--bubble)" }}>픽</span>
          <span className="ml-2 align-middle text-2xl">🍬</span>
        </motion.h1>
        <p className="mt-2 text-[15px] text-ink/60">고민 말고, 원픽. 문제는 딱 하나, 결과는 5초.</p>
        <p className="mt-1 font-data text-xs text-ink/40">테스트 {TOTAL}종</p>
      </header>

      {/* 랜덤 + About */}
      <div className="mb-5 flex gap-2">
        <button
          type="button"
          onClick={randomPick}
          className="jelly-btn flex flex-1 items-center justify-center gap-2 py-3.5 text-[16px] font-bold text-white"
          style={{ background: "var(--bubble)" }}
        >
          <Dices size={20} /> 랜덤 원픽
        </button>
        <Link
          to="/about"
          className="jelly-btn flex items-center justify-center bg-white px-4"
          aria-label="소개"
        >
          <Info size={20} style={{ color: "var(--grape)" }} />
        </Link>
      </div>

      {/* 카테고리 필터 */}
      <div className="mb-5">
        <CategoryChips categories={categories} active={active} onChange={setActive} />
      </div>

      {/* 카드 그리드 */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {filtered.map((t) => (
          <TestCard
            key={t.id}
            test={t}
            locked={t.isAdult && !adultUnlocked}
            onClick={() => openTest(t.id, t.isAdult)}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-ink/40">이 카테고리엔 아직 테스트가 없어요.</p>
      )}
    </div>
  );
}
