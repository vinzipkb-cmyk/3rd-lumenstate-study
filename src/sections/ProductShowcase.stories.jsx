import Box from '@mui/material/Box';
import { ProductShowcase } from './ProductShowcase';

export default {
  title: 'Section/ProductShowcase',
  component: ProductShowcase,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## ProductShowcase

제품 필터와 그리드를 결합한 제품 쇼케이스 섹션.

### 특징
- 왼쪽: 카테고리 필터 (ProductFilter)
- 오른쪽: 제품 그리드 (ProductGrid)
- 필터 선택 시 그리드 자동 필터링
- PC 4열 / 태블릿 3열 / 모바일 2열 반응형
        `,
      },
    },
  },
  argTypes: {
    defaultType: {
      control: 'select',
      options: ['all', 'ceiling', 'stand', 'wall', 'desk'],
      description: '초기 선택 카테고리',
      table: {
        type: { summary: "'all' | 'ceiling' | 'stand' | 'wall' | 'desk'" },
        defaultValue: { summary: "'all'" },
      },
    },
    columnSpacing: {
      control: { type: 'number', min: 0, max: 10 },
      description: '그리드 좌우 간격',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '2' },
      },
    },
    rowSpacing: {
      control: { type: 'number', min: 0, max: 10 },
      description: '그리드 상하 간격',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '5' },
      },
    },
    onProductClick: {
      action: 'productClicked',
      description: '제품 클릭 핸들러',
      table: {
        type: { summary: '(product) => void' },
      },
    },
    onFilterChange: {
      action: 'filterChanged',
      description: '필터 변경 핸들러',
      table: {
        type: { summary: '(type) => void' },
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

/** 초기 필터 설정 */
export const WithDefaultFilter = {
  args: {
    defaultType: 'wall',
  },
  decorators: [
    (Story) => (
      <Box sx={{ p: 3 }}>
        <Story />
      </Box>
    ),
  ],
};

/** 클릭 이벤트 */
export const WithClickHandler = {
  args: {
    onProductClick: (product) => console.log(`Clicked: ${product.title}`),
    onFilterChange: (type) => console.log(`Filter: ${type}`),
  },
  decorators: [
    (Story) => (
      <Box sx={{ p: 3 }}>
        <Story />
      </Box>
    ),
  ],
};
