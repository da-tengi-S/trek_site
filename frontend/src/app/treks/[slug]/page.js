
// import JsonLd from '@/components/JsonLd';
// import Link from 'next/link';
// import BookingWidget from '@/components/BookingWidget';
// import { notFound } from 'next/navigation';
// console.log("API URL:", process.env.NEXT_PUBLIC_API_URL);
// // SSR: runs on every request — fresh data + SEO
// async function getTrek(slug) {
//   try {
//     const res = await fetch(
//       `${process.env.NEXT_PUBLIC_API_URL}/treks/${slug}`,
//       { next: { revalidate: 600 } }
//     );

//     if (!res.ok) return null;

//     const data = await res.json();
//     return data.data;
//   } catch (err) {
//     console.error("getTrek error:", err);
//     return null;
//   }
// }

// // ✅ SEO METADATA (Next.js 16 fix)
// export async function generateMetadata({ params }) {
//   const { slug } = await params;

//   const trek = await getTrek(slug);

//   if (!trek) {
//     return {
//       title: 'Trek Not Found'
//     };
//   }

//   return {
//     title: trek.meta_title || `${trek.title} | Himalaya Treks`,
//     description: trek.meta_description || trek.description?.slice(0, 160),
//   };
// }

// // Inside your component, build the schema:
// function buildTrekSchema(trek, siteUrl = 'https://www.himalayatreks.com') {
//   return {
//     '@context': 'https://schema.org',
//     '@type': 'TouristTrip',
//     name: trek.title,
//     description: trek.description,
//     url: `${siteUrl}/treks/${trek.slug}`,
//     image: trek.cover_image || `${siteUrl}/og-image.jpg`,
//     touristType: 'Adventure',
//     provider: {
//       '@type': 'TravelAgency',
//       name: 'Himalaya Treks',
//       url: siteUrl,
//       address: {
//         '@type': 'PostalAddress',
//         addressLocality: 'Kathmandu',
//         addressCountry: 'NP'
//       }
//     },
//     offers: {
//       '@type': 'Offer',
//       price: trek.discount_price || trek.price,
//       priceCurrency: 'USD',
//       availability: 'https://schema.org/InStock',
//       url: `${siteUrl}/treks/${trek.slug}`
//     },
//     ...(trek.avg_rating && {
//       aggregateRating: {
//         '@type': 'AggregateRating',
//         ratingValue: trek.avg_rating,
//         reviewCount: trek.review_count,
//         bestRating: 5,
//         worstRating: 1
//       }
//     })
//   };
// }

// const difficultyColors = {
//   easy: 'bg-green-100 text-green-800',
//   moderate: 'bg-yellow-100 text-yellow-800',
//   challenging: 'bg-orange-100 text-orange-800',
//   extreme: 'bg-red-100 text-red-800'
// };

// // ✅ MAIN PAGE (Next.js 16 fix)
// export default async function TrekDetailPage({ params }) {
//   const { slug } = await params;

//   const trek = await getTrek(slug);

//   if (!trek) notFound();

//   return (

//     <>
//     <JsonLd data={buildTrekSchema(trek)} />
//     <div className="max-w-7xl mx-auto px-4 py-12">
//       <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

//         {/* ── LEFT: Trek Info ── */}
//         <div className="lg:col-span-2">

//           {/* Hero image */}
//           <div className="relative h-80 bg-gradient-to-br from-emerald-400 to-teal-700 rounded-2xl overflow-hidden mb-8 flex items-center justify-center text-9xl">
//             🏔️
//           </div>

//           {/* Badges */}
//           <div className="flex flex-wrap gap-3 mb-4">

//             <span className={`text-sm font-semibold px-3 py-1 rounded-full capitalize ${difficultyColors[trek.difficulty]}`}>
//               {trek.difficulty}
//             </span>

//             <span className="bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">
//               📍 {trek.region}
//             </span>

//             {trek.avg_rating && (
//               <span className="bg-yellow-100 text-yellow-800 text-sm font-semibold px-3 py-1 rounded-full">
//                 ⭐ {trek.avg_rating} ({trek.review_count} reviews)
//               </span>
//             )}
//           </div>

