import { TopSection } from './TopSection';

export default {
  title: 'Section/TopSection',
  component: TopSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## TopSection

HeroSection과 BrandValueSection을 결합한 상단 섹션.

### 구조
- **Row 1**: 히어로 영역 (8:4 = 2:1 비율)
  - 왼쪽: 브랜드 타이틀 + 서브타이틀 + 스크롤 스크러빙 비디오
  - 오른쪽: 스크롤 스크러빙 비디오
- **Row 2**: 브랜드 가치 영역 (3등분)
  - Immanence, Continuity, Flexibility 카드

### 특징
- LineGrid 기반 통합 레이아웃
- 모든 셀 사이에 구분선 표시
- 스크롤에 따라 비디오 프레임 재생
- PC: 8+4 / 4+4+4 반응형
        `,
      },
    },
  },
  argTypes: {
    title: {
      control: 'text',
      description: '히어로 타이틀',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Lumenstate' },
      },
    },
    subtitle: {
      control: 'text',
      description: '히어로 서브타이틀',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: 'Light defines the space.' },
      },
    },
    features: {
      control: false,
      description: '브랜드 가치 배열',
      table: {
        type: { summary: 'array' },
        defaultValue: { summary: 'content.brandValue.features' },
      },
    },
  },
};

/** 기본 사용 */
export const Default = {
  args: {},
};

/** 커스텀 텍스트 */
export const CustomText = {
  args: {
    title: 'Custom Brand',
    subtitle: 'Custom tagline here.',
  },
};
