import { HeroSection } from './HeroSection';

export default {
  title: 'Section/HeroSection',
  component: HeroSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## HeroSection

브랜드 메시지와 배경 비디오로 구성된 히어로 섹션.

### 특징
- LineGrid 기반 2컬럼 레이아웃
- 왼쪽: 브랜드 타이틀 + 서브타이틀
- 오른쪽: 빈 공간
- 양쪽 배경에 비디오 적용
- 전체 화면 높이 (100vh)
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
    minHeight: {
      control: 'text',
      description: '섹션 최소 높이',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: '100vh' },
      },
    },
  },
};

/** 기본 사용 */
export const Default = {
  args: {},
};

/** 커스텀 높이 */
export const CustomHeight = {
  args:{
    minHeight:"80vh",
  },
};

/** 커스텀 텍스트 */
export const CustomText = {
  args: {
    title: 'Custom Title',
    subtitle: 'Custom subtitle text here.',
  },
};
