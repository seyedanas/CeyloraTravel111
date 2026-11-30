import { ExperienceItem, ReviewItem, ScreenId } from '../types/travel';

export interface PageSeoMeta {
  path: string;
  title: string;
  description: string;
  keywords: string;
  ogImage: string;
  breadcrumbName: string;
}

export const SCREEN_SEO: Record<ScreenId, PageSeoMeta> = {
  home: {
    path: '/',
    title: 'Ceylora Travels – Sri Lanka Luxury Tours, Hotels & Safaris',
    description:
      'Explore Sri Lanka with Ceylora Travels. Book bespoke luxury tours, boutique hotels, Yala safaris, Ella train journeys, and private chauffeur transfers today.',
    keywords:
      'Ceylora Travels, Sri Lanka tours, Sri Lanka travel agency, luxury Sri Lanka holidays, Yala safari, Ella blue train, boutique hotels Sri Lanka, private chauffeur Sri Lanka',
    ogImage: '/assets/aistudio/9Arch_bridge_753fe83c.jpg',
    breadcrumbName: 'Home',
  },
  explore: {
    path: '/explore-sri-lanka',
    title: 'Explore Sri Lanka Destinations – Provinces & Must-See Places',
    description:
      'Discover all 9 provinces of Sri Lanka with Ceylora Travels—from Sigiriya Rock Fortress and Ella Nine Arch Bridge to Galle Fort, Jaffna, and Pasikudah Bay.',
    keywords:
      'Explore Sri Lanka, places to visit in Sri Lanka, Sigiriya, Galle Fort, Ella Nine Arch Bridge, Pasikudah, Jaffna, Wilpattu, Kalpitiya, Sri Lanka provinces guide',
    ogImage: '/assets/aistudio/Sigiriya_Rock_Fortress_Garden_Panorama_a6976da8.jpg',
    breadcrumbName: 'Explore Sri Lanka',
  },
  hotels: {
    path: '/hotels-villas',
    title: 'Sri Lanka Boutique Hotels & Clifftop Villas | Ceylora Travels',
    description:
      'Reserve handpicked Sri Lanka stays including Cape Weligama, 98 Acres Resort Ella, Water Garden Sigiriya, The Kingsbury Colombo, and lakeside retreats.',
    keywords:
      'Sri Lanka hotels, Cape Weligama, 98 Acres Ella, Water Garden Sigiriya, luxury villas Sri Lanka, boutique resorts Southern Coast, Colombo oceanfront hotels',
    ogImage: '/assets/aistudio/Turquoise_Coastal_Fort_Town_Aerial_Panorama_3cfa8b74.jpg',
    breadcrumbName: 'Hotels & Villas',
  },
  tours: {
    path: '/tours-experiences',
    title: 'Sri Lanka Tours & Experiences – Safaris, Train & Rafting',
    description:
      'Book curated Sri Lanka experiences: Yala leopard safaris, Kandy-to-Ella scenic train, Mirissa whale watching, Kitulgala rafting, and UNESCO heritage tours.',
    keywords:
      'Sri Lanka tour packages, Yala national park safari, Mirissa whale watching, Kitulgala white water rafting, Sinharaja rainforest tour, Kandy to Ella train',
    ogImage: '/assets/aistudio/9Arch_bridge_753fe83c.jpg',
    breadcrumbName: 'Tours & Experiences',
  },
  transport: {
    path: '/private-transport',
    title: 'Private Chauffeur & Airport Transfers Sri Lanka | Ceylora',
    description:
      'Travel across Sri Lanka in comfort with English-speaking private chauffeurs, Colombo BIA airport pickups, luxury cars, Toyota KDH vans, and tourist coaches.',
    keywords:
      'Sri Lanka airport transfer, Colombo BIA taxi, private driver Sri Lanka, Toyota KDH van hire Sri Lanka, luxury tourist bus Sri Lanka, chauffeur tour Sri Lanka',
    ogImage: '/assets/aistudio/Tropical_Bay_Aerial_Paradise_f56a22d0.jpg',
    breadcrumbName: 'Private Transport',
  },
  about: {
    path: '/about',
    title: 'About Ceylora Travels – Trusted Sri Lanka Travel Specialists',
    description:
      'Meet the local Sri Lankan travel experts behind Ceylora Travels. Personalized itineraries, verified hospitality partners, and 24/7 concierge support.',
    keywords:
      'About Ceylora Travels, local Sri Lanka tour operator, Matara travel agency, tailor made Sri Lanka holidays, trusted Sri Lanka concierge',
    ogImage: '/assets/aistudio/Elephant_Beneath_a_Granite_Fortress_e4d60767.jpg',
    breadcrumbName: 'About Us',
  },
  contact: {
    path: '/contact',
    title: 'Contact Ceylora Travels – Plan Your Custom Sri Lanka Trip',
    description:
      'Connect with Ceylora Travels via WhatsApp, email, or inquiry form for bespoke Sri Lanka itineraries, hotel bookings, wildlife safaris, and instant quotes.',
    keywords:
      'Contact Ceylora Travels, Sri Lanka travel inquiry, book Sri Lanka tour WhatsApp, custom Sri Lanka quote, Sri Lanka travel concierge contact',
    ogImage: '/assets/aistudio/9Arch_bridge_753fe83c.jpg',
    breadcrumbName: 'Contact Us',
  },
};

