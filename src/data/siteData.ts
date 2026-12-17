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
import blankProfile from '../assets/images/blankProfile.png';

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
  phoneForTel: '',
  phoneFormatted: '',
  address: {
    lineOne: '16601 Nighthawk Ln',
    lineTwo: 'Room L113',
    city: 'San Diego',
    state: 'CA',
    zip: '92127',
    country: 'US',
    mapLink: 'https://www.google.com/maps/place/Del+Norte+High+School/@33.0197063,-117.1112418,14z/data=!4m6!3m5!1s0x80dba1ec35227da1:0x59bf2ef553075a2b!8m2!3d33.0144484!4d-117.1214139!16s%2Fm%2F047f960?entry=ttu&g_ep=EgoyMDI2MTIwOS4wIKXMDSoASAFQAw%3D%3D',
  },
  hours: [
    { days: 'Monday - Friday', time: '7:00 AM - 6:00 PM' },
    { days: 'Saturday', time: '8:00 AM - 2:00 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],

  // ── Social media (set to empty string to hide a link) ────────────────────
  socials: {
    facebook: '',
    instagram: 'https://www.instagram.com/civitas.dnhs/',
    google: '',
  },

  // ── Navigation (add, remove, or reorder as needed) ───────────────────────
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Methodology', href: '/methodology' },
    { label: 'Research', href: '/research' },
    { label: 'Contact', href: '/contact' },
  ],

  // ── methodology ─────────────────────────────────────────────────────────────
  methodology: [
    {
      title: '01 — Research Development',
      description:
        'Each project begins with the identification of a specific civic issue and the formulation of a central research question. Preliminary literature reviews and background research establish the scope of the investigation and identify relevant areas for further inquiry.',
    },
    {
      title: '02 — Source Collection & Documentation',
      description:
        'Research materials are collected and organized within a centralized source database (see our research). Our research spreadsheet catalogs relevant academic publications, government reports, public datasets, institutional documentation, and other supporting materials. Sources are organized for reference throughout the research process, allowing findings to be traced back to their original documentation and incorporated into the report with appropriate citations.',
    },
    {
      title: '03 — Research & Analysis',
      description:
        'Collected materials are examined and synthesized to identify relevant findings, evaluate existing policies, and develop an understanding of the issue. Quantitative data, academic literature, and institutional reports are used to support the analysis.',
    },
    {
      title: '04 — Report Development',
      description:
        'Research findings are developed into a structured policy report. The drafting process involves organizing supporting evidence, evaluating policy implications, formulating recommendations, and reviewing the report for clarity and consistency.',
    },
    {
      title: '05 — Publication',
      description:
        "Completed reports are prepared for digital publication and made accessible through the Civitas website. Supplementary research summaries and shorter analytical articles may accompany principal publications.",
    },
    {
      title: 'Outreach',
      description:
        'We share our findings with the public through mediums such as social media, community presentations, and public events.',
    },
  ],

  // ── Homepage methodology cards — independent from the full methodology page
  homepageMethodology: [
    {
      title: 'Research & Investigation',
      description:
        'We examine civic issues using credible academic literature, government publications, public datasets, and other reliable sources.',
    },
    {
      title: 'Policy Analysis',
      description:
        'We evaluate existing policies, identify institutional and practical limitations, and examine the factors contributing to persistent social problems.',
    },
    {
      title: 'Policy Recommendations',
      description:
        'We develop realistic, evidence-based recommendations informed by our findings, emphasizing practical considerations and potential policy implications.',
    },
    {
      title: 'Community Perspectives',
      description:
        'We seek to incorporate the experiences and perspectives of affected communities through surveys, interviews, and engagement with relevant organizations and stakeholders.',
    },
    {
      title: 'Publications & Reports',
      description:
        "We communicate our research through structured reports, shorter analytical publications, and accessible summaries intended to inform public understanding.",
    },
    {
      title: 'Outreach',
      description:
        'We share our findings with the public through mediums such as social media, community presentations, and public events.',
    },
  ],

  // ── About page ───────────────────────────────────────────────────────────
  about: {
    story: [
      'Civitas is the continuation of the San Diego Homelessness Awareness Project (SDHAP), an organization aimed at informing the public on San Diego\'s homlessness situation. But however successful the organization was, its impact was limited, and its reach was capped. Civitas was founded out of the idea that efficient, applicable, and productive research could inform the public far better concerning these issues and address them outright through legislation. As a result, our goal was oriented to effecting change in the system.',
      'Our organization doesn\’t seek to gain much more than the engagement of our community driven through rigorous research and policy advocacy. Our mission is to develop and communicate structured research that contributes to a more informed understanding of civic issues and the policies intended to address them.',
      'We seek to bridge the gap between academic inquiry and public understanding by examining these problems, evaluating existing institutional approaches, and grounding it in practical recommendations grounded in evidence.'
    ],
    team: [
      { name: 'Jayaj Bhatnagar', role: 'Founder & President', number: '1 (503) 449-3584', email: 'jayajbhatnagar1@gmail.com', image: blankProfile },
      { name: 'Sumedh Kotturi', role: 'Co-Founder & Vice-President', number: '1 (858) 588-9908', email: 'kotturisumedh@gmail.com', image: blankProfile },
      { name: 'Seonyoo Pak', role: 'Web Developer', number: '1 (858) 281-9318', email: 'seonyoo.pak@gmail.com', image: blankProfile },
    ],
  },

  // ── Trust bar items (homepage strip) ─────────────────────────────────────
  trustItems: [
    { label: 'Student-Led Research'},
    { label: 'Papers Written', value: '1' },
    { label: '2026', value: 'Est.' },
    { label: 'Built Without AI' },
  ],

  // ── Footer nav columns ──────────────────────────────────────────────────
  footerNav: [
    {
      title: 'Organization',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Methodology', href: '/methodology' },
        { label: 'Research', href: '/research' },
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
