import { useState } from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import { TimelineSlider, TIME_POINTS } from './TimelineSlider';
import { ProductCard } from '../card/ProductCard';
import { products } from '../../data/products';

export default {
  title: 'Custom Component/input/TimelineSlider',
  component: TimelineSlider,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: `
## TimelineSlider

4개의 시간대를 선택할 수 있는 타임라인 슬라이더.

### 특징
- 4개의 시간대 아이콘 버튼 (Sun, Sunset, Moon, MoonStar)
- 클릭 시 해당 시간대의 progress 값 전달
- 현재 선택된 시간대 강조 표시

### 시간대 매핑
| 시간 | progress | 배경 | 제품 사진 |
|------|----------|------|----------|
| 12:00pm (정오) | 0 | 밝은 배경 | 낮 버전 |
| 4:00pm (오후) | 0.33 | 밝은 배경 유지 | - |
| 8:00pm (저녁) | 0.67 | 어두운 배경 | 밤 버전 |
| 12:00am (자정) | 1 | 어두운 배경 유지 | - |
        `,
      },
    },
  },
  argTypes: {
    value: {
      control: { type: 'range', min: 0, max: 3, step: 1 },
      description: '현재 선택된 시간대 인덱스 (0-3)',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '0' },
      },
    },
    onChange: {
      action: 'changed',
      description: '시간대 변경 핸들러 (index, progress) => void',
      table: {
        type: { summary: '(index: number, progress: number) => void' },
      },
    },
    showLabels: {
      control: 'boolean',
      description: '시간 라벨 표시 여부',
      table: {
        type: { summary: 'boolean' },
        defaultValue: { summary: 'true' },
      },
    },
    iconSize: {
      control: { type: 'range', min: 16, max: 48, step: 4 },
      description: '아이콘 크기 (px)',
      table: {
        type: { summary: 'number' },
        defaultValue: { summary: '24' },
      },
    },
  },
};

/** 기본 사용 */
export const Default = {
  args: {
    value: 0,
    showLabels: true,
    iconSize: 24,
  },
  decorators: [
    (Story) => (
      <Box sx={{ width: 400 }}>
        <Story />
      </Box>
    ),
  ],
};

/** 라벨 없음 */
export const WithoutLabels = {
  args: {
    value: 0,
    showLabels: false,
    iconSize: 24,
  },
  decorators: [
    (Story) => (
      <Box sx={{ width: 400 }}>
        <Story />
      </Box>
    ),
  ],
};

/** 큰 아이콘 */
export const LargeIcons = {
  args: {
    value: 0,
    showLabels: true,
    iconSize: 36,
  },
  decorators: [
    (Story) => (
      <Box sx={{ width: 500 }}>
        <Story />
      </Box>
    ),
  ],
};

/** 인터랙티브 */
export const Interactive = {
  render: function InteractiveSlider() {
    const [selectedTime, setSelectedTime] = useState(0);
    const currentPoint = TIME_POINTS[selectedTime];

    return (
      <Stack spacing={3} sx={{ width: 400 }}>
        <TimelineSlider
          value={selectedTime}
          onChange={(index) => setSelectedTime(index)}
        />
        <Box
          sx={{
            p: 2,
            bgcolor: currentPoint.progress >= 0.5 ? '#12100E' : '#F5F2EE',
            color: currentPoint.progress >= 0.5 ? '#F5F2EE' : '#12100E',
            borderRadius: 1,
            transition: 'all 0.3s ease',
          }}
        >
          <Typography variant="body2">
            선택된 시간: <strong>{currentPoint.time}</strong>
          </Typography>
          <Typography variant="body2">
            Progress: <strong>{currentPoint.progress}</strong>
          </Typography>
          <Typography variant="body2">
            라벨: <strong>{currentPoint.label}</strong>
          </Typography>
        </Box>
      </Stack>
    );
  },
};

/** 제품 카드와 연동 */
export const WithProductCards = {
  render: function ProductCardIntegration() {
    const [selectedTime, setSelectedTime] = useState(0);
    const currentPoint = TIME_POINTS[selectedTime];

    return (
      <Stack spacing={3} sx={{ width: 600 }}>
        <Box
          sx={{
            p: 3,
            bgcolor: currentPoint.progress >= 0.5 ? '#12100E' : '#F5F2EE',
            transition: 'background-color 0.3s ease',
            borderRadius: 1,
          }}
        >
          <Stack spacing={3}>
            <TimelineSlider
              value={selectedTime}
              onChange={(index) => setSelectedTime(index)}
            />
            <Typography
              variant="body2"
              sx={{
                color: currentPoint.progress >= 0.5 ? '#F5F2EE' : '#12100E',
                textAlign: 'center',
                transition: 'color 0.3s ease',
              }}
            >
              현재 시간: {currentPoint.time} ({currentPoint.label})
            </Typography>
          </Stack>
        </Box>

        <Grid container spacing={2}>
          {products.slice(0, 4).map((product) => (
            <Grid key={product.id} size={{ xs: 6 }}>
              <ProductCard
                title={product.title}
                type={product.type}
                lux={product.lux}
                kelvin={product.kelvin}
                dayImage={product.images?.[0]}
                nightImage={product.images?.[1] || product.images?.[0]}
                timeProgress={currentPoint.progress}
              />
            </Grid>
          ))}
        </Grid>
      </Stack>
    );
  },
};

/** 시간대별 상태 비교 */
export const TimeStates = {
  render: () => (
    <Stack spacing={3}>
      {TIME_POINTS.map((point, index) => (
        <Stack key={point.id} direction="row" spacing={2} alignItems="center">
          <Box sx={{ width: 300 }}>
            <TimelineSlider value={index} />
          </Box>
          <Box
            sx={{
              p: 1.5,
              bgcolor: point.progress >= 0.5 ? '#12100E' : '#F5F2EE',
              color: point.progress >= 0.5 ? '#F5F2EE' : '#12100E',
              borderRadius: 1,
              minWidth: 150,
            }}
          >
            <Typography variant="caption">
              {point.time} · progress: {point.progress}
            </Typography>
          </Box>
        </Stack>
      ))}
    </Stack>
  ),
};