export const PATH_TO_SCREEN: Record<string, ScreenId> = Object.entries(SCREEN_SEO).reduce(
  (acc, [screenId, meta]) => {
    acc[meta.path] = screenId as ScreenId;
    return acc;
  },
  {} as Record<string, ScreenId>
);

export function getScreenFromPathname(pathname: string): ScreenId {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return PATH_TO_SCREEN[normalized] || 'home';
}

export interface TravelFaqItem {
  question: string;
  answer: string;
}

export const TRAVEL_FAQS: TravelFaqItem[] = [
  {
    question: 'What is the best time of year to visit Sri Lanka?',
    answer:
      'Sri Lanka is a year-round destination thanks to two alternating monsoons. December to April is ideal for the South & West Coasts (Galle, Mirissa, Weligama, Bentota) and the Hill Country (Ella, Nuwara Eliya). May to September brings sunny skies to the East Coast (Trincomalee, Pasikudah, Arugam Bay) and Cultural Triangle (Sigiriya, Minneriya, Polonnaruwa).',
  },
  {
    question: 'Does Ceylora Travels provide private airport transfers and chauffeurs?',
    answer:
      'Yes. We provide 24/7 private pickups from Bandaranaike International Airport (CMB/BIA) as well as multi-day island tours with English-speaking licensed chauffeurs. Choose from executive sedans (Toyota Prius, Yaris), Toyota KDH high-roof vans for families, or luxury Coaster and tour coaches for larger groups.',
  },
  {
    question: 'Can I customize a tailor-made Sri Lanka itinerary for honeymoon or family travel?',
    answer:
      'Every itinerary with Ceylora Travels is 100% customizable around your pace, interests, and budget. Whether you want clifftop ocean villas in Weligama, private Yala leopard safaris, first-class Ella scenic train seats, or family-friendly rainforest adventures in Kitulgala and Sinharaja, our local team crafts a seamless day-by-day plan.',
  },
  {
    question: 'Which wildlife safaris and iconic experiences can I book through Ceylora Travels?',
    answer:
      'You can book private 4x4 jeep safaris in Yala, Wilpattu, Minneriya, and Udawalawe National Parks; Mirissa blue whale watching; Kandy-to-Ella Blue Train journeys; Sigiriya Rock Fortress and Temple of the Tooth heritage tours; Kitulgala white-water rafting and canyoning; plus handpicked boutique hotels across Sri Lanka.',
  },
  {
    question: 'How do reservations, pricing, and cancellation policies work?',
    answer:
      'You can view estimated rates in LKR, USD, EUR, GBP, or AUD directly on our site and request a quote instantly via our booking form or WhatsApp (+94 75 734 3918). Most reservations carry zero upfront penalty with flexible changes and free cancellation up to 48 hours prior.',
  },
];

