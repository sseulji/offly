# OFFLY

OFFLY의 바미 인터랙션 프로토타입 두 개를 한 저장소에서 관리합니다.

## Apps

- `apps/watch-bami` — OFFLY Watch 바미 인터랙션 프로토타입
- `apps/bami-sleep-mate` — OFFLY 바미 모바일 수면 메이트

각 앱은 원본 인터랙션, 인라인 SVG 자산, 스타일, 스크립트를 포함하는 독립형
HTML 앱입니다.

## Run

```bash
pnpm install
pnpm dev
```

루트 화면에서 두 앱을 선택할 수 있습니다.

개별 앱을 직접 실행하려면:

```bash
pnpm dev:watch
pnpm dev:sleep-mate
```

## Build

```bash
pnpm build
pnpm build:apps
```