//           {/* Title */}
//           <h1 className="text-4xl font-extrabold text-gray-900 mb-4">
//             {trek.title}
//           </h1>

//           {/* Stats */}
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-gray-50 rounded-2xl p-6 mb-8">
//             {[
//               { label: 'Duration', value: `${trek.duration_days} days` },
//               { label: 'Max Altitude', value: trek.max_altitude ? `${trek.max_altitude}m` : 'N/A' },
//               { label: 'Group Size', value: `Max ${trek.max_group_size}` },
//               { label: 'Distance', value: trek.distance_km ? `${trek.distance_km} km` : 'N/A' },
//             ].map((s) => (
//               <div key={s.label} className="text-center">
//                 <div className="text-xl font-bold text-emerald-700">{s.value}</div>
//                 <div className="text-sm text-gray-500">{s.label}</div>
//               </div>
//             ))}
//           </div>

//           {/* Overview */}
//           <h2 className="text-2xl font-bold text-gray-900 mb-3">
//             Overview
//           </h2>

//           <p className="text-gray-600 leading-relaxed mb-8">
//             {trek.description}
//           </p>

//           {/* Highlights */}
//           {trek.highlights?.length > 0 && (
//             <div className="mb-8">
//               <h2 className="text-2xl font-bold text-gray-900 mb-4">
//                 Highlights
//               </h2>

//               <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
//                 {trek.highlights.map((h, i) => (
//                   <li key={i} className="flex items-start gap-2 text-gray-700">
//                     <span className="text-emerald-500 mt-1">✓</span> {h}
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           )}

//           {/* Reviews */}
//           {trek.reviews?.length > 0 && (
//             <div>
//               <h2 className="text-2xl font-bold text-gray-900 mb-6">
//                 Trekker Reviews
//               </h2>

//               <div className="space-y-4">
//                 {trek.reviews.map((review) => (
//                   <div
//                     key={review.id}
//                     className="bg-white border border-gray-200 rounded-xl p-5"
//                   >
//                     <div className="flex items-center justify-between mb-2">
//                       <span className="font-semibold text-gray-900">
//                         {review.user_name}
//                       </span>
//                       <span className="text-yellow-500">
//                         {'⭐'.repeat(review.rating)}
//                       </span>
//                     </div>

//                     {review.title && (
//                       <p className="font-medium text-gray-800 mb-1">
//                         {review.title}
//                       </p>
//                     )}

//                     <p className="text-gray-600 text-sm">
//                       {review.comment}
//                     </p>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           )}
//         </div>

//         {/* ── RIGHT: Booking Widget ── */}
//         <div className="lg:col-span-1">
//           <BookingWidget trek={trek} />
//         </div>

//       </div>
//     </div>
//     </>
//   );
// }

import JsonLd from '@/components/JsonLd';
import Link from 'next/link';
import BookingWidget from '@/components/BookingWidget';
import { notFound } from 'next/navigation';

