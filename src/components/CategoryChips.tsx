import { CATEGORY_META, MOOD_VAR, type Category } from "../engine/types";

interface Props {
  categories: Category[];
  active: Category | "all";
  onChange: (c: Category | "all") => void;
}

/** 카테고리 필터 칩 */
export default function CategoryChips({ categories, active, onChange }: Props) {
  const chip = (key: Category | "all", label: string, mood?: string) => {
    const isActive = active === key;
    return (
      <button
        key={key}
        type="button"
        onClick={() => onChange(key)}
        className="jelly-btn shrink-0 rounded-pill px-4 py-2 text-sm font-bold transition-colors"
        style={
          isActive
            ? { background: mood ?? "var(--grape)", color: "#fff" }
            : { background: "#fff", color: "var(--ink)", boxShadow: "none", border: "2px solid rgba(43,37,64,.1)" }
        }
        aria-pressed={isActive}
      >
        {label}
      </button>
    );
  };

  return (
    <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
      {chip("all", "전체")}
      {categories.map((c) => chip(c, CATEGORY_META[c].label, MOOD_VAR[CATEGORY_META[c].mood]))}
    </div>
  );
}
