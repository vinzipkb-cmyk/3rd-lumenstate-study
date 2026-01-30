import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Slider from '@mui/material/Slider';
import Typography from '@mui/material/Typography';
import { BlendedImage } from './BlendedImage';
import { products } from '../../data/products';

export default {
  title: 'Custom Component/media/BlendedImage',
  component: BlendedImage,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
## BlendedImage

시간대별로 낮-밤 이미지가 블렌딩되는 컴포넌트.

### 특징
- progress 값(0-1)에 따라 두 이미지 사이를 부드럽게 전환
- progress 0 = 낮 이미지, progress 1 = 밤 이미지
- 4:00pm → 8:00pm 구간에서 점진적으로 전환

### 시간대 매핑
| 시간 | progress |
|------|----------|
| 12:00pm | 0 |
| 4:00pm | 0.33 |
| 8:00pm | 0.67 |
| 12:00am | 1 |
        `,
      },
    },
  },
  argTypes: {
    dayImage: {
      control: 'text',
      description: '낮 시간대 이미지 URL',
      table: {
        type: { summary: 'string' },
      },
    },
    nightImage: {
      control: 'text',
      description: '밤 시간대 이미지 URL',
      table: {
        type: { summary: 'string' },
      },
    },
    progress: {
      control: { type: 'range', min: 0, max: 1, step: 0.01 },
      description: '블렌딩 진행도 (0: 낮, 1: 밤)',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '0' },
      },
    },
    alt: {
      control: 'text',
      description: '이미지 대체 텍스트',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: "''" },
      },
    },
    aspectRatio: {
      control: 'select',
      options: ['auto', '1/1', '4/3', '16/9'],
      description: '이미지 비율',
      table: {
        type: { summary: 'string' },
        defaultValue: { summary: "'auto'" },
      },
    },
  },
};

// 샘플 이미지 (제품 데이터의 첫 번째, 두 번째 이미지 사용)
const sampleProduct = products[0];
const dayImage = sampleProduct.images?.[0] || 'https://via.placeholder.com/400x400/F5F2EE/12100E?text=Day';
const nightImage = sampleProduct.images?.[1] || 'https://via.placeholder.com/400x400/12100E/F5F2EE?text=Night';

/** 기본 사용 */
export const Default = {
  args: {
    dayImage: dayImage,
    nightImage: nightImage,
    progress: 0,
    alt: sampleProduct.title,
    aspectRatio: '1/1',
  },
  decorators: [
    (Story) => (
      <Box sx={{ width: 300 }}>
        <Story />
      </Box>
    ),
  ],
};

/** 블렌딩 50% */
export const HalfBlend = {
  args: {
    dayImage: dayImage,
    nightImage: nightImage,
    progress: 0.5,
    alt: sampleProduct.title,
    aspectRatio: '1/1',
  },
  decorators: [
    (Story) => (
      <Box sx={{ width: 300 }}>
        <Story />
      </Box>
    ),
  ],
};

/** 밤 이미지 */
export const Night = {
  args: {
    dayImage: dayImage,
    nightImage: nightImage,
    progress: 1,
    alt: sampleProduct.title,
    aspectRatio: '1/1',
  },
  decorators: [
    (Story) => (
      <Box sx={{ width: 300 }}>
        <Story />
      </Box>
    ),
  ],
};

/** 인터랙티브 슬라이더 */
export const Interactive = {
  render: function InteractiveBlend() {
    const [progress, setProgress] = useState(0);

    const timeLabels = ['12:00pm', '4:00pm', '8:00pm', '12:00am'];
    const currentTimeIndex = Math.min(3, Math.floor(progress * 4));

    return (
      <Stack spacing={3} sx={{ width: 400 }}>
        <BlendedImage
          dayImage={dayImage}
          nightImage={nightImage}
          progress={progress}
          alt={sampleProduct.title}
          aspectRatio="1/1"
        />

        <Stack spacing={1}>
          <Typography variant="body2" color="text.secondary">
            시간: <strong>{timeLabels[currentTimeIndex]}</strong> (progress: {progress.toFixed(2)})
          </Typography>
          <Slider
            value={progress}
            onChange={(e, value) => setProgress(value)}
            min={0}
            max={1}
            step={0.01}
            marks={[
              { value: 0, label: '12pm' },
              { value: 0.33, label: '4pm' },
              { value: 0.67, label: '8pm' },
              { value: 1, label: '12am' },
            ]}
          />
        </Stack>
      </Stack>
    );
  },
};

/** 여러 제품 비교 */
export const MultipleProducts = {
  render: function MultiProducts() {
    const [progress, setProgress] = useState(0);

    return (
      <Stack spacing={3}>
        <Slider
          value={progress}
          onChange={(e, value) => setProgress(value)}
          min={0}
          max={1}
          step={0.01}
          sx={{ width: 600 }}
          marks={[
            { value: 0, label: '12pm' },
            { value: 0.33, label: '4pm' },
            { value: 0.67, label: '8pm' },
            { value: 1, label: '12am' },
          ]}
        />
        <Stack direction="row" spacing={2}>
          {products.slice(0, 4).map((product) => (
            <Box key={product.id} sx={{ width: 150 }}>
              <BlendedImage
                dayImage={product.images?.[0] || dayImage}
                nightImage={product.images?.[1] || nightImage}
                progress={progress}
                alt={product.title}
                aspectRatio="1/1"
              />
              <Typography variant="caption" sx={{ mt: 1, display: 'block' }}>
                {product.title}
              </Typography>
            </Box>
          ))}
        </Stack>
      </Stack>
    );
  },
};
