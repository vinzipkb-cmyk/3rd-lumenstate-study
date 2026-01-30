import Box from '@mui/material/Box';
import { BrandValueSection } from './BrandValueSection';

export default {
  title: 'Section/BrandValueSection',
  component: BrandValueSection,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## BrandValueSection

브랜드의 3가지 핵심 가치를 표시하는 섹션.

### 특징
- LineGrid 기반 3열 레이아웃
- PC: 3열 / 태블릿: 2열 / 모바일: 1열
- BrandValueCard 컴포넌트 활용
- Immanence, Continuity, Flexibility 3가지 가치 표시
        `,
      },
    },
  },
  argTypes: {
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
  decorators: [
    (Story) => (
      <Box sx={{ p: 3 }}>
        <Story />
      </Box>
    ),
  ],
};

/** 커스텀 데이터 */
export const CustomFeatures = {
  args: {
    features: [
      {
        id: 'custom1',
        icon: 'Sun',
        title: 'Brightness',
        description: 'Optimal lighting for every moment.',
        detailedDescription: 'Custom detailed description here.',
      },
      {
        id: 'custom2',
        icon: 'Moon',
        title: 'Comfort',
        description: 'Gentle light for relaxation.',
        detailedDescription: 'Custom detailed description here.',
      },
      {
        id: 'custom3',
        icon: 'Zap',
        title: 'Efficiency',
        description: 'Energy-saving smart lighting.',
        detailedDescription: 'Custom detailed description here.',
      },
    ],
  },
  decorators: [
    (Story) => (
      <Box sx={{ p: 3 }}>
        <Story />
      </Box>
    ),
  ],
};
