// ─── Geo-SEO structured data ─────────────────────────────────────
// Pure functions returning JSON-LD objects. Render with:
//   <script type="application/ld+json"
//           dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
// Kept framework-agnostic so the same functions work in an API route
// (for a dynamic sitemap/schema endpoint) or directly in a page.

const SITE_URL = "https://example-atelier.ua";
const ORG_NAME = "Atelier Kroyu";

export type LocationInfo = {
  city: string;
  region: string;
  streetAddress: string;
  postalCode: string;
  lat: number;
  lng: number;
  phone: string;
  slug: string; // used for /locations/[slug] geo landing pages
};

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${SITE_URL}/#organization`,
    name: ORG_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.png`,
    sameAs: [
      "https://instagram.com/atelier-kroyu",
      "https://facebook.com/atelier-kroyu",
    ],
    description:
      "Sewing and pattern-making academy offering beginner-to-advanced courses, downloadable patterns, and in-studio workshops.",
  };
}

export function courseSchema(course: {
  name: string;
  description: string;
  slug: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  priceUAH: number;
  startDate: string; // ISO date
  city: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: course.name,
    description: course.description,
    provider: {
      "@type": "EducationalOrganization",
      name: ORG_NAME,
      sameAs: SITE_URL,
    },
    url: `${SITE_URL}/courses/${course.slug}`,
    educationalLevel: course.level,
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "Blended",
      startDate: course.startDate,
      location: {
        "@type": "Place",
        name: course.city,
      },
    },
    offers: {
      "@type": "Offer",
      price: course.priceUAH,
      priceCurrency: "UAH",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/courses/${course.slug}`,
    },
  };
}

export function patternProductSchema(pattern: {
  name: string;
  description: string;
  slug: string;
  priceUAH: number;
  imageUrl: string;
  ratingValue?: number;
  reviewCount?: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: pattern.name,
    description: pattern.description,
    image: pattern.imageUrl,
    url: `${SITE_URL}/patterns/${pattern.slug}`,
    brand: { "@type": "Brand", name: ORG_NAME },
    offers: {
      "@type": "Offer",
      price: pattern.priceUAH,
      priceCurrency: "UAH",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/patterns/${pattern.slug}`,
    },
    ...(pattern.ratingValue && pattern.reviewCount
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: pattern.ratingValue,
            reviewCount: pattern.reviewCount,
          },
        }
      : {}),
  };
}

export function localBusinessSchema(loc: LocationInfo) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/locations/${loc.slug}/#business`,
    name: `${ORG_NAME} — ${loc.city}`,
    url: `${SITE_URL}/locations/${loc.slug}`,
    telephone: loc.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: loc.streetAddress,
      addressLocality: loc.city,
      addressRegion: loc.region,
      postalCode: loc.postalCode,
      addressCountry: "UA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: loc.lat,
      longitude: loc.lng,
    },
    parentOrganization: { "@id": `${SITE_URL}/#organization` },
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/** Convenience: build every schema block a course landing page needs. */
export function courseLandingSchemas(
  course: Parameters<typeof courseSchema>[0],
  faqs: { question: string; answer: string }[]
) {
  return [organizationSchema(), courseSchema(course), faqSchema(faqs)];
}
