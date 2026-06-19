import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { COUNT_BY_FORMAT, TOTAL } from "../data/index";

const FORMAT_LABEL: Record<string, string> = {
  multi_choice: "객관식 택1",
  this_or_that: "밸런스 2택",
  image_choice: "이미지 고르기",
  ranking: "순서 정하기",
  scale: "슬라이더",
  short_answer: "한 줄 주관식",
};

export default function About() {
  return (
    <div className="mx-auto min-h-full max-w-md px-5 pb-16 pt-6">
      <Link to="/" className="mb-6 inline-flex items-center gap-1 text-sm text-ink/50">
        <ArrowLeft size={16} /> 홈으로
      </Link>

      <div className="mb-2 text-5xl">🍬</div>
      <h1 className="mb-1 font-display text-[28px]">
        <span style={{ color: "var(--grape)" }}>원</span>
        <span style={{ color: "var(--bubble)" }}>픽</span> ONE PICK
      </h1>
      <p className="mb-6 text-[16px] text-ink/70">고민 말고, 원픽.</p>

      <div className="capsule-card mb-4 bg-white p-6 text-[15px] leading-relaxed text-ink/80">
        <p className="mb-3">
          문제는 <b>딱 하나</b>, 결과는 <b>5초</b>. 보기를 탭하면 캡슐이 톡 갈라지며 결과가 튀어나와요.
          친구한테 “넌 뭐 나왔어?” 던지기 딱 좋은, 가볍고 위트 있는 심리테스트.
        </p>
        <p>객관식·밸런스·이미지·순서·슬라이더·주관식까지 여섯 가지 형식을 골고루 섞었어요.</p>
      </div>

      <div className="capsule-card mb-4 bg-white p-6">
        <p className="mb-3 font-display text-lg">지금 담긴 테스트</p>
        <p className="mb-3 font-data text-3xl font-bold" style={{ color: "var(--bubble)" }}>
          {TOTAL}종
        </p>
        <ul className="flex flex-col gap-1 text-sm text-ink/70">
          {Object.entries(COUNT_BY_FORMAT).map(([fmt, n]) => (
            <li key={fmt} className="flex justify-between">
              <span>{FORMAT_LABEL[fmt] ?? fmt}</span>
              <span className="font-data text-ink/45">{n}</span>
            </li>
          ))}
        </ul>
      </div>

      <p className="rounded-blob bg-white/60 p-4 text-center text-xs text-ink/45">
        ⚠️ 재미용 테스트예요. 심리·의학적 진단이 아닙니다.
      </p>
    </div>
  );
}
