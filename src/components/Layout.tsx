import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUp,
  ChevronDown,
  Globe2,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { churchConfig } from '@/src/data/churchConfig';
import { buildGoogleMapsUrl, buildWhatsAppUrl } from '../utils/churchLogic';
import { ChurchLogo } from './ChurchLogo';

type DropdownKey = 'ministry' | 'worship' | 'connect';

interface NavSubItem {
  to: string;
  label: string;
  description: string;
}

const DROPDOWN_MENUS: Record<DropdownKey, { label: string; routes: string[]; items: NavSubItem[] }> = {
  ministry: {
    label: 'Ministry',
    routes: ['/about', '/leadership', '/charity'],
    items: [
      {
        to: '/about',
        label: 'About & Statement of Faith',
        description: 'Church history, missions, vision, core beliefs & mandate',
      },
      {
        to: '/leadership',
        label: 'Founder & Leadership',
        description: 'Rev. Dr. Anthony Omorogieva & ministry council',
      },
      {
        to: '/charity',
        label: 'Charity & Welfare Outreach',
        description: 'Care for widows, widowers, orphans & the less privileged',
      },
      {
        to: '/about#international',
        label: 'Nigeria HQ & Canada Office',
        description: 'Ikot Anwa, Nigeria & Georgetown, Ontario, Canada',
      },
    ],
  },
  worship: {
    label: 'Worship',
    routes: ['/services', '/ministries'],
    items: [
      {
        to: '/services',
        label: 'Weekly Service Schedule',
        description: 'Amazing Grace Sunday, Bible Study, Upper Room, Prophetic & Counseling',
      },
      {
        to: '/ministries',
        label: 'Ministries & Departments',
        description: 'Choir, ushering, youth, children, prayer & missions',
      },
      {
        to: '/gallery',
        label: 'Photo Gallery',
        description: 'Event & fellowship pictures synced from church Facebook',
      },
    ],
  },
  connect: {
    label: 'Connect',
    routes: ['/contact', '/prayer', '/register'],
    items: [
      {
        to: '/contact',
        label: 'Offices, Contact & Directions',
        description: 'Nigeria HQ & Canada office details + interactive maps',
      },
      {
        to: '/prayer',
        label: 'Prayer Request',
        description: 'Confidential prayer routed to email & official WhatsApp',
      },
      {
        to: '/register',
        label: 'Member Registration',
        description: 'Join our church family in Nigeria, Canada, or online',
      },
    ],
  },
};

// Mobile menu mirrors the desktop menu exactly: same order, same labels.
// Derived from DROPDOWN_MENUS so the two can never drift apart.
// Desktop order: Home · Ministry ▾ · Worship ▾ · Gallery · Sermons · Give · Connect ▾ · Plan Your Visit
const MOBILE_NAV_GROUPS: { heading: string; links: { to: string; label: string }[] }[] = [
  {
    heading: DROPDOWN_MENUS.ministry.label,
    links: DROPDOWN_MENUS.ministry.items.map(({ to, label }) => ({ to, label })),
  },
  {
    heading: DROPDOWN_MENUS.worship.label,
    links: DROPDOWN_MENUS.worship.items.map(({ to, label }) => ({ to, label })),
  },
  {
    heading: 'Gallery · Sermons · Give',
    links: [
      { to: '/gallery', label: 'Gallery' },
      { to: '/videos', label: 'Sermons' },
      { to: '/give', label: 'Give' },
    ],
  },
  {
    heading: DROPDOWN_MENUS.connect.label,
    links: DROPDOWN_MENUS.connect.items.map(({ to, label }) => ({ to, label })),
  },
];

