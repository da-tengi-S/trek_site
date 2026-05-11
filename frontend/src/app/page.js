// import Link from 'next/link';
// import TrekCard from '@/components/TrekCard';

// // SSG - runs at build time, perfect for SEO
// async function getFeaturedTreks() {
//   try {
//     const res = await fetch(
//       `${process.env.NEXT_PUBLIC_API_URL}/treks?featured=true&limit=3`,
//       { next: { revalidate: 3600 } } // refresh every hour
//     );
//     const data = await res.json();
//     return data.data || [];
//   } catch {
//     return [];
//   }
// }

// export const metadata = {
//   title: 'Himalaya Treks | Nepal Trekking Packages & Tours',
//   description: 'Book iconic Nepal treks — Everest Base Camp, Annapurna Circuit, Langtang Valley. Expert guides, small groups, unbeatable prices.',
// };

// export default async function HomePage() {
//   const featuredTreks = await getFeaturedTreks();

//   return (
//     <>
//       {/* ── HERO ── */}
//       <section className="relative min-h-[90vh] flex items-center justify-center bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900 text-white">
//         <div className="absolute inset-0 opacity-20"
//           style={{ backgroundImage: "url('https://images.pexels.com/photos/417173/pexels-photo-417173.jpeg')", backgroundSize: 'cover', backgroundPosition: 'center' }}
//         />
//         <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
//           <p className="text-emerald-400 font-semibold tracking-widest uppercase text-sm mb-4">
//             Nepal's #1 Trekking Company
//           </p>
//           <h1 className="text-5xl md:text-7xl font-extrabold leading-tight mb-6">
//             Discover the <br />
//             <span className="text-emerald-400">Himalayas</span>
//           </h1>
//           <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
//             Trek to Everest Base Camp, conquer Annapurna Circuit, or explore
//             hidden valleys. Expert guides, small groups, lifetime memories.
//           </p>
//           <div className="flex flex-col sm:flex-row gap-4 justify-center">
//             <Link
//               href="/treks"
//               className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-8 py-4 rounded-xl transition text-lg"
//             >
//               Explore All Treks
//             </Link>
//             <Link
//               href="/about"
//               className="border-2 border-white text-white hover:bg-white hover:text-gray-900 font-bold px-8 py-4 rounded-xl transition text-lg"
//             >
//               Learn More
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* ── STATS ── */}
//       <section className="bg-emerald-700 text-white py-10">
//         <div className="max-w-5xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
//           {[
//             { num: '500+', label: 'Treks Completed' },
//             { num: '2,000+', label: 'Happy Trekkers' },
//             { num: '15+', label: 'Years Experience' },
//             { num: '4.9★', label: 'Average Rating' },
//           ].map((s) => (
//             <div key={s.label}>
//               <div className="text-3xl font-extrabold">{s.num}</div>
//               <div className="text-emerald-200 text-sm mt-1">{s.label}</div>
//             </div>
//           ))}
//         </div>
//       </section>

//       {/* ── FEATURED TREKS ── */}
//       <section className="max-w-7xl mx-auto px-4 py-20">
//         <div className="text-center mb-12">
//           <h2 className="text-4xl font-extrabold text-gray-900 mb-3">
//             Featured Treks
//           </h2>
//           <p className="text-gray-500 text-lg">
//             Hand-picked adventures for every level of trekker
//           </p>
//         </div>

