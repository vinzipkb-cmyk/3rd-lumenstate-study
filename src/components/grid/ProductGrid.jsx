import { forwardRef } from 'react';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import { ProductCard } from '../card/ProductCard';
import { products } from '../../data/products';

/**
 * ProductGrid 컴포넌트
 *
 * 모든 제품을 그리드 형태로 표시하는 컴포넌트.
 * MUI Grid와 ProductCard를 활용하여 반응형 제품 목록을 렌더링한다.
 *
 * 동작 방식:
 * 1. products 데이터를 기반으로 ProductCard 목록 생성
 * 2. 반응형 그리드로 배치 (PC: 4열, 태블릿: 3열, 모바일: 2열)
 * 3. 카드 클릭 시 onProductClick 콜백 실행
 * 4. timeProgress 값에 따라 제품 이미지 낮-밤 블렌딩
 *
 * Props:
 * @param {array} items - 표시할 제품 배열 [Optional, 기본값: products 전체]
 * @param {number} columnSpacing - 좌우 간격 [Optional, 기본값: 2]
 * @param {number} rowSpacing - 상하 간격 [Optional, 기본값: 5]
 * @param {number} timeProgress - 시간대 진행도 (0: 낮, 1: 밤) [Optional, 기본값: 0]
 * @param {function} onProductClick - 제품 카드 클릭 핸들러 (product) => void [Optional]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <ProductGrid
 *   timeProgress={0.5}
 *   onProductClick={(product) => console.log(product.title)}
 * />
 */
const ProductGrid = forwardRef(function ProductGrid({
  items = products,
  columnSpacing = 2,
  rowSpacing = 5,
  timeProgress = 0,
  onProductClick,
  sx,
  ...props
}, ref) {
  return (
    <Box ref={ref} sx={sx} {...props}>
      <Grid container columnSpacing={columnSpacing} rowSpacing={rowSpacing}>
        {items.map((product) => (
          <Grid
            key={product.id}
            size={{ xs: 6, sm: 4, md: 3 }}
          >
            <ProductCard
              title={product.title}
              type={product.type}
              lux={product.lux}
              kelvin={product.kelvin}
              dayImage={product.images?.[0]}
              nightImage={product.images?.[1] || product.images?.[0]}
              timeProgress={timeProgress}
              onClick={onProductClick ? () => onProductClick(product) : undefined}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
});

export { ProductGrid };
