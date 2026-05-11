// import Link from 'next/link';
// import Image from 'next/image';

// export default function TrekCard({ trek }) {
//   const displayPrice = trek.discount_price || trek.price;
//   const hasDiscount = trek.discount_price && trek.discount_price < trek.price;

//   const difficultyColors = {
//     easy: 'bg-green-100 text-green-800',
//     moderate: 'bg-yellow-100 text-yellow-800',
//     challenging: 'bg-orange-100 text-orange-800',
//     extreme: 'bg-red-100 text-red-800'
//   };

//   return (
//     <Link href={`/treks/${trek.slug}`}>
//       <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">

//         {/* Image */}
//         <div className="relative h-52 bg-gray-200 overflow-hidden">
//           {trek.cover_image ? (
//             <Image
//               src={trek.cover_image}
//               alt={trek.title}
//               fill
//               className="object-cover group-hover:scale-105 transition-transform duration-500"
//             />
//           ) : (
//             <div className="w-full h-full flex items-center justify-center text-6xl bg-gradient-to-br from-emerald-400 to-teal-600">
//               🏔️
//             </div>
//           )}
//           {trek.is_featured && (
//             <span className="absolute top-3 left-3 bg-emerald-600 text-white text-xs font-bold px-3 py-1 rounded-full">
//               FEATURED
//             </span>
//           )}
//         </div>

//         {/* Content */}
//         <div className="p-5">
//           <div className="flex items-center justify-between mb-2">
//             <span className={`text-xs font-semibold px-2 py-1 rounded-full capitalize ${difficultyColors[trek.difficulty]}`}>
//               {trek.difficulty}
//             </span>
//             {trek.avg_rating && (
//               <span className="text-sm text-yellow-500 font-semibold">
//                 ⭐ {trek.avg_rating} ({trek.review_count})
//               </span>
//             )}
//           </div>

//           <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-emerald-700 transition">
//             {trek.title}
//           </h3>

//           <p className="text-sm text-gray-500 mb-4">
//             📍 {trek.region} &nbsp;·&nbsp; 🗓️ {trek.duration_days} days
//             {trek.max_altitude && <>&nbsp;·&nbsp; ⛰️ {trek.max_altitude}m</>}
//           </p>

//           <div className="flex items-center justify-between">
//             <div>
//               {hasDiscount && (
//                 <span className="text-sm text-gray-400 line-through mr-2">
//                   ${trek.price}
//                 </span>
//               )}
//               <span className="text-2xl font-bold text-emerald-700">
//                 ${displayPrice}
//               </span>
//               <span className="text-gray-500 text-sm"> /person</span>
//             </div>
//             <span className="bg-emerald-50 text-emerald-700 text-sm font-semibold px-4 py-2 rounded-lg group-hover:bg-emerald-600 group-hover:text-white transition">
//               View Trek →
//             </span>
//           </div>
//         </div>
//       </div>
//     </Link>
//   );
// }


import Link from 'next/link';
import Image from 'next/image';

const DIFF_STYLES = {
  easy:        { color: 'rgba(100,210,145,0.85)', border: 'rgba(100,210,145,0.22)', bg: 'rgba(100,210,145,0.07)' },
  moderate:    { color: 'rgba(201,169,110,0.88)', border: 'rgba(201,169,110,0.22)', bg: 'rgba(201,169,110,0.07)' },
  challenging: { color: 'rgba(225,135,80,0.88)',  border: 'rgba(225,135,80,0.22)',  bg: 'rgba(225,135,80,0.07)'  },
  extreme:     { color: 'rgba(220,80,80,0.88)',   border: 'rgba(220,80,80,0.22)',   bg: 'rgba(220,80,80,0.07)'   },
};

