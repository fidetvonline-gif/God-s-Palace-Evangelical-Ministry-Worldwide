import { Download, Smartphone } from 'lucide-react';
import { ChurchLogo } from '../components/ChurchLogo';

const APK_URL =
  'https://github.com/fidetvonline-gif/God-s-Palace-Evangelical-Ministry-Worldwide/releases/download/app-v1.0.0/GodsPalace.apk';

export function DownloadPage() {
  return (
    <section className="max-w-3xl mx-auto px-5 sm:px-8 py-16 text-center">
      <ChurchLogo className="w-24 h-24 mx-auto" />
      <h1 className="font-serif text-4xl font-semibold mt-6">God's Palace Mobile App</h1>
      <p className="mt-4 text-[#57534E] leading-relaxed">
        Download the official Android app for God's Palace Evangelical Ministry Worldwide.
        Worship, sermons, prayer, giving and church updates — on your phone.
      </p>
      <a
        href={APK_URL}
        className="inline-flex items-center gap-2 mt-8 px-6 py-3.5 btn-sanctuary text-base"
      >
        <Download className="w-5 h-5" aria-hidden="true" />
        Download App (APK)
      </a>
      <div className="mt-10 text-left bg-white border border-[#E2DACB] rounded-md p-6 space-y-3 text-sm text-[#44403C]">
        <p className="flex items-center gap-2 font-semibold text-[#171614]">
          <Smartphone className="w-4 h-4" aria-hidden="true" /> How to install
        </p>
        <ol className="list-decimal ml-5 space-y-1.5">
          <li>Tap “Download App (APK)” above.</li>
          <li>Open the downloaded file (GodsPalace.apk).</li>
          <li>If asked, allow your browser to install apps, then tap Install.</li>
          <li>Open God's Palace from your home screen.</li>
        </ol>
        <p>Android only for now. Version 1.0.0.</p>
      </div>
    </section>
  );
}
