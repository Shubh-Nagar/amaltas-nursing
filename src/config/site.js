/**
 * Site-wide constants. Contact details, social links and the image host live here
 * so they can be changed in one place.
 */

// All photos/PDFs are still served from the old site. Point this at a new host
// (or copy the files into /public and set it to import.meta.env.BASE_URL) when migrating.
export const ASSET_BASE = (import.meta.env.VITE_ASSET_BASE || 'http://amaltasgroup.co.in/nursing/').replace(
  /\/?$/,
  '/',
);

/** Build a full URL for a file that lives on the image host, e.g. asset('images/library.jpg'). */
export const asset = (path) => ASSET_BASE + path;

export const SITE_NAME = 'Amaltas Institute of Nursing Sciences';
export const HOME_TITLE = 'Amaltas Institute of Nursing Sciences, Dewas';

export const CONTACT = {
  phoneDisplay: '+91-7880154601, 7880154602',
  phonePrimary: '+917880154601',
  phonePrimaryDisplay: '+91-7880154601',
  emails: ['nursing@amaltasgroup.co.in', 'ainsmp@gmail.com'],
};

export const SOCIAL = [
  { label: 'Facebook', icon: 'facebook', href: 'https://www.facebook.com/amaltasinstituteofnursingsciences' },
  { label: 'X (Twitter)', icon: 'x', href: 'https://x.com/AmaltasDewas' },
  { label: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/amaltas_nursingsciences/' },
  { label: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/feed/' },
];

export const ADMISSION_PORTAL = 'https://dme.mponline.gov.in';

export const TICKER_TEXT =
  'Admission started for 2026-27  |  In BSc Nursing appearing PNST examination for BSc Nursing  |  Form date:9th June 2026 to 23rd June 2026  |  GNM Post basic BSc and MSc Direct Admission Started  |  Contact Us immediately for Admissions';
