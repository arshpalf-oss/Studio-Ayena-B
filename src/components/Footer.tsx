import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0f0e0c] text-[#fdfbf7]">
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        <div className="py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
          <div>
            <div className="text-[11px] tracking-[0.32em] text-[#c9a96e]">MAISON FONDÉE 1978</div>
            <div className="mt-2 text-[34px] leading-none" style={{ fontFamily: "'Cormorant Garamond', serif" }}>STUDIO <span className="italic font-light">AYENA</span></div>
            <p className="mt-4 text-sm leading-6 text-white/60 max-w-sm">
              Mirrors conceived as heirlooms. Each piece hand-finished in our Paris atelier for palaces, penthouses and private islands. Antique soul, modern clarity.
            </p>
            <div className="mt-6 flex gap-3">
              <span className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-xs">IG</span>
              <span className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-xs">PT</span>
              <span className="w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-xs">IN</span>
            </div>
          </div>

          <div>
            <h4 className="text-[11px] tracking-[0.2em] uppercase text-white/50">Collections</h4>
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              <li><Link href="/shop?collection=Versailles" className="hover:text-[#c9a96e]">Versailles Heritage</Link></li>
              <li><Link href="/shop?collection=Noir" className="hover:text-[#c9a96e]">Noir Atelier</Link></li>
              <li><Link href="/shop?collection=Celestial" className="hover:text-[#c9a96e]">Celestial Aesthetic</Link></li>
              <li><Link href="/shop?category=Grand" className="hover:text-[#c9a96e]">Grandeur — Floor Mirrors</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] tracking-[0.2em] uppercase text-white/50">Atelier & Service</h4>
            <ul className="mt-5 space-y-3 text-sm text-white/80">
              <li><Link href="/atelier" className="hover:text-[#c9a96e]">Bespoke Commission</Link></li>
              <li><a className="hover:text-[#c9a96e]">Sourcing Antique Glass</a></li>
              <li><a className="hover:text-[#c9a96e]">White-Glove Installation</a></li>
              <li><a className="hover:text-[#c9a96e]">Care & Restoration</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] tracking-[0.2em] uppercase text-white/50">Newsletter</h4>
            <p className="mt-5 text-sm text-white/60 leading-6">Private previews of new mirrors and atelier stories.</p>
            <div className="mt-4 flex border-b border-white/20">
              <input placeholder="Your email" className="flex-1 bg-transparent py-3 text-sm placeholder:text-white/40 focus:outline-none" />
              <button className="text-[11px] tracking-[0.2em] uppercase text-[#c9a96e]">Join</button>
            </div>
            <p className="mt-3 text-[11px] text-white/40">By joining, you agree to our lavish correspondence.</p>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 flex flex-col lg:flex-row justify-between gap-4 text-xs text-white/40 tracking-wide">
          <span>© {new Date().getFullYear()} Studio Ayena SAS. All mirrors made to order — 8 week lead.</span>
          <span className="flex gap-6"><span>Privacy</span><span>Terms</span><span>Imprint</span></span>
        </div>
      </div>
    </footer>
  );
}
