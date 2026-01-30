/**
 * Color Blending Utility
 *
 * 두 색상 사이를 보간하는 유틸리티 함수.
 * 시간대별 테마 블렌딩에 사용된다.
 */

/**
 * Hex 색상을 RGB 객체로 변환
 * @param {string} hex - Hex 색상 코드 (예: '#F5F2EE')
 * @returns {{ r: number, g: number, b: number }}
 */
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16),
  } : { r: 0, g: 0, b: 0 };
}

/**
 * RGB 객체를 Hex 색상으로 변환
 * @param {{ r: number, g: number, b: number }} rgb
 * @returns {string}
 */
function rgbToHex({ r, g, b }) {
  const toHex = (n) => {
    const hex = Math.round(Math.max(0, Math.min(255, n))).toString(16);
    return hex.length === 1 ? '0' + hex : hex;
  };
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`.toUpperCase();
}

/**
 * 두 색상 사이를 보간
 * @param {string} color1 - 첫 번째 색상 (Hex)
 * @param {string} color2 - 두 번째 색상 (Hex)
 * @param {number} ratio - color1의 비율 (0~1, 1이면 color1 100%)
 * @returns {string} 보간된 Hex 색상
 *
 * Example:
 * blendColors('#FFFFFF', '#000000', 0.5) // '#808080' (중간 회색)
 * blendColors('#F5F2EE', '#12100E', 0.75) // 75% light + 25% dark
 */
function blendColors(color1, color2, ratio) {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);

  return rgbToHex({
    r: rgb1.r * ratio + rgb2.r * (1 - ratio),
    g: rgb1.g * ratio + rgb2.g * (1 - ratio),
    b: rgb1.b * ratio + rgb2.b * (1 - ratio),
  });
}

/**
 * opacity가 포함된 색상 보간 (예: '#12100ECC')
 * @param {string} color1 - 첫 번째 색상 (Hex, opacity 포함 가능)
 * @param {string} color2 - 두 번째 색상 (Hex, opacity 포함 가능)
 * @param {number} ratio - color1의 비율 (0~1)
 * @returns {string} 보간된 색상
 */
function blendColorsWithOpacity(color1, color2, ratio) {
  // opacity 부분 추출 (있으면)
  const opacity1 = color1.length > 7 ? color1.slice(7) : '';
  const opacity2 = color2.length > 7 ? color2.slice(7) : '';

  // 기본 색상만 블렌딩
  const baseColor1 = color1.slice(0, 7);
  const baseColor2 = color2.slice(0, 7);
  const blended = blendColors(baseColor1, baseColor2, ratio);

  // opacity는 ratio에 따라 선택 (단순화)
  const opacity = ratio >= 0.5 ? opacity1 : opacity2;
  return blended + opacity;
}

export { blendColors, blendColorsWithOpacity, hexToRgb, rgbToHex };
