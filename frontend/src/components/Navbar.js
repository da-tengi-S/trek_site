// 'use client';
// import { useState } from 'react';
// import Link from 'next/link';
// import { useAuth } from '@/context/AuthContext';
// import { Bars3Icon, XMarkIcon, MountainSnowIcon } from '@heroicons/react/24/outline';

// export default function Navbar() {
//   const { user, logout } = useAuth();
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <nav className="bg-white shadow-md sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">

//           {/* Logo */}
//           <Link href="/" className="flex items-center gap-2">
//             <span className="text-2xl">🏔️</span>
//             <span className="text-xl font-bold text-emerald-700">
//               Himalaya Treks
//             </span>
//           </Link>

//           {/* Desktop Links */}
//           <div className="hidden md:flex items-center gap-8">
//                <Link href="/treks" className="text-gray-700 hover:text-emerald-600 font-medium transition">
//               Expiditions
//             </Link>
//             <Link href="/treks" className="text-gray-700 hover:text-emerald-600 font-medium transition">
//               Treks
//             </Link>
//             <Link href="/blog" className="text-gray-700 hover:text-emerald-600 font-medium transition">
//               Blog
//             </Link>
//             <Link href="/about" className="text-gray-700 hover:text-emerald-600 font-medium transition">
//               About
//             </Link>

//             {user ? (
//               <div className="flex items-center gap-4">
//                 {user.role === 'admin' && (
//                   <Link href="/admin" className="text-purple-600 font-semibold hover:text-purple-800">
//                     Admin
//                   </Link>
//                 )}
//                 <Link href="/dashboard" className="text-gray-700 hover:text-emerald-600 font-medium">
//                   My Bookings
//                 </Link>
//                 <button
//                   onClick={logout}
//                   className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition text-sm"
//                 >
//                   Logout
//                 </button>
//               </div>
//             ) : (
//               <div className="flex items-center gap-3">
//                 <Link href="/login" className="text-gray-700 hover:text-emerald-600 font-medium">
//                   Login
//                 </Link>
//                 <Link
//                   href="/register"
//                   className="bg-emerald-600 text-white px-5 py-2 rounded-lg hover:bg-emerald-700 transition font-medium"
//                 >
//                   Sign Up
//                 </Link>
//               </div>
//             )}
//           </div>