function upsertMetaTag(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
): void {
  let tag = document.head.querySelector<HTMLMetaElement>(selector);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attrName, attrValue);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonicalLink(url: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function upsertJsonLdScript(id: string, data: Record<string, unknown>): void {
  let script = document.head.querySelector<HTMLScriptElement>(`script#${id}`);
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export const CANONICAL_ORIGIN = 'https://www.ceyloratravel.lk';

export function applyDynamicSeo(params: {
  screen: ScreenId;
  selectedExperience: ExperienceItem | null;
  reviews: ReviewItem[];
}): void {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const { screen, selectedExperience, reviews } = params;
  const baseMeta = SCREEN_SEO[screen] || SCREEN_SEO.home;
  const origin = CANONICAL_ORIGIN;
  const normalizedPath = baseMeta.path === '/' ? '/' : baseMeta.path;
  const canonicalUrl = `${origin}${normalizedPath}`;

  const pageTitle = selectedExperience
    ? `${selectedExperience.title} – Sri Lanka Tour | Ceylora Travels`
    : baseMeta.title;

  const pageDescription = selectedExperience
    ? `${selectedExperience.description.slice(0, 148).trim()}... Book with Ceylora Travels.`
    : baseMeta.description;

  const ogImageUrl = baseMeta.ogImage.startsWith('http')
    ? baseMeta.ogImage
    : `${origin}${baseMeta.ogImage}`;

  document.title = pageTitle;

  upsertMetaTag('meta[name="description"]', 'name', 'description', pageDescription);
  upsertMetaTag('meta[name="keywords"]', 'name', 'keywords', baseMeta.keywords);
  upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', pageTitle);
  upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', pageDescription);
  upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  upsertMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);
  upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', pageTitle);
  upsertMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', pageDescription);
  upsertMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);
  upsertCanonicalLink(canonicalUrl);

  // Dynamic BreadcrumbList JSON-LD
  const breadcrumbItems: Array<Record<string, unknown>> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: `${origin}/`,
    },
  ];
  if (screen !== 'home') {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: 2,
      name: baseMeta.breadcrumbName,
      item: `${origin}${baseMeta.path}`,
    });
  }
  if (selectedExperience) {
    breadcrumbItems.push({
      '@type': 'ListItem',
      position: breadcrumbItems.length + 1,
      name: selectedExperience.title,
      item: canonicalUrl,
    });
  }

  upsertJsonLdScript('ceylora-dynamic-breadcrumbs', {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: breadcrumbItems,
  });

  // Dynamic AggregateRating + Recent Reviews JSON-LD synced with live reviews
  if (reviews.length > 0) {
    const avg = (
      reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length
    ).toFixed(1);

    upsertJsonLdScript('ceylora-dynamic-reviews', {
      '@context': 'https://schema.org',
      '@type': 'TravelAgency',
      name: 'Ceylora Travels',
      url: `${origin}/`,
      telephone: '+94757343918',
      email: 'ceyloratravels.lk@gmail.com',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Matara',
        addressRegion: 'Southern Province',
        addressCountry: 'LK',
      },
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: avg,
        bestRating: '5',
        worstRating: '1',
        reviewCount: String(reviews.length),
      },
      review: reviews.slice(0, 6).map((rev) => ({
        '@type': 'Review',
        author: {
          '@type': 'Person',
          name: rev.reviewerName,
        },
        datePublished: rev.createdAt.split('T')[0],
        name: rev.title,
        reviewBody: rev.comment,
        reviewRating: {
          '@type': 'Rating',
          ratingValue: String(rev.rating),
          bestRating: '5',
          worstRating: '1',
        },
      })),
    });
  }
}
