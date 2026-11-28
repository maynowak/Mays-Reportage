import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LocaleProvider } from './i18n/LocaleProvider';
import { useLocale } from './i18n/locale-context';
import { ScrollToTop } from './components/layout/ScrollToTop';
import { SiteFooter } from './components/layout/SiteFooter';
import { SiteHeader } from './components/layout/SiteHeader';
import { AboutPage } from './pages/AboutPage';
import { ArchivePage } from './pages/ArchivePage';
import { HomePage } from './pages/HomePage';
import { ImpressumPage, ImageCreditsPage, PrivacyPage } from './pages/LegalPages';
import { NotFoundPage } from './pages/NotFoundPage';
import { ReportagePage } from './pages/ReportagePage';
import { DemoBanner } from './components/DemoBanner';

function Shell() {
  const { messages } = useLocale();

  return (
    <>
      <a className="skip-link" href="#main">
        {messages.common.skipToContent}
      </a>
      <ScrollToTop />
      <SiteHeader />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/reportagen" element={<ArchivePage />} />
          <Route path="/reportagen/:slug" element={<ReportagePage />} />
          <Route path="/ueber-uns" element={<AboutPage />} />
          <Route path="/impressum" element={<ImpressumPage />} />
          <Route path="/datenschutz" element={<PrivacyPage />} />
          <Route path="/bildnachweis" element={<ImageCreditsPage />} />

          <Route path="/en" element={<HomePage />} />
          <Route path="/en/reportages" element={<ArchivePage />} />
          <Route path="/en/reportages/:slug" element={<ReportagePage />} />
          <Route path="/en/about" element={<AboutPage />} />
          <Route path="/en/imprint" element={<ImpressumPage />} />
          <Route path="/en/privacy" element={<PrivacyPage />} />
          <Route path="/en/image-credits" element={<ImageCreditsPage />} />

          {/* Demo-Route: /profil und /search – DemoBanner erscheint nur hier,
              NICHT auf / (Startseite) und nicht bei authentifizierten Sessions. */}
          <Route path="/profil" element={
            typeof window !== "undefined" && window.location.pathname === "/profil" && (
              <>
                <Shell />
                <DemoBanner />
              </>
            )
          } />
          <Route path="/search" element={
            typeof window !== "undefined" && window.location.pathname === "/search" && (
              <>
                <Shell />
                <DemoBanner />
              </>
            )
          } />

          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
    </>
  );
}

export function AppRoutes() {
  return (
    <LocaleProvider>
      <Shell />
    </LocaleProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
