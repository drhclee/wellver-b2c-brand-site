# wellver.kr 홈페이지 리팩토링 설계서 (Phase 1: Apple-style B2C)

> Version: 1.2.0 | Created: 2026-04-09 | Status: Design (Apple Benchmarking)

## 1. Overview
1단계(Phase 1)는 애플(Apple)의 제품 상세 페이지를 벤치마킹하여, '약사가 설계한' 프리미엄 건강기능식품의 가치를 압도적인 시각적 경험으로 전달합니다. 스크롤에 따라 제품이 조립되거나 성분이 강조되는 다이내믹한 인터랙션을 구현합니다.

## 2. Architecture & Tech Stack
- **Framework:** Next.js 14+ (App Router)
- **Animation:** **Framer Motion** (애플 스타일의 부드러운 트랜지션 및 스크롤 애니메이션 필수 도입)
- **Styling:** Vanilla CSS (CSS Modules) + CSS Variables (애플 고유의 그레이 스케일 및 시스템 폰트 구현)
- **Image:** Next/Image (LCP 최적화 및 WebP 자동 변환)

## 3. UI/UX Design Strategy (Apple Benchmarking)
### Key Design Principles
- **Bold Typography:** 대담하고 큰 헤드라인 (San Francisco 스타일의 고딕 서체 활용).
- **Cinematic Visuals:** 화면을 가득 채우는 고해상도 제품 이미지와 여백의 미(White Space).
- **Glassmorphism:** 상단 네비게이션바의 반투명 블러 효과(Backdrop Filter).
- **Micro-interactions:** 버튼 호버 시의 미세한 스케일 변화 및 부드러운 페이드 인/아웃.

### Interaction Strategy (The "Apple" Feel)
- **Sticky Scroll Reveal:** 스크롤 시 텍스트가 서서히 밝아지거나, 배경 이미지가 고정된 채 텍스트만 이동하는 효과.
- **Product Assembly Animation:** 제품의 캡슐이나 성분이 스크롤에 따라 결합되는 듯한 시각적 연출 (Framer Motion `useScroll`, `useTransform`).
- **Smooth Parallax:** 이미지 레이어 간의 속도 차이를 이용한 입체감 형성.

## 4. Components (Apple-style)
- **`HeroSection`:** 화면 전체를 사용하는 제품 이미지와 한 줄의 강력한 메시지.
- **`ScrollRevealText`:** 스크롤 위치에 따라 글자 하나하나의 투명도가 변하는 섹션.
- **`FeatureGrid`:** 깔끔한 그리드 레이아웃에 제품의 핵심 기술력을 아이콘과 함께 배치.
- **`AppleNavBar`:** 스크롤 시 배경이 흐려지며 상단에 고정되는 슬림한 네비게이션.
- **`PurchaseStickyBar`:** 페이지 하단에 위치하며 언제든 '구매하기'로 연결되는 플로팅 바.

## 5. Page Layout Plan
- **Home:** 브랜드의 철학을 한 편의 영화처럼 보여주는 시퀀스 레이아웃.
- **Product Promo:** 특정 핵심 제품(예: 웰버 멀티비타민)의 성분과 과학적 근거를 압도적인 비주얼로 설명.
- **Brand Story:** 약사들의 연구 과정을 흑백과 컬러의 조화로 고급스럽게 표현.

## 6. Implementation Strategy (Phase 1)
1. **디자인 시스템 구축:** 애플 특유의 폰트 사이즈 체계와 여백 가이드라인 설정.
2. **Motion Library 연동:** Framer Motion을 활용한 공통 애니메이션 컴포넌트(`FadeIn`, `ScaleUp`, `StickySection`) 개발.
3. **Mock Data 구성:** 상품 상세 정보를 고해상도 이미지 경로와 함께 정적으로 정의.
4. **구매 경로 최적화:** 모든 '구매' 액션은 기존 쇼핑몰 상품 페이지로 부드럽게 새 창 연결.

## 7. Test Plan
| Test Case | Expected Result |
|-----------|-----------------|
| 스크롤 애니메이션 성능 | 60fps 이상의 부드러운 애니메이션 유지 (특히 모바일) |
| 이미지 로딩 속도 | 고해상도 이미지 사용에도 불구하고 LCP(Largest Contentful Paint) 2초 이내 |
| 반응형 타이포 | 모바일 환경에서 헤드라인 크기가 적절하게 조정되어 가독성 유지 |
