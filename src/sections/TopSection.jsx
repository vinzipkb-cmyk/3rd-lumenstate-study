import { forwardRef, useRef } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import LineGrid from '../components/layout/LineGrid';
import VideoScrubbing from '../components/media/VideoScrubbing';
import { BrandValueCard } from '../components/card/BrandValueCard';
import { content } from '../data/content';

/**
 * TopSection 컴포넌트
 *
 * HeroSection과 BrandValueSection을 LineGrid로 통합한 섹션.
 * 콘텐츠 크기에 따라 자연스럽게 높이가 결정됨.
 *
 * 구조:
 * - Row 1: HeroSection - 2열 (8:4 비율)
 *   - 왼쪽: 브랜드 타이틀 + 스크롤 스크러빙 비디오
 *   - 오른쪽: 스크롤 스크러빙 비디오
 * - Row 2: BrandValueSection - 3열
 *   - Immanence, Continuity, Flexibility 카드
 *
 * Props:
 * @param {string} title - 히어로 타이틀 [Optional]
 * @param {string} subtitle - 히어로 서브타이틀 [Optional]
 * @param {string} videoLeft - 왼쪽 비디오 URL [Optional]
 * @param {string} videoRight - 오른쪽 비디오 URL [Optional]
 * @param {array} features - 브랜드 가치 배열 [Optional]
 * @param {object} sx - 추가 스타일 [Optional]
 */
const TopSection = forwardRef(function TopSection({
  title = content.hero.title,
  subtitle = content.hero.subtitle,
  videoLeft = content.hero.videos.row1Col1,
  videoRight = content.hero.videos.row1Col2,
  features = content.brandValue.features,
  sx,
  ...props
}, ref) {
  const sectionRef = useRef(null);

  return (
    <Box
      component="section"
      ref={sectionRef}
      sx={{
        width: '100%',
        ...sx,
      }}
      {...props}
    >
      <LineGrid borderEnd>
        <LineGrid
          container
          gap={0}
        >
        {/* Row 1: HeroSection - 왼쪽 (8/12) */}
        <Grid
          size={{ xs: 12, md: 8 }}
          sx={{
            position: 'relative',
            overflow: 'hidden',
            aspectRatio: '16/9',
          }}
        >
          {/* 스크롤 스크러빙 비디오 */}
          <VideoScrubbing
            src={videoLeft}
            containerRef={sectionRef}
            startInView
            ratio="16/9"
            sx={{
              position: 'absolute',
              inset: 0,
              objectFit: 'cover',
              width: '100%',
              height: '100%',
            }}
          />

          {/* 콘텐츠 오버레이 */}
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              zIndex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'flex-end',
              p: 4,
            }}
          >
            <Typography
              variant="h1"
              sx={{
                color: '#F5F2EE',
                fontWeight: 400,
                mb: 1,
              }}
            >
              {title}
            </Typography>
            <Typography
              variant="h6"
              sx={{
                color: '#F5F2EE',
                fontWeight: 300,
                opacity: 0.9,
              }}
            >
              {subtitle}
            </Typography>
          </Box>
        </Grid>

        {/* Row 1: HeroSection - 오른쪽 (4/12) */}
        <Grid
          size={{ xs: 12, md: 4 }}
          sx={{
            position: 'relative',
            overflow: 'hidden',
            aspectRatio: '9/16',
            display: { xs: 'none', md: 'block' },
          }}
        >
          <VideoScrubbing
            src={videoRight}
            containerRef={sectionRef}
            startInView
            ratio="9/16"
            sx={{
              position: 'absolute',
              inset: 0,
              objectFit: 'cover',
              width: '100%',
              height: '100%',
            }}
          />
        </Grid>

        {/* Row 2: BrandValueSection - 3열 */}
        {features.map((feature) => (
          <Grid
            key={feature.id}
            size={{ xs: 12, sm: 6, md: 4 }}
            sx={{ overflow: 'hidden' }}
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
      </LineGrid>
    </Box>
  );
});

export { TopSection };
