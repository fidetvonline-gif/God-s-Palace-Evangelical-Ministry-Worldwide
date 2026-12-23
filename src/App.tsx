import { Suspense, lazy, useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ChurchPreloader } from './components/ChurchPreloader';
import { Layout } from './components/Layout';
import { PageMeta } from './components/PageMeta';
import { HomePage } from './pages/HomePage';

// Route-level code splitting: each page loads on demand instead of one
// large bundle. Home stays eager for a fast first paint.
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })),
);
const LeadershipPage = lazy(() =>
  import('./pages/LeadershipPage').then((m) => ({ default: m.LeadershipPage })),
);
const ServicesPage = lazy(() =>
  import('./pages/ServicesPage').then((m) => ({ default: m.ServicesPage })),
);
const MinistriesPage = lazy(() =>
  import('./pages/MinistriesPage').then((m) => ({ default: m.MinistriesPage })),
);
const GalleryPage = lazy(() =>
  import('./pages/GalleryPage').then((m) => ({ default: m.GalleryPage })),
);
const VideosPage = lazy(() =>
  import('./pages/VideosPage').then((m) => ({ default: m.VideosPage })),
);
const VisitPage = lazy(() =>
  import('./pages/VisitPage').then((m) => ({ default: m.VisitPage })),
);
const RegisterPage = lazy(() =>
  import('./pages/RegisterPage').then((m) => ({ default: m.RegisterPage })),
);
const PrayerPage = lazy(() =>
  import('./pages/PrayerPage').then((m) => ({ default: m.PrayerPage })),
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const GivingPage = lazy(() =>
  import('./pages/GivingPage').then((m) => ({ default: m.GivingPage })),
);
const CharityPage = lazy(() =>
  import('./pages/CharityPage').then((m) => ({ default: m.CharityPage })),
);
const DownloadPage = lazy(() =>
  import('./pages/DownloadPage').then((m) => ({ default: m.DownloadPage })),
);
const ComingSoonPage = lazy(() =>
  import('./pages/ComingSoonPage').then((m) => ({ default: m.ComingSoonPage })),
);

export const SITE_LOCKED_COMING_SOON = false;

function PageLoading() {
  return (
    <div className="py-20 text-center text-sm text-[#57534E]" role="status">
      Loading…
    </div>
  );
}

export default function App() {
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handler = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handler);
    return () => window.removeEventListener('gmp-quota-exceeded', handler);
  }, []);

  if (SITE_LOCKED_COMING_SOON) {
    return (
      <BrowserRouter>
        <Suspense fallback={<PageLoading />}>
          <Routes>
            <Route path="*" element={<ComingSoonPage />} />
          </Routes>
        </Suspense>
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <PageMeta />
      <ChurchPreloader />
      {quotaExceeded && (
        <div
          role="alert"
          className="sticky top-0 z-50 bg-amber-50 border-b border-amber-200 px-4 py-3 text-sm text-amber-900 flex flex-wrap items-center justify-between gap-2"
        >
          <span>
            <strong>Google Maps daily demo quota exceeded.</strong> Map tiles, autocomplete, or
            routes may stop working. Create your own free-tier Google Maps API key to continue
            using map features.
          </span>
          <a
            href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline hover:text-amber-700"
          >
            Resolve in AI Studio &rarr;
          </a>
        </div>
      )}
      <Suspense fallback={<PageLoading />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="leadership" element={<LeadershipPage />} />
            <Route path="general-overseer" element={<LeadershipPage />} />
            <Route path="services" element={<ServicesPage />} />
            <Route path="ministries" element={<MinistriesPage />} />
            <Route path="gallery" element={<GalleryPage />} />
            <Route path="videos" element={<VideosPage />} />
            <Route path="register" element={<RegisterPage />} />
            <Route path="give" element={<GivingPage />} />
            <Route path="giving" element={<GivingPage />} />
            <Route path="tithes" element={<GivingPage />} />
            <Route path="visit" element={<VisitPage />} />
            <Route path="prayer" element={<PrayerPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="charity" element={<CharityPage />} />
            <Route path="download" element={<DownloadPage />} />
            <Route path="*" element={<HomePage />} />
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
