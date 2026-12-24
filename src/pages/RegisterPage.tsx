import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink } from 'lucide-react';
import {
  getDefaultMemberFormConfig,
  parseGoogleFormUrl,
  type MemberFormConfig,
} from '../utils/memberFormLogic';
import { safeReadJsonResponse } from '../utils/httpJson';
import { PageHeader } from '../components/PageHeader';

export function RegisterPage() {
  const defaultConfig = getDefaultMemberFormConfig();
  const [config, setConfig] = useState<MemberFormConfig>(defaultConfig);

  useEffect(() => {
    let active = true;
    fetch('/api/member-form')
      .then((res) => safeReadJsonResponse<{ ok?: boolean; config?: MemberFormConfig }>(res))
      .then(({ ok, data }) => {
        if (!active) return;
        if (ok && data?.ok && data.config && parseGoogleFormUrl(data.config.embedUrl).valid) {
          setConfig(data.config);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const embedValid =
    parseGoogleFormUrl(config.embedUrl).valid && config.embedUrl.includes('docs.google.com/forms');

  return (
    <div>
      <PageHeader
        eyebrow="Church Membership"
        breadcrumb="Member Registration"
        title="Join the GPEMWW Church Family"
        description="Register as a member in Nigeria, Georgetown Ontario (Canada), or online fellowship using our official registration form below."
      />

      <section className="py-14 sm:py-20 bg-[#FAF7F0]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
          <div className="bg-white border border-[#E2DACB] rounded-lg overflow-hidden">
            <div className="px-6 py-4 border-b border-[#E2DACB] bg-[#F2EDE2]/60 flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#8A6520]">
                  Official Registration Form
                </p>
                <h2 className="font-serif text-xl sm:text-2xl font-semibold text-[#171614]">
                  {config.formTitle}
                </h2>
              </div>

              <a
                href={config.viewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center gap-1.5 px-4 py-3 text-sm font-medium text-white bg-[#162A4C] rounded-md hover:bg-[#0F203A] transition-colors whitespace-nowrap"
              >
                <span>Open Form Directly</span>
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>

            <div className="bg-white">
              {embedValid ? (
                <iframe
                  src={config.embedUrl}
                  title={config.formTitle}
                  loading="lazy"
                  className="block w-full max-w-full h-[85dvh] min-h-[640px] sm:min-h-[820px] border-0"
                >
                  Loading registration form...
                </iframe>
              ) : (
                <div className="p-8 sm:p-12 text-center space-y-4">
                  <p className="text-sm sm:text-base text-[#57534E] max-w-lg mx-auto">
                    Click below to open our official registration form directly and submit your
                    member registration details.
                  </p>
                  <a
                    href={config.viewUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#162A4C] rounded-md hover:bg-[#0F203A] transition-colors"
                  >
                    <span>Open Registration Form</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white border border-[#E2DACB] rounded-lg px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-sm text-[#57534E]">
            <p>
              Having trouble viewing the embedded form?{' '}
              <a
                href={config.viewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center px-4 py-3 rounded-md border border-[#162A4C] text-[#162A4C] font-medium hover:bg-[#162A4C] hover:text-white transition-colors"
              >
                Open the form directly
              </a>
            </p>
            <Link
              to="/visit"
              className="inline-flex min-h-[48px] items-center text-sm font-medium text-[#162A4C] hover:underline whitespace-nowrap"
            >
              Plan a Sunday Visit &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
