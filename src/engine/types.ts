export type Format =
  | "multi_choice"
  | "this_or_that"
  | "image_choice"
  | "ranking"
  | "scale"
  | "short_answer";

export type Category =
  | "love"
  | "personality"
  | "daily"
  | "food"
  | "friends"
  | "money_work"
  | "dream"
  | "weird"
  | "relationship"
  | "balance"
  | "adult";

export interface Result {
  title: string;
  body: string; // 2~4문장
}

export interface Option {
  key: string; // "a" | "b" | ...
  label: string; // 보기 텍스트(이모지 포함 가능)
  image?: string; // image_choice 전용: 이모지 1개 또는 일러스트 키/SVG path
  result?: Result; // per_option 모드에서 사용
}

export interface RankItem {
  key: string;
  label: string;
}

export interface ScaleRange {
  upTo: number; // 0..upTo 구간
  result: Result;
}

export type ResultMode = "per_option" | "per_order" | "range" | "reflection";

export interface Test {
  id: string; // "0001" ~ "0500" (4자리)
  category: Category;
  isAdult: boolean; // adult면 true
  format: Format;
  emoji: string; // 카드 대표 이모지
  teaser: string; // 답하기 전 안내 한 줄
  title: string; // 결과 화면에서 공개되는 진짜 제목
  question: string; // 실제 질문

  // 형식별 필드
  options?: Option[]; // multi_choice | this_or_that | image_choice
  items?: RankItem[]; // ranking
  topResults?: Record<string, Result>; // ranking: 1순위 key → 결과
  min?: number;
  max?: number;
  unit?: string; // scale
  ranges?: ScaleRange[]; // scale
  placeholder?: string; // short_answer 입력 힌트
  reflection?: Result; // short_answer: 입력과 무관하게 보여줄 해석

  resultMode: ResultMode;
  shareText: string; // 공유/캡처용 한 줄
  estSec?: number; // 예상 소요(기본 5)
}

/** 카테고리 메타데이터 (무드색·라벨) */
export interface CategoryMeta {
  code: Category;
  label: string;
  mood: "bubble" | "grape" | "sky" | "mint" | "lemon" | "cherry";
}

export const CATEGORY_META: Record<Category, CategoryMeta> = {
  love: { code: "love", label: "연애·썸", mood: "bubble" },
  personality: { code: "personality", label: "성격·내면", mood: "grape" },
  daily: { code: "daily", label: "일상·취향", mood: "sky" },
  food: { code: "food", label: "먹부림", mood: "lemon" },
  friends: { code: "friends", label: "친구·관계", mood: "mint" },
  money_work: { code: "money_work", label: "돈·일·욕망", mood: "lemon" },
  dream: { code: "dream", label: "미래·상상", mood: "sky" },
  weird: { code: "weird", label: "4차원·엉뚱", mood: "grape" },
  relationship: { code: "relationship", label: "관계 일반", mood: "mint" },
  balance: { code: "balance", label: "밸런스 게임", mood: "bubble" },
  adult: { code: "adult", label: "19금 스파이시", mood: "cherry" },
};

/** mood 토큰 → 실제 CSS 변수명 */
export const MOOD_VAR: Record<CategoryMeta["mood"], string> = {
  bubble: "var(--bubble)",
  grape: "var(--grape)",
  sky: "var(--sky)",
  mint: "var(--mint)",
  lemon: "var(--lemon)",
  cherry: "var(--cherry)",
};
