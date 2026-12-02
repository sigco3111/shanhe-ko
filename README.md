# 산하(山河) Shanhe — 한국어판

**한국어** | [English](README.en.md) | [简体中文](README.zh-CN.md)

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Browser: WebGPU](https://img.shields.io/badge/browser-WebGPU-lightgrey)

동아시아, 시베리아, 동남아시아의 **실제 지형** 위에서 펼쳐지는 턴제 4X 전략 게임입니다. 50개의 가상 국가가 실제 성(province) 경계를 따라 움직이고, 유닛은 샌드테이블 지도 위의 장기 말처럼 표현됩니다.

> 이 저장소는 [nervouna/shanhe](https://github.com/nervouna/shanhe)(MIT)의 한국어 포크입니다. 원작의 설계와 코드는 그대로 유지하면서 UI, 국가·도시 이름, 글꼴을 한국어화했습니다.

## 플레이

- **배포 주소**: https://sigco3111.github.io/shanhe-ko/
- **요구 사항**: WebGPU를 지원하는 데스크톱 브라우저(Chrome, Edge 권장). WebGPU가 없으면 WebGL로 자동 전환됩니다.
- **언어**: 기본은 한국어이며, 메뉴의 언어 버튼으로 한국어 → 中文 → English 순환 전환됩니다. 선택은 브라우저에 저장됩니다.

## 스크린샷

배포본(https://sigco3111.github.io/shanhe-ko/)을 헤드리스 Chrome으로 직접 실행해 캡처한 화면입니다.

| 표지: 국가 선택 | 국가 상세: 고려 |
|---|---|
| ![표지 화면](docs/screenshots/01-cover.png) | ![고려 선택 화면](docs/screenshots/02-nation-select.png) |

| 게임 화면(고려, 상고 1턴) | 연구 화면 |
|---|---|
| ![게임 화면](docs/screenshots/03-game.png) | ![연구 화면](docs/screenshots/04-research.png) |

## 게임 소개

- **한 판 약 2시간**: 상고 시대부터 현대까지 6개 시대, 150턴.
- **승리 조건 3가지**: 정복(수도 점령), 과학(톈궁 프로젝트 완성), 경제(누적 수입).
- **국가마다 다른 키트**: 50개 국가는 각각 고유 특성, 지도자, 고유 유닛·건물·시설, 특산물을 가집니다. 고려(세종, 거북선, 집현전, 고려인삼)도 플레이할 수 있습니다.
- **외교와 교역**: 선전포고와 강화, 동맹, 종번 관계, 통상조약, 국경 개방, 자원 거래, 상로 개통과 약탈.
- **정책 카드**: 시대별 정책(정전제, 과거, 조공, 화기영 등)을 해금하고 슬롯에 배치합니다.
- **도시국가와 역외 통상구**: 10개 도시국가의 종주권 경쟁, 지도 밖 항구(서양, 대동양 등)로의 교역.

## 이 한국어판에서 바뀐 것

- UI 문자열 전체(약 1,038개 키) 한국어 번역: 유닛·건물·기술·정책·특성·지도자·이벤트·오류 메시지.
- 지도 데이터 한국어 이름 추가: 64개 정치체(국가·도시국가·지역), 149개 도시, 59개 자원, 7개 역외 통상구.
- 언어 선택이 3개 언어(한국어·中文·English)로 확장되고, 기본 언어가 한국어로 변경되었습니다.
- 지도 라벨과 UI 글꼴에 한국어 글꼴(Noto Serif/Sans KR, 나눔명조 등)을 대체 목록에 추가했습니다.
- 유닛 말의 한자 표기(兵·弓·騎 등)는 원작의 장기 말 콘셉트 그대로 유지했습니다.

## 원작이 특별한 이유

- **모든 시각 요소가 코드로 생성**됩니다. 모델 파일도 텍스처 파일도 없으며, 지형은 공개 고도·경계 데이터셋에서, 재질은 셰이더에서 나옵니다.
- **성(省) 단위 경계**: 국경은 게임 시작 시 고정되며, 국가는 자기 성 안에서 자유롭게 발전하고 전쟁이나 외교로만 확장합니다.
- 원작은 디자인부터 코드까지 전부 Claude(Anthropic)가 작성하고, 사람 소유자가 제품 결정을 내리는 프로젝트입니다.

## 기술 스택

- **TypeScript + Vite**: 별도 서버 없이 정적 사이트로 빌드됩니다.
- **Three.js (WebGPU, WebGL 폴백)**: 인스턴싱 기반 렌더링, 캔버스 라벨 아틀라스, TSL 셰이더.
- **데이터 파이프라인**: `tools/pipeline`이 공개 지리 데이터를 게임용 바이너리(`public/data`)로 변환합니다.
- **테스트**: Vitest 1,243개 단위 테스트, Playwright 헤드리스 렌더·게임 스모크 테스트.
- 로컬 실행: Node 24 이상에서 `npm ci` 후 `npm run dev`. 빌드는 `npm run build`(결과물 `dist/`).

## 설계 문서

게임 설계는 원작의 [docs/design](docs/design/00-overview.md)이 기준 문서입니다(영문).

## 라이선스와 출처

- 코드: [MIT](LICENSE) — 원작 Copyright (c) 2026 nervouna.
- `public/data/`의 지도 데이터는 각각의 라이선스를 따릅니다([tools/pipeline/DATA.md](tools/pipeline/DATA.md)):
  - 국경·해안선·호수·하천: [Natural Earth](https://www.naturalearthdata.com/) (퍼블릭 도메인)
  - 고도·해저: NOAA ETOPO 2022 (CC0 1.0)
  - 기후(지형·식생 유도): Köppen-Geiger 1-km 분류 지도 (CC BY 4.0)
