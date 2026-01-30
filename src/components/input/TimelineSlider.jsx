import { forwardRef } from 'react';
import Box from '@mui/material/Box';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { Sun, Sunset, Moon, MoonStar } from 'lucide-react';

/**
 * 시간대 데이터
 */
const TIME_POINTS = [
  { id: 0, time: '12:00pm', label: '정오', progress: 0, Icon: Sun },
  { id: 1, time: '4:00pm', label: '오후', progress: 0.33, Icon: Sunset },
  { id: 2, time: '8:00pm', label: '저녁', progress: 0.67, Icon: Moon },
  { id: 3, time: '12:00am', label: '자정', progress: 1, Icon: MoonStar },
];

/**
 * TimelineSlider 컴포넌트
 *
 * 4개의 시간대를 선택할 수 있는 타임라인 슬라이더.
 * 각 시간대 아이콘을 클릭하여 해당 시간대로 이동한다.
 *
 * 동작 방식:
 * 1. 4개의 시간대 아이콘 버튼 표시 (Sun, Sunset, Moon, MoonStar)
 * 2. 아이콘 클릭 시 해당 시간대의 progress 값 전달
 * 3. 현재 선택된 시간대 강조 표시
 *
 * 시간대 매핑:
 * - 12:00pm (정오): progress 0, 밝은 배경, 낮 이미지
 * - 4:00pm (오후): progress 0.33, 밝은 배경 유지
 * - 8:00pm (저녁): progress 0.67, 어두운 배경, 밤 이미지
 * - 12:00am (자정): progress 1, 어두운 배경 유지
 *
 * Props:
 * @param {number} value - 현재 선택된 시간대 인덱스 (0-3) [Optional, 기본값: 0]
 * @param {function} onChange - 시간대 변경 핸들러 (index, progress) => void [Optional]
 * @param {boolean} showLabels - 시간 라벨 표시 여부 [Optional, 기본값: true]
 * @param {number} iconSize - 아이콘 크기 (px) [Optional, 기본값: 24]
 * @param {object} sx - 추가 스타일 [Optional]
 *
 * Example usage:
 * <TimelineSlider
 *   value={selectedTime}
 *   onChange={(index, progress) => setTimeProgress(progress)}
 * />
 */
const TimelineSlider = forwardRef(function TimelineSlider({
  value = 0,
  onChange,
  showLabels = true,
  iconSize = 24,
  sx,
  ...props
}, ref) {
  /**
   * 시간대 클릭 핸들러
   */
  const handleTimeClick = (index) => {
    const timePoint = TIME_POINTS[index];
    onChange?.(index, timePoint.progress);
  };

  return (
    <Box
      ref={ref}
      sx={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'relative',
        ...sx,
      }}
      {...props}
    >
      {/* 연결선 */}
      <Box
        sx={{
          position: 'absolute',
          top: '50%',
          left: 0,
          right: 0,
          height: '1px',
          bgcolor: 'divider',
          transform: showLabels ? 'translateY(-12px)' : 'translateY(0)',
          zIndex: 0,
        }}
      />

      {/* 시간대 아이콘 버튼들 */}
      {TIME_POINTS.map((point, index) => {
        const isSelected = value === index;
        const Icon = point.Icon;

        return (
          <Box
            key={point.id}
            sx={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 0.5,
              zIndex: 1,
            }}
          >
            <IconButton
              onClick={() => handleTimeClick(index)}
              sx={{
                bgcolor: isSelected ? 'primary.main' : 'background.paper',
                color: isSelected ? 'primary.contrastText' : 'text.secondary',
                border: '1px solid',
                borderColor: isSelected ? 'primary.main' : 'divider',
                transition: 'all 0.2s ease',
                '&:hover': {
                  bgcolor: isSelected ? 'primary.dark' : 'action.hover',
                  borderColor: isSelected ? 'primary.dark' : 'primary.main',
                },
              }}
            >
              <Icon size={iconSize} strokeWidth={1.5} />
            </IconButton>

            {showLabels && (
              <Typography
                variant="caption"
                sx={{
                  color: isSelected ? 'text.primary' : 'text.secondary',
                  fontWeight: isSelected ? 600 : 400,
                  transition: 'all 0.2s ease',
                }}
              >
                {point.time}
              </Typography>
            )}
          </Box>
        );
      })}
    </Box>
  );
});

/**
 * 시간대 데이터 내보내기 (외부에서 사용 가능)
 */
export { TIME_POINTS };
export { TimelineSlider };
