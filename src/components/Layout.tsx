import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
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
    routes: ['/about', '/leadership'],
    items: [
      {
        to: '/about',
        label: 'About & Statement of Faith',
        description: 'Church history, vision, core beliefs & mandate',
      },
      {
        to: '/leadership',
        label: 'Founder & Leadership',
        description: 'Rev. Dr. Anthony Omorogieva & ministry council',
      },
      {
        to: '/about#international',
        label: 'Canada & Global Registration',
        description: 'Nigeria headquarters & approved Canada ministry',
      },
    ],
  },
  worship: {
    label: 'Worship',
    routes: ['/services', '/ministries', '/activities'],
    items: [
      {
        to: '/services',
        label: 'Weekly Service Schedule',
        description: 'Sunday worship, Bible study, prayer & youth fellowship',
      },
      {
        to: '/ministries',
        label: 'Ministries & Departments',
        description: 'Choir, ushering, youth, children, prayer & missions',
      },
      {
        to: '/activities',
        label: 'Activities & Calendar',
        description: 'Upcoming programmes, outreaches & ministry events',
      },
    ],
  },
  connect: {
    label: 'Connect',
    routes: ['/contact', '/prayer', '/register'],
    items: [
      {
        to: '/contact',
        label: 'Contact & Directions Map',
        description: 'Live Google Maps directions & church office enquiry',
      },
      {
        to: '/prayer',
        label: 'Prayer Request',
        description: 'Confidential intercession by our pastors & prayer team',
      },
      {
        to: '/register',
        label: 'Member Registration',
        description: 'Official GPEMWW membership directory form',
      },
    ],
  },
};

