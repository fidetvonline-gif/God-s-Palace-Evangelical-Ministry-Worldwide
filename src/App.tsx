import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { ChurchPreloader } from './components/ChurchPreloader';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { ServicesPage } from './pages/ServicesPage';
import { MinistriesPage } from './pages/MinistriesPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { GalleryPage } from './pages/GalleryPage';
import { VideosPage } from './pages/VideosPage';
import { VisitPage } from './pages/VisitPage';
import { RegisterPage } from './pages/RegisterPage';
import { PrayerPage } from './pages/PrayerPage';
import { ContactPage } from './pages/ContactPage';
import { GivingPage } from './pages/GivingPage';
import { DownloadPage } from './pages/DownloadPage';
import { ComingSoonPage } from './pages/ComingSoonPage';

export const SITE_LOCKED_COMING_SOON = false;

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
        <Routes>
          <Route path="*" element={<ComingSoonPage />} />
        </Routes>
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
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
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="leadership" element={<LeadershipPage />} />
          <Route path="general-overseer" element={<LeadershipPage />} />
          <Route path="services" element={<ServicesPage />} />
          <Route path="ministries" element={<MinistriesPage />} />
          <Route path="activities" element={<ActivitiesPage />} />
          <Route path="gallery" element={<GalleryPage />} />
          <Route path="videos" element={<VideosPage />} />
          <Route path="register" element={<RegisterPage />} />
          <Route path="give" element={<GivingPage />} />
          <Route path="giving" element={<GivingPage />} />
          <Route path="tithes" element={<GivingPage />} />
          <Route path="visit" element={<VisitPage />} />
          <Route path="prayer" element={<PrayerPage />} />
          <Route path="contact" element={<ContactPage />} />
          <Route path="download" element={<DownloadPage />} />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
