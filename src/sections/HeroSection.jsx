import { forwardRef, useRef } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import LineGrid from '../components/layout/LineGrid';
import VideoScrubbing from '../components/media/VideoScrubbing';
import { content } from '../data/content';

/**
 * HeroSection 컴포넌트
 *
 * 브랜드 메시지와 배경 비디오로 구성된 히어로 섹션.
 * LineGrid를 활용하여 2개의 컬럼으로 구성하고, 각 컬럼에 스크롤 스크러빙 비디오를 적용한다.
 *
 * 동작 방식:
 * 1. 왼쪽 컬럼: 브랜드 타이틀 + 서브타이틀 표시, 배경에 landscape 비디오
 * 2. 오른쪽 컬럼: 빈 공간, 배경에 product 비디오
 * 3. LineGrid로 컬럼 사이에 구분선 표시
 * 4. 스크롤에 따라 배경 비디오가 프레임 단위로 재생 (VideoScrubbing)
 *
 * Props:
 * @param {string} title - 히어로 타이틀 [Optional, 기본값: content.hero.title]
 * @param {string} subtitle - 히어로 서브타이틀 [Optional, 기본값: content.hero.subtitle]
 * @param {string} videoLeft - 왼쪽 배경 비디오 URL [Optional, 기본값: content.hero.videos.row1Col1]
 * @param {string} videoRight - 오른쪽 배경 비디오 URL [Optional, 기본값: content.hero.videos.row1Col2]
 * @param {string} minHeight - 섹션 최소 높이 [Optional, 기본값: '100vh']
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <HeroSection />
 */
const HeroSection = forwardRef(function HeroSection({
  title = content.hero.title,
  subtitle = content.hero.subtitle,
  videoLeft = content.hero.videos.row1Col1,
  videoRight = content.hero.videos.row1Col2,
  minHeight = '100vh',
  sx,
  ...props
}, ref) {
  const sectionRef = useRef(null);

  return (
    <Box ref={sectionRef} sx={{ minHeight, ...sx }} {...props}>
      <LineGrid borderEnd>
        <LineGrid container gap={0}>
        {/* 왼쪽 컬럼: 타이틀 + 서브타이틀 (2:1 비율 중 2) */}
        <Grid
          size={{ xs: 12, md: 8 }}
          sx={{
            position: 'relative',
            overflow: 'hidden',
            aspectRatio: '16/9',
          }}
        >
          {/* 스크롤 스크러빙 비디오 */}
          <Box sx={{ position: 'absolute', inset: 0, zIndex: 0 }}>
            <VideoScrubbing
              src={videoLeft}
              containerRef={sectionRef}
              startInView
              ratio="16/9"
              sx={{ objectFit: 'contain' }}
            />
          </Box>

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
                fontFamily: '"Cormorant Garamond", serif',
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

        {/* 오른쪽 컬럼: 빈 공간 + 배경 비디오 (2:1 비율 중 1) */}
        <Grid
          size={{ xs: 12, md: 4 }}
          sx={{
            position: 'relative',
            overflow: 'hidden',
            aspectRatio: '9/16',
          }}
        >
          {/* 스크롤 스크러빙 비디오 */}
          <Box sx={{ position: 'absolute', inset: 0, zIndex: 0 }}>
            <VideoScrubbing
              src={videoRight}
              containerRef={sectionRef}
              startInView
              ratio="9/16"
              sx={{ objectFit: 'contain' }}
            />
          </Box>
        </Grid>
        </LineGrid>
      </LineGrid>
    </Box>
  );
});

export { HeroSection };
