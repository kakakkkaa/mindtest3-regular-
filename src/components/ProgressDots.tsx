interface Props {
  total: number;
  current: number; // 0-based
  color?: string;
}

/** (옵션) 단순 진행 점 — 한 문제라 보통 1개지만 형식 일관성을 위해 제공 */
export default function ProgressDots({ total, current, color = "var(--grape)" }: Props) {
  return (
    <div className="flex justify-center gap-1.5" aria-hidden>
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className="h-2 rounded-pill transition-all"
          style={{
            width: i === current ? 20 : 8,
            background: i <= current ? color : "rgba(43,37,64,.15)",
          }}
        />
      ))}
    </div>
  );
}
