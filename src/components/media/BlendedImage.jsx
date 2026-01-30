import { forwardRef } from 'react';
import Box from '@mui/material/Box';

/**
 * BlendedImage 컴포넌트
 *
 * 시간대별로 낮-밤 이미지가 블렌딩되는 컴포넌트.
 * progress 값(0-1)에 따라 두 이미지 사이를 부드럽게 전환한다.
 *
 * 동작 방식:
 * 1. 낮 이미지(dayImage)와 밤 이미지(nightImage)를 겹쳐서 배치
 * 2. progress 값에 따라 밤 이미지의 opacity 조절
 * 3. progress 0 = 낮 이미지만, progress 1 = 밤 이미지만
 *
 * 시간대 매핑 (ux-flow 기준):
 * - 12:00pm (progress: 0) → 낮 이미지
 * - 4:00pm (progress: 0.33) → 낮 이미지
 * - 8:00pm (progress: 0.67) → 밤 이미지
 * - 12:00am (progress: 1) → 밤 이미지
 *
 * Props:
 * @param {string} dayImage - 낮 시간대 이미지 URL [Required]
 * @param {string} nightImage - 밤 시간대 이미지 URL [Required]
 * @param {number} progress - 블렌딩 진행도 (0: 낮, 1: 밤) [Optional, 기본값: 0]
 * @param {string} alt - 이미지 대체 텍스트 [Optional, 기본값: '']
 * @param {string} aspectRatio - 이미지 비율 (예: '1/1', '16/9', 'auto') [Optional, 기본값: 'auto']
 * @param {string} objectFit - 이미지 맞춤 방식 [Optional, 기본값: 'cover']
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <BlendedImage
 *   dayImage="/images/product-day.jpg"
 *   nightImage="/images/product-night.jpg"
 *   progress={0.5}
 *   alt="Lumen Desk Pro"
 * />
 */
const BlendedImage = forwardRef(function BlendedImage({
  dayImage,
  nightImage,
  progress = 0,
  alt = '',
  aspectRatio = 'auto',
  objectFit = 'cover',
  sx,
  ...props
}, ref) {
  const isAutoRatio = aspectRatio === 'auto';

  /**
   * 오버레이 이미지 스타일 (밤 이미지)
   */
  const overlayImageStyles = {
    position: 'absolute',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    objectFit: objectFit,
    transition: 'opacity 0.3s ease',
  };

  return (
    <Box
      ref={ref}
      sx={{
        position: 'relative',
        width: '100%',
        aspectRatio: !isAutoRatio ? aspectRatio : undefined,
        overflow: 'hidden',
        ...sx,
      }}
      {...props}
    >
      {/* 낮 이미지 (베이스) - auto일 때 원본 비율로 높이 결정 */}
      <Box
        component="img"
        src={dayImage}
        alt={alt}
        sx={{
          display: 'block',
          width: '100%',
          height: isAutoRatio ? 'auto' : '100%',
          objectFit: isAutoRatio ? undefined : objectFit,
          transition: 'opacity 0.3s ease',
        }}
      />

      {/* 밤 이미지 (오버레이) */}
      <Box
        component="img"
        src={nightImage}
        alt=""
        aria-hidden="true"
        sx={{
          ...overlayImageStyles,
          opacity: progress,
        }}
      />
    </Box>
  );
});

export { BlendedImage };
