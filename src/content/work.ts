import alisaBook from '@/assets/previews/alisa-book.webp';
import alisaHome from '@/assets/previews/alisa-home.webp';
import alisaSectors from '@/assets/previews/alisa-sectors.webp';
import alisaServices from '@/assets/previews/alisa-services.webp';
import arcanumBook from '@/assets/previews/arcanum.webp';
import arcanumHall from '@/assets/previews/arcanum-hall.webp';
import arcanumLanding from '@/assets/previews/arcanum-landing.webp';
import emberBedroom from '@/assets/previews/ember-bedroom.webp';
import emberEstimate from '@/assets/previews/ember-estimate.webp';
import emberHero from '@/assets/previews/ember-hero.webp';
import emberKitchen from '@/assets/previews/ember-kitchen.webp';
import emberLiving from '@/assets/previews/ember-living.webp';
import kilnFull from '@/assets/previews/kiln-full.webp';
import medraFull from '@/assets/previews/medra-full.webp';
import viniAi from '@/assets/previews/vini-ai.webp';
import viniCourses from '@/assets/previews/vini-courses.webp';
import viniHome from '@/assets/previews/vini-home.webp';
import viniRankers from '@/assets/previews/vini-rankers.webp';
import zanaFull from '@/assets/previews/zana-full.webp';
import type { LiveDemo, Project, ProjectCategory } from './types';

/**
 * Portfolio projects shown on the Home and Work pages, grouped by industry.
 *
 * Privacy rules for this file:
 * - Client results are shown only as rounded headline figures (e.g. Zana's "₹1Cr+" revenue).
 *   Detailed figures (orders, conversion, source split) are never shown; the admin dashboard
 *   on the site uses simulated demo data (see `liveDemo`).
 * - Banking work is described generically only — no bank names or project specifics (NDA).
 */
export const projectCategories: { id: ProjectCategory | 'all'; label: string }[] = [
  { id: 'all', label: 'All work' },
  { id: 'ecommerce', label: 'E-commerce & retail' },
  { id: 'education', label: 'Education & ed-tech' },
  { id: 'financial', label: 'Financial services' },
  { id: 'banking', label: 'Banking' },
  { id: 'interiors', label: 'Interiors & real estate' },
  { id: 'creative', label: 'Arts & creative' },
  { id: 'agency', label: 'Service & agency' },
  { id: 'media', label: 'Books, media & AI' },
];

