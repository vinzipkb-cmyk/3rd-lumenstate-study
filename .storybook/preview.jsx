import { MemoryRouter } from 'react-router-dom';
import { TimeThemeProvider } from '../src/contexts/TimeThemeContext';

// Tiempos Headline 로컬 폰트 로드
import tiemposHeadline from '../src/assets/font/test-tiempos-headline-vf-roman.woff2';

const fontFace = new FontFace('Tiempos Headline', `url(${tiemposHeadline})`, {
  style: 'normal',
  weight: '100 900',
});
fontFace.load().then((font) => {
  document.fonts.add(font);
});

/** @type { import('@storybook/react-vite').Preview } */
const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    a11y: {
      test: 'todo',
    },
    options: {
      storySort: {
        order: [
          'Overview',
          'Style', ['Overview', 'Colors', 'Typography', 'Spacing', 'Icons'],
          'MUI Component',
          'Custom Component',
          'Test Data',
        ],
        method: 'alphabetical',
      },
    },
    backgrounds: {
      disable: true,
    },
  },
  decorators: [
    (Story, context) => {
      return (
        <MemoryRouter>
          <TimeThemeProvider>
            <div style={{ width: '100%', paddingTop: '40px' }}>
              {Story(context)}
            </div>
          </TimeThemeProvider>
        </MemoryRouter>
      );
    },
  ],
};

export default preview;
