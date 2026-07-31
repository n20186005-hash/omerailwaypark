import { site } from '../config/site';
import { attraction, faqs } from './attraction';

const absolute = (path: string) => new URL(path, site.url).toString();

export const attractionJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['TouristAttraction', 'LocalBusiness'],
  name: attraction.name,
  alternateName: attraction.alternateName,
  description: attraction.summary,
  url: site.url,
  image: [
    absolute('/images/shinkansen-0-series.webp'),
    absolute('/images/d51-steam.webp'),
    absolute('/images/park-renewal-2026.webp'),
  ],
  telephone: attraction.phone,
  address: {
    '@type': 'PostalAddress',
    streetAddress: attraction.address.street,
    addressLocality: attraction.address.locality,
    addressRegion: attraction.address.region,
    postalCode: attraction.address.postalCode,
    addressCountry: 'JP',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: attraction.geo.latitude,
    longitude: attraction.geo.longitude,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
      opens: '10:00',
      closes: '16:00',
    },
  ],
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: attraction.rating.value,
    reviewCount: attraction.rating.count,
    bestRating: 5,
    worstRating: 1,
  },
  priceRange: '¥100〜¥500',
  amenityFeature: [
    { '@type': 'LocationFeatureSpecification', name: '実物鉄道車両展示', value: true },
    { '@type': 'LocationFeatureSpecification', name: '休憩スペース', value: true },
    { '@type': 'LocationFeatureSpecification', name: 'ベビー対応設備', value: true },
    { '@type': 'LocationFeatureSpecification', name: '専用駐車場なし', value: false },
  ],
};

export const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
};
