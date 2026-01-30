import { useState } from 'react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Slider from '@mui/material/Slider';
import { ProductCard } from './ProductCard';
import { products } from '../../data/products';

export default {
  title: 'Custom Component/card/ProductCard',
  component: ProductCard,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
## ProductCard

Lumenstate 제품 정보를 표시하는 카드 컴포넌트.

### 특징
- CustomCard 기반의 수직 레이아웃
- 이미지 > 카테고리 태그 > 타이틀 > 메타 정보(lux, kelvin) 순서로 표시
- 이미지는 원본 비율 유지 (mediaRatio="auto")
- border와 컨텐츠 패딩 제거로 깔끔한 디자인
- 클릭 가능한 인터랙티브 상태 지원
- **시간대별 낮-밤 이미지 블렌딩 지원** (dayImage + nightImage + timeProgress)
        `,
      },
    },
  },
  argTypes: {
    title: {
      control: 'text',
      description: '제품명',
      table: {
        type: { summary: 'string' },
      },
    },
    type: {
      control: 'select',
      options: ['ceiling', 'stand', 'wall', 'desk'],
      description: '제품 카테고리',
      table: {
        type: { summary: "'ceiling' | 'stand' | 'wall' | 'desk'" },
      },
    },
    lux: {
      control: 'number',
      description: '조도 값 (lx)',
      table: {
        type: { summary: 'number' },
      },
    },
    kelvin: {
      control: 'number',
      description: '색온도 값 (K)',
      table: {
        type: { summary: 'number' },
      },
    },
    imageSrc: {
      control: 'text',
      description: '제품 이미지 URL (단일 이미지)',
      table: {
        type: { summary: 'string' },
      },
    },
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
    timeProgress: {
      control: { type: 'range', min: 0, max: 1, step: 0.01 },
      description: '시간대 진행도 (0: 낮, 1: 밤)',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '0' },
      },
    },
    mediaRatio: {
      control: 'select',
      options: ['1/1', '4/3', '16/9', '21/9', 'auto'],
      description: '미디어 비율',
      table: {
        type: { summary: "'1/1' | '4/3' | '16/9' | '21/9' | 'auto'" },
        defaultValue: { summary: "'auto'" },
      },
    },
    onClick: {
      action: 'clicked',
      description: '클릭 핸들러',
      table: {
        type: { summary: '() => void' },
      },
    },
  },
};

/** 기본 사용 */
export const Default = {
  args: {
    title: products[0].title,
    type: products[0].type,
    lux: products[0].lux,
    kelvin: products[0].kelvin,
    imageSrc: products[0].images?.[0],
  },
  decorators: [
    (Story) => (
      <Box sx={{ width: 280 }}>
        <Story />
      </Box>
    ),
  ],
};

/** 클릭 가능한 카드 */
export const Clickable = {
  args: {
    title: products[1].title,
    type: products[1].type,
    lux: products[1].lux,
    kelvin: products[1].kelvin,
    imageSrc: products[1].images?.[0],
    onClick: () => console.log('Card clicked'),
  },
  decorators: [
    (Story) => (
      <Box sx={{ width: 280 }}>
        <Story />
      </Box>
    ),
  ],
};

/** 미디어 비율 */
export const MediaRatios = {
  render: () => (
    <Stack direction="row" spacing={3}>
      <Stack spacing={1} sx={{ width: 200 }}>
        <Typography variant="caption" color="text.secondary">
          auto (기본, 원본 비율)
        </Typography>
        <ProductCard
          title={products[0].title}
          type={products[0].type}
          lux={products[0].lux}
          kelvin={products[0].kelvin}
          imageSrc={products[0].images?.[0]}
          mediaRatio="auto"
        />
      </Stack>
      <Stack spacing={1} sx={{ width: 200 }}>
        <Typography variant="caption" color="text.secondary">
          1/1
        </Typography>
        <ProductCard
          title={products[1].title}
          type={products[1].type}
          lux={products[1].lux}
          kelvin={products[1].kelvin}
          imageSrc={products[1].images?.[0]}
          mediaRatio="1/1"
        />
      </Stack>
      <Stack spacing={1} sx={{ width: 200 }}>
        <Typography variant="caption" color="text.secondary">
          16/9
        </Typography>
        <ProductCard
          title={products[2].title}
          type={products[2].type}
          lux={products[2].lux}
          kelvin={products[2].kelvin}
          imageSrc={products[2].images?.[0]}
          mediaRatio="16/9"
        />
      </Stack>
    </Stack>
  ),
};

/** 제품 그리드 (3열) */
export const ProductGrid = {
  render: () => (
    <Box sx={{ width: 900 }}>
      <Grid container spacing={3}>
        {products.slice(0, 6).map((product) => (
          <Grid key={product.id} size={{ xs: 6, md: 4 }}>
            <ProductCard
              title={product.title}
              type={product.type}
              lux={product.lux}
              kelvin={product.kelvin}
              imageSrc={product.images?.[0]}
              onClick={() => console.log(`Clicked: ${product.title}`)}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  ),
};

/** 제품 그리드 (2열) */
export const ProductGridTwoColumns = {
  render: () => (
    <Box sx={{ width: 600 }}>
      <Grid container spacing={3}>
        {products.slice(0, 4).map((product) => (
          <Grid key={product.id} size={{ xs: 6 }}>
            <ProductCard
              title={product.title}
              type={product.type}
              lux={product.lux}
              kelvin={product.kelvin}
              imageSrc={product.images?.[0]}
              onClick={() => console.log(`Clicked: ${product.title}`)}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  ),
};

/** 시간대별 블렌딩 (인터랙티브) */
export const TimeBlending = {
  render: function TimeBlendingStory() {
    const [timeProgress, setTimeProgress] = useState(0);

    const timeLabels = ['12:00pm', '4:00pm', '8:00pm', '12:00am'];
    const currentTimeIndex = Math.min(3, Math.floor(timeProgress * 4));

    return (
      <Stack spacing={3} sx={{ width: 600 }}>
        <Stack spacing={1}>
          <Typography variant="body2" color="text.secondary">
            시간: <strong>{timeLabels[currentTimeIndex]}</strong> (progress: {timeProgress.toFixed(2)})
          </Typography>
          <Slider
            value={timeProgress}
            onChange={(e, value) => setTimeProgress(value)}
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
        <Grid container spacing={3}>
          {products.slice(0, 4).map((product) => (
            <Grid key={product.id} size={{ xs: 6 }}>
              <ProductCard
                title={product.title}
                type={product.type}
                lux={product.lux}
                kelvin={product.kelvin}
                dayImage={product.images?.[0]}
                nightImage={product.images?.[1] || product.images?.[0]}
                timeProgress={timeProgress}
              />
            </Grid>
          ))}
        </Grid>
      </Stack>
    );
  },
};
