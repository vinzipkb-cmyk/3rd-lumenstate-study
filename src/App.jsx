import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppShell } from './components/navigation/AppShell';
import { LandingPage } from './pages/LandingPage';

/**
 * Lumenstate App
 *
 * 시간대별 테마 블렌딩이 적용된 랜딩 페이지 앱.
 *
 * 구조:
 * - TimeThemeProvider: main.jsx에서 제공 (테마 블렌딩)
 * - BrowserRouter: 라우팅
 * - AppShell: GNB(헤더) + Main + Footer
 * - LandingPage: TopSection + ProductShowcase
 */
function App() {
  return (
    <BrowserRouter>
      <AppShell
        brandName="Lumenstate"
        isHeaderSticky
        isHeaderTransparent
        hasHeaderBorder={false}
      >
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="*" element={<LandingPage />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}

export default App;
