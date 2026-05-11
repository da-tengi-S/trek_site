import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10">

        <div>
          <h3 className="text-white text-xl font-bold mb-4">🏔️ Himalaya Treks</h3>
          <p className="text-sm leading-relaxed">
            Your trusted partner for world-class trekking adventures in Nepal.
            Safe, sustainable, and unforgettable.
          </p>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Popular Treks</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/treks/everest-base-camp" className="hover:text-emerald-400 transition">Everest Base Camp</Link></li>
            <li><Link href="/treks/annapurna-circuit" className="hover:text-emerald-400 transition">Annapurna Circuit</Link></li>
            <li><Link href="/treks/langtang-valley" className="hover:text-emerald-400 transition">Langtang Valley</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-emerald-400 transition">About Us</Link></li>
            <li><Link href="/blog" className="hover:text-emerald-400 transition">Blog</Link></li>
            <li><Link href="/contact" className="hover:text-emerald-400 transition">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li>📍 Thamel, Kathmandu, Nepal</li>
            <li>📞 +977-9800000000</li>
            <li>✉️ info@himalayatreks.com</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-10 pt-6 border-t border-gray-800 text-sm text-center text-gray-500">
        © {new Date().getFullYear()} Himalaya Treks. All rights reserved.
      </div>
    </footer>
  );
}