export const projects: Project[] = [
  {
    slug: 'zana',
    name: 'Zana Motorcycles',
    category: 'ecommerce',
    kind: 'Full-stack e-commerce',
    description:
      'Premium motorcycle-accessories store with a custom admin portal and backend for orders, payments and traffic-source tracking.',
    deliverables: ['Storefront', 'Admin portal & APIs', 'Order & payment tracking'],
    url: 'https://www.zanamotorcycles.com/',
    highlight: { value: '₹1Cr+', label: 'revenue processed through the store' },
    preview: { type: 'scroll', image: zanaFull, alt: 'Zana Motorcycles storefront' },
  },
  {
    slug: 'vini-ias',
    name: 'VINI IAS',
    category: 'education',
    kind: 'Ed-tech platform · built end to end & shipped',
    description:
      'Designed, built and launched end to end: a learning platform for UPSC, BPSC and State PCS aspirants with a live and recorded course catalogue, Razorpay checkout, test series, current affairs and notes in Hindi and English, an admin panel to run courses and content, SEO, AEO and GEO for Google and AI answers — and विनीAI, an AI study companion that solves doubts by text, voice or photo.',
    deliverables: [
      'End-to-end build & launch',
      'Razorpay payments',
      'Admin panel',
      'SEO · AEO · GEO',
      'विनीAI doubt solver',
    ],
    url: 'https://www.viniias.com/',
    highlight: { value: '10L+', label: 'hours of live learning on the platform' },
    preview: {
      type: 'slides',
      slides: [
        { image: viniHome, caption: 'Home & free resources', alt: 'VINI IAS home page' },
        {
          image: viniCourses,
          caption: 'Course catalogue',
          alt: 'VINI IAS popular courses with prices and offers',
        },
        {
          image: viniRankers,
          caption: 'Results & toppers',
          alt: 'VINI IAS top rankers and results section',
        },
        {
          image: viniAi,
          caption: 'विनीAI study companion',
          alt: 'VINI AI ask-doubt assistant screen',
        },
      ],
    },
  },
  {
    slug: 'arcanum',
    name: 'Arcanum',
    category: 'media',
    kind: '3D web app · AI recommendations',
    badge: 'Own product',
    description:
      'An infinite 3D library you can walk through. An AI librarian — English or Hindi, by voice or text — finds any book, brings it to you for a preview and recommends what to read next.',
    deliverables: [
      'Interactive 3D world',
      'AI librarian (EN / हि, voice)',
      'Book preview & recommendations',
    ],
    url: 'https://arcanum-verse.vercel.app/',
    preview: {
      type: 'slides',
      slides: [
        { image: arcanumLanding, caption: 'Enter the library', alt: 'Arcanum landing screen' },
        {
          image: arcanumHall,
          caption: 'Ask the AI librarian',
          alt: 'Arcanum 3D library hall with the AI librarian chat',
        },
        {
          image: arcanumBook,
          caption: 'Book preview & recommendations',
          alt: 'Arcanum book preview with similar-book recommendations',
        },
      ],
    },
  },
  {
    slug: 'ember-oak',
    name: 'Ember & Oak Interiors',
    category: 'interiors',
    kind: '3D home walkthrough · instant estimator',
    badge: 'Concept build',
    description:
      'An interior-design website where clients walk through a lit, furnished 3D home before it’s built. Scroll room by room, switch finishes, light colour, dimming and time of day live, see the price of each piece, then get an instant budget range and book a 3D consult.',
    deliverables: [
      'Scroll-driven 3D walkthrough',
      'Live finish & lighting controls',
      'Instant cost estimator',
      'Consult booking flow',
    ],
    url: 'https://interior-ember-oak.vercel.app/',
    preview: {
      type: 'slides',
      slides: [
        {
          image: emberHero,
          caption: 'The whole home in 3D',
          alt: 'Ember & Oak 3D cut-away of a furnished home',
        },
        {
          image: emberLiving,
          caption: 'Living room walkthrough',
          alt: 'Ember & Oak living room in the 3D walkthrough with finish and lighting controls',
        },
        {
          image: emberKitchen,
          caption: 'Kitchen & dining',
          alt: 'Ember & Oak kitchen island in the 3D walkthrough',
        },
        {
          image: emberBedroom,
          caption: 'Primary bedroom',
          alt: 'Ember & Oak bedroom in the 3D walkthrough',
        },
        {
          image: emberEstimate,
          caption: 'Instant estimate',
          alt: 'Ember & Oak instant home-interior cost estimator',
        },
      ],
    },
  },
  {
    slug: 'kiln',
    name: 'KILN Collective',
    category: 'creative',
    kind: '3D website · studio booking & artist roster',
    description:
      'Website for a Mumbai studio space and artist collective: an interactive 3D hero with draggable artworks, bookable rooms with hourly rates, a browsable artist roster and a brief-to-booking enquiry flow.',
    deliverables: ['Interactive 3D hero', 'Room booking pages', 'Artist roster & profiles'],
    url: 'https://kiln-artist-studio.vercel.app/',
    preview: { type: 'scroll', image: kilnFull, alt: 'KILN Collective website' },
  },
  {
    slug: 'alisa-pr',
    name: 'ALISA PR',
    category: 'agency',
    kind: 'Agency website · Dubai',
    description:
      'Website for a founder-led PR and digital-marketing agency in Dubai: service and sector pages, a press room, client stories, an insights blog and a self-serve booking flow that sends a Google Calendar invite with a Meet link — built for SEO, AEO and GEO so the agency shows up on Google and in AI answers.',
    deliverables: [
      'Service & sector pages',
      'Call booking with Meet invites',
      'Press room & blog',
      'SEO · AEO · GEO',
    ],
    url: 'https://www.alisapr.com/',
    highlight: { value: '70+', label: 'brands represented by the agency' },
    preview: {
      type: 'slides',
      slides: [
        { image: alisaHome, caption: 'Founder-led home page', alt: 'ALISA PR home page hero' },
        {
          image: alisaServices,
          caption: 'PR & growth services',
          alt: 'ALISA PR services section',
        },
        {
          image: alisaSectors,
          caption: 'Specialist sectors',
          alt: 'ALISA PR specialist sectors with client brands',
        },
        {
          image: alisaBook,
          caption: 'Book a free consultation',
          alt: 'ALISA PR consultation booking calendar',
        },
      ],
    },
  },
  {
    slug: 'medra',
    name: 'Medra Finvest',
    category: 'financial',
    kind: 'Website + AI automation',
    description:
      'Bonds and fixed-income investment website connected to email, WhatsApp and spreadsheet workflows for faster lead handling.',
    deliverables: ['Marketing website', 'Lead automation', 'Spreadsheet sync'],
    url: 'https://medrafin.in/',
    preview: { type: 'scroll', image: medraFull, alt: 'Medra Finvest website' },
  },
  {
    slug: 'banking',
    name: 'Enterprise banking platforms',
    category: 'banking',
    kind: 'Under NDA',
    description:
      'Customer-facing web journeys for large, regulated banking platforms — engineered for security, high traffic and compliance. Client and project details are confidential.',
    deliverables: ['Secure customer journeys', 'Performance at scale', 'Security hardening'],
    preview: { type: 'confidential' },
  },
];

/**
 * Simulated store-admin data for the live dashboard. These are illustrative baselines, not any
 * client's real numbers; the dashboard animates them with small, realistic random changes.
 */
export const liveDemo: LiveDemo = {
  title: 'store-admin · live',
  note: 'Demo data, simulated in real time. Real client figures stay private.',
  // Orders per hour for the last 12 hours (oldest first); the last bar is the current hour.
  hourly: [3, 2, 4, 6, 9, 11, 8, 10, 13, 15, 12, 5],
  averageOrderValue: 3650,
  visitors: 148,
  sources: [
    { label: 'Organic', share: 0.58 },
    { label: 'Paid ads', share: 0.27 },
    { label: 'Referral', share: 0.15 },
  ],
  products: [
    'Crash guard',
    'Top rack',
    'Handlebar riser',
    'Saddle stays',
    'Tank bag',
    'Headlight grill',
    'Sump guard',
    'Phone mount',
  ],
  cities: ['Bengaluru', 'Pune', 'Delhi', 'Mumbai', 'Hyderabad', 'Chennai', 'Jaipur', 'Kochi'],
};
