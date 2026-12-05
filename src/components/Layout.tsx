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
        label: 'Nigeria HQ & Canada Office',
        description: 'Ikot Anwa, Nigeria & Georgetown, Ontario, Canada',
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
        label: 'Offices, Contact & Directions',
        description: 'Nigeria HQ & Canada office details + live map',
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

const MOBILE_NAV_GROUPS = [
  {
    heading: 'Ministry',
    links: [
      { to: '/', label: 'Home' },
      { to: '/about', label: 'About Us & Beliefs' },
      { to: '/leadership', label: 'Founder & Leadership' },
      { to: '/about#international', label: 'Nigeria & Canada Offices' },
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
  const nigeriaMapsHref = buildGoogleMapsUrl(churchConfig.contact.fullAddress);
  const canadaMapsHref = buildGoogleMapsUrl(churchConfig.contact.canadaAddress);

  const isGroupActive = (routes: string[]) => routes.some((route) => pathname === route);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F1] text-[#171614]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-[#162C4E] focus:text-white focus:px-4 focus:py-2 focus:rounded-md focus:text-sm"
      >
        Skip to content
      </a>

      {/* Institutional Global Campus Utility Bar */}
      <div className="hidden lg:block bg-[#0B1524] text-[#D6D3CD] border-b border-[#1D2D44] text-[11px] tracking-[0.02em]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-9 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4 tabular-nums min-w-0 truncate">
            <span className="truncate">
              <strong className="font-medium text-[#D8BE94]">Nigeria HQ:</strong> Ukana, Akwa Ibom
              &middot;{' '}
              <a
                href={`tel:${churchConfig.contact.phone.replace(/[^\d+]/g, '')}`}
                className="hover:text-white transition-colors"
              >
                {churchConfig.contact.phone}
              </a>
            </span>
            <span aria-hidden="true" className="text-[#44403C]">
              |
            </span>
            <span className="truncate">
              <strong className="font-medium text-[#D8BE94]">Canada Office:</strong> Georgetown,
              ON &middot;{' '}
              <a
                href={`tel:${churchConfig.contact.canadaPhone.replace(/[^\d+]/g, '')}`}
                className="hover:text-white transition-colors"
              >
                {churchConfig.contact.canadaPhone}
              </a>
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href={`mailto:${churchConfig.contact.email}`}
              className="hover:text-white transition-colors"
            >
              {churchConfig.contact.email}
            </a>
            <span aria-hidden="true" className="text-[#44403C]">
              &middot;
            </span>
            <a
              href={whatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#D8BE94] hover:text-white font-medium transition-colors"
            >
              Official WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Strict 3-Zone Institutional Top Bar */}
      <header className="sticky top-0 z-40 bg-[#F8F6F1]/95 backdrop-blur-md border-b border-[#DED8CC]">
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
                      <div className="bg-white border border-[#E4DFD5] border-t-2 border-t-[#846338] rounded-md shadow-xl p-2 divide-y divide-[#EFECE5]">
                        {group.items.map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-3.5 py-2.5 rounded hover:bg-[#F8F6F1] transition-colors group/item"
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
                      <div className="bg-white border border-[#E4DFD5] border-t-2 border-t-[#846338] rounded-md shadow-xl p-2 divide-y divide-[#EFECE5]">
                        {group.items.map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setOpenDropdown(null)}
                            className="block px-3.5 py-2.5 rounded hover:bg-[#F8F6F1] transition-colors group/item"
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

            <div className="pt-4 border-t border-[#E4DFD5] space-y-2.5 text-xs text-[#57534E]">
              <p className="tabular-nums">
                <strong className="text-[#171614]">Nigeria HQ:</strong> {churchConfig.contact.phone}
              </p>
              <p className="tabular-nums">
                <strong className="text-[#171614]">Canada Office:</strong>{' '}
                {churchConfig.contact.canadaAddress} &middot; {churchConfig.contact.canadaPhone}
              </p>
            </div>

            <div className="pt-2 flex flex-col gap-2.5">
              <Link
                to="/visit"
                className="w-full text-center px-4 py-3 text-sm font-medium text-white bg-[#162C4E] rounded-md hover:bg-[#0F203A] transition-colors"
              >
                Plan Your Visit
              </Link>
              <a
                href={whatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full text-center px-4 py-3 text-sm font-medium text-white bg-[#14532D] rounded-md hover:bg-[#0F3F22] transition-colors"
              >
                Message Official WhatsApp
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      {/* Flagship Institutional Sanctuary Footer */}
      <footer className="border-t border-[#1D2D44] bg-[#0B1524] text-[#D6D3CD]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-10">
            {/* Column 1: Identity & Core Channels */}
            <div className="md:col-span-4 space-y-5">
              <div className="flex items-center gap-3 text-[#F8F6F1]">
                <ChurchLogo className="w-8 h-8 text-[#D8BE94] shrink-0" />
                <span className="font-serif text-2xl font-semibold leading-tight">
                  {churchConfig.identity.name}
                </span>
              </div>
              <p className="text-sm text-[#A8A29E] leading-relaxed">
                {churchConfig.identity.welcomeSubtext}
              </p>
              <div className="pt-2 space-y-2 text-sm border-t border-white/10">
                <p className="flex items-center gap-2.5 pt-2">
                  <Mail className="w-4 h-4 text-[#D8BE94] shrink-0" aria-hidden="true" />
                  <a
                    href={`mailto:${churchConfig.contact.email}`}
                    className="text-[#F8F6F1] hover:text-[#D8BE94] transition-colors"
                  >
                    {churchConfig.contact.email}
                  </a>
                </p>
                <p className="flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 text-[#D8BE94] shrink-0" aria-hidden="true" />
                  <a
                    href={whatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#F8F6F1] hover:text-[#D8BE94] transition-colors tabular-nums"
                  >
                    WhatsApp Office ({churchConfig.contact.phone})
                  </a>
                </p>
              </div>
            </div>

            {/* Column 2: Global Campuses (Nigeria HQ + Canada Office) */}
            <div className="md:col-span-4 space-y-5">
              <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#D8BE94] font-sans">
                Sanctuary &amp; Regional Offices
              </h2>

              <div className="space-y-4 text-sm">
                <div className="pb-4 border-b border-white/10 space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F8F6F1]">
                    Nigeria Global Headquarters
                  </p>
                  <p className="flex items-start gap-2 text-[#A8A29E]">
                    <MapPin className="w-4 h-4 text-[#D8BE94] shrink-0 mt-0.5" aria-hidden="true" />
                    <a
                      href={nigeriaMapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white underline decoration-white/20 underline-offset-4"
                    >
                      {churchConfig.contact.fullAddress}
                    </a>
                  </p>
                  <p className="flex items-center gap-2 tabular-nums text-[#F8F6F1]">
                    <Phone className="w-3.5 h-3.5 text-[#D8BE94] shrink-0" aria-hidden="true" />
                    <a
                      href={`tel:${churchConfig.contact.phone.replace(/[^\d+]/g, '')}`}
                      className="hover:text-[#D8BE94]"
                    >
                      {churchConfig.contact.phone}
                    </a>
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#F8F6F1] flex items-center gap-1.5">
                    <Globe2 className="w-3.5 h-3.5 text-[#D8BE94]" aria-hidden="true" />
                    <span>Canada Church Office</span>
                  </p>
                  <p className="flex items-start gap-2 text-[#A8A29E]">
                    <MapPin className="w-4 h-4 text-[#D8BE94] shrink-0 mt-0.5" aria-hidden="true" />
                    <a
                      href={canadaMapsHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white underline decoration-white/20 underline-offset-4"
                    >
                      {churchConfig.contact.canadaAddress}
                    </a>
                  </p>
                  <p className="flex items-center gap-2 tabular-nums text-[#F8F6F1]">
                    <Phone className="w-3.5 h-3.5 text-[#D8BE94] shrink-0" aria-hidden="true" />
                    <a
                      href={`tel:${churchConfig.contact.canadaPhone.replace(/[^\d+]/g, '')}`}
                      className="hover:text-[#D8BE94]"
                    >
                      {churchConfig.contact.canadaPhone}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            {/* Column 3: Ministry Links + Giving Summary */}
            <div className="md:col-span-4 space-y-5">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2.5">
                  <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#D8BE94] font-sans">
                    Ministry
                  </h2>
                  <ul className="space-y-2 text-sm text-[#D6D3CD]">
                    <li>
                      <Link to="/about" className="hover:text-white transition-colors">
                        About Us
                      </Link>
                    </li>
                    <li>
                      <Link to="/leadership" className="hover:text-white transition-colors">
                        General Overseer
                      </Link>
                    </li>
                    <li>
                      <Link to="/services" className="hover:text-white transition-colors">
                        Service Times
                      </Link>
                    </li>
                    <li>
                      <Link to="/ministries" className="hover:text-white transition-colors">
                        Ministries
                      </Link>
                    </li>
                    <li>
                      <Link to="/videos" className="hover:text-white transition-colors">
                        Sermon Archive
                      </Link>
                    </li>
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <h2 className="text-xs font-semibold tracking-[0.14em] uppercase text-[#D8BE94] font-sans">
                    Care &amp; Action
                  </h2>
                  <ul className="space-y-2 text-sm text-[#D6D3CD]">
                    <li>
                      <Link to="/visit" className="hover:text-white transition-colors">
                        Plan Your Visit
                      </Link>
                    </li>
                    <li>
                      <Link to="/prayer" className="hover:text-white transition-colors">
                        Prayer Request
                      </Link>
                    </li>
                    <li>
                      <Link to="/register" className="hover:text-white transition-colors">
                        Member Register
                      </Link>
                    </li>
                    <li>
                      <Link to="/give" className="hover:text-white transition-colors">
                        Tithes &amp; Offerings
                      </Link>
                    </li>
                    <li>
                      <Link to="/contact" className="hover:text-white transition-colors">
                        Contact &amp; Maps
                      </Link>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="p-4 rounded-md bg-[#122036] border border-white/15 space-y-1">
                <p className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[#D8BE94]">
                  Tithes &amp; Offerings &middot; {churchConfig.giving.bankName}
                </p>
                <p className="font-mono text-base font-semibold text-[#F8F6F1] tabular-nums">
                  {churchConfig.giving.accountNumber}
                </p>
                <p className="text-xs text-[#A8A29E]">{churchConfig.giving.accountName}</p>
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
                  className="hover:text-white transition-colors"
                >
                  {social.label}
                </a>
              ))}
              <span aria-hidden="true">&middot;</span>
              <Link to="/prayer" className="hover:text-white transition-colors">
                Confidential Prayer
              </Link>
              <span aria-hidden="true">&middot;</span>
              <Link to="/contact" className="hover:text-white transition-colors">
                Nigeria &amp; Canada Offices
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
