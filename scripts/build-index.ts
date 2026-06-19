/**
 * tests/*.json 을 읽어 src/data/index.ts(전체 목록 + 카운트)를 생성하고,
 * 스키마를 위반한 파일은 빌드 시 에러로 잡는다.
 *
 * 실행: tsx scripts/build-index.ts
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const TESTS_DIR = path.join(ROOT, "src", "data", "tests");
const OUT_FILE = path.join(ROOT, "src", "data", "index.ts");

const FORMATS = [
  "multi_choice",
  "this_or_that",
  "image_choice",
  "ranking",
  "scale",
  "short_answer",
] as const;

const CATEGORIES = [
  "love",
  "personality",
  "daily",
  "food",
  "friends",
  "money_work",
  "dream",
  "weird",
  "relationship",
  "balance",
  "adult",
] as const;

type AnyTest = Record<string, any>;

const errors: string[] = [];

function fail(file: string, msg: string) {
  errors.push(`  ✗ ${file}: ${msg}`);
}

/** 한 테스트 파일의 스키마를 검증한다. */
function validate(file: string, t: AnyTest) {
  const id = t.id ?? "(no id)";

  // 공통 필수 필드
  for (const f of ["id", "category", "isAdult", "format", "emoji", "teaser", "title", "question", "resultMode", "shareText"]) {
    if (t[f] === undefined || t[f] === null || t[f] === "") fail(file, `필수 필드 누락: ${f}`);
  }
  if (!/^\d{4}$/.test(String(t.id))) fail(file, `id는 4자리 숫자 문자열이어야 함 (got: ${id})`);
  if (!CATEGORIES.includes(t.category)) fail(file, `알 수 없는 category: ${t.category}`);
  if (!FORMATS.includes(t.format)) fail(file, `알 수 없는 format: ${t.format}`);
  if (t.category === "adult" && t.isAdult !== true) fail(file, `adult 카테고리는 isAdult:true 여야 함`);

  // 형식 × resultMode 검증
  switch (t.format) {
    case "multi_choice":
    case "this_or_that":
    case "image_choice": {
      if (t.resultMode !== "per_option") fail(file, `${t.format}는 resultMode=per_option 이어야 함`);
      if (!Array.isArray(t.options) || t.options.length < 2)
        fail(file, `options가 2개 이상 필요`);
      else
        t.options.forEach((o: AnyTest, i: number) => {
          if (!o.key || !o.label) fail(file, `options[${i}] key/label 누락`);
          if (!o.result?.title || !o.result?.body)
            fail(file, `options[${i}](${o.key}) result 누락 — 모든 보기에 결과 필요`);
          if (t.format === "image_choice" && !o.image)
            fail(file, `image_choice options[${i}] image 누락`);
        });
      break;
    }
    case "ranking": {
      if (t.resultMode !== "per_order") fail(file, `ranking은 resultMode=per_order 이어야 함`);
      if (!Array.isArray(t.items) || t.items.length < 2) fail(file, `items가 2개 이상 필요`);
      if (!t.topResults || typeof t.topResults !== "object")
        fail(file, `topResults 누락`);
      else
        (t.items ?? []).forEach((it: AnyTest) => {
          const r = t.topResults?.[it.key];
          if (!r?.title || !r?.body) fail(file, `topResults["${it.key}"] 결과 누락`);
        });
      break;
    }
    case "scale": {
      if (t.resultMode !== "range") fail(file, `scale은 resultMode=range 이어야 함`);
      if (typeof t.min !== "number" || typeof t.max !== "number")
        fail(file, `scale은 min/max(number) 필요`);
      if (!Array.isArray(t.ranges) || t.ranges.length < 1) fail(file, `ranges 누락`);
      else {
        const maxUpTo = Math.max(...t.ranges.map((r: AnyTest) => r.upTo));
        if (maxUpTo < t.max) fail(file, `ranges가 max(${t.max})까지 덮지 못함 (최대 upTo=${maxUpTo})`);
        t.ranges.forEach((r: AnyTest, i: number) => {
          if (typeof r.upTo !== "number") fail(file, `ranges[${i}].upTo 숫자 아님`);
          if (!r.result?.title || !r.result?.body) fail(file, `ranges[${i}] result 누락`);
        });
      }
      break;
    }
    case "short_answer": {
      if (t.resultMode !== "reflection") fail(file, `short_answer는 resultMode=reflection 이어야 함`);
      if (!t.reflection?.title || !t.reflection?.body) fail(file, `reflection 누락`);
      break;
    }
  }
}

function main() {
  if (!fs.existsSync(TESTS_DIR)) {
    console.error(`테스트 디렉터리 없음: ${TESTS_DIR}`);
    process.exit(1);
  }

  const files = fs
    .readdirSync(TESTS_DIR)
    .filter((f) => f.endsWith(".json"))
    .sort();

  const tests: AnyTest[] = [];
  const seenIds = new Set<string>();

  for (const file of files) {
    const full = path.join(TESTS_DIR, file);
    let parsed: AnyTest;
    try {
      parsed = JSON.parse(fs.readFileSync(full, "utf-8"));
    } catch (e) {
      fail(file, `JSON 파싱 실패: ${(e as Error).message}`);
      continue;
    }
    if (seenIds.has(parsed.id)) fail(file, `중복 id: ${parsed.id}`);
    seenIds.add(parsed.id);
    validate(file, parsed);
    tests.push(parsed);
  }

  if (errors.length) {
    console.error(`\n❌ 스키마 검증 실패 (${errors.length}건):\n${errors.join("\n")}\n`);
    process.exit(1);
  }

  tests.sort((a, b) => String(a.id).localeCompare(String(b.id)));

  const byCategory: Record<string, number> = {};
  const byFormat: Record<string, number> = {};
  for (const t of tests) {
    byCategory[t.category] = (byCategory[t.category] ?? 0) + 1;
    byFormat[t.format] = (byFormat[t.format] ?? 0) + 1;
  }

  const header = `// ⚠️ 자동 생성 파일 — 직접 수정 금지.\n// scripts/build-index.ts 가 src/data/tests/*.json 에서 생성합니다.\n// 생성 시각: ${new Date().toISOString()}\n`;

  const imports = tests
    .map((t, i) => `import t${i} from "./tests/${t.id}.json";`)
    .join("\n");

  const arr = tests.map((_, i) => `t${i} as Test`).join(",\n  ");

  const body = `${header}
import type { Test } from "../engine/types";

${imports}

export const TESTS: Test[] = [
  ${arr},
];

export const TOTAL = ${tests.length};

export const COUNT_BY_CATEGORY: Record<string, number> = ${JSON.stringify(byCategory, null, 2)};

export const COUNT_BY_FORMAT: Record<string, number> = ${JSON.stringify(byFormat, null, 2)};

const BY_ID = new Map(TESTS.map((t) => [t.id, t]));

export function getTest(id: string): Test | undefined {
  return BY_ID.get(id);
}
`;

  fs.writeFileSync(OUT_FILE, body, "utf-8");
  console.log(
    `✅ index 생성 완료: ${tests.length}개 (${Object.entries(byCategory)
      .map(([k, v]) => `${k}:${v}`)
      .join(", ")})`,
  );
}

main();
