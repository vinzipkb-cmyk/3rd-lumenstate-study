import { forwardRef, useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { ProductFilter } from '../components/navigation/ProductFilter';
import { ProductGrid } from '../components/grid/ProductGrid';
import { TimelineSlider, TIME_POINTS } from '../components/input/TimelineSlider';
import { products } from '../data/products';
import { useTimeThemeOptional } from '../hooks/useTimeTheme';

/**
 * ProductShowcase 컴포넌트
 *
 * 제품 필터, 타임라인 슬라이더, 그리드를 결합한 제품 쇼케이스 섹션.
 * 왼쪽에 카테고리 필터, 오른쪽에 타임라인과 제품 그리드를 배치한다.
 *
 * 동작 방식:
 * 1. 상단 타임라인 슬라이더로 시간대 선택 (12pm, 4pm, 8pm, 12am)
 * 2. 시간대에 따라 제품 이미지가 낮-밤 블렌딩
 * 3. 왼쪽 필터에서 카테고리 선택
 * 4. 선택된 카테고리에 따라 오른쪽 그리드 필터링
 * 5. 'All' 선택 시 전체 제품 표시
 *
 * Props:
 * @param {string} defaultType - 초기 선택 카테고리 [Optional, 기본값: 'all']
 * @param {number} defaultTime - 초기 시간대 인덱스 (0-3) [Optional, 기본값: 0]
 * @param {function} onProductClick - 제품 카드 클릭 핸들러 (product) => void [Optional]
 * @param {function} onFilterChange - 필터 변경 핸들러 (type) => void [Optional]
 * @param {function} onTimeChange - 시간대 변경 핸들러 (index, progress) => void [Optional]
 * @param {number} columnSpacing - 그리드 좌우 간격 [Optional, 기본값: 2]
 * @param {number} rowSpacing - 그리드 상하 간격 [Optional, 기본값: 5]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <ProductShowcase
 *   defaultType="all"
 *   defaultTime={0}
 *   onProductClick={(product) => console.log(product.title)}
 *   onTimeChange={(index, progress) => console.log(progress)}
 * />
 */
const ProductShowcase = forwardRef(function ProductShowcase({
  defaultType = 'all',
  defaultTime = 0,
  onProductClick,
  onFilterChange,
  onTimeChange,
  columnSpacing = 2,
  rowSpacing = 5,
  sx,
  ...props
}, ref) {
  const [selectedType, setSelectedType] = useState(defaultType);
  const [localSelectedTime, setLocalSelectedTime] = useState(defaultTime);

  /**
   * TimeThemeContext에서 시간대 상태 가져오기
   * Context가 없는 환경(Storybook)에서는 null 반환
   */
  const contextValue = useTimeThemeOptional();

  /**
   * Context가 있으면 Context 상태 사용, 없으면 로컬 상태 사용
   */
  const selectedTime = contextValue?.timeIndex ?? localSelectedTime;

  /**
   * 필터 변경 핸들러
   */
  const handleFilterChange = (event, newValue) => {
    setSelectedType(newValue);
    onFilterChange?.(newValue);
  };

  /**
   * 시간대 변경 핸들러
   * Context와 로컬 상태 모두 업데이트
   */
  const handleTimeChange = (index, progress) => {
    // Context 업데이트 (테마 전환)
    contextValue?.handleTimeChange(index, progress);
    // 로컬 상태 업데이트 (Storybook fallback)
    setLocalSelectedTime(index);
    // 외부 콜백 호출
    onTimeChange?.(index, progress);
  };

  /**
   * 현재 시간대의 progress 값
   */
  const currentProgress = contextValue?.timeProgress ?? (TIME_POINTS[selectedTime]?.progress || 0);

  /**
   * 필터링된 제품 목록
   */
  const filteredProducts = selectedType === 'all'
    ? products
    : products.filter((product) => product.type === selectedType);

  return (
    <Box
      ref={ref}
      sx={{
        display: 'flex',
        flexDirection: { xs: 'column', md: 'row' },
        gap: { xs: 3, md: 4 },
        ...sx,
      }}
      {...props}
    >
      {/* 카테고리 필터: PC 왼쪽 고정, 모바일 상단 */}
      {/* 데스크톱: 제품 그리드 첫 번째 이미지의 1/4 지점에 위치 */}
      <ProductFilter
        value={selectedType}
        onChange={handleFilterChange}
        sx={{
          flexShrink: 0,
          width: { xs: '100%', md: 150 },
          mt: { xs: 0, md: 18 },
        }}
      />

      {/* 타임라인 + 제품 그리드 */}
      <Stack spacing={{ xs: 3, md: 4 }} sx={{ flex: 1, minWidth: 0 }}>
        {/* 타임라인 슬라이더 */}
        <TimelineSlider
          value={selectedTime}
          onChange={handleTimeChange}
        />

        {/* 제품 그리드 */}
        <ProductGrid
          items={filteredProducts}
          columnSpacing={columnSpacing}
          rowSpacing={rowSpacing}
          timeProgress={currentProgress}
          onProductClick={onProductClick}
        />
      </Stack>
    </Box>
  );
});

export { ProductShowcase };
