import { forwardRef } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { PRODUCT_TYPES } from '../../data/products';

/**
 * ProductFilter 컴포넌트
 *
 * 제품 카테고리를 필터링하는 수직 탭 컴포넌트.
 * MUI Tabs를 vertical orientation으로 사용하여 카테고리 선택 UI를 제공한다.
 *
 * 동작 방식:
 * 1. 'All' + PRODUCT_TYPES 기반의 탭 목록 표시
 * 2. 탭 클릭 시 onChange 콜백으로 선택된 카테고리 전달
 * 3. value가 'all'이면 전체 제품, 그 외는 해당 카테고리 필터링
 *
 * Props:
 * @param {string} value - 현재 선택된 카테고리 ('all' | 'ceiling' | 'stand' | 'wall' | 'desk') [Optional, 기본값: 'all']
 * @param {function} onChange - 탭 변경 핸들러 (event, newValue) => void [Optional]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <ProductFilter
 *   value={selectedType}
 *   onChange={(e, newValue) => setSelectedType(newValue)}
 * />
 */
const ProductFilter = forwardRef(function ProductFilter({
  value = 'all',
  onChange,
  sx,
  ...props
}, ref) {
  /**
   * 카테고리 라벨 매핑
   */
  const categoryLabels = {
    all: 'All',
    [PRODUCT_TYPES.CEILING]: 'Ceiling',
    [PRODUCT_TYPES.STAND]: 'Stand',
    [PRODUCT_TYPES.WALL]: 'Wall',
    [PRODUCT_TYPES.DESK]: 'Desk',
  };

  /**
   * 탭 목록 생성
   */
  const categories = ['all', ...Object.values(PRODUCT_TYPES)];

  return (
    <Box ref={ref} sx={sx} {...props}>
      <Tabs
        orientation="vertical"
        value={value}
        onChange={onChange}
        sx={{
          '& .MuiTabs-indicator': {
            left: 0,
            right: 'auto',
            width: 2,
            backgroundColor: 'primary.main',
          },
          '& .MuiTab-root': {
            alignItems: 'flex-start',
            textAlign: 'left',
            textTransform: 'none',
            minHeight: 48,
            px: 2,
          },
        }}
      >
        {categories.map((category) => (
          <Tab
            key={category}
            value={category}
            label={categoryLabels[category]}
          />
        ))}
      </Tabs>
    </Box>
  );
});

export { ProductFilter };
