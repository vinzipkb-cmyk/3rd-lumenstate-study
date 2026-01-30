import { forwardRef } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { CustomCard } from './CustomCard';
import { BlendedImage } from '../media/BlendedImage';

/**
 * ProductCard 컴포넌트
 *
 * Lumenstate 제품 정보를 표시하는 카드 컴포넌트.
 * CustomCard를 확장하여 이미지, 카테고리, 타이틀, 메타 정보(lux, kelvin)를 수직으로 배치한다.
 * 시간대별 낮-밤 이미지 블렌딩을 지원한다.
 *
 * 동작 방식:
 * 1. 제품 이미지를 상단에 표시 (원본 비율 유지)
 *    - dayImage + nightImage 제공 시 BlendedImage로 시간대별 블렌딩
 *    - imageSrc만 제공 시 단일 이미지 표시
 * 2. 이미지 아래에 카테고리 태그 표시
 * 3. 카테고리 아래에 제품 타이틀 표시
 * 4. 타이틀 아래에 조도(lux)와 색온도(kelvin) 메타 정보 표시
 *
 * Props:
 * @param {string} title - 제품명 [Required]
 * @param {string} type - 제품 카테고리 ('ceiling' | 'stand' | 'wall' | 'desk') [Optional]
 * @param {number} lux - 조도 값 (lx) [Required]
 * @param {number} kelvin - 색온도 값 (K) [Required]
 * @param {string} imageSrc - 제품 이미지 URL (단일 이미지) [Optional]
 * @param {string} dayImage - 낮 시간대 이미지 URL [Optional]
 * @param {string} nightImage - 밤 시간대 이미지 URL [Optional]
 * @param {number} timeProgress - 시간대 진행도 (0: 낮, 1: 밤) [Optional, 기본값: 0]
 * @param {string} imageAlt - 이미지 대체 텍스트 [Optional, 기본값: title 값]
 * @param {node} mediaSlot - 커스텀 미디어 요소 (imageSrc보다 우선) [Optional]
 * @param {string} mediaRatio - 미디어 비율 ('1/1' | '4/3' | '16/9' | '21/9' | 'auto') [Optional, 기본값: 'auto']
 * @param {function} onClick - 카드 클릭 핸들러 [Optional]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <ProductCard
 *   title="Lumen Desk Pro"
 *   type="desk"
 *   lux={260}
 *   kelvin={3200}
 *   dayImage="/images/product-day.jpg"
 *   nightImage="/images/product-night.jpg"
 *   timeProgress={0.5}
 *   onClick={() => console.log('clicked')}
 * />
 */
const ProductCard = forwardRef(function ProductCard({
  title,
  type,
  lux,
  kelvin,
  imageSrc,
  dayImage,
  nightImage,
  timeProgress = 0,
  imageAlt,
  mediaSlot,
  mediaRatio = 'auto',
  onClick,
  sx,
  ...props
}, ref) {
  /**
   * 카테고리 라벨 매핑
   */
  const typeLabels = {
    ceiling: 'Ceiling',
    stand: 'Stand',
    wall: 'Wall',
    desk: 'Desk',
  };

  /**
   * BlendedImage 또는 단일 이미지 결정
   * - dayImage + nightImage 제공 시: BlendedImage 사용
   * - imageSrc만 제공 시: 기존 방식 (CustomCard mediaSrc)
   */
  const useBlendedImage = dayImage && nightImage;

  const blendedMediaSlot = useBlendedImage ? (
    <BlendedImage
      dayImage={dayImage}
      nightImage={nightImage}
      progress={timeProgress}
      alt={imageAlt || title}
      aspectRatio={mediaRatio}
    />
  ) : mediaSlot;

  return (
    <CustomCard
      ref={ref}
      layout="vertical"
      variant="ghost"
      mediaSrc={useBlendedImage ? undefined : imageSrc}
      mediaAlt={imageAlt || title}
      mediaSlot={blendedMediaSlot}
      mediaRatio={mediaRatio}
      contentPadding="none"
      gap="sm"
      onClick={onClick}
      isInteractive={!!onClick}
      sx={sx}
      {...props}
    >
      {/* 카테고리 태그 */}
      {type && (
        <Typography
          variant="caption"
          component="span"
          sx={{
            display: 'inline-block',
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            fontSize: '10px',
            backgroundColor: 'primary.main',
            color: 'primary.contrastText',
            px: 0.75,
            py: 0.25,
          }}
        >
          {typeLabels[type] || type}
        </Typography>
      )}

      {/* 제품 타이틀 */}
      <Typography
        variant="body2"
        component="h3"
        sx={{ fontWeight: 500, fontSize: '13px' }}
      >
        {title}
      </Typography>

      {/* 메타 정보: 조도 & 색온도 */}
      <Box
        sx={{
          display: 'flex',
          gap: 0.5,
        }}
      >
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ fontSize: '11px' }}
        >
          {lux} lx
        </Typography>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ fontSize: '11px' }}
        >
          ·
        </Typography>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ fontSize: '11px' }}
        >
          {kelvin} K
        </Typography>
      </Box>
    </CustomCard>
  );
});

export { ProductCard };
