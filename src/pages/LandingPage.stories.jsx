import { LandingPage } from './LandingPage';

export default {
  title: 'Page/LandingPage',
  component: LandingPage,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## LandingPage

TopSection과 ProductShowcase를 결합한 랜딩 페이지.

### 구조
1. **TopSection** (Full Width Fluid)
   - 히어로 영역 (2:1 비율, 스크롤 스크러빙 비디오)
   - 브랜드 가치 영역 (3등분)
2. **ProductShowcase** (PC 고정 너비 / 모바일 반응형)
   - 카테고리 필터 (왼쪽)
   - 제품 그리드 (오른쪽)

### 레이아웃 특징
- PageContainer: 전체 페이지 래퍼
- TopSection: 화면 전체 너비 사용
- SectionContainer: xl(1536px) 최대 너비, 반응형 패딩
        `,
      },
    },
  },
  argTypes: {
    onProductClick: {
      action: 'productClicked',
      description: '제품 클릭 핸들러',
      table: {
        type: { summary: '(product) => void' },
      },
    },
  },
};

/** 기본 사용 */
export const Default = {
  args: {},
};

/** 제품 클릭 이벤트 */
export const WithClickHandler = {
  args: {
    onProductClick: (product) => console.log(`Clicked: ${product.title}`),
  },
};