export default function TrekCard({ trek, index }) {
  const displayPrice = trek.discount_price || trek.price;
  const hasDiscount  = trek.discount_price && trek.discount_price < trek.price;
  const diff         = DIFF_STYLES[trek.difficulty] || DIFF_STYLES.moderate;
  const cardNum      = index != null ? String(index + 1).padStart(2, '0') : null;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300;1,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

        .tc-card {
          position: relative;
          overflow: hidden;
          background: #0b1320;
          border-right: 0.5px solid rgba(201,169,110,0.1);
          cursor: pointer;
          display: flex;
          flex-direction: column;
          text-decoration: none;
          -webkit-font-smoothing: antialiased;
        }
        .tc-card:last-child { border-right: none; }

        /* IMAGE */
        .tc-img-wrap {
          position: relative;
          height: 220px;
          overflow: hidden;
          flex-shrink: 0;
          background: #091525;
        }
        .tc-img-inner {
          position: absolute; inset: 0;
          transition: transform 0.65s cubic-bezier(0.16,1,0.3,1);
        }
        .tc-card:hover .tc-img-inner { transform: scale(1.07); }

        .tc-img-overlay {
          position: absolute; inset: 0; z-index: 1;
          background: linear-gradient(
            to top,
            rgba(11,19,32,1) 0%,
            rgba(11,19,32,0.5) 45%,
            rgba(11,19,32,0.05) 100%
          );
        }

        .tc-img-placeholder {
          width: 100%; height: 100%;
          background: linear-gradient(135deg, #0d2040 0%, #0c2818 50%, #101828 100%);
          display: flex; align-items: center; justify-content: center;
        }

        .tc-badges {
          position: absolute; top: 0; left: 0; right: 0;
          z-index: 2; padding: 14px 16px;
          display: flex; justify-content: space-between; align-items: flex-start;
        }

        .tc-badge-featured {
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 8.5px; letter-spacing: 0.18em; text-transform: uppercase;
          padding: 4px 9px;
          border: 0.5px solid rgba(201,169,110,0.5);
          background: rgba(201,169,110,0.1);
          color: #C9A96E;
        }

        .tc-badge-diff {
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 8.5px; letter-spacing: 0.14em; text-transform: uppercase;
          padding: 4px 9px;
          border: 0.5px solid currentColor;
          capitalize: true;
        }

        .tc-num {
          position: absolute; bottom: 14px; right: 16px; z-index: 2;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 11px; font-weight: 300;
          color: rgba(201,169,110,0.32); letter-spacing: 0.15em;
        }

        /* BODY */
        .tc-body {
          padding: 18px 20px 20px;
          display: flex; flex-direction: column; flex: 1;
          font-family: 'DM Sans', system-ui, sans-serif;
        }

        .tc-region {
          font-size: 9px; letter-spacing: 0.2em; text-transform: uppercase;
          color: rgba(201,169,110,0.5);
          display: flex; align-items: center; gap: 6px;
          margin-bottom: 7px;
        }
        .tc-region::before {
          content: '';
          display: inline-block; width: 14px; height: 0.5px;
          background: rgba(201,169,110,0.4); flex-shrink: 0;
        }

        .tc-title {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 1.45rem; font-weight: 300;
          color: #f0e8d8; line-height: 1.12; margin: 0 0 12px;
          letter-spacing: 0.01em;
          transition: color 0.3s;
        }
        .tc-card:hover .tc-title { color: #C9A96E; }

        .tc-rating {
          display: flex; align-items: center; gap: 5px;
          font-size: 11px; color: rgba(200,190,175,0.4);
          margin-bottom: 14px;
        }
        .tc-rating-val {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 13px; color: #C9A96E;
        }
        .tc-rating-stars { color: rgba(201,169,110,0.6); letter-spacing: -1px; }
        .tc-rating-count { color: rgba(200,190,175,0.28); }

        /* Stats strip */
        .tc-stats {
          display: flex; gap: 0; margin-bottom: 16px;
          border: 0.5px solid rgba(201,169,110,0.1);
        }
        .tc-stat {
          flex: 1; padding: 9px 0; text-align: center;
          border-right: 0.5px solid rgba(201,169,110,0.08);
        }
        .tc-stat:last-child { border-right: none; }
        .tc-stat-v {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 14px; color: #C9A96E; line-height: 1; margin-bottom: 2px;
        }
        .tc-stat-k {
          font-size: 8px; letter-spacing: 0.12em; text-transform: uppercase;
          color: rgba(200,190,175,0.28);
        }

        .tc-spacer { flex: 1; }

        /* Hover divider */
        .tc-divider {
          height: 0.5px;
          background: linear-gradient(90deg, rgba(201,169,110,0.3), transparent);
          margin-bottom: 14px;
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .tc-card:hover .tc-divider { transform: scaleX(1); }

        /* Footer */
        .tc-footer {
          display: flex; align-items: flex-end; justify-content: space-between;
        }

        .tc-price-wrap { display: flex; flex-direction: column; gap: 2px; }

        .tc-price-orig {
          font-size: 11px; color: rgba(200,190,175,0.28);
          text-decoration: line-through; line-height: 1;
          font-family: 'DM Sans', system-ui, sans-serif;
        }

        .tc-price {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-size: 1.65rem; font-weight: 300;
          color: #C9A96E; line-height: 1;
        }

        .tc-price-sub {
          font-size: 10px; color: rgba(201,169,110,0.4);
          margin-left: 2px;
          font-family: 'DM Sans', system-ui, sans-serif;
        }

        .tc-cta {
          display: flex; align-items: center; gap: 5px;
          font-size: 9.5px; letter-spacing: 0.14em; text-transform: uppercase;
          color: rgba(250,250,248,0.45);
          border-bottom: 0.5px solid rgba(250,250,248,0.15);
          padding-bottom: 1px;
          transition: color 0.25s, border-color 0.25s;
          font-family: 'DM Sans', system-ui, sans-serif;
        }
        .tc-card:hover .tc-cta {
          color: #C9A96E;
          border-color: rgba(201,169,110,0.5);
        }

        .tc-cta-arrow {
          display: inline-block;
          transition: transform 0.25s;
        }
        .tc-card:hover .tc-cta-arrow { transform: translateX(3px); }
      `}</style>

      <Link href={`/treks/${trek.slug}`} className="tc-card">

        {/* IMAGE */}
        <div className="tc-img-wrap">
          <div className="tc-img-inner">
            {trek.cover_image ? (
              <Image
                src={trek.cover_image}
                alt={trek.title}
                fill
                style={{ objectFit: 'cover' }}
              />
            ) : (
              <div className="tc-img-placeholder">
                <svg viewBox="0 0 280 220" xmlns="http://www.w3.org/2000/svg" style={{ width:'100%', height:'100%' }}>
                  <polygon points="0,220 0,115 50,60 95,100 140,30 190,85 245,55 280,72 280,220" fill="rgba(255,255,255,0.05)" />
                  <polygon points="0,220 0,148 65,108 120,132 158,88 210,118 265,95 280,108 280,220" fill="rgba(255,255,255,0.04)" />
                  <polygon points="140,30 126,58 140,51 154,58" fill="rgba(250,250,248,0.25)" />
                  <polyline points="0,148 65,108 120,132 158,88 210,118 265,95 280,108" fill="none" stroke="rgba(201,169,110,0.1)" strokeWidth="0.8" />
                </svg>
              </div>
            )}
          </div>
          <div className="tc-img-overlay" />

          {/* Badges */}
          <div className="tc-badges">
            {trek.is_featured ? (
              <span className="tc-badge-featured">Featured</span>
            ) : (
              <span />
            )}
            <span
              className="tc-badge-diff"
              style={{ color: diff.color, borderColor: diff.border, background: diff.bg }}
            >
              {trek.difficulty}
            </span>
          </div>

          {cardNum && <span className="tc-num">{cardNum}</span>}
        </div>

        {/* BODY */}
        <div className="tc-body">
          <div className="tc-region">{trek.region}</div>

          <h3 className="tc-title">{trek.title}</h3>

          {trek.avg_rating && (
            <div className="tc-rating">
              <span className="tc-rating-val">{trek.avg_rating}</span>
              <span className="tc-rating-stars">★★★★★</span>
              {trek.review_count && (
                <span className="tc-rating-count">({trek.review_count})</span>
              )}
            </div>
          )}

          <div className="tc-stats">
            {trek.max_altitude && (
              <div className="tc-stat">
                <div className="tc-stat-v">{trek.max_altitude}m</div>
                <div className="tc-stat-k">Altitude</div>
              </div>
            )}
            <div className="tc-stat">
              <div className="tc-stat-v">{trek.duration_days}d</div>
              <div className="tc-stat-k">Duration</div>
            </div>
            <div className="tc-stat">
              <div className="tc-stat-v">Small</div>
              <div className="tc-stat-k">Group</div>
            </div>
          </div>

          <div className="tc-spacer" />
          <div className="tc-divider" />

          <div className="tc-footer">
            <div className="tc-price-wrap">
              {hasDiscount && (
                <span className="tc-price-orig">${trek.price}</span>
              )}
              {!hasDiscount && <span style={{ visibility:'hidden', fontSize:'11px', lineHeight:1 }}>—</span>}
              <div>
                <span className="tc-price">${displayPrice}</span>
                <span className="tc-price-sub">/person</span>
              </div>
            </div>
            <span className="tc-cta">
              View Trek <span className="tc-cta-arrow">→</span>
            </span>
          </div>
        </div>

      </Link>
    </>
  );
}