//         {featuredTreks.length > 0 ? (
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {featuredTreks.map(trek => (
//               <TrekCard key={trek.id} trek={trek} />
//             ))}
//           </div>
//         ) : (
//           <p className="text-center text-gray-400">No featured treks at the moment.</p>
//         )}

//         <div className="text-center mt-12">
//           <Link
//             href="/treks"
//             className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-10 py-4 rounded-xl transition text-lg"
//           >
//             View All Treks →
//           </Link>
//         </div>
//       </section>

//       {/* ── WHY CHOOSE US ── */}
//       <section className="bg-gray-50 py-20">
//         <div className="max-w-7xl mx-auto px-4">
//           <h2 className="text-4xl font-extrabold text-center text-gray-900 mb-14">
//             Why Trek With Us?
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
//             {[
//               { icon: '🧭', title: 'Expert Local Guides', desc: 'Our certified guides have 10+ years of high-altitude experience and deep local knowledge.' },
//               { icon: '🛡️', title: 'Safety First', desc: 'First aid certified team, emergency evacuation plans, and satellite communication on every trek.' },
//               { icon: '🌿', title: 'Sustainable Tourism', desc: 'We follow Leave No Trace principles and support local communities through responsible trekking.' },
//             ].map((f) => (
//               <div key={f.title} className="text-center p-8 bg-white rounded-2xl shadow-sm hover:shadow-md transition">
//                 <div className="text-5xl mb-4">{f.icon}</div>
//                 <h3 className="text-xl font-bold text-gray-900 mb-3">{f.title}</h3>
//                 <p className="text-gray-500 leading-relaxed">{f.desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }


import Link from 'next/link';
import TrekCard from '@/components/TrekCard';

async function getFeaturedTreks() {
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/treks?featured=true&limit=3`,
      { next: { revalidate: 3600 } }
    );
    const data = await res.json();
    return data.data || [];
  } catch {
    return [];
  }
}

export const metadata = {
  title: 'Himalaya Treks | Nepal Trekking Packages & Tours',
  description:
    'Book iconic Nepal treks — Everest Base Camp, Annapurna Circuit, Langtang Valley. Expert guides, small groups, unbeatable prices.',
};

export default async function HomePage() {
  const featuredTreks = await getFeaturedTreks();

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;0,700;1,300;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

        :root {
          --gold: #C9A96E;
          --gold-light: #E8D5B0;
          --gold-dark: #8B6914;
          --slate: #0D1117;
          --slate-mid: #1A2332;
          --white: #FAFAF8;
          --white-60: rgba(250,250,248,0.6);
          --white-15: rgba(250,250,248,0.08);
          --font-display: 'Cormorant Garamond', Georgia, serif;
          --font-body: 'DM Sans', system-ui, sans-serif;
        }

        /* ─── GLOBAL RESETS ─── */
        *, *::before, *::after { box-sizing: border-box; }
        body { font-family: var(--font-body); background: #0D1117; }

        /* ─── HERO ─── */
        .hero {
          position: relative;
          width: 100%; height: 100svh; min-height: 700px;
          overflow: hidden;
          display: flex; flex-direction: column; justify-content: flex-end;
          background: var(--slate);
        }

        .hero-bg {
          position: absolute; inset: 0;
          background:
            linear-gradient(180deg,
              rgba(13,17,23,0.5) 0%,
              rgba(13,17,23,0.08) 35%,
              rgba(13,17,23,0.65) 75%,
              rgba(13,17,23,1) 100%),
            url('https://images.unsplash.com/photo-1516912481808-3406841bd33c?w=1920&q=80') center/cover no-repeat;
        }

        /* Stars */
        .hero-stars {
          position: absolute; inset: 0; z-index: 1; overflow: hidden;
        }
        .hero-star {
          position: absolute;
          width: 1px; height: 1px;
          border-radius: 50%;
          background: white;
          animation: ht-twinkle var(--dur, 3s) ease-in-out var(--d, 0s) infinite alternate;
        }
        @keyframes ht-twinkle {
          0% { opacity: var(--op, 0.6); transform: scale(1); }
          100% { opacity: calc(var(--op, 0.6) * 0.2); transform: scale(0.4); }
        }

        /* Aurora */
        .hero-aurora {
          position: absolute; top: -20%; left: -20%; right: -20%; height: 60%;
          background:
            radial-gradient(ellipse at 60% 40%, rgba(20,80,50,0.22) 0%, transparent 60%),
            radial-gradient(ellipse at 30% 50%, rgba(10,40,80,0.18) 0%, transparent 50%);
          z-index: 1;
          animation: ht-aurora 12s ease-in-out infinite alternate;
        }
        @keyframes ht-aurora {
          0%   { transform: translateX(-4%) scale(1); }
          100% { transform: translateX(4%) scale(1.06); }
        }

        /* Mountain silhouette */
        .hero-mountains { position: absolute; bottom: 0; left: 0; right: 0; z-index: 2; }
        .hero-mountains svg { display: block; width: 100%; }

        /* Floating particles */
        .hero-particles { position: absolute; inset: 0; z-index: 3; overflow: hidden; }
        .hero-particle {
          position: absolute;
          width: 1.5px; height: 1.5px;
          border-radius: 50%;
          background: var(--gold-light);
          opacity: 0;
          animation: ht-drift var(--dur, 8s) ease-in-out var(--delay, 0s) infinite;
        }
        @keyframes ht-drift {
          0%   { opacity: 0; transform: translateY(60px) translateX(0); }
          20%  { opacity: var(--max-op, 0.5); }
          80%  { opacity: var(--max-op, 0.5); }
          100% { opacity: 0; transform: translateY(-120px) translateX(var(--dx, 20px)); }
        }

        /* Content */
        .hero-content {
          position: relative; z-index: 10;
          padding: 0 4rem 5.5rem;
          max-width: 860px;
          animation: ht-fadeup 1s cubic-bezier(0.16,1,0.3,1) 0.2s both;
        }

        .hero-eyebrow {
          display: flex; align-items: center; gap: 1rem;
          margin-bottom: 1.75rem;
          animation: ht-fadeup 1s cubic-bezier(0.16,1,0.3,1) 0.3s both;
        }
        .hero-eyebrow-line { width: 40px; height: 1px; background: var(--gold); }
        .hero-eyebrow-text {
          font-size: 0.65rem; font-weight: 400;
          color: var(--gold); letter-spacing: 0.3em;
          text-transform: uppercase;
        }

        .hero-title {
          font-family: var(--font-display);
          font-size: clamp(3.5rem, 9vw, 7rem);
          font-weight: 300; color: var(--white);
          line-height: 1.0; letter-spacing: -0.01em;
          margin: 0;
          animation: ht-fadeup 1s cubic-bezier(0.16,1,0.3,1) 0.5s both;
        }
        .hero-title em { font-style: italic; color: var(--gold); }
        .hero-title-bold {
          display: block;
          font-size: clamp(3rem, 8vw, 6rem);
          font-weight: 700; font-style: normal;
          letter-spacing: 0.02em;
        }

        .hero-desc {
          max-width: 460px;
          font-size: 0.95rem; font-weight: 300; line-height: 1.85;
          color: rgba(250,250,248,0.62);
          margin: 1.75rem 0 2.75rem;
          animation: ht-fadeup 1s cubic-bezier(0.16,1,0.3,1) 0.7s both;
        }

        .hero-ctas {
          display: flex; align-items: center; gap: 1.75rem;
          flex-wrap: wrap;
          animation: ht-fadeup 1s cubic-bezier(0.16,1,0.3,1) 0.9s both;
        }

        .hero-cta-primary {
          display: inline-flex; align-items: center; gap: 0.75rem;
          font-family: var(--font-body);
          font-size: 0.75rem; font-weight: 500;
          letter-spacing: 0.15em; text-transform: uppercase;
          color: var(--slate); text-decoration: none;
          background: var(--gold); padding: 1.1rem 2.5rem;
          position: relative; overflow: hidden;
          transition: all 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .hero-cta-primary::before {
          content: ''; position: absolute; inset: 0;
          background: var(--white);
          transform: translateX(-101%);
          transition: transform 0.45s cubic-bezier(0.16,1,0.3,1);
        }
        .hero-cta-primary:hover::before { transform: translateX(0); }
        .hero-cta-primary .cta-inner {
          position: relative; z-index: 1;
          display: flex; align-items: center; gap: 0.75rem; color: var(--slate);
        }
        .hero-cta-primary:hover .cta-arrow { transform: translateX(4px); }
        .cta-arrow { transition: transform 0.3s; }

        .hero-cta-secondary {
          display: inline-flex; align-items: center; gap: 0.6rem;
          font-size: 0.75rem; font-weight: 400;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: var(--white-60); text-decoration: none;
          border-bottom: 1px solid rgba(250,250,248,0.2);
          padding-bottom: 2px; transition: all 0.3s;
        }
        .hero-cta-secondary:hover { color: var(--white); border-color: var(--gold); }

        /* Stats panel */
        .hero-stats {
          position: absolute; bottom: 0; right: 0; z-index: 10;
          display: flex;
          border-top: 0.5px solid rgba(201,169,110,0.2);
          border-left: 0.5px solid rgba(201,169,110,0.2);
          animation: ht-fadeup 1s cubic-bezier(0.16,1,0.3,1) 1.1s both;
        }
        .hero-stat {
          padding: 1.5rem 2.5rem; text-align: center;
          border-right: 0.5px solid rgba(201,169,110,0.15);
          background: rgba(13,17,23,0.55);
          backdrop-filter: blur(12px);
        }
        .hero-stat-num {
          font-family: var(--font-display);
          font-size: 2rem; font-weight: 600;
          color: var(--gold); display: block;
          line-height: 1; margin-bottom: 0.3rem;
        }
        .hero-stat-label {
          font-size: 0.6rem; font-weight: 400;
          color: var(--white-60); letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        /* Scroll indicator */
        .hero-scroll {
          position: absolute; right: 3.5rem; top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          display: flex; flex-direction: column; align-items: center; gap: 1rem;
          animation: ht-fadeup 1s 1.3s both;
        }
        .hero-scroll-label {
          font-size: 0.58rem; letter-spacing: 0.28em;
          text-transform: uppercase; color: var(--white-60);
          writing-mode: vertical-rl;
        }
        .hero-scroll-line {
          width: 1px; height: 60px;
          background: linear-gradient(to bottom, var(--gold), transparent);
          animation: ht-scrollpulse 2.2s ease-in-out infinite;
        }
        @keyframes ht-scrollpulse {
          0%, 100% { transform: scaleY(1); opacity: 1; }
          50% { transform: scaleY(0.4); opacity: 0.3; }
        }

        @keyframes ht-fadeup {
          from { opacity: 0; transform: translateY(28px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* ─── TREK STRIP ─── */
        .trek-strip {
          background: #131b27;
          border-top: 0.5px solid rgba(201,169,110,0.15);
          border-bottom: 0.5px solid rgba(201,169,110,0.1);
          padding: 1.25rem 4rem;
          display: flex; align-items: center; justify-content: space-between;
          gap: 1rem;
          overflow-x: auto;
        }
        .trek-chips { display: flex; gap: 0.75rem; flex-shrink: 0; }
        .trek-chip {
          display: flex; align-items: center; gap: 0.5rem;
          padding: 0.5rem 1.25rem;
          border: 0.5px solid rgba(201,169,110,0.2);
          background: rgba(201,169,110,0.04);
          text-decoration: none;
          transition: all 0.3s; white-space: nowrap;
        }
        .trek-chip:hover {
          border-color: var(--gold);
          background: rgba(201,169,110,0.1);
        }
        .trek-chip-icon { font-size: 0.65rem; color: var(--gold); }
        .trek-chip-name { font-size: 0.68rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--white-60); }
        .trek-chip-elev { font-size: 0.58rem; color: rgba(201,169,110,0.45); }

        .strip-link {
          font-size: 0.7rem; letter-spacing: 0.15em; text-transform: uppercase;
          color: var(--gold); text-decoration: none; flex-shrink: 0;
          display: flex; align-items: center; gap: 0.4rem;
          border-bottom: 1px solid transparent;
          transition: border-color 0.3s;
        }
        .strip-link:hover { border-color: var(--gold); }

        /* ─── FEATURED TREKS ─── */
        .featured-section {
          background: #0D1117;
          padding: 7rem 4rem;
        }
        .section-header { text-align: center; margin-bottom: 4rem; }
        .section-eyebrow {
          display: flex; align-items: center; justify-content: center; gap: 1rem;
          margin-bottom: 1rem;
        }
        .section-eyebrow-line { width: 32px; height: 1px; background: var(--gold); }
        .section-eyebrow-text {
          font-size: 0.6rem; font-weight: 400;
          color: var(--gold); letter-spacing: 0.3em; text-transform: uppercase;
        }
        .section-title {
          font-family: var(--font-display);
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 400; color: var(--white);
          letter-spacing: -0.01em; margin-bottom: 1rem;
        }
        .section-title em { font-style: italic; color: var(--gold); }
        .section-subtitle {
          font-size: 0.9rem; font-weight: 300;
          color: var(--white-60); line-height: 1.7;
        }

        .treks-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .section-footer { text-align: center; margin-top: 4rem; }
        .btn-outline-gold {
          display: inline-flex; align-items: center; gap: 0.6rem;
          font-size: 0.75rem; font-weight: 500;
          letter-spacing: 0.15em; text-transform: uppercase;
          color: var(--gold); text-decoration: none;
          border: 1px solid rgba(201,169,110,0.4);
          padding: 1rem 2.5rem;
          position: relative; overflow: hidden;
          transition: all 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .btn-outline-gold::before {
          content: ''; position: absolute; inset: 0;
          background: var(--gold);
          transform: translateX(-101%);
          transition: transform 0.45s cubic-bezier(0.16,1,0.3,1);
        }
        .btn-outline-gold:hover::before { transform: translateX(0); }
        .btn-outline-gold .btn-inner {
          position: relative; z-index: 1;
          display: flex; align-items: center; gap: 0.6rem;
          color: var(--gold); transition: color 0.45s;
        }
        .btn-outline-gold:hover .btn-inner { color: var(--slate); }

        /* ─── WHY US ─── */
        .why-section {
          background: #0f1821;
          padding: 7rem 4rem;
          border-top: 0.5px solid rgba(201,169,110,0.1);
        }
        .why-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
          margin-top: 4rem;
        }
        .why-card {
          border: 0.5px solid rgba(201,169,110,0.15);
          background: rgba(201,169,110,0.03);
          padding: 2.5rem 2rem;
          transition: all 0.4s cubic-bezier(0.16,1,0.3,1);
          position: relative; overflow: hidden;
        }
        .why-card::before {
          content: '';
          position: absolute; top: 0; left: 0; right: 0;
          height: 1px; background: var(--gold);
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.5s cubic-bezier(0.16,1,0.3,1);
        }
        .why-card:hover { border-color: rgba(201,169,110,0.35); background: rgba(201,169,110,0.06); }
        .why-card:hover::before { transform: scaleX(1); }

        .why-icon {
          width: 48px; height: 48px;
          border: 1px solid rgba(201,169,110,0.3);
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 1.5rem;
          color: var(--gold); font-size: 1.25rem;
        }
        .why-title {
          font-family: var(--font-display);
          font-size: 1.4rem; font-weight: 600;
          color: var(--white); margin-bottom: 0.75rem;
          letter-spacing: 0.01em;
        }
        .why-desc {
          font-size: 0.85rem; font-weight: 300;
          color: var(--white-60); line-height: 1.8;
        }

        /* ─── RESPONSIVE ─── */
        @media (max-width: 768px) {
          .hero-content { padding: 0 1.5rem 4rem; }
          .hero-stats { display: none; }
          .hero-scroll { display: none; }
          .featured-section, .why-section { padding: 4rem 1.5rem; }
          .trek-strip { padding: 1.25rem 1.5rem; }
        }
      `}</style>

      {/* ─── HERO ─── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-aurora" />

        {/* Stars — rendered server-side as static positions */}
        <div className="hero-stars">
          {Array.from({ length: 100 }).map((_, i) => (
            <div
              key={i}
              className="hero-star"
              style={{
                left: `${(i * 137.508) % 100}%`,
                top: `${(i * 97.3) % 65}%`,
                '--op': (0.2 + (i % 7) * 0.1).toFixed(1),
                '--dur': `${2 + (i % 5)}s`,
                '--d': `${(i % 4) * 0.8}s`,
                width: i % 12 === 0 ? '2px' : '1px',
                height: i % 12 === 0 ? '2px' : '1px',
              }}
            />
          ))}
        </div>

        {/* Particles */}
        <div className="hero-particles">
          {Array.from({ length: 25 }).map((_, i) => (
            <div
              key={i}
              className="hero-particle"
              style={{
                left: `${10 + (i * 73.1) % 60}%`,
                bottom: `${10 + (i * 37.7) % 40}%`,
                '--dur': `${6 + (i % 5) * 1.5}s`,
                '--delay': `${(i * 0.7) % 8}s`,
                '--dx': `${-30 + (i % 6) * 12}px`,
                '--max-op': `${0.3 + (i % 3) * 0.15}`,
              }}
            />
          ))}
        </div>

        {/* Mountain SVG silhouette */}
        <div className="hero-mountains">
          <svg viewBox="0 0 1440 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMax slice">
            <defs>
              <linearGradient id="m1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#3a5a6a" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#0D1117" />
              </linearGradient>
              <linearGradient id="m2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2a4050" />
                <stop offset="100%" stopColor="#0D1117" />
              </linearGradient>
              <linearGradient id="m3" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1a2a38" />
                <stop offset="100%" stopColor="#0D1117" />
              </linearGradient>
              <linearGradient id="snow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(250,250,248,0.9)" />
                <stop offset="100%" stopColor="rgba(250,250,248,0)" />
              </linearGradient>
            </defs>
            <polygon points="0,400 0,240 200,130 400,200 500,145 700,60 900,155 1050,105 1200,175 1440,115 1440,400" fill="url(#m3)" />
            <polygon points="0,400 0,280 150,210 300,248 450,175 620,110 750,165 880,120 1000,182 1150,130 1300,195 1440,150 1440,400" fill="url(#m2)" />
            <polygon points="0,400 0,330 180,268 350,310 500,228 680,150 820,240 950,195 1100,272 1280,218 1440,278 1440,400" fill="url(#m1)" />
            {/* Snow caps */}
            <polygon points="680,150 654,182 680,172 706,182" fill="url(#snow)" opacity="0.85" />
            <polygon points="500,228 478,255 500,247 522,255" fill="url(#snow)" opacity="0.65" />
            <polygon points="950,195 933,218 950,212 967,218" fill="url(#snow)" opacity="0.55" />
            {/* Gold ridge line */}
            <polyline points="0,330 180,268 350,310 500,228 680,150 820,240 950,195 1100,272 1280,218 1440,278"
              fill="none" stroke="rgba(201,169,110,0.12)" strokeWidth="1.5" />
          </svg>
        </div>

        {/* Scroll hint */}
        <div className="hero-scroll">
          <span className="hero-scroll-label">Scroll</span>
          <div className="hero-scroll-line" />
        </div>

        {/* Main copy */}
        <div className="hero-content">
          <div className="hero-eyebrow">
            <div className="hero-eyebrow-line" />
            <span className="hero-eyebrow-text">Nepal's Premier Trekking Experience</span>
          </div>

          <h1 className="hero-title">
            <em>Above the</em>
            <span className="hero-title-bold">Clouds.</span>
          </h1>

          <p className="hero-desc">
            Where ancient trails meet the roof of the world. We craft intimate,
            expert-guided expeditions through the greatest mountain landscape on
            earth — Everest, Annapurna, Langtang.
          </p>

          <div className="hero-ctas">
            <Link href="/treks" className="hero-cta-primary">
              <span className="cta-inner">
                Explore Treks
                <svg className="cta-arrow" width="18" height="18" viewBox="0 0 18 18" fill="none">
                  <path d="M3 9h12M10 4l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
            </Link>
            <Link href="/about" className="hero-cta-secondary">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1" />
                <polygon points="6,5 12,8 6,11" fill="currentColor" />
              </svg>
              Watch Our Story
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="hero-stats">
          {[
            { num: '500+', label: 'Treks Completed' },
            { num: '4.9★', label: 'Avg. Rating' },
            { num: '15yr', label: 'Experience' },
          ].map((s) => (
            <div key={s.label} className="hero-stat">
              <span className="hero-stat-num">{s.num}</span>
              <span className="hero-stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ─── QUICK-ACCESS TREK STRIP ─── */}
      <div className="trek-strip">
        <div className="trek-chips">
          {[
            { name: 'Everest Base Camp', elev: '5,364m', href: '/treks/everest-base-camp' },
            { name: 'Annapurna Circuit', elev: '5,416m', href: '/treks/annapurna-circuit' },
            { name: 'Langtang Valley', elev: '3,870m', href: '/treks/langtang-valley' },
            { name: 'Manaslu Circuit', elev: '5,106m', href: '/treks/manaslu-circuit' },
          ].map((t) => (
            <Link key={t.name} href={t.href} className="trek-chip">
              <span className="trek-chip-icon">▲</span>
              <span className="trek-chip-name">{t.name}</span>
              <span className="trek-chip-elev">{t.elev}</span>
            </Link>
          ))}
        </div>
        <Link href="/treks" className="strip-link">
          All Treks →
        </Link>
      </div>

      {/* ─── FEATURED TREKS ─── */}
      <section className="featured-section">
        <div className="section-header">
          <div className="section-eyebrow">
            <div className="section-eyebrow-line" />
            <span className="section-eyebrow-text">Hand-Picked Adventures</span>
            <div className="section-eyebrow-line" />
          </div>
          <h2 className="section-title">
            <em>Featured</em> Treks
          </h2>
          <p className="section-subtitle">
            Curated expeditions for every level — from first-time trekkers to seasoned alpinists.
          </p>
        </div>

        {featuredTreks.length > 0 ? (
          <div className="treks-grid">
            {featuredTreks.map((trek) => (
              <TrekCard key={trek.id} trek={trek} />
            ))}
          </div>
        ) : (
          <p style={{ textAlign: 'center', color: 'var(--white-60)', padding: '3rem 0' }}>
            No featured treks at the moment — check back soon.
          </p>
        )}

        <div className="section-footer">
          <Link href="/treks" className="btn-outline-gold">
            <span className="btn-inner">
              View All Treks
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 8h12M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          </Link>
        </div>
      </section>

      {/* ─── WHY TREK WITH US ─── */}
      <section className="why-section">
        <div className="section-header">
          <div className="section-eyebrow">
            <div className="section-eyebrow-line" />
            <span className="section-eyebrow-text">Our Promise</span>
            <div className="section-eyebrow-line" />
          </div>
          <h2 className="section-title">
            Why Trek <em>With Us</em>
          </h2>
          <p className="section-subtitle">
            Every detail is crafted so you experience only wonder — never worry.
          </p>
        </div>

        <div className="why-grid">
          {[
            {
              icon: '🧭',
              title: 'Expert Local Guides',
              desc: 'Our certified guides carry 10+ years of high-altitude experience and irreplaceable local knowledge of every trail, village, and peak.',
            },
            {
              icon: '🛡️',
              title: 'Safety First',
              desc: 'First-aid certified teams, emergency evacuation plans, and satellite communication accompany every single expedition we run.',
            },
            {
              icon: '🌿',
              title: 'Sustainable Tourism',
              desc: 'We follow Leave No Trace principles and reinvest directly into local communities — trekking that honours the land and its people.',
            },
          ].map((f) => (
            <div key={f.title} className="why-card">
              <div className="why-icon">{f.icon}</div>
              <h3 className="why-title">{f.title}</h3>
              <p className="why-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
