import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITE_NAME = "God's Palace Evangelical Ministry Worldwide";
const SITE_ORIGIN = 'https://godspalaceevangelicalministryworldwide.org';

const DEFAULT_META = {
  title: `${SITE_NAME} (GPEMWW) | Nigeria & Canada`,
  description:
    'Evangelical Pentecostal church dedicated to reaching lost souls, biblical discipleship, fervent prayer, and caring for widows, widowers, orphans, and the less privileged across Nigeria and Canada.',
};

const ROUTE_META: Record<string, { title: string; description: string }> = {
  '/': DEFAULT_META,
  '/about': {
    title: `About Us | ${SITE_NAME}`,
    description:
      'Learn about God\'s Palace Evangelical Ministry Worldwide: our mandate, history, headquarters in Ukana, Akwa Ibom, Nigeria, and our Canada church office.',
  },
  '/leadership': {
    title: `Our Leadership | ${SITE_NAME}`,
    description:
      'Meet the leadership of God\'s Palace Evangelical Ministry Worldwide, led by Founder & General Overseer Rev. Dr. Anthony Agbonmwanre Omorogieva.',
  },
  '/general-overseer': {
    title: `Our Leadership | ${SITE_NAME}`,
    description:
      'Meet the leadership of God\'s Palace Evangelical Ministry Worldwide, led by Founder & General Overseer Rev. Dr. Anthony Agbonmwanre Omorogieva.',
  },
  '/services': {
    title: `Weekly Services | ${SITE_NAME}`,
    description:
      'Weekly service schedule at God\'s Palace Evangelical Ministry Worldwide, Ukana, Akwa Ibom: Amazing Grace Sunday Service, Monday Bible Study, Wednesday Upper Room Experience, Thursday Prophetic and Deliverance Service, and Saturday Counseling.',
  },
  '/ministries': {
    title: `Ministries & Departments | ${SITE_NAME}`,
    description:
      'Explore the ministries and departments of God\'s Palace Evangelical Ministry Worldwide: choir, youth, prayer, ushering, and more ways to serve.',
  },
  '/gallery': {
    title: `Photo Gallery | ${SITE_NAME}`,
    description:
      'Photos from services, worship, and outreach at God\'s Palace Evangelical Ministry Worldwide.',
  },
  '/videos': {
    title: `Sermons & Ministry Videos | ${SITE_NAME}`,
    description:
      'Watch sermons, worship clips, and prayer broadcasts from God\'s Palace Evangelical Ministry Worldwide, synced from our official Facebook page.',
  },
  '/register': {
    title: `Become a Member | ${SITE_NAME}`,
    description:
      'Register as a member of God\'s Palace Evangelical Ministry Worldwide and connect with our church family in Nigeria and Canada.',
  },
  '/give': {
    title: `Give & Support | ${SITE_NAME}`,
    description:
      'Support God\'s Palace Evangelical Ministry Worldwide through tithes, offerings, and charity giving. Official bank transfer details and WhatsApp confirmation.',
  },
  '/giving': {
    title: `Give & Support | ${SITE_NAME}`,
    description:
      'Support God\'s Palace Evangelical Ministry Worldwide through tithes, offerings, and charity giving. Official bank transfer details and WhatsApp confirmation.',
  },
  '/tithes': {
    title: `Give & Support | ${SITE_NAME}`,
    description:
      'Support God\'s Palace Evangelical Ministry Worldwide through tithes, offerings, and charity giving. Official bank transfer details and WhatsApp confirmation.',
  },
  '/visit': {
    title: `Plan Your Visit | ${SITE_NAME}`,
    description:
      'Plan your visit to God\'s Palace Evangelical Ministry Worldwide in Ukana, Akwa Ibom, Nigeria. Service times, directions, and what to expect.',
  },
  '/prayer': {
    title: `Prayer Requests | ${SITE_NAME}`,
    description:
      'Send a confidential prayer request to God\'s Palace Evangelical Ministry Worldwide and join our weekly prayer meetings.',
  },
  '/contact': {
    title: `Contact Us | ${SITE_NAME}`,
    description:
      'Contact God\'s Palace Evangelical Ministry Worldwide by phone, WhatsApp, or email. Headquarters in Ukana, Akwa Ibom, Nigeria, with a Canada church office.',
  },
  '/charity': {
    title: `Charity, Widows & Orphans Care | ${SITE_NAME}`,
    description:
      'Charity and welfare outreach of God\'s Palace Evangelical Ministry Worldwide: care for widows, widowers, orphans and the less privileged in Ukana, Akwa Ibom, Nigeria.',
  },
  '/download': {
    title: `Download Our Mobile App | ${SITE_NAME}`,
    description:
      'Download the official God\'s Palace Evangelical Ministry Worldwide Android app for sermons, service updates, and church information.',
  },
};

function setMetaContent(selector: string, content: string) {
  const el = document.querySelector(selector);
  if (el) el.setAttribute('content', content);
}

/**
 * Per-route document title + meta description (plus Open Graph / Twitter /
 * canonical), updated on every navigation. The static index.html values
 * remain the fallback for crawlers that do not run JavaScript.
 */
export function PageMeta() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = ROUTE_META[pathname] ?? DEFAULT_META;
    document.title = meta.title;
    setMetaContent('meta[name="description"]', meta.description);
    setMetaContent('meta[property="og:title"]', meta.title);
    setMetaContent('meta[property="og:description"]', meta.description);
    setMetaContent('meta[name="twitter:title"]', meta.title);
    setMetaContent('meta[name="twitter:description"]', meta.description);

    const canonicalUrl = `${SITE_ORIGIN}${pathname === '/' ? '/' : pathname}`;
    setMetaContent('meta[property="og:url"]', canonicalUrl);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute('href', canonicalUrl);
  }, [pathname]);

  return null;
}
