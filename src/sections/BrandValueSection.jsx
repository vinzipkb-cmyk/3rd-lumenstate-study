import { forwardRef } from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import LineGrid from '../components/layout/LineGrid';
import { BrandValueCard } from '../components/card/BrandValueCard';
import { content } from '../data/content';

/**
 * BrandValueSection 컴포넌트
 *
 * 브랜드의 핵심 가치를 표시하는 섹션.
 * LineGrid를 활용하여 3개의 컬럼으로 구성하고, 각 컬럼에 BrandValueCard를 배치한다.
 *
 * 동작 방식:
 * 1. content.brandValue.features 데이터를 기반으로 카드 렌더링
 * 2. PC: 3열 / 태블릿: 2열 / 모바일: 1열 반응형 레이아웃
 * 3. LineGrid로 컬럼 사이에 구분선 표시
 *
 * Props:
 * @param {array} features - 브랜드 가치 배열 [Optional, 기본값: content.brandValue.features]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <BrandValueSection />
 */
const BrandValueSection = forwardRef(function BrandValueSection({
  features = content.brandValue.features,
  sx,
  ...props
}, ref) {
  return (
    <Box ref={ref} sx={sx} {...props}>
      <LineGrid container gap={0}>
        {features.map((feature) => (
          <Grid
            key={feature.id}
            size={{ xs: 12, sm: 6, md: 4 }}
          >
            <BrandValueCard
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              detailedDescription={feature.detailedDescription}
            />
          </Grid>
        ))}
      </LineGrid>
    </Box>
  );
});

export { BrandValueSection };
