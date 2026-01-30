/**
 * TimeThemeContext
 *
 * 시간대에 따른 테마 블렌딩을 관리하는 Context.
 * TimelineSlider의 시간대 선택에 따라 4단계로 테마를 블렌딩한다.
 *
 * 블렌딩 비율:
 * - 12pm (index 0): Light 100%, Dark 0%
 * - 4pm (index 1): Light 75%, Dark 25%
 * - 8pm (index 2): Light 25%, Dark 75%
 * - 12am (index 3): Light 0%, Dark 100%
 *
 * 제공 값:
 * - timeProgress: 현재 시간 진행도 (0~1)
 * - timeIndex: 현재 시간대 인덱스 (0~3)
 * - lightRatio: 라이트 테마 비율 (0~1)
 * - handleTimeChange: 시간대 변경 핸들러
 */
import { createContext, useState, useMemo, useCallback } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import { blendColors, blendColorsWithOpacity } from '../utils/colorBlend';
import lightTheme, { BRAND_COLORS } from '../styles/themes/theme';

/**
 * 시간대별 데이터
 * - progress: 제품 이미지 블렌딩용
 * - lightRatio: 테마 블렌딩용 (Light 테마 비율)
 */
const TIME_POINTS = [
  { progress: 0, lightRatio: 1.0 },     // 12pm: 100% Light
  { progress: 0.33, lightRatio: 0.75 }, // 4pm: 75% Light, 25% Dark
  { progress: 0.67, lightRatio: 0.25 }, // 8pm: 25% Light, 75% Dark
  { progress: 1, lightRatio: 0.0 },     // 12am: 100% Dark
];

/**
 * 라이트/다크 테마 기본 색상
 */
const LIGHT_COLORS = {
  background: BRAND_COLORS.wallTintWhite,  // #F5F2EE
  text: BRAND_COLORS.warmBlack,            // #12100E
  textSecondary: `${BRAND_COLORS.warmBlack}CC`,
  primary: BRAND_COLORS.warmBlack,
  primaryContrast: BRAND_COLORS.wallTintWhite,
};

const DARK_COLORS = {
  background: BRAND_COLORS.warmBlack,      // #12100E
  text: BRAND_COLORS.warmWhite,            // #F2E9DA
  textSecondary: `${BRAND_COLORS.warmWhite}CC`,
  primary: BRAND_COLORS.wallTintWhite,
  primaryContrast: BRAND_COLORS.warmBlack,
};

/**
 * 블렌딩된 테마 생성
 * @param {number} lightRatio - 라이트 테마 비율 (0~1)
 * @returns {Theme} MUI 테마 객체
 */
function createBlendedTheme(lightRatio) {
  // 색상 블렌딩
  const blendedBackground = blendColors(
    LIGHT_COLORS.background,
    DARK_COLORS.background,
    lightRatio
  );
  const blendedText = blendColors(
    LIGHT_COLORS.text,
    DARK_COLORS.text,
    lightRatio
  );
  const blendedTextSecondary = blendColorsWithOpacity(
    LIGHT_COLORS.textSecondary,
    DARK_COLORS.textSecondary,
    lightRatio
  );
  const blendedPrimary = blendColors(
    LIGHT_COLORS.primary,
    DARK_COLORS.primary,
    lightRatio
  );
  const blendedPrimaryContrast = blendColors(
    LIGHT_COLORS.primaryContrast,
    DARK_COLORS.primaryContrast,
    lightRatio
  );

  // 다크 모드 여부 (UI 힌트용)
  const isDarkMode = lightRatio < 0.5;

  // 기존 라이트 테마를 기반으로 색상만 오버라이드
  return createTheme({
    ...lightTheme,
    palette: {
      ...lightTheme.palette,
      mode: isDarkMode ? 'dark' : 'light',
      primary: {
        ...lightTheme.palette.primary,
        main: blendedPrimary,
        contrastText: blendedPrimaryContrast,
      },
      background: {
        default: blendedBackground,
        paper: blendedBackground,
      },
      text: {
        primary: blendedText,
        secondary: blendedTextSecondary,
        disabled: `${blendedText}61`,
      },
      divider: `${blendedText}1F`,
      action: {
        ...lightTheme.palette.action,
        active: `${blendedText}8A`,
        hover: `${blendedText}0A`,
        selected: `${blendedText}14`,
        disabled: `${blendedText}42`,
        disabledBackground: `${blendedText}1F`,
        focus: `${blendedText}1F`,
      },
    },
    components: {
      ...lightTheme.components,
      MuiCssBaseline: {
        styleOverrides: {
          body: {
            scrollbarWidth: 'thin',
            backgroundColor: blendedBackground,
            color: blendedText,
          },
        },
      },
      MuiPaper: {
        styleOverrides: {
          root: {
            borderRadius: 0,
            backgroundColor: blendedBackground,
          },
        },
      },
      MuiCard: {
        styleOverrides: {
          root: {
            borderRadius: 0,
            backgroundColor: blendedBackground,
          },
        },
      },
    },
  });
}

/**
 * TimeThemeContext
 */
const TimeThemeContext = createContext(null);

/**
 * TimeThemeProvider 컴포넌트
 *
 * 시간대 상태 및 테마 블렌딩을 관리하는 Provider.
 * MUI ThemeProvider와 CssBaseline을 내장하여 블렌딩된 테마를 적용한다.
 *
 * Props:
 * @param {node} children - 자식 컴포넌트 [Required]
 * @param {number} defaultTimeIndex - 초기 시간대 인덱스 (0-3) [Optional, 기본값: 0]
 *
 * Example usage:
 * <TimeThemeProvider>
 *   <App />
 * </TimeThemeProvider>
 */
function TimeThemeProvider({ children, defaultTimeIndex = 0 }) {
  const [timeIndex, setTimeIndex] = useState(defaultTimeIndex);

  /**
   * 현재 시간대 데이터
   */
  const currentTimePoint = TIME_POINTS[timeIndex] || TIME_POINTS[0];
  const timeProgress = currentTimePoint.progress;
  const lightRatio = currentTimePoint.lightRatio;

  /**
   * 블렌딩된 테마 생성 (메모이제이션)
   */
  const blendedTheme = useMemo(
    () => createBlendedTheme(lightRatio),
    [lightRatio]
  );

  /**
   * 시간대 변경 핸들러
   * @param {number} index - 새 시간대 인덱스 (0-3)
   */
  const handleTimeChange = useCallback((index) => {
    setTimeIndex(index);
  }, []);

  /**
   * Context에 제공할 값
   */
  const contextValue = useMemo(() => ({
    timeProgress,
    timeIndex,
    lightRatio,
    handleTimeChange,
  }), [timeProgress, timeIndex, lightRatio, handleTimeChange]);

  return (
    <TimeThemeContext.Provider value={contextValue}>
      <ThemeProvider theme={blendedTheme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </TimeThemeContext.Provider>
  );
}

export { TimeThemeContext, TimeThemeProvider, TIME_POINTS };