async function getTrek(slug) {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/treks/${slug}`,
      { next: { revalidate: 600 } }
    );
    if (!res.ok) return null;
    const data = await res.json();
    return data.data;
  } catch (err) {
    console.error('getTrek error:', err);
    return null;
  }
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const trek = await getTrek(slug);
  if (!trek) return { title: 'Trek Not Found' };
  return {
    title: trek.meta_title || `${trek.title} | Himalaya Treks`,
    description: trek.meta_description || trek.description?.slice(0, 160),
  };
}

function buildTrekSchema(trek, siteUrl = 'https://www.himalayatreks.com') {
  return {
    '@context': 'https://schema.org',
    '@type': 'TouristTrip',
    name: trek.title,
    description: trek.description,
    url: `${siteUrl}/treks/${trek.slug}`,
    image: trek.cover_image || `${siteUrl}/og-image.jpg`,
    touristType: 'Adventure',
    provider: {
      '@type': 'TravelAgency',
      name: 'Himalaya Treks',
      url: siteUrl,
      address: { '@type': 'PostalAddress', addressLocality: 'Kathmandu', addressCountry: 'NP' },
    },
    offers: {
      '@type': 'Offer',
      price: trek.discount_price || trek.price,
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
      url: `${siteUrl}/treks/${trek.slug}`,
    },
    ...(trek.avg_rating && {
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: trek.avg_rating,
        reviewCount: trek.review_count,
        bestRating: 5,
        worstRating: 1,
      },
    }),
  };
}

const difficultyStyle = {
  easy:        { border: 'rgba(99,153,34,0.5)',   color: '#97C459', bg: 'rgba(99,153,34,0.08)'   },
  moderate:    { border: 'rgba(239,159,39,0.5)',  color: '#EF9F27', bg: 'rgba(239,159,39,0.08)'  },
  challenging: { border: 'rgba(216,90,48,0.5)',   color: '#F0997B', bg: 'rgba(216,90,48,0.08)'   },
  extreme:     { border: 'rgba(226,75,74,0.5)',   color: '#F09595', bg: 'rgba(226,75,74,0.08)'   },
};

function getInitials(name = '') {
  return name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();
}

export default async function TrekDetailPage({ params }) {
  const { slug } = await params;
  const trek = await getTrek(slug);
  if (!trek) notFound();

  const diff = difficultyStyle[trek.difficulty] || difficultyStyle.moderate;

  return (
    <>
      <JsonLd data={buildTrekSchema(trek)} />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;0,700;1,300;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');
        :root {
          --gold: #C9A96E;
          --gold-dim: rgba(201,169,110,0.12);
          --gold-border: rgba(201,169,110,0.25);
          --slate: #0D1117;
          --slate-card: #141e2d;
          --white: #FAFAF8;
          --w60: rgba(250,250,248,0.6);
          --w30: rgba(250,250,248,0.3);
          --w08: rgba(250,250,248,0.07);
          --font-d: 'Cormorant Garamond', Georgia, serif;
          --font-b: 'DM Sans', system-ui, sans-serif;
        }
        *, *::before, *::after { box-sizing: border-box; }
        body { background: var(--slate); font-family: var(--font-b); }

        /* ── HERO ── */
        .td-hero {
          position: relative; height: 92svh; min-height: 620px;
          display: flex; flex-direction: column; justify-content: flex-end;
          overflow: hidden;
        }
        .td-hero-bg {
          position: absolute; inset: 0;
          background:
            linear-gradient(180deg,
              rgba(13,17,23,0.45) 0%,
              rgba(13,17,23,0.05) 30%,
              rgba(13,17,23,0.75) 68%,
              rgba(13,17,23,1) 100%),
            url('${trek.cover_image || 'https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=1920&q=80'}') center/cover no-repeat;
        }
        .td-mountains { position: absolute; bottom: 0; left: 0; right: 0; z-index: 1; }
        .td-mountains svg { display: block; width: 100%; }

        .td-breadcrumb {
          position: absolute; top: 100px; left: 4rem; z-index: 10;
          display: flex; align-items: center; gap: 0.6rem;
          font-size: 0.65rem; letter-spacing: 0.2em; text-transform: uppercase;
          color: var(--w30);
          animation: td-fu 0.8s 0.2s both;
        }
        .td-breadcrumb a { color: var(--w30); text-decoration: none; transition: color 0.3s; }
        .td-breadcrumb a:hover { color: var(--gold); }
        .td-bc-sep { color: rgba(201,169,110,0.4); }

        .td-scroll-hint {
          position: absolute; right: 3.5rem; top: 46%; transform: translateY(-50%);
          z-index: 10; display: flex; flex-direction: column; align-items: center; gap: 0.75rem;
          animation: td-fu 1s 1.1s both;
        }
        .td-scroll-label {
          font-size: 0.55rem; letter-spacing: 0.28em; text-transform: uppercase;
          color: var(--w30); writing-mode: vertical-rl;
        }
        .td-scroll-line {
          width: 1px; height: 50px;
          background: linear-gradient(to bottom, var(--gold), transparent);
          animation: td-spulse 2.2s ease-in-out infinite;
        }
        @keyframes td-spulse {
          0%, 100% { opacity: 1; transform: scaleY(1); }
          50%  { opacity: 0.3; transform: scaleY(0.4); }
        }

        .td-stats-bar {
          position: absolute; right: 0; bottom: 0; z-index: 10;
          display: flex;
          border-top: 0.5px solid var(--gold-border);
          border-left: 0.5px solid var(--gold-border);
          animation: td-fu 0.8s 0.9s both;
        }
        .td-stat-cell {
          padding: 1.25rem 2rem; text-align: center;
          border-right: 0.5px solid rgba(201,169,110,0.12);
          background: rgba(13,17,23,0.6);
          backdrop-filter: blur(12px);
        }
        .td-stat-n {
          font-family: var(--font-d); font-size: 1.75rem; font-weight: 600;
          color: var(--gold); display: block; line-height: 1;
        }
        .td-stat-l {
          font-size: 0.55rem; letter-spacing: 0.22em; text-transform: uppercase;
          color: var(--w30); margin-top: 4px; display: block;
        }

        .td-hero-content {
          position: relative; z-index: 10;
          padding: 0 4rem 4.5rem;
        }
        .td-badges {
          display: flex; flex-wrap: wrap; gap: 0.6rem; margin-bottom: 1.5rem;
          animation: td-fu 0.8s 0.3s both;
        }
        .td-badge {
          font-size: 0.6rem; font-weight: 500; letter-spacing: 0.18em;
          text-transform: uppercase; padding: 0.35rem 0.9rem; border: 0.5px solid;
        }
        .td-eyebrow {
          display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem;
          animation: td-fu 0.8s 0.4s both;
        }
        .td-ey-line { width: 36px; height: 1px; background: var(--gold); }
        .td-ey-text {
          font-size: 0.62rem; letter-spacing: 0.28em; text-transform: uppercase; color: var(--gold);
        }
        .td-title {
          font-family: var(--font-d);
          font-size: clamp(3rem, 7vw, 5.5rem);
          font-weight: 300; line-height: 1.05; color: var(--white);
          max-width: 800px;
          animation: td-fu 0.8s 0.5s both;
        }
        .td-title em { font-style: italic; color: var(--gold); }

        @keyframes td-fu {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ── BODY LAYOUT ── */
        .td-body {
          display: grid; grid-template-columns: 1fr 360px; gap: 2rem;
          padding: 4.5rem 4rem; max-width: 1400px; margin: 0 auto; align-items: start;
        }

        /* ── SECTION HEADERS ── */
        .td-sec-head { display: flex; align-items: center; gap: 0.75rem; margin-bottom: 1.75rem; }
        .td-sec-line { width: 28px; height: 1px; background: var(--gold); flex-shrink: 0; }
        .td-sec-label {
          font-size: 0.6rem; letter-spacing: 0.28em; text-transform: uppercase; color: var(--gold);
        }

        /* Overview */
        .td-overview {
          font-size: 0.95rem; font-weight: 300; line-height: 1.9;
          color: var(--w60); margin-bottom: 3.5rem;
        }

        /* Stats Grid */
        .td-detail-stats {
          display: grid; grid-template-columns: repeat(4, 1fr);
          border: 0.5px solid var(--gold-border); margin-bottom: 3.5rem;
        }
        .td-ds-cell {
          padding: 1.5rem 1.25rem; text-align: center;
          border-right: 0.5px solid var(--gold-border);
        }
        .td-ds-cell:last-child { border-right: none; }
        .td-ds-icon {
          font-size: 0.58rem; letter-spacing: 0.15em; text-transform: uppercase;
          color: var(--gold); margin-bottom: 0.5rem;
        }
        .td-ds-val {
          font-family: var(--font-d); font-size: 1.6rem; font-weight: 600;
          color: var(--white); line-height: 1; margin-bottom: 0.25rem;
        }
        .td-ds-key {
          font-size: 0.6rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--w30);
        }

        /* Highlights */
        .td-hl-grid {
          display: grid; grid-template-columns: 1fr 1fr; gap: 0.75rem; margin-bottom: 3.5rem;
        }
        .td-hl-item {
          display: flex; align-items: flex-start; gap: 0.75rem;
          padding: 1rem 1.25rem;
          border: 0.5px solid var(--gold-border); background: var(--gold-dim);
          transition: all 0.3s;
        }
        .td-hl-item:hover { background: rgba(201,169,110,0.1); border-color: rgba(201,169,110,0.4); }
        .td-hl-check { color: var(--gold); flex-shrink: 0; margin-top: 2px; }
        .td-hl-text { font-size: 0.82rem; font-weight: 300; line-height: 1.65; color: var(--w60); }

        /* Itinerary */
        .td-itinerary { margin-bottom: 3.5rem; }
        .td-itin-item {
          display: flex; gap: 1.5rem; padding: 1.5rem 0;
          border-bottom: 0.5px solid rgba(201,169,110,0.1); position: relative;
        }
        .td-itin-item:last-child { border-bottom: none; }
        .td-itin-day-col { flex-shrink: 0; text-align: center; width: 64px; }
        .td-itin-day-num {
          font-family: var(--font-d); font-size: 1.6rem; font-weight: 600; color: var(--gold); line-height: 1;
        }
        .td-itin-day-label {
          font-size: 0.55rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--w30);
        }
        .td-itin-connector {
          position: absolute; left: 32px; top: 3.5rem; bottom: -1px;
          width: 1px; background: rgba(201,169,110,0.15);
        }
        .td-itin-body { flex: 1; min-width: 0; }
        .td-itin-title { font-size: 0.9rem; font-weight: 500; color: var(--white); margin-bottom: 0.4rem; }
        .td-itin-desc { font-size: 0.82rem; font-weight: 300; color: var(--w60); line-height: 1.75; }
        .td-itin-meta { display: flex; gap: 0.6rem; flex-wrap: wrap; margin-top: 0.6rem; }
        .td-itin-tag {
          font-size: 0.58rem; letter-spacing: 0.15em; text-transform: uppercase;
          color: rgba(201,169,110,0.6); padding: 0.2rem 0.6rem;
          border: 0.5px solid rgba(201,169,110,0.2);
        }

        /* Reviews */
        .td-reviews { margin-bottom: 3.5rem; }
        .td-review-card {
          padding: 1.75rem; border: 0.5px solid rgba(250,250,248,0.08);
          background: var(--slate-card); margin-bottom: 1rem; transition: border-color 0.3s;
        }
        .td-review-card:hover { border-color: var(--gold-border); }
        .td-review-header {
          display: flex; align-items: center; justify-content: space-between; margin-bottom: 0.75rem;
        }
        .td-reviewer-info { display: flex; align-items: center; gap: 0.75rem; }
        .td-avatar {
          width: 36px; height: 36px; border-radius: 50%;
          display: flex; align-items: center; justify-content: center;
          font-size: 0.75rem; font-weight: 500; flex-shrink: 0;
          border: 0.5px solid var(--gold-border); color: var(--gold); background: var(--gold-dim);
        }
        .td-reviewer-name { font-size: 0.85rem; font-weight: 500; color: var(--white); }
        .td-reviewer-date { font-size: 0.65rem; letter-spacing: 0.1em; color: var(--w30); }
        .td-review-title { font-size: 0.88rem; font-weight: 500; color: var(--white); margin-bottom: 0.5rem; }
        .td-review-body { font-size: 0.82rem; font-weight: 300; line-height: 1.8; color: var(--w60); }

        /* ── RESPONSIVE ── */
        @media (max-width: 1024px) {
          .td-body { grid-template-columns: 1fr; padding: 3rem 2rem; }
          .td-stats-bar { display: none; }
          .td-scroll-hint { display: none; }
        }
        @media (max-width: 768px) {
          .td-hero-content { padding: 0 1.5rem 3rem; }
          .td-breadcrumb { left: 1.5rem; }
          .td-body { padding: 2.5rem 1.5rem; }
          .td-detail-stats { grid-template-columns: 1fr 1fr; }
          .td-hl-grid { grid-template-columns: 1fr; }
        }
      `}</style>

      {/* ── HERO ── */}
      <section className="td-hero">
        <div className="td-hero-bg" />

        {/* Mountain SVG silhouette */}
        <div className="td-mountains">
          <svg viewBox="0 0 1440 280" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax slice">
            <defs>
              <linearGradient id="tdg1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2a4a5a" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#0D1117" />
              </linearGradient>
              <linearGradient id="tdg2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1a3040" />
                <stop offset="100%" stopColor="#0D1117" />
              </linearGradient>
              <linearGradient id="tdgs" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(250,250,248,0.9)" />
                <stop offset="100%" stopColor="rgba(250,250,248,0)" />
              </linearGradient>
            </defs>
            <polygon points="0,280 0,170 180,80 340,135 500,58 700,8 860,88 1020,48 1200,118 1440,58 1440,280" fill="url(#tdg2)" />
            <polygon points="0,280 0,210 160,145 320,182 480,115 660,62 800,132 960,88 1120,155 1300,108 1440,148 1440,280" fill="url(#tdg1)" />
            <polygon points="700,8 672,40 700,30 728,40" fill="url(#tdgs)" opacity="0.9" />
            <polygon points="500,58 478,85 500,77 522,85" fill="url(#tdgs)" opacity="0.7" />
            <polygon points="1020,48 1002,72 1020,65 1038,72" fill="url(#tdgs)" opacity="0.65" />
            <polyline
              points="0,210 160,145 320,182 480,115 660,62 800,132 960,88 1120,155 1300,108 1440,148"
              fill="none" stroke="rgba(201,169,110,0.12)" strokeWidth="1.5"
            />
          </svg>
        </div>

        {/* Breadcrumb */}
        <div className="td-breadcrumb">
          <Link href="/">Home</Link>
          <span className="td-bc-sep">·</span>
          <Link href="/treks">Treks</Link>
          <span className="td-bc-sep">·</span>
          <span style={{ color: 'var(--gold)' }}>{trek.title}</span>
        </div>

        {/* Scroll indicator */}
        <div className="td-scroll-hint">
          <span className="td-scroll-label">Scroll</span>
          <div className="td-scroll-line" />
        </div>

        {/* Stats panel */}
        <div className="td-stats-bar">
          {trek.max_altitude && (
            <div className="td-stat-cell">
              <span className="td-stat-n">{trek.max_altitude}m</span>
              <span className="td-stat-l">Max Altitude</span>
            </div>
          )}
          <div className="td-stat-cell">
            <span className="td-stat-n">{trek.duration_days}d</span>
            <span className="td-stat-l">Duration</span>
          </div>
          {trek.avg_rating && (
            <div className="td-stat-cell">
              <span className="td-stat-n">{trek.avg_rating}★</span>
              <span className="td-stat-l">Rating</span>
            </div>
          )}
        </div>

        {/* Main hero copy */}
        <div className="td-hero-content">
          <div className="td-badges">
            <span
              className="td-badge"
              style={{ borderColor: diff.border, color: diff.color, background: diff.bg }}
            >
              {trek.difficulty}
            </span>
            {trek.region && (
              <span
                className="td-badge"
                style={{ borderColor: 'var(--gold-border)', color: 'var(--gold)', background: 'var(--gold-dim)' }}
              >
                ▲ {trek.region}
              </span>
            )}
            {trek.avg_rating && (
              <span
                className="td-badge"
                style={{ borderColor: 'rgba(250,250,248,0.2)', color: 'var(--w60)', background: 'rgba(250,250,248,0.05)' }}
              >
                ⭐ {trek.avg_rating} · {trek.review_count} reviews
              </span>
            )}
          </div>

          <div className="td-eyebrow">
            <div className="td-ey-line" />
            <span className="td-ey-text">The Ultimate Himalayan Expedition</span>
          </div>

          <h1 className="td-title">
            {/* Split title for italic effect on last word */}
            {trek.title.split(' ').slice(0, -1).join(' ')}{' '}
            <em>{trek.title.split(' ').slice(-1)}</em>
          </h1>
        </div>
      </section>

      {/* ── PAGE BODY ── */}
      <div className="td-body">
        {/* ── LEFT: Trek Details ── */}
        <div>
          {/* Overview */}
          <div className="td-sec-head">
            <div className="td-sec-line" />
            <span className="td-sec-label">Overview</span>
          </div>
          <p className="td-overview">{trek.description}</p>

          {/* Stats */}
          <div className="td-sec-head">
            <div className="td-sec-line" />
            <span className="td-sec-label">Trip Details</span>
          </div>
          <div className="td-detail-stats">
            {[
              { icon: '▲ Altitude', val: trek.max_altitude ? `${trek.max_altitude}m` : 'N/A', key: 'Max Elevation' },
              { icon: '◎ Duration', val: `${trek.duration_days}`, key: 'Days' },
              { icon: '⊡ Group',    val: `${trek.max_group_size}`,  key: 'Max People' },
              { icon: '⟶ Distance', val: trek.distance_km ? `${trek.distance_km}km` : 'N/A', key: 'Total Trek' },
            ].map((s) => (
              <div key={s.key} className="td-ds-cell">
                <div className="td-ds-icon">{s.icon}</div>
                <div className="td-ds-val">{s.val}</div>
                <div className="td-ds-key">{s.key}</div>
              </div>
            ))}
          </div>

          {/* Highlights */}
          {trek.highlights?.length > 0 && (
            <>
              <div className="td-sec-head">
                <div className="td-sec-line" />
                <span className="td-sec-label">Highlights</span>
              </div>
              <div className="td-hl-grid">
                {trek.highlights.map((h, i) => (
                  <div key={i} className="td-hl-item">
                    <span className="td-hl-check">✦</span>
                    <span className="td-hl-text">{h}</span>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Itinerary */}
          {trek.itinerary?.length > 0 && (
            <>
              <div className="td-sec-head">
                <div className="td-sec-line" />
                <span className="td-sec-label">Itinerary</span>
              </div>
              <div className="td-itinerary">
                {trek.itinerary.map((day, i) => (
                  <div key={i} className="td-itin-item">
                    <div className="td-itin-day-col">
                      <div className="td-itin-day-num">{String(day.day || i + 1).padStart(2, '0')}</div>
                      <div className="td-itin-day-label">Day</div>
                    </div>
                    {i < trek.itinerary.length - 1 && <div className="td-itin-connector" />}
                    <div className="td-itin-body">
                      <div className="td-itin-title">{day.title}</div>
                      <div className="td-itin-desc">{day.description}</div>
                      <div className="td-itin-meta">
                        {day.altitude && <span className="td-itin-tag">{day.altitude}</span>}
                        {day.duration && <span className="td-itin-tag">{day.duration}</span>}
                        {day.distance && <span className="td-itin-tag">{day.distance}</span>}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* Reviews */}
          {trek.reviews?.length > 0 && (
            <>
              <div className="td-sec-head">
                <div className="td-sec-line" />
                <span className="td-sec-label">Trekker Reviews</span>
              </div>
              <div className="td-reviews">
                {trek.reviews.map((review) => (
                  <div key={review.id} className="td-review-card">
                    <div className="td-review-header">
                      <div className="td-reviewer-info">
                        <div className="td-avatar">{getInitials(review.user_name)}</div>
                        <div>
                          <div className="td-reviewer-name">{review.user_name}</div>
                          <div className="td-reviewer-date">
                            {review.created_at
                              ? new Date(review.created_at).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })
                              : ''}
                          </div>
                        </div>
                      </div>
                      <div style={{ fontSize: '0.85rem' }}>
                        {'⭐'.repeat(Math.min(review.rating, 5))}
                      </div>
                    </div>
                    {review.title && <div className="td-review-title">{review.title}</div>}
                    <div className="td-review-body">{review.comment}</div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {/* ── RIGHT: Booking Widget ── */}
        <div>
          <BookingWidget trek={trek} />
        </div>
      </div>
    </>
  );
}