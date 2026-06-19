# 🍬 원픽 ONE PICK

> 문제는 딱 하나, 결과는 5초. 친구랑 같이 빵 터지는 한 문제 심리테스트.

React 18 + Vite + TypeScript · Tailwind · Framer Motion · Zustand · React Router(HashRouter)

## 빠른 시작

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/ 생성 (스키마 검증 + 타입체크 + 번들)
npm run preview  # 빌드 결과 미리보기
```

## 콘텐츠 추가하기

1. `src/data/tests/NNNN.json` 파일을 추가한다 (한 파일 = 한 테스트).
2. 스키마는 `src/engine/types.ts` 의 `Test` 타입을 따른다.
3. `npm run build:index` 를 실행하면 `src/data/index.ts` 가 자동 생성되고,
   스키마 위반 파일은 **빌드 시 에러**로 잡힌다.

> ID 규칙: 일반 `0001`~`0400`, 성인 `4001`~`4100`. 현재 시드 19종 포함.

## 형식 6종

| 코드 | 형식 | resultMode |
|---|---|---|
| `multi_choice` | 객관식 택1 | per_option |
| `this_or_that` | 밸런스 2택 | per_option |
| `image_choice` | 이미지 고르기 | per_option |
| `ranking` | 순서 정하기(드래그) | per_order |
| `scale` | 슬라이더 | range |
| `short_answer` | 한 줄 주관식 | reflection |

## 18+ 게이트

`adult` 카테고리 카드는 홈에서 블러+자물쇠로 잠겨 있고, 탭하면 `/#/gate` 로
이동해 연령 확인 후 입장한다. 동의 플래그는 `sessionStorage` 에만 저장되어
세션 종료 시 해제된다.

## 배포 (Cloudflare)

### Pages (추천)
GitHub 푸시 → Cloudflare Pages 연결. Build command `npm run build`, output `dist`.

### Workers (CLI)
```bash
npm run deploy   # = npm run build && wrangler deploy
```
`wrangler.toml` 의 `[assets] directory = "./dist"` 사용.

HashRouter(`/#/...`)라 정적 호스팅에서 새로고침 404 걱정 없이 동작한다.

---
⚠️ 재미용 테스트예요. 심리·의학적 진단이 아닙니다.
