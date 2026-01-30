import Box from '@mui/material/Box';
import { ProductGrid } from './ProductGrid';
import { products } from '../../data/products';

export default {
  title: 'Custom Component/grid/ProductGrid',
  component: ProductGrid,
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `
## ProductGrid

모든 제품을 반응형 그리드로 표시하는 컴포넌트.

### 특징
- MUI Grid 기반 반응형 레이아웃
- PC: 4열 / 태블릿: 3열 / 모바일: 2열
- ProductCard 컴포넌트 활용
- 제품 클릭 이벤트 지원
        `,
      },
    },
  },
  argTypes: {
    items: {
      control: false,
      description: '표시할 제품 배열',
      table: {
        type: { summary: 'array' },
        defaultValue: { summary: 'products (전체)' },
      },
    },
    columnSpacing: {
      control: { type: 'number', min: 0, max: 10 },
      description: '좌우 간격',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '2' },
      },
    },
    rowSpacing: {
      control: { type: 'number', min: 0, max: 10 },
      description: '상하 간격',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '5' },
      },
    },
    onProductClick: {
      action: 'productClicked',
      description: '제품 카드 클릭 핸들러',
      table: {
        type: { summary: '(product) => void' },
      },
    },
  },
};

/** 기본 사용 (전체 제품) */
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

/** 클릭 이벤트 */
export const WithClickHandler = {
  args: {
    onProductClick: (product) => console.log(`Clicked: ${product.title}`),
  },
  decorators: [
    (Story) => (
      <Box sx={{ p: 3 }}>
        <Story />
      </Box>
    ),
  ],
};

/** 간격 조절 */
export const CustomSpacing = {
  args: {
    columnSpacing: 1,
    rowSpacing: 8,
  },
  decorators: [
    (Story) => (
      <Box sx={{ p: 3 }}>
        <Story />
      </Box>
    ),
  ],
};

/** 일부 제품만 표시 */
export const FilteredProducts = {
  args: {
    items: products.slice(0, 8),
  },
  decorators: [
    (Story) => (
      <Box sx={{ p: 3 }}>
        <Story />
      </Box>
    ),
  ],
};

/** 카테고리별 필터 (Wall 타입만) */
export const FilterByType = {
  args: {
    items: products.filter((p) => p.type === 'wall'),
  },
  decorators: [
    (Story) => (
      <Box sx={{ p: 3 }}>
        <Story />
      </Box>
    ),
  ],
};
