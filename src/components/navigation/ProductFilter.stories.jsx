import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { ProductFilter } from './ProductFilter';
import { ProductGrid } from '../grid/ProductGrid';
import { products } from '../../data/products';

export default {
  title: 'Custom Component/navigation/ProductFilter',
  component: ProductFilter,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
## ProductFilter

제품 카테고리를 필터링하는 수직 탭 컴포넌트.

### 특징
- MUI Tabs (vertical orientation) 기반
- All + 4개 카테고리 (Ceiling, Stand, Wall, Desk)
- 왼쪽 인디케이터 스타일
        `,
      },
    },
  },
  argTypes: {
    value: {
      control: 'select',
      options: ['all', 'ceiling', 'stand', 'wall', 'desk'],
      description: '현재 선택된 카테고리',
      table: {
        type: { summary: "'all' | 'ceiling' | 'stand' | 'wall' | 'desk'" },
        defaultValue: { summary: "'all'" },
      },
    },
    onChange: {
      action: 'changed',
      description: '탭 변경 핸들러',
      table: {
        type: { summary: '(event, newValue) => void' },
      },
    },
  },
};

/** 기본 사용 */
export const Default = {
  args: {
    value: 'all',
  },
};

/** 카테고리 선택됨 */
export const Selected = {
  args: {
    value: 'ceiling',
  },
};

/** 인터랙티브 */
export const Interactive = {
  render: function InteractiveFilter() {
    const [value, setValue] = useState('all');

    return (
      <Stack spacing={2}>
        <Typography variant="body2" color="text.secondary">
          선택된 카테고리: <strong>{value}</strong>
        </Typography>
        <ProductFilter
          value={value}
          onChange={(e, newValue) => setValue(newValue)}
        />
      </Stack>
    );
  },
};

/** ProductGrid와 함께 사용 */
export const WithProductGrid = {
  parameters: {
    layout: 'fullscreen',
  },
  render: function FilterWithGrid() {
    const [selectedType, setSelectedType] = useState('all');

    const filteredProducts = selectedType === 'all'
      ? products
      : products.filter((p) => p.type === selectedType);

    return (
      <Box sx={{ display: 'flex', p: 3, gap: 4 }}>
        <ProductFilter
          value={selectedType}
          onChange={(e, newValue) => setSelectedType(newValue)}
          sx={{ flexShrink: 0, width: 150 }}
        />
        <Box sx={{ flex: 1 }}>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
            {filteredProducts.length}개 제품
          </Typography>
          <ProductGrid items={filteredProducts} />
        </Box>
      </Box>
    );
  },
};