export function Layout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey | null>(null);
  const { pathname, hash } = useLocation();
  const headerNavRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileMenuOpen(false);
    setOpenDropdown(null);
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (headerNavRef.current && !headerNavRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const whatsAppHref = buildWhatsAppUrl(
    churchConfig.contact.whatsappNumber,
    churchConfig.contact.whatsappPrefill,
  );
  const nigeriaMapsHref = buildGoogleMapsUrl(churchConfig.contact.fullAddress);
  const canadaMapsHref = buildGoogleMapsUrl(churchConfig.contact.canadaAddress);

  const isGroupActive = (routes: string[]) => routes.some((route) => pathname === route);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#171614]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#162A4C] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:text-sm"
      >
        Skip to content
      </a>

      {/* Institutional Global Campus Utility Bar */}
      <div className="hidden lg:block bg-[#10141D] text-[#D6D3CD] border-b border-[#252B3B] text-[11px] tracking-[0.02em]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-9 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4 tabular-nums min-w-0 truncate">
            <span className="truncate">
              <strong className="font-medium text-[#DFC284]">Nigeria HQ:</strong> Ukana, Akwa Ibom
              &middot;{' '}
              <a
                href={churchConfig.contact.phoneHref}
                className="inline-flex items-center min-h-[44px] hover:text-white transition-colors"
              >
                {churchConfig.contact.phone}
              </a>
            </span>
            <span aria-hidden="true" className="text-[#3A4352]">
              |
            </span>
            <span className="truncate">
              <strong className="font-medium text-[#DFC284]">Canada Office:</strong> Georgetown,
              ON &middot;{' '}
              <a
                href={`tel:${churchConfig.contact.canadaPhone.replace(/[^\d+]/g, '')}`}
                className="inline-flex items-center min-h-[44px] hover:text-white transition-colors"
              >
                {churchConfig.contact.canadaPhone}
              </a>
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href={`mailto:${churchConfig.contact.email}`}
              className="inline-flex items-center min-h-[44px] hover:text-white transition-colors"
            >
              {churchConfig.contact.email}
            </a>
            <span aria-hidden="true" className="text-[#3A4352]">
              &middot;
            </span>
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#DFC284] hover:text-white font-medium transition-colors tabular-nums"
            >
              WhatsApp ({churchConfig.contact.whatsappDisplay})
            </a>
          </div>
        </div>
      </div>

      {/* Strict 3-Zone Architectural Top Bar */}
      <header className="sticky top-0 z-40 bg-[#FAF7F0]/95 backdrop-blur-md border-b border-[#DED8CC] shadow-[0_1px_12px_-6px_rgba(11,21,36,0.08)]">
        <div
          ref={headerNavRef}
          className="max-w-6xl mx-auto px-5 sm:px-8 h-16 lg:h-[74px] flex items-center justify-between gap-8"
        >
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-3 text-[#171614] whitespace-nowrap shrink-0 group"
          >
            <ChurchLogo className="w-9 h-9 sm:w-10 sm:h-10 transition-transform duration-150 group-hover:scale-105" />
            <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight">
              <span className="hidden md:inline">{churchConfig.identity.headerName}</span>
              <span className="md:hidden">{churchConfig.identity.shortName}</span>
            </span>
          </Link>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#57534E]"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `inline-flex items-center min-h-[44px] border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#162A4C] border-[#162A4C]'
                    : 'border-transparent hover:text-[#171614]'
                }`
              }
            >
              Home
            </NavLink>

            {(['ministry', 'worship'] as DropdownKey[]).map((key) => {
              const group = DROPDOWN_MENUS[key];
              const active = isGroupActive(group.routes);
              const isOpen = openDropdown === key;
              return (
                <div
                  key={key}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(key)}
                  onMouseLeave={() => setOpenDropdown((prev) => (prev === key ? null : prev))}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setOpenDropdown((prev) => (prev === key ? null : key))}
                    className={`inline-flex items-center gap-1 min-h-[44px] border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      active || isOpen
                        ? 'text-[#162A4C] border-[#162A4C]'
                        : 'border-transparent hover:text-[#171614]'
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 top-full pt-2.5 w-[340px] z-50">
                      <div className="bg-white border border-[#E2DACB] border-t-2 border-t-[#8A6520] rounded-md shadow-[0_22px_50px_-16px_rgba(8,16,28,0.22)] p-2">
                        <p className="px-3.5 pt-2 pb-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#8A6520] border-b border-[#F2EDE2] mb-1">
                          {group.label} Directory
                        </p>
                        <div className="divide-y divide-[#F2EDE2]">
                          {group.items.map((item) => (
                            <Link
                              key={item.to}
                              to={item.to}
                              onClick={() => setOpenDropdown(null)}
                              className="flex items-start justify-between gap-3 px-3.5 py-3 rounded hover:bg-[#FAF7F0] transition-colors group/item"
                            >
                              <div>
                                <span className="block font-serif text-base font-semibold text-[#171614] group-hover/item:text-[#162A4C]">
                                  {item.label}
                                </span>
                                <span className="block text-xs text-[#78716C] mt-0.5 leading-snug">
                                  {item.description}
                                </span>
                              </div>
                              <ArrowRight
                                className="w-3.5 h-3.5 text-[#8A6520] opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-[opacity,transform] duration-150 mt-1 shrink-0"
                                aria-hidden="true"
                              />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <NavLink
              to="/gallery"
              className={({ isActive }) =>
                `inline-flex items-center min-h-[44px] border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#162A4C] border-[#162A4C]'
                    : 'border-transparent hover:text-[#171614]'
                }`
              }
            >
              Gallery
            </NavLink>

            <NavLink
              to="/videos"
              className={({ isActive }) =>
                `inline-flex items-center min-h-[44px] border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#162A4C] border-[#162A4C]'
                    : 'border-transparent hover:text-[#171614]'
                }`
              }
            >
              Sermons
            </NavLink>

            <NavLink
              to="/give"
              className={({ isActive }) =>
                `inline-flex items-center min-h-[44px] border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#162A4C] border-[#162A4C]'
                    : 'border-transparent hover:text-[#171614]'
                }`
              }
            >
              Give
            </NavLink>

            {(['connect'] as DropdownKey[]).map((key) => {
              const group = DROPDOWN_MENUS[key];
              const active = isGroupActive(group.routes);
              const isOpen = openDropdown === key;
              return (
                <div
                  key={key}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(key)}
                  onMouseLeave={() => setOpenDropdown((prev) => (prev === key ? null : prev))}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    onClick={() => setOpenDropdown((prev) => (prev === key ? null : key))}
                    className={`inline-flex items-center gap-1 min-h-[44px] border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      active || isOpen
                        ? 'text-[#162A4C] border-[#162A4C]'
                        : 'border-transparent hover:text-[#171614]'
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-150 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute right-0 top-full pt-2.5 w-[340px] z-50">
                      <div className="bg-white border border-[#E2DACB] border-t-2 border-t-[#8A6520] rounded-md shadow-[0_22px_50px_-16px_rgba(8,16,28,0.22)] p-2">
                        <p className="px-3.5 pt-2 pb-1.5 text-[10px] font-semibold tracking-[0.16em] uppercase text-[#8A6520] border-b border-[#F2EDE2] mb-1">
                          {group.label} &amp; Pastoral Care
                        </p>
                        <div className="divide-y divide-[#F2EDE2]">
                          {group.items.map((item) => (
                            <Link
                              key={item.to}
                              to={item.to}
                              onClick={() => setOpenDropdown(null)}
                              className="flex items-start justify-between gap-3 px-3.5 py-3 rounded hover:bg-[#FAF7F0] transition-colors group/item"
                            >
                              <div>
                                <span className="block font-serif text-base font-semibold text-[#171614] group-hover/item:text-[#162A4C]">
                                  {item.label}
                                </span>
                                <span className="block text-xs text-[#78716C] mt-0.5 leading-snug">
                                  {item.description}
                                </span>
                              </div>
                              <ArrowRight
                                className="w-3.5 h-3.5 text-[#8A6520] opacity-0 -translate-x-1 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-[opacity,transform] duration-150 mt-1 shrink-0"
                                aria-hidden="true"
                              />
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              to="/visit"
              className="hidden sm:inline-flex items-center min-h-[44px] px-4 py-2 text-xs sm:text-sm btn-sanctuary whitespace-nowrap shrink-0"
            >
              Plan Your Visit
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E2DACB] bg-white text-[#171614] hover:bg-[#F2EDE2] transition-colors"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            className="lg:hidden border-t border-[#E2DACB] bg-white px-5 py-6 space-y-5 max-h-[82vh] overflow-y-auto shadow-xl"
          >
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                `flex items-center justify-between px-3 min-h-[48px] rounded-md text-base font-semibold transition-colors ${
                  isActive ? 'bg-[#162A4C] text-white' : 'bg-[#F2EDE2] text-[#162A4C]'
                }`
              }
            >
              <span>Home</span>
              <ArrowRight className="w-4 h-4 opacity-70" aria-hidden="true" />
            </NavLink>
            {MOBILE_NAV_GROUPS.map((group) => (
              <div key={group.heading} className="space-y-1">
                <p className="px-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#8A6520]">
                  {group.heading}
                </p>
                <div className="grid grid-cols-1 gap-0.5">
                  {group.links.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-3 min-h-[44px] rounded-md text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-[#F2EDE2] text-[#162A4C]'
                            : 'text-[#44403C] hover:bg-[#FAF7F0]'
                        }`
                      }
                    >
                      <span>{item.label}</span>
                      <ArrowRight className="w-3.5 h-3.5 opacity-45" aria-hidden="true" />
                    </NavLink>
                  ))}
                </div>
              </div>
            ))}

            <div className="pt-4 border-t border-[#E2DACB] space-y-2.5 text-xs text-[#57534E]">
              <p className="tabular-nums">
                <strong className="text-[#171614]">Nigeria HQ (Call &amp; WhatsApp):</strong>{' '}
                {churchConfig.contact.phone}
              </p>
              <p className="tabular-nums">
                <strong className="text-[#171614]">Canada Office:</strong>{' '}
                {churchConfig.contact.canadaAddress} &middot; {churchConfig.contact.canadaPhone}
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-2.5">
              <Link
                to="/visit"
                className="w-full min-h-[44px] text-center px-4 py-3 text-sm btn-sanctuary"
              >
                Plan Your Visit
              </Link>
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full min-h-[44px] inline-flex items-center justify-center text-center px-4 py-3 text-sm font-medium text-white bg-[#14532D] rounded-md hover:bg-[#0F3F22] transition-colors"
              >
                Message Official WhatsApp
              </a>
              <div className="flex items-center justify-center gap-5 pt-1 text-sm font-medium text-[#162A4C]">
                <span className="text-[#57534E]">Follow us:</span>
                {churchConfig.contact.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[44px] underline decoration-[#8A6520]/50 underline-offset-4 hover:text-[#8A6520] transition-colors"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1 page-settle" key={pathname}>
        <Outlet />
      </main>

      {/* Flagship Institutional Sanctuary Footer */}
      <footer className="border-t-2 border-[#8A6520]/55 bg-[#10141D] text-[#D6D3CD]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 pt-16 pb-28 lg:pb-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-10">
            {/* Column 1: Identity & Core Channels */}
            <div className="md:col-span-4 space-y-5">
              <div className="flex items-center gap-3.5 text-[#FAF7F0]">
                <ChurchLogo framed className="w-12 h-12" />
                <span className="font-serif text-2xl font-semibold leading-tight">
                  {churchConfig.identity.name}
                </span>
              </div>
              <p className="text-sm text-[#A8A29E] leading-relaxed">
                {churchConfig.identity.welcomeSubtext}
              </p>
              <div className="pt-2 space-y-2 text-sm border-t border-white/10">
                <p className="flex items-center gap-2.5 pt-2">
                  <Mail className="w-4 h-4 text-[#DFC284] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${churchConfig.contact.email}`}
                    className="inline-flex items-center min-h-[44px] text-[#FAF7F0] hover:text-[#DFC284] transition-colors break-all"
                  >
                    {churchConfig.contact.email}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 text-[#DFC284] shrink-0" aria-hidden="true" />
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center min-h-[44px] text-[#FAF7F0] hover:text-[#DFC284] transition-colors tabular-nums"
                  >
                    WhatsApp Office ({churchConfig.contact.whatsappDisplay})
                  </a>
                </p>
              </div>
            </div>

            {/* Column 2: Global Campuses (Nigeria HQ + Canada Office) */}
            <div className="md:col-span-4 space-y-5">
              <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#DFC284] font-sans">
                Sanctuary &amp; Regional Offices
              </h2>

              <div className="space-y-4 text-sm">
                <div className="pb-4 border-b border-white/10 space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF7F0]">
                    Nigeria Global Headquarters
                  </p>
                  <p className="flex items-start gap-2 text-[#A8A29E]">
                    <MapPin className="w-4 h-4 text-[#DFC284] shrink-0 mt-0.5" aria-hidden="true" />
                    <a
                      href={nigeriaMapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white underline decoration-white/20 underline-offset-4"
                    >
                      {churchConfig.contact.fullAddress}
                    </a>
                  </p>
                  <p className="flex items-center gap-2 tabular-nums text-[#FAF7F0]">
                    <Phone className="w-3.5 h-3.5 text-[#DFC284] shrink-0" aria-hidden="true" />
                    <a href={churchConfig.contact.phoneHref} className="inline-flex items-center min-h-[44px] hover:text-[#DFC284]">
                      {churchConfig.contact.phone} (Call &amp; WhatsApp)
                    </a>
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#FAF7F0] flex items-center gap-1.5">
                    <Globe2 className="w-3.5 h-3.5 text-[#DFC284]" aria-hidden="true" />
                    <span>Canada Church Office</span>
                  </p>
                  <p className="flex items-start gap-2 text-[#A8A29E]">
                    <MapPin className="w-4 h-4 text-[#DFC284] shrink-0 mt-0.5" aria-hidden="true" />
                    <a
                      href={canadaMapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white underline decoration-white/20 underline-offset-4"
                    >
                      {churchConfig.contact.canadaAddress}
                    </a>
                  </p>
                  <p className="flex items-center gap-2 tabular-nums text-[#FAF7F0]">
                    <Phone className="w-3.5 h-3.5 text-[#DFC284] shrink-0" aria-hidden="true" />
                    <a
                      href={`tel:${churchConfig.contact.canadaPhone.replace(/[^\d+]/g, '')}`}
                      className="inline-flex items-center min-h-[44px] hover:text-[#DFC284]"
                    >
                      {churchConfig.contact.canadaPhone}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Column 3: Ministry Links + Care */}
            <div className="md:col-span-4 space-y-5">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2.5">
                  <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#DFC284] font-sans">
                    Ministry
                  </h2>
                  <ul className="space-y-2 text-sm text-[#D6D3CD]">
                    <li>
                      <Link to="/about" className="inline-flex items-center min-h-[44px] hover:text-white transition-colors">
                        About Us
                      </Link>
                    </li>
                    <li>
                      <Link to="/leadership" className="inline-flex items-center min-h-[44px] hover:text-white transition-colors">
                        General Overseer
                      </Link>
                    </li>
                    <li>
                      <Link to="/services" className="inline-flex items-center min-h-[44px] hover:text-white transition-colors">
                        Service Times
                      </Link>
                    </li>
                    <li>
                      <Link to="/ministries" className="inline-flex items-center min-h-[44px] hover:text-white transition-colors">
                        Ministries
                      </Link>
                    </li>
                    <li>
                      <Link to="/gallery" className="inline-flex items-center min-h-[44px] hover:text-white transition-colors">
                        Photo Gallery
                      </Link>
                    </li>
                    <li>
                      <Link to="/videos" className="inline-flex items-center min-h-[44px] hover:text-white transition-colors">
                        Sermon Archive
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#DFC284] font-sans">
                    Care &amp; Action
                  </h2>
                  <ul className="space-y-2 text-sm text-[#D6D3CD]">
                    <li>
                      <Link to="/charity" className="inline-flex items-center min-h-[44px] hover:text-white transition-colors">
                        Charity &amp; Welfare Outreach
                      </Link>
                    </li>
                    <li>
                      <Link to="/visit" className="inline-flex items-center min-h-[44px] hover:text-white transition-colors">
                        Plan Your Visit
                      </Link>
                    </li>
                    <li>
                      <Link to="/prayer" className="inline-flex items-center min-h-[44px] hover:text-white transition-colors">
                        Prayer Request
                      </Link>
                    </li>
                    <li>
                      <Link to="/register" className="inline-flex items-center min-h-[44px] hover:text-white transition-colors">
                        Member Register
                      </Link>
                    </li>
                    <li>
                      <Link to="/contact" className="inline-flex items-center min-h-[44px] hover:text-white transition-colors">
                        Contact &amp; Maps
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-[#A8A29E]">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
              <p>
                &copy; {new Date().getFullYear()} {churchConfig.identity.name}. All rights
                reserved.
              </p>
              <span aria-hidden="true">&middot;</span>
              <a
                href="https://fidelissibe.fidetv.online/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#D6D3CD] hover:text-white underline decoration-white/25 underline-offset-4 transition-colors"
              >
                Powered by Fidetvmedia Studio
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              {churchConfig.contact.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] hover:text-white transition-colors"
                >
                  {social.label}
                </a>
              ))}
              <span aria-hidden="true">&middot;</span>
              <Link to="/prayer" className="inline-flex items-center min-h-[44px] hover:text-white transition-colors">
                Confidential Prayer
              </Link>
              <span aria-hidden="true">&middot;</span>
              <Link to="/contact" className="inline-flex items-center min-h-[44px] hover:text-white transition-colors">
                Nigeria &amp; Canada Offices
              </Link>
              <span aria-hidden="true">&middot;</span>
              <Link to="/download" className="inline-flex items-center min-h-[44px] hover:text-white transition-colors">
                Download
              </Link>
              <span aria-hidden="true">&middot;</span>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center min-h-[44px] gap-1 text-[#DFC284] hover:text-white transition-colors"
              >
                <span>Back to top</span>
                <ArrowUp className="w-3 h-3" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </footer>
      {/* Sticky mobile action bar (small screens only) */}
      {!mobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-x-0 bottom-0 z-40 border-t border-[#DED8CC] bg-[#FAF7F0]/97 backdrop-blur-md px-4 pt-2.5"
          style={{ paddingBottom: 'max(0.625rem, env(safe-area-inset-bottom))' }}
        >
          <div className="grid grid-cols-3 gap-2.5 max-w-md mx-auto">
            <Link to="/visit" className="btn-sanctuary min-h-[48px] px-2 text-sm text-center">
              Plan Your Visit
            </Link>
            <Link
              to="/give"
              className="inline-flex items-center justify-center min-h-[48px] px-2 text-sm font-medium text-[#162A4C] bg-white border border-[#8A6520] rounded-md hover:bg-[#F2EDE2] transition-colors"
            >
              Give
            </Link>
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center min-h-[48px] px-2 text-sm font-medium text-white bg-[#14532D] rounded-md hover:bg-[#0F3F22] transition-colors"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
