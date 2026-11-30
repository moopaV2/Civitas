/**
 * ─────────────────────────────────────────────────────────────────────────────
 * SITE DATA — the single file every template user edits
 * ─────────────────────────────────────────────────────────────────────────────
 * Business name, contact info, services, reviews, team, hours, and navigation
 * all live here. Components and pages import from this file so you never need
 * to hunt through markup to update your business details.
 *
 * IMPORTANT: also update the `site` field in astro.config.mjs to match your
 * production domain.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import jayajImage from '../assets/images/jayaj.png';
import sumedhImage from '../assets/images/sumedh.png';

export const siteData = {
  // ── Business identity ────────────────────────────────────────────────────
  name: 'Civitas',
  tagline: 'A Student-Led, Civic Research Initiative',
  description:'Yap yap yap yap',
  url: 'https://example.com',
  locale: 'en_US',

  /** Business / contractor license number. Displayed in the header and footer
   *  as a trust signal. Set to an empty string to hide it. */
  license: '',

  // ── Contact ──────────────────────────────────────────────────────────────
  email: 'researchcivitas@gmail.com',
  phoneForTel: '503-449-3584',
  phoneFormatted: '(503) 449-3584',
  address: {
    lineOne: '123 Main Street',
    lineTwo: 'Suite 100',
    city: 'Denver',
    state: 'CO',
    zip: '80206',
    country: 'US',
    mapLink: 'https://maps.app.goo.gl/example',
  },
  hours: [
    { days: 'Monday - Friday', time: '7:00 AM - 6:00 PM' },
    { days: 'Saturday', time: '8:00 AM - 2:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],

  emergencyService: '24/7 Emergency Service Available',

  // ── Social media (set to empty string to hide a link) ────────────────────
  socials: {
    facebook: 'https://www.facebook.com/',
    instagram: 'https://www.instagram.com/civitas.dnhs/',
    google: 'https://www.google.com/maps',
  },

  // ── Navigation (add, remove, or reorder as needed) ───────────────────────
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],

  // ── Services ─────────────────────────────────────────────────────────────
  services: [
    {
      title: 'Smth tuff',
      description:
        'put smth that sounds good here',
    },
    {
      title: 'another thing',
      description:
        'just keep listing things here idk',
    },
    {
      title: 'another thing',
      description:
        'im running out of things to say',
    },
    {
      title: 'another one',
      description:
        'how\'s your day going?',
    },
    {
      title: 'there\'s more T-T',
      description:
        "what yall thing about the site",
    },
    {
      title: 'finally its done',
      description:
        'im done :D',
    },
  ],

  // ── About page ───────────────────────────────────────────────────────────
  about: {
    story: [
      'yap about like civitas',
      'more yap',
    ],
    team: [
      { name: 'Jayaj Bhatnagar', role: 'Founder & President', image: jayajImage },
      { name: 'Sumedh Kotturi', role: 'Co-Founder & Vice-President', image: sumedhImage },
      { name: 'theres no 3rd person', role: 'ykw imma glaze myself for making the site', image: 'https://upload.wikimedia.org/wikipedia/en/9/96/Meme_Man_on_transparent_background.webp?utm_source=en.wikipedia.org&utm_campaign=parser&utm_content=thumbnail_unscaled' },
    ],
  },

  // ── Trust bar items (homepage strip) ─────────────────────────────────────
  trustItems: [
    { label: 'Hi' },
    { label: 'How\'s it going' },
    { label: 'You can put numbers here too', value: '987986' },
    { label: 'put like some stats', value: '2,500+' },
  ],

  // ── Footer nav columns ──────────────────────────────────────────────────
  footerNav: [
    {
      title: 'Organization',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Services', href: '/services' },
        { label: 'Blog', href: '/blog' },
      ],
    },
    {
      title: 'Support',
      links: [
        { label: 'Contact', href: '/contact' },
        { label: 'Privacy', href: '/privacy' },
        { label: 'Terms', href: '/terms' },
      ],
    },
  ],
} as const;

export type SiteData = typeof siteData;