const MOBILE_NAV_GROUPS = [
  {
    heading: 'Ministry',
    links: [
      { to: '/', label: 'Home' },
      { to: '/about', label: 'About Us & Beliefs' },
      { to: '/leadership', label: 'Founder & Leadership' },
      { to: '/about#international', label: 'Canada & Global Presence' },
    ],
  },
  {
    heading: 'Worship & Word',
    links: [
      { to: '/services', label: 'Service Schedule' },
      { to: '/ministries', label: 'Ministries & Departments' },
      { to: '/activities', label: 'Activities & Calendar' },
      { to: '/videos', label: 'Sermons & Videos' },
    ],
  },
  {
    heading: 'Stewardship & Connect',
    links: [
      { to: '/give', label: 'Tithes & Offerings' },
      { to: '/register', label: 'Member Registration' },
      { to: '/prayer', label: 'Prayer Request' },
      { to: '/contact', label: 'Contact & Directions' },
    ],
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
  const mapsHref = buildGoogleMapsUrl(churchConfig.contact.fullAddress);

  const isGroupActive = (routes: string[]) => routes.some((route) => pathname === route);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F1] text-[#171614]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#162C4E] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:text-sm"
      >
        Skip to content
      </a>

      {/* Strict 3-Zone Institutional Top Bar */}
      <header className="sticky top-0 z-40 bg-[#F8F6F1]/95 backdrop-blur-md border-b border-[#E4DFD5]">
        <div
          ref={headerNavRef}
          className="max-w-6xl mx-auto px-5 sm:px-8 h-16 lg:h-[72px] flex items-center justify-between gap-8"
        >
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="flex items-center gap-3 text-[#171614] whitespace-nowrap shrink-0 group"
          >
            <ChurchLogo className="w-7 h-7 text-[#162C4E] transition-transform duration-150 group-hover:scale-105" />
            <span className="font-serif text-lg sm:text-xl font-semibold tracking-tight">
              <span className="hidden md:inline">{churchConfig.identity.headerName}</span>
              <span className="md:hidden">{churchConfig.identity.shortName}</span>
            </span>
          </Link>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#57534E]"
          >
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
                    className={`inline-flex items-center gap-1 py-2 border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      active || isOpen
                        ? 'text-[#162C4E] border-[#162C4E]'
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
                    <div className="absolute left-0 top-full pt-2 w-80 z-50">
                      <div className="bg-white border border-[#E4DFD5] rounded-lg shadow-xl p-2 divide-y divide-[#EFECE5]">
                        {group.items.map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-3.5 py-2.5 rounded-md hover:bg-[#F8F6F1] transition-colors group/item"
                          >
                            <span className="block font-serif text-base font-semibold text-[#171614] group-hover/item:text-[#162C4E]">
                              {item.label}
                            </span>
                            <span className="block text-xs text-[#78716C] mt-0.5 leading-snug">
                              {item.description}
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}

            <NavLink
              to="/videos"
              className={({ isActive }) =>
                `py-2 border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#162C4E] border-[#162C4E]'
                    : 'border-transparent hover:text-[#171614]'
                }`
              }
            >
              Sermons
            </NavLink>

            <NavLink
              to="/give"
              className={({ isActive }) =>
                `py-2 border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'text-[#162C4E] border-[#162C4E]'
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
                    className={`inline-flex items-center gap-1 py-2 border-b-2 transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      active || isOpen
                        ? 'text-[#162C4E] border-[#162C4E]'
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
                    <div className="absolute right-0 top-full pt-2 w-80 z-50">
                      <div className="bg-white border border-[#E4DFD5] rounded-lg shadow-xl p-2 divide-y divide-[#EFECE5]">
                        {group.items.map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-3.5 py-2.5 rounded-md hover:bg-[#F8F6F1] transition-colors group/item"
                          >
                            <span className="block font-serif text-base font-semibold text-[#171614] group-hover/item:text-[#162C4E]">
                              {item.label}
                            </span>
                            <span className="block text-xs text-[#78716C] mt-0.5 leading-snug">
                              {item.description}
                            </span>
                          </Link>
                        ))}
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
              className="hidden sm:inline-flex items-center px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#162C4E] rounded-md hover:bg-[#0F203A] transition-colors whitespace-nowrap shrink-0"
            >
              Plan Your Visit
            </Link>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md border border-[#E4DFD5] bg-white text-[#171614] hover:bg-[#EFECE5] transition-colors"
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
            className="lg:hidden border-t border-[#E4DFD5] bg-white px-5 py-6 space-y-5 max-h-[82vh] overflow-y-auto"
          >
            {MOBILE_NAV_GROUPS.map((group) => (
              <div key={group.heading} className="space-y-1">
                <p className="px-2 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#846338]">
                  {group.heading}
                </p>
                <div className="grid grid-cols-1 gap-0.5">
                  {group.links.map((item) => (
                    <NavLink
                      key={item.to}
                      to={item.to}
                      end={item.to === '/'}
                      className={({ isActive }) =>
                        `block px-2.5 py-2.5 rounded-md text-base font-medium transition-colors ${
                          isActive
                            ? 'bg-[#EFECE5] text-[#162C4E]'
                            : 'text-[#44403C] hover:bg-[#F8F6F1]'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  ))}
                </div>
              </div>
            ))}

            <div className="pt-4 border-t border-[#E4DFD5] flex flex-col gap-2.5">
              <Link
                to="/visit"
                className="w-full text-center px-4 py-3 text-sm font-medium text-white bg-[#162C4E] rounded-md hover:bg-[#0F203A] transition-colors"
              >
                Plan Your Visit
              </Link>
              <Link
                to="/give"
                className="w-full text-center px-4 py-3 text-sm font-medium text-[#162C4E] border border-[#D6CFC3] rounded-md hover:bg-[#F8F6F1] transition-colors"
              >
                Tithes &amp; Offerings
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      {/* Institutional Sanctuary Footer */}
      <footer className="border-t border-[#E4DFD5] bg-[#EFECE5] text-[#44403C]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
            {/* Sanctuary Identity & Verified Presence */}
            <div className="md:col-span-5 space-y-5">
              <div className="flex items-center gap-3 text-[#171614]">
                <ChurchLogo className="w-7 h-7 text-[#162C4E] shrink-0" />
                <span className="font-serif text-2xl font-semibold leading-tight">
                  {churchConfig.identity.name}
                </span>
              </div>
              <p className="text-sm text-[#57534E] leading-relaxed max-w-md">
                {churchConfig.identity.welcomeSubtext}
              </p>

              <div className="pt-2 space-y-2.5 text-sm border-t border-[#DFD9CE]">
                <p className="flex items-start gap-2.5 pt-2">
                  <MapPin
                    className="w-4 h-4 text-[#162C4E] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <a
                    href={mapsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#162C4E] underline decoration-[#CCC4B6] underline-offset-4"
                  >
                    {churchConfig.contact.fullAddress}
                  </a>
                </p>
                <p className="flex items-center gap-2.5 tabular-nums">
                  <Phone className="w-4 h-4 text-[#162C4E] shrink-0" aria-hidden="true" />
                  <a
                    href={`tel:${churchConfig.contact.phone.replace(/[^\d+]/g, '')}`}
                    className="hover:text-[#162C4E]"
                  >
                    {churchConfig.contact.phone}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#162C4E] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${churchConfig.contact.email}`}
                    className="hover:text-[#162C4E]"
                  >
                    {churchConfig.contact.email}
                  </a>
                </p>
                <p className="flex items-start gap-2.5">
                  <Globe2
                    className="w-4 h-4 text-[#14532D] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="font-medium text-[#171614]">Canada Registration:</strong>{' '}
                    Officially Approved &amp; Registered &middot;{' '}
                    <Link
                      to="/about#international"
                      className="text-[#162C4E] hover:underline underline-offset-4"
                    >
                      International Record
                    </Link>
                  </span>
                </p>
              </div>
            </div>

            {/* Ministry Links */}
            <div className="md:col-span-3 space-y-3">
              <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#846338] font-sans">
                Ministry &amp; Worship
              </h2>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <Link to="/about" className="hover:text-[#162C4E] transition-colors">
                    About Us &amp; Statement of Faith
                  </Link>
                </li>
                <li>
                  <Link to="/leadership" className="hover:text-[#162C4E] transition-colors">
                    General Overseer &amp; Council
                  </Link>
                </li>
                <li>
                  <Link to="/services" className="hover:text-[#162C4E] transition-colors">
                    Weekly Service Schedule
                  </Link>
                </li>
                <li>
                  <Link to="/ministries" className="hover:text-[#162C4E] transition-colors">
                    Ministries &amp; Departments
                  </Link>
                </li>
                <li>
                  <Link to="/activities" className="hover:text-[#162C4E] transition-colors">
                    Church Activities
                  </Link>
                </li>
                <li>
                  <Link to="/videos" className="hover:text-[#162C4E] transition-colors">
                    Sermons &amp; Ministry Videos
                  </Link>
                </li>
              </ul>
            </div>

            {/* Stewardship & Connection */}
            <div className="md:col-span-4 space-y-4">
              <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#846338] font-sans">
                Gather, Give &amp; Connect
              </h2>
              <p className="text-sm text-[#57534E] leading-relaxed">
                {churchConfig.contact.sundaySummary}
                <br />
                {churchConfig.contact.officeHours}
              </p>

              <div className="p-4 rounded-md bg-white border border-[#E4DFD5] space-y-1">
                <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#846338]">
                  Tithes &amp; Offerings · {churchConfig.giving.bankName}
                </p>
                <p className="font-mono text-base font-semibold text-[#162C4E] tabular-nums">
                  {churchConfig.giving.accountNumber}
                </p>
                <p className="text-xs text-[#57534E]">{churchConfig.giving.accountName}</p>
              </div>

              <div className="pt-1 flex flex-wrap gap-2.5">
                <Link
                  to="/visit"
                  className="inline-flex items-center px-4 py-2 text-xs sm:text-sm font-medium text-white bg-[#162C4E] rounded-md hover:bg-[#0F203A] transition-colors whitespace-nowrap"
                >
                  Plan Your Visit
                </Link>
                <Link
                  to="/give"
                  className="inline-flex items-center px-4 py-2 text-xs sm:text-sm font-medium text-[#162C4E] bg-white border border-[#D6CFC3] rounded-md hover:bg-[#F8F6F1] transition-colors whitespace-nowrap"
                >
                  Give Online
                </Link>
                <Link
                  to="/prayer"
                  className="inline-flex items-center px-4 py-2 text-xs sm:text-sm font-medium text-[#171614] bg-white border border-[#D6CFC3] rounded-md hover:bg-[#F8F6F1] transition-colors whitespace-nowrap"
                >
                  Prayer Request
                </Link>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4 text-sm">
                <a
                  href={whatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-[#14532D] hover:underline"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>WhatsApp Office</span>
                </a>
                {churchConfig.contact.socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#57534E] hover:text-[#162C4E] transition-colors"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-14 pt-6 border-t border-[#DFD9CE] flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs text-[#78716C]">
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
                className="font-medium text-[#57534E] hover:text-[#162C4E] underline decoration-[#D6CFC3] underline-offset-4 transition-colors"
              >
                Powered by Fidetvmedia Studio
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link to="/register" className="hover:text-[#171614]">
                Member Registration
              </Link>
              <span aria-hidden="true">&middot;</span>
              <Link to="/prayer" className="hover:text-[#171614]">
                Confidential Prayer
              </Link>
              <span aria-hidden="true">&middot;</span>
              <Link to="/contact" className="hover:text-[#171614]">
                Directions &amp; Contact
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
