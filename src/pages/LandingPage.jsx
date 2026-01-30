import { forwardRef } from 'react';
import Box from '@mui/material/Box';
import { PageContainer } from '../components/container/PageContainer';
import { SectionContainer } from '../components/container/SectionContainer';
import { TopSection } from '../sections/TopSection';
import { ProductShowcase } from '../sections/ProductShowcase';

/**
 * LandingPage 컴포넌트
 *
 * TopSection과 ProductShowcase를 결합한 랜딩 페이지.
 * PageContainer를 사용하여 섹션들을 순차적으로 배치.
 *
 * 레이아웃:
 * 1. TopSection: full width fluid layout
 *    - HeroSection + BrandValueSection
 * 2. 섹션 간 간격: 64px (mobile) / 120px (desktop)
 * 3. ProductShowcase: SectionContainer 내부 (maxWidth: xl)
 *
 * 컨테이너 구조:
 * - PageContainer: 전체 페이지 래퍼 (Stack으로 순차 배치)
 * - TopSection: 컨테이너 없음 (full width fluid)
 * - SectionContainer: ProductShowcase용 (maxWidth: xl, 반응형 패딩)
 */
const LandingPage = forwardRef(function LandingPage({
  onProductClick,
  sx,
  ...props
}, ref) {
  return (
    <PageContainer
      ref={ref}
      spacing={0}
      sx={sx}
      {...props}
    >
      {/* TopSection: Full Width Fluid */}
      <TopSection sx={{ width: '100%' }} />

      {/* 섹션 간 간격 */}
      <Box sx={{ height: { xs: 64, md: 120 } }} />

      {/* ProductShowcase: PC 고정 너비(xl), 모바일 반응형 */}
      <SectionContainer>
        <ProductShowcase onProductClick={onProductClick} />
      </SectionContainer>
    </PageContainer>
  );
});

export { LandingPage };