//           {/* Mobile Menu Toggle */}
//           <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)}>
//             {menuOpen
//               ? <XMarkIcon className="h-6 w-6" />
//               : <Bars3Icon className="h-6 w-6" />
//             }
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         {menuOpen && (
//           <div className="md:hidden pb-4 flex flex-col gap-3">
//             <Link href="/treks" className="text-gray-700 font-medium py-2">Treks</Link>
//             <Link href="/expeditions" className="text-gray-700 font-medium py-2">Expeditions</Link>
//             <Link href="/blog" className="text-gray-700 font-medium py-2">Blog</Link>
//             <Link href="/about" className="text-gray-700 font-medium py-2">About</Link>
//             {user ? (
//               <>
//                 <Link href="/dashboard" className="text-gray-700 font-medium py-2">My Bookings</Link>
//                 <button onClick={logout} className="text-red-500 font-medium py-2 text-left">Logout</button>
//               </>
//             ) : (
//               <>
//                 <Link href="/login" className="text-gray-700 font-medium py-2">Login</Link>
//                 <Link href="/register" className="text-emerald-600 font-semibold py-2">Sign Up</Link>
//               </>
//             )}
//           </div>
//         )}
//       </div>
//     </nav>
//   );
// }

// // 'use client';
// // import { useEffect, useRef, useState } from 'react';

// // const PARTICLES = Array.from({ length: 55 }, (_, i) => ({
// //   id: i,
// //   x: Math.random() * 100,
// //   y: Math.random() * 100,
// //   size: Math.random() * 2.5 + 0.5,
// //   speed: Math.random() * 18 + 10,
// //   delay: Math.random() * 8,
// //   opacity: Math.random() * 0.45 + 0.1,
// // }));

// // const STATS = [
// //   { value: '340+', label: 'Summit Routes' },
// //   { value: '18K', label: 'Explorers Guided' },
// //   { value: '8848m', label: 'Highest Peak' },
// //   { value: '32 Yrs', label: 'Of Expertise' },
// // ];

// // const DESTINATIONS = ['Everest Base Camp', 'Annapurna Circuit', 'Langtang Valley', 'Manaslu Trek'];

// // export default function HeroSection() {
// //   const [scrollY, setScrollY] = useState(0);
// //   const [loaded, setLoaded] = useState(false);
// //   const [activeDestIdx, setActiveDestIdx] = useState(0);
// //   const canvasRef = useRef(null);
// //   const heroRef = useRef(null);
// //   const animRef = useRef(null);

// //   useEffect(() => {
// //     const t = setTimeout(() => setLoaded(true), 80);
// //     return () => clearTimeout(t);
// //   }, []);

// //   useEffect(() => {
// //     const timer = setInterval(() => {
// //       setActiveDestIdx(i => (i + 1) % DESTINATIONS.length);
// //     }, 3000);
// //     return () => clearInterval(timer);
// //   }, []);

// //   useEffect(() => {
// //     const onScroll = () => setScrollY(window.scrollY);
// //     window.addEventListener('scroll', onScroll, { passive: true });
// //     return () => window.removeEventListener('scroll', onScroll);
// //   }, []);

// //   useEffect(() => {
// //     const canvas = canvasRef.current;
// //     if (!canvas) return;
// //     const ctx = canvas.getContext('2d');
// //     let w = canvas.offsetWidth, h = canvas.offsetHeight;
// //     canvas.width = w; canvas.height = h;

// //     const resize = () => {
// //       w = canvas.offsetWidth; h = canvas.offsetHeight;
// //       canvas.width = w; canvas.height = h;
// //     };
// //     window.addEventListener('resize', resize);

// //     const dots = Array.from({ length: 90 }, () => ({
// //       x: Math.random() * w, y: Math.random() * h,
// //       vx: (Math.random() - 0.5) * 0.18, vy: (Math.random() - 0.5) * 0.12,
// //       r: Math.random() * 1.2 + 0.3,
// //       alpha: Math.random() * 0.35 + 0.08,
// //     }));

// //     const draw = () => {
// //       ctx.clearRect(0, 0, w, h);
// //       dots.forEach(d => {
// //         d.x += d.vx; d.y += d.vy;
// //         if (d.x < 0) d.x = w; if (d.x > w) d.x = 0;
// //         if (d.y < 0) d.y = h; if (d.y > h) d.y = 0;
// //         ctx.beginPath();
// //         ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
// //         ctx.fillStyle = `rgba(255,255,255,${d.alpha})`;
// //         ctx.fill();
// //       });
// //       dots.forEach((a, i) => {
// //         dots.slice(i + 1).forEach(b => {
// //           const dist = Math.hypot(a.x - b.x, a.y - b.y);
// //           if (dist < 90) {
// //             ctx.beginPath();
// //             ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
// //             ctx.strokeStyle = `rgba(255,255,255,${0.06 * (1 - dist / 90)})`;
// //             ctx.lineWidth = 0.5;
// //             ctx.stroke();
// //           }
// //         });
// //       });
// //       animRef.current = requestAnimationFrame(draw);
// //     };
// //     draw();
// //     return () => {
// //       window.removeEventListener('resize', resize);
// //       cancelAnimationFrame(animRef.current);
// //     };
// //   }, []);

// //   const parallaxBg = scrollY * 0.42;
// //   const parallaxMid = scrollY * 0.22;
// //   const parallaxFg = scrollY * 0.08;

// //   return (
// //     <>
// //       <style>{`
// //         @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400&family=Jost:wght@300;400;500;600&display=swap');

// //         .ht-hero * { box-sizing: border-box; margin: 0; padding: 0; }

// //         .ht-hero {
// //           position: relative;
// //           width: 100%;
// //           min-height: 100svh;
// //           overflow: hidden;
// //           background: #030a0e;
// //           font-family: 'Jost', sans-serif;
// //         }

// //         /* ── Background layers ── */
// //         .ht-bg-layer {
// //           position: absolute; inset: -15% 0;
// //           will-change: transform;
// //           transition: transform 0.05s linear;
// //         }
// //         .ht-bg-img {
// //           width: 100%; height: 100%;
// //           object-fit: cover;
// //           object-position: center 40%;
// //         }
// //         .ht-bg-gradient {
// //           position: absolute; inset: 0;
// //           background:
// //             linear-gradient(to top, #030a0e 0%, transparent 45%),
// //             linear-gradient(to right, rgba(3,10,14,0.72) 0%, transparent 60%),
// //             linear-gradient(to bottom, rgba(3,10,14,0.35) 0%, transparent 25%);
// //         }
// //         .ht-bg-noise {
// //           position: absolute; inset: 0;
// //           background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E");
// //           opacity: 0.55;
// //           mix-blend-mode: overlay;
// //           pointer-events: none;
// //         }

// //         /* ── Silhouette mountain layer ── */
// //         .ht-mountain-silhouette {
// //           position: absolute;
// //           bottom: 0; left: 0; right: 0;
// //           height: 38%;
// //           pointer-events: none;
// //         }

// //         /* ── Canvas particles ── */
// //         .ht-canvas {
// //           position: absolute; inset: 0;
// //           width: 100%; height: 100%;
// //           pointer-events: none;
// //           z-index: 2;
// //         }

// //         /* ── Floating mist ── */
// //         .ht-mist {
// //           position: absolute;
// //           bottom: 18%; left: -10%;
// //           width: 120%; height: 220px;
// //           background: radial-gradient(ellipse 70% 60% at 50% 60%, rgba(180,210,230,0.07) 0%, transparent 70%);
// //           animation: mistDrift 18s ease-in-out infinite alternate;
// //           pointer-events: none;
// //           z-index: 3;
// //         }
// //         @keyframes mistDrift {
// //           from { transform: translateX(-3%) scaleX(1); opacity: 0.6; }
// //           to   { transform: translateX(3%) scaleX(1.05); opacity: 1; }
// //         }

// //         /* ── Decorative vertical line ── */
// //         .ht-vert-line {
// //           position: absolute;
// //           top: 0; left: 50%;
// //           width: 1px; height: 100%;
// //           background: linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.06) 35%, rgba(255,255,255,0.06) 65%, transparent 100%);
// //           pointer-events: none;
// //           z-index: 2;
// //         }

// //         /* ── Content wrapper ── */
// //         .ht-content {
// //           position: relative;
// //           z-index: 10;
// //           min-height: 100svh;
// //           display: flex;
// //           flex-direction: column;
// //           justify-content: center;
// //           padding: 100px clamp(1.5rem, 6vw, 100px) 60px;
// //           max-width: 1340px;
// //           margin: 0 auto;
// //         }

// //         /* ── Badge ── */
// //         .ht-badge {
// //           display: inline-flex; align-items: center; gap: 8px;
// //           background: rgba(255,255,255,0.06);
// //           border: 1px solid rgba(255,255,255,0.14);
// //           color: rgba(255,255,255,0.72);
// //           font-family: 'Jost', sans-serif;
// //           font-size: 11px;
// //           font-weight: 500;
// //           letter-spacing: 0.2em;
// //           text-transform: uppercase;
// //           padding: 7px 18px 7px 14px;
// //           border-radius: 100px;
// //           width: fit-content;
// //           margin-bottom: 28px;
// //           opacity: 0;
// //           transform: translateY(16px);
// //           transition: opacity 0.8s ease 0.1s, transform 0.8s ease 0.1s;
// //         }
// //         .ht-badge-dot {
// //           width: 6px; height: 6px; border-radius: 50%;
// //           background: #5ecfaa;
// //           box-shadow: 0 0 8px rgba(94,207,170,0.8);
// //           animation: pulse 2.4s ease-in-out infinite;
// //         }
// //         @keyframes pulse {
// //           0%,100% { opacity: 1; transform: scale(1); }
// //           50% { opacity: 0.5; transform: scale(0.7); }
// //         }

// //         /* ── Main headline ── */
// //         .ht-headline {
// //           font-family: 'Cormorant Garamond', serif;
// //           font-weight: 300;
// //           font-size: clamp(3.4rem, 8.5vw, 8.2rem);
// //           line-height: 0.95;
// //           color: #f0ede6;
// //           letter-spacing: -0.02em;
// //           margin-bottom: 0;
// //           max-width: 780px;
// //           opacity: 0;
// //           transform: translateY(28px);
// //           transition: opacity 1s ease 0.25s, transform 1s ease 0.25s;
// //         }
// //         .ht-headline em {
// //           font-style: italic;
// //           font-weight: 300;
// //           color: #b8e8d4;
// //           display: block;
// //         }
// //         .ht-headline strong {
// //           font-weight: 600;
// //           display: block;
// //           color: #ffffff;
// //         }

// //         /* ── Animated destination ticker ── */
// //         .ht-ticker-wrap {
// //           margin-top: 18px;
// //           margin-bottom: 0;
// //           font-family: 'Cormorant Garamond', serif;
// //           font-size: clamp(1.6rem, 3.5vw, 3.2rem);
// //           font-weight: 300;
// //           font-style: italic;
// //           color: rgba(255,255,255,0.38);
// //           display: flex;
// //           align-items: center;
// //           gap: 14px;
// //           height: clamp(2.2rem, 4vw, 4rem);
// //           overflow: hidden;
// //           opacity: 0;
// //           transform: translateY(20px);
// //           transition: opacity 0.9s ease 0.45s, transform 0.9s ease 0.45s;
// //         }
// //         .ht-ticker-prefix { white-space: nowrap; }
// //         .ht-ticker-items {
// //           position: relative;
// //           flex: 1;
// //           height: 100%;
// //           overflow: hidden;
// //         }
// //         .ht-ticker-item {
// //           position: absolute;
// //           top: 0; left: 0;
// //           white-space: nowrap;
// //           color: rgba(255,255,255,0.72);
// //           transition: transform 0.6s cubic-bezier(0.7,0,0.3,1), opacity 0.6s ease;
// //         }
// //         .ht-ticker-item.active { transform: translateY(0); opacity: 1; }
// //         .ht-ticker-item.prev { transform: translateY(-110%); opacity: 0; }
// //         .ht-ticker-item.next { transform: translateY(110%); opacity: 0; }

// //         /* ── Sub-copy ── */
// //         .ht-subcopy {
// //           font-family: 'Jost', sans-serif;
// //           font-size: clamp(0.9rem, 1.4vw, 1.05rem);
// //           font-weight: 300;
// //           color: rgba(255,255,255,0.5);
// //           line-height: 1.75;
// //           max-width: 420px;
// //           margin-top: 28px;
// //           opacity: 0;
// //           transform: translateY(18px);
// //           transition: opacity 0.9s ease 0.6s, transform 0.9s ease 0.6s;
// //         }

// //         /* ── CTA row ── */
// //         .ht-cta-row {
// //           display: flex;
// //           align-items: center;
// //           flex-wrap: wrap;
// //           gap: 16px;
// //           margin-top: 44px;
// //           opacity: 0;
// //           transform: translateY(18px);
// //           transition: opacity 0.9s ease 0.78s, transform 0.9s ease 0.78s;
// //         }
// //         .ht-btn-primary {
// //           display: inline-flex; align-items: center; gap: 10px;
// //           background: #5ecfaa;
// //           color: #051a12;
// //           font-family: 'Jost', sans-serif;
// //           font-size: 0.875rem;
// //           font-weight: 600;
// //           letter-spacing: 0.08em;
// //           text-transform: uppercase;
// //           text-decoration: none;
// //           padding: 16px 34px;
// //           border-radius: 0;
// //           border: none;
// //           cursor: pointer;
// //           transition: background 0.25s ease, transform 0.2s ease, box-shadow 0.25s ease;
// //           clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 10px 100%, 0 calc(100% - 10px));
// //         }
// //         .ht-btn-primary:hover {
// //           background: #7bdcbd;
// //           transform: translateY(-2px);
// //           box-shadow: 0 16px 40px rgba(94,207,170,0.28);
// //         }
// //         .ht-btn-primary svg { transition: transform 0.25s ease; }
// //         .ht-btn-primary:hover svg { transform: translateX(4px); }
// //         .ht-btn-ghost {
// //           display: inline-flex; align-items: center; gap: 10px;
// //           background: transparent;
// //           color: rgba(255,255,255,0.72);
// //           font-family: 'Jost', sans-serif;
// //           font-size: 0.875rem;
// //           font-weight: 400;
// //           letter-spacing: 0.06em;
// //           text-decoration: none;
// //           padding: 15px 24px;
// //           border: 1px solid rgba(255,255,255,0.18);
// //           cursor: pointer;
// //           transition: all 0.25s ease;
// //         }
// //         .ht-btn-ghost:hover {
// //           border-color: rgba(255,255,255,0.45);
// //           color: #fff;
// //           background: rgba(255,255,255,0.05);
// //         }

// //         /* ── Scroll indicator ── */
// //         .ht-scroll-ind {
// //           position: absolute;
// //           bottom: 36px;
// //           left: clamp(1.5rem, 6vw, 100px);
// //           display: flex;
// //           align-items: center;
// //           gap: 12px;
// //           opacity: 0;
// //           transition: opacity 1s ease 1.4s;
// //           z-index: 10;
// //           text-decoration: none;
// //         }
// //         .ht-scroll-track {
// //           width: 1px; height: 52px;
// //           background: rgba(255,255,255,0.15);
// //           position: relative;
// //           overflow: hidden;
// //         }
// //         .ht-scroll-thumb {
// //           position: absolute; top: 0; left: 0;
// //           width: 100%; height: 40%;
// //           background: #5ecfaa;
// //           animation: scrollDown 2s ease-in-out infinite;
// //         }
// //         @keyframes scrollDown {
// //           0%   { transform: translateY(-100%); }
// //           50%  { transform: translateY(150%); }
// //           100% { transform: translateY(350%); }
// //         }
// //         .ht-scroll-label {
// //           font-family: 'Jost', sans-serif;
// //           font-size: 10px;
// //           font-weight: 400;
// //           letter-spacing: 0.22em;
// //           text-transform: uppercase;
// //           color: rgba(255,255,255,0.35);
// //           writing-mode: vertical-rl;
// //           transform: rotate(180deg);
// //         }

// //         /* ── Stats bar ── */
// //         .ht-stats {
// //           position: absolute;
// //           right: clamp(1.5rem, 5vw, 80px);
// //           bottom: 0;
// //           z-index: 10;
// //           display: flex;
// //           flex-direction: column;
// //           gap: 0;
// //           opacity: 0;
// //           transform: translateX(16px);
// //           transition: opacity 1s ease 1s, transform 1s ease 1s;
// //         }
// //         .ht-stat {
// //           display: flex;
// //           flex-direction: column;
// //           align-items: flex-end;
// //           padding: 18px 24px;
// //           border-top: 1px solid rgba(255,255,255,0.08);
// //           min-width: 130px;
// //         }
// //         .ht-stat:last-child { border-bottom: 1px solid rgba(255,255,255,0.08); }
// //         .ht-stat-val {
// //           font-family: 'Cormorant Garamond', serif;
// //           font-size: 2rem;
// //           font-weight: 300;
// //           color: #ffffff;
// //           line-height: 1;
// //         }
// //         .ht-stat-label {
// //           font-family: 'Jost', sans-serif;
// //           font-size: 10px;
// //           font-weight: 400;
// //           letter-spacing: 0.18em;
// //           text-transform: uppercase;
// //           color: rgba(255,255,255,0.38);
// //           margin-top: 3px;
// //         }

// //         /* ── Award ribbon ── */
// //         .ht-award {
// //           position: absolute;
// //           top: 110px;
// //           right: clamp(1.5rem, 5vw, 80px);
// //           display: flex;
// //           align-items: center;
// //           gap: 11px;
// //           opacity: 0;
// //           transition: opacity 0.9s ease 1.1s;
// //           z-index: 10;
// //         }
// //         .ht-award-icon {
// //           width: 44px; height: 44px;
// //           border-radius: 50%;
// //           border: 1px solid rgba(255,255,255,0.14);
// //           background: rgba(255,255,255,0.04);
// //           display: flex; align-items: center; justify-content: center;
// //           font-size: 20px;
// //         }
// //         .ht-award-text {
// //           font-family: 'Jost', sans-serif;
// //           font-size: 10px;
// //           font-weight: 400;
// //           letter-spacing: 0.12em;
// //           text-transform: uppercase;
// //           color: rgba(255,255,255,0.4);
// //           line-height: 1.6;
// //         }
// //         .ht-award-text strong {
// //           display: block;
// //           color: rgba(255,255,255,0.72);
// //           font-weight: 500;
// //         }

// //         /* ── Loaded state animations ── */
// //         .ht-hero.loaded .ht-badge,
// //         .ht-hero.loaded .ht-headline,
// //         .ht-hero.loaded .ht-ticker-wrap,
// //         .ht-hero.loaded .ht-subcopy,
// //         .ht-hero.loaded .ht-cta-row,
// //         .ht-hero.loaded .ht-stats,
// //         .ht-hero.loaded .ht-award,
// //         .ht-hero.loaded .ht-scroll-ind {
// //           opacity: 1;
// //           transform: none;
// //         }

// //         /* ── Thin horizontal rule line ── */
// //         .ht-rule {
// //           width: 48px; height: 1px;
// //           background: rgba(94,207,170,0.6);
// //           margin-bottom: 22px;
// //           opacity: 0;
// //           transition: opacity 0.8s ease 0.05s, width 0.9s ease 0.05s;
// //         }
// //         .ht-hero.loaded .ht-rule { opacity: 1; width: 48px; }

// //         /* ── Responsive ── */
// //         @media (max-width: 768px) {
// //           .ht-stats { display: none; }
// //           .ht-award { top: 80px; }
// //           .ht-content { padding-top: 88px; }
// //         }
// //       `}</style>

// //       <section ref={heroRef} className={`ht-hero${loaded ? ' loaded' : ''}`} aria-label="Hero — Himalaya Treks">

// //         {/* Parallax background */}
// //         <div className="ht-bg-layer" style={{ transform: `translateY(${parallaxBg}px)` }}>
// //           <img
// //             className="ht-bg-img"
// //             src="https://images.unsplash.com/photo-1542359649-31e03cd4d909?w=2000&q=80&auto=format&fit=crop"
// //             alt="Himalayan peaks at golden hour"
// //             loading="eager"
// //             fetchPriority="high"
// //           />
// //           <div className="ht-bg-gradient" />
// //           <div className="ht-bg-noise" />
// //         </div>

// //         {/* Mountain silhouette SVG */}
// //         <div className="ht-mountain-silhouette" style={{ transform: `translateY(${parallaxMid * 0.5}px)` }}>
// //           <svg viewBox="0 0 1440 280" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" style={{ width: '100%', height: '100%' }}>
// //             <path d="M0,280 L0,180 L80,140 L160,160 L240,100 L320,130 L400,60 L480,90 L560,30 L620,50 L680,0 L740,40 L800,20 L860,55 L920,80 L1000,50 L1080,90 L1160,120 L1240,95 L1320,140 L1380,160 L1440,150 L1440,280 Z"
// //               fill="rgba(3,10,14,0.72)" />
// //             <path d="M0,280 L0,220 L100,200 L200,210 L300,180 L400,185 L500,160 L580,170 L660,140 L720,155 L800,135 L860,148 L940,160 L1040,145 L1140,170 L1240,155 L1340,190 L1440,185 L1440,280 Z"
// //               fill="rgba(3,10,14,0.9)" />
// //             <path d="M0,280 L0,250 L200,240 L400,248 L600,232 L800,238 L1000,228 L1200,242 L1440,235 L1440,280 Z"
// //               fill="#030a0e" />
// //           </svg>
// //         </div>

// //         {/* Canvas constellations */}
// //         <canvas ref={canvasRef} className="ht-canvas" aria-hidden="true" />

// //         {/* Mist layer */}
// //         <div className="ht-mist" aria-hidden="true" style={{ transform: `translateY(${parallaxFg}px)` }} />

// //         {/* Decorative vertical center line */}
// //         <div className="ht-vert-line" aria-hidden="true" />

// //         {/* Award badge top-right */}
// //         <div className="ht-award" aria-label="Award recognition">
// //           <div className="ht-award-icon" aria-hidden="true">🏆</div>
// //           <div className="ht-award-text">
// //             <strong>Best Adventure Operator</strong>
// //             Nepal Tourism Board · 2024
// //           </div>
// //         </div>

// //         {/* Main content */}
// //         <div className="ht-content">
// //           <div className="ht-rule" aria-hidden="true" />

// //           <div className="ht-badge" role="note">
// //             <span className="ht-badge-dot" aria-hidden="true" />
// //             Est. 1992 · Kathmandu, Nepal
// //           </div>

// //           <h1 className="ht-headline">
// //             <em>Above the</em>
// //             <strong>World.</strong>
// //           </h1>

// //           <div className="ht-ticker-wrap" aria-live="polite" aria-label={`Featured trek: ${DESTINATIONS[activeDestIdx]}`}>
// //             <span className="ht-ticker-prefix">— Now exploring</span>
// //             <div className="ht-ticker-items">
// //               {DESTINATIONS.map((d, i) => (
// //                 <span
// //                   key={d}
// //                   className={`ht-ticker-item ${i === activeDestIdx ? 'active' : i === (activeDestIdx - 1 + DESTINATIONS.length) % DESTINATIONS.length ? 'prev' : 'next'}`}
// //                 >
// //                   {d}
// //                 </span>
// //               ))}
// //             </div>
// //           </div>

// //           <p className="ht-subcopy">
// //             Handcrafted expeditions through the planet's most sacred mountains.
// //             Guided by Nepal's finest, designed for those who seek the extraordinary.
// //           </p>

// //           <div className="ht-cta-row">
// //             <a href="/treks" className="ht-btn-primary">
// //               Explore Treks
// //               <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
// //                 <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
// //               </svg>
// //             </a>
// //             <a href="/about" className="ht-btn-ghost">
// //               <svg width="15" height="15" viewBox="0 0 15 15" fill="none" aria-hidden="true">
// //                 <circle cx="7.5" cy="7.5" r="6.5" stroke="currentColor" strokeWidth="1"/>
// //                 <path d="M6 7.5l3-3 3 3" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
// //               </svg>
// //               Watch Film
// //             </a>
// //           </div>
// //         </div>

// //         {/* Scroll indicator */}
// //         <a href="#treks" className="ht-scroll-ind" aria-label="Scroll down">
// //           <div className="ht-scroll-track" aria-hidden="true">
// //             <div className="ht-scroll-thumb" />
// //           </div>
// //           <span className="ht-scroll-label">Discover</span>
// //         </a>

// //         {/* Stats sidebar */}
// //         <aside className="ht-stats" aria-label="Key statistics">
// //           {STATS.map(s => (
// //             <div key={s.label} className="ht-stat">
// //               <span className="ht-stat-val">{s.value}</span>
// //               <span className="ht-stat-label">{s.label}</span>
// //             </div>
// //           ))}
// //         </aside>

// //       </section>
// //     </>
// //   );
// // }

'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,600;1,300&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap');

        :root {
          --gold: #C9A96E;
          --gold-light: #E8D5B0;
          --slate: #0D1117;
          --white: #FAFAF8;
          --white-60: rgba(250,250,248,0.6);
          --font-display: 'Cormorant Garamond', Georgia, serif;
          --font-body: 'DM Sans', system-ui, sans-serif;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: var(--font-body); }

        .ht-navbar {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          padding: 0 3rem;
          height: 80px;
          display: flex; align-items: center; justify-content: space-between;
          transition: all 0.5s cubic-bezier(0.16,1,0.3,1);
        }
        .ht-navbar.scrolled {
          background: rgba(13,17,23,0.88);
          backdrop-filter: blur(20px) saturate(180%);
          border-bottom: 0.5px solid rgba(201,169,110,0.2);
          height: 68px;
        }

        .ht-logo {
          display: flex; align-items: center; gap: 12px;
          text-decoration: none;
        }
        .ht-logo-mark { width: 40px; height: 40px; flex-shrink: 0; }
        .ht-logo-name {
          font-family: var(--font-display);
          font-size: 1.25rem; font-weight: 600;
          color: var(--white); letter-spacing: 0.04em; line-height: 1;
          display: block;
        }
        .ht-logo-sub {
          font-size: 0.6rem; font-weight: 400;
          color: var(--gold); letter-spacing: 0.25em;
          text-transform: uppercase; display: block;
          margin-top: 2px;
        }

        .ht-nav-links {
          display: flex; align-items: center; gap: 2.5rem; list-style: none;
        }
        .ht-nav-links a {
          font-size: 0.75rem; font-weight: 400;
          color: var(--white-60); text-decoration: none;
          letter-spacing: 0.12em; text-transform: uppercase;
          position: relative; transition: color 0.3s;
        }
        .ht-nav-links a::after {
          content: '';
          position: absolute; bottom: -4px; left: 0; right: 0;
          height: 1px; background: var(--gold);
          transform: scaleX(0); transform-origin: left;
          transition: transform 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .ht-nav-links a:hover { color: var(--white); }
        .ht-nav-links a:hover::after { transform: scaleX(1); }

        .ht-nav-actions { display: flex; align-items: center; gap: 1rem; }

        .ht-btn-ghost {
          font-size: 0.75rem; font-weight: 400;
          color: var(--white-60); text-decoration: none;
          letter-spacing: 0.1em; text-transform: uppercase;
          padding: 0.5rem 1rem; transition: color 0.3s;
          background: none; border: none; cursor: pointer;
        }
        .ht-btn-ghost:hover { color: var(--white); }

        .ht-btn-primary {
          font-size: 0.7rem; font-weight: 500;
          color: var(--slate); text-decoration: none;
          letter-spacing: 0.12em; text-transform: uppercase;
          padding: 0.75rem 1.75rem;
          background: var(--gold);
          border: 1px solid var(--gold);
          transition: all 0.35s cubic-bezier(0.16,1,0.3,1);
          position: relative; overflow: hidden; display: inline-block;
          cursor: pointer;
        }
        .ht-btn-primary::before {
          content: '';
          position: absolute; inset: 0;
          background: var(--white);
          transform: translateX(-101%);
          transition: transform 0.4s cubic-bezier(0.16,1,0.3,1);
        }
        .ht-btn-primary:hover::before { transform: translateX(0); }
        .ht-btn-primary span { position: relative; z-index: 1; color: var(--slate); }

        .ht-mobile-btn {
          display: none; background: none; border: none; cursor: pointer;
          color: var(--white); padding: 0.5rem;
        }

        .ht-mobile-menu {
          display: none; flex-direction: column;
          position: absolute; top: 100%; left: 0; right: 0;
          background: rgba(13,17,23,0.97);
          backdrop-filter: blur(20px);
          border-bottom: 0.5px solid rgba(201,169,110,0.2);
          padding: 1.5rem 2rem 2rem;
          gap: 0;
        }
        .ht-mobile-menu.open { display: flex; }
        .ht-mobile-menu a, .ht-mobile-menu button {
          font-size: 0.8rem; letter-spacing: 0.15em;
          text-transform: uppercase; color: var(--white-60);
          text-decoration: none; padding: 1rem 0;
          border-bottom: 0.5px solid rgba(201,169,110,0.1);
          transition: color 0.3s; background: none; border-left: none;
          border-right: none; border-top: none; cursor: pointer;
          text-align: left;
        }
        .ht-mobile-menu a:hover, .ht-mobile-menu button:hover { color: var(--gold); }
        .ht-mobile-menu .ht-mobile-cta {
          margin-top: 1.5rem;
          background: var(--gold); color: var(--slate);
          border: none; padding: 1rem 1.5rem;
          font-size: 0.75rem; letter-spacing: 0.15em;
          font-weight: 500; text-align: center;
        }
        .ht-mobile-menu .ht-mobile-cta:hover { color: var(--slate); }

        @media (max-width: 768px) {
          .ht-navbar { padding: 0 1.5rem; position: relative; }
          .ht-nav-links, .ht-nav-actions { display: none; }
          .ht-mobile-btn { display: flex; align-items: center; justify-content: center; }
        }
      `}</style>

      <nav className={`ht-navbar${scrolled ? ' scrolled' : ''}`}>
        {/* Logo */}
        <Link href="/" className="ht-logo">
          <svg className="ht-logo-mark" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <polygon points="20,4 36,34 4,34" fill="none" stroke="#C9A96E" strokeWidth="1.5"/>
            <polygon points="20,10 30,30 10,30" fill="rgba(201,169,110,0.12)"/>
            <line x1="20" y1="4" x2="20" y2="34" stroke="rgba(201,169,110,0.3)" strokeWidth="0.5" strokeDasharray="2,2"/>
            <polygon points="13,34 20,18 27,34" fill="rgba(201,169,110,0.2)"/>
          </svg>
          <div>
            <span className="ht-logo-name">Himalaya Treks</span>
            <span className="ht-logo-sub">Est. 2009 · Nepal</span>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="ht-nav-links">
          <li><Link href="/treks">Expeditions</Link></li>
          <li><Link href="/treks">Treks</Link></li>
          <li><Link href="/blog">Blog</Link></li>
          <li><Link href="/about">About</Link></li>
        </ul>

        {/* Desktop Actions */}
        <div className="ht-nav-actions">
          {user ? (
            <>
              {user.role === 'admin' && (
                <Link href="/admin" className="ht-btn-ghost" style={{ color: 'var(--gold)' }}>Admin</Link>
              )}
              <Link href="/dashboard" className="ht-btn-ghost">My Bookings</Link>
              <button onClick={logout} className="ht-btn-primary"><span>Logout</span></button>
            </>
          ) : (
            <>
              <Link href="/login" className="ht-btn-ghost">Login</Link>
              <Link href="/register" className="ht-btn-primary"><span>Book a Trek</span></Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button className="ht-mobile-btn" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          {menuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M18 6L6 18M6 6l12 12"/>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M4 6h16M4 12h16M4 18h10"/>
            </svg>
          )}
        </button>

        {/* Mobile Menu */}
        <div className={`ht-mobile-menu${menuOpen ? ' open' : ''}`}>
          <Link href="/treks" onClick={() => setMenuOpen(false)}>Expeditions</Link>
          <Link href="/treks" onClick={() => setMenuOpen(false)}>Treks</Link>
          <Link href="/blog" onClick={() => setMenuOpen(false)}>Blog</Link>
          <Link href="/about" onClick={() => setMenuOpen(false)}>About</Link>
          {user ? (
            <>
              <Link href="/dashboard" onClick={() => setMenuOpen(false)}>My Bookings</Link>
              <button onClick={() => { logout(); setMenuOpen(false); }}>Logout</button>
            </>
          ) : (
            <>
              <Link href="/login" onClick={() => setMenuOpen(false)}>Login</Link>
              <Link href="/register" className="ht-mobile-cta" onClick={() => setMenuOpen(false)}>Book a Trek</Link>
            </>
          )}
        </div>
      </nav>
    </>
  );
}