/**
 * useTimeTheme Hook
 *
 * TimeThemeContext에 접근하기 위한 커스텀 훅.
 *
 * 반환 값:
 * - timeProgress: 현재 시간 진행도 (0~1)
 * - timeIndex: 현재 시간대 인덱스 (0~3)
 * - isDarkMode: 다크 모드 여부
 * - handleTimeChange: 시간대 변경 핸들러
 *
 * Example usage:
 * const { timeProgress, isDarkMode, handleTimeChange } = useTimeTheme();
 *
 * // Optional mode - returns null if not in provider
 * const context = useTimeThemeOptional();
 * if (context) { ... }
 */
import { useContext } from 'react';
import { TimeThemeContext } from '../contexts/TimeThemeContext';

/**
 * TimeThemeContext 접근 훅 (필수)
 * TimeThemeProvider 외부에서 호출 시 에러 발생
 */
function useTimeTheme() {
  const context = useContext(TimeThemeContext);

  if (context === null) {
    throw new Error(
      'useTimeTheme must be used within a TimeThemeProvider. ' +
      'Wrap your component tree with <TimeThemeProvider>.'
    );
  }

  return context;
}

/**
 * TimeThemeContext 접근 훅 (선택적)
 * TimeThemeProvider 외부에서 호출 시 null 반환
 * Storybook 등 Provider 없이 사용하는 환경에서 활용
 */
function useTimeThemeOptional() {
  return useContext(TimeThemeContext);
}

export { useTimeTheme, useTimeThemeOptional };
