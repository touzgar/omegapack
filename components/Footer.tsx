import Link from "next/link";

export default function Footer() {
  return (
    <footer className="relative border-t overflow-hidden text-white" style={{ borderColor: '#2563EB40', background: 'linear-gradient(135deg, #1a1a1a, #1a2a3a, #1a1a1a)' }}>
      {/* Animated Background Orbs - Hidden on mobile for performance */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden hidden sm:block">
        <div className="absolute -top-40 -left-40 h-64 sm:h-96 w-64 sm:w-96 animate-pulse rounded-full blur-2xl sm:blur-3xl" style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.15), transparent)', animationDuration: '8s' }}></div>
        <div className="absolute -bottom-40 -right-40 h-64 sm:h-96 w-64 sm:w-96 animate-pulse rounded-full blur-2xl sm:blur-3xl" style={{ background: 'radial-gradient(circle, rgba(29,78,216,0.15), transparent)', animationDuration: '10s', animationDelay: '2s' }}></div>
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-10 sm:py-12 md:py-16">
        <div className="grid gap-8 sm:gap-10 md:gap-12 grid-cols-2 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="col-span-2 md:col-span-1">
            <div className="mb-4 sm:mb-6 flex items-center gap-2 sm:gap-3">
              <div className="relative flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl shadow-lg animate-glow-pulse" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
                <div className="absolute inset-0 rounded-xl sm:rounded-2xl blur-md opacity-50" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}></div>
                <span className="relative text-xl sm:text-2xl font-bold">Ω</span>
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black">Omegapack</h3>
                <p className="text-[10px] sm:text-xs" style={{ color: '#2563EB' }}>Emballage Premium</p>
              </div>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-neutral-300">
              Des bouteilles en verre d&apos;exception pour sublimer vos produits.
            </p>
            <div className="mt-4 sm:mt-6 flex gap-2 sm:gap-3">
              {[1, 2, 3, 4].map((i) => (
                <a key={i} href="#" className="group relative flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full transition-all hover:scale-110" style={{ background: 'rgba(255,255,255,0.1)' }}>
                  <div className="absolute inset-0 rounded-full opacity-0 blur-md transition-opacity group-hover:opacity-100" style={{ background: '#2563EB60' }}></div>
                  <svg className="relative h-4 w-4 sm:h-5 sm:w-5 transition-colors" fill="currentColor" viewBox="0 0 24 24" style={{ color: 'white' }}>
                    {i === 1 && <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>}
                    {i === 2 && <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>}
                    {i === 3 && <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>}
                    {i === 4 && <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-4 sm:mb-6 text-xs sm:text-sm font-black uppercase tracking-wider" style={{ color: '#2563EB' }}>Navigation</h4>
            <ul className="space-y-2 sm:space-y-3">
              {[
                { href: "/", label: "Accueil" },
                { href: "/#a-propos", label: "À Propos" },
                { href: "/products", label: "Nos Produits" },
                { href: "/#faq", label: "FAQ" },
                { href: "/#contact", label: "Contact" },
              ].map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="group relative inline-block text-xs sm:text-sm text-neutral-300 transition-colors">
                    <span className="relative z-10">{link.label}</span>
                    <span className="absolute bottom-0 left-0 h-0.5 w-0 transition-all group-hover:w-full" style={{ background: '#2563EB' }}></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="mb-4 sm:mb-6 text-xs sm:text-sm font-black uppercase tracking-wider" style={{ color: '#2563EB' }}>Services</h4>
            <ul className="space-y-2 sm:space-y-3">
              {[
                { href: "/products", label: "Catalogue" },
                { href: "/#contact", label: "Personnalisation" },
                { href: "/#contact", label: "Devis Gratuit" },
                { href: "/#a-propos", label: "Durabilité" },
              ].map((link, index) => (
                <li key={`service-${index}`}>
                  <Link href={link.href} className="group relative inline-block text-xs sm:text-sm text-neutral-300 transition-colors">
                    <span className="relative z-10">{link.label}</span>
                    <span className="absolute bottom-0 left-0 h-0.5 w-0 transition-all group-hover:w-full" style={{ background: '#2563EB' }}></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info - Responsive */}
          <div className="col-span-2 sm:col-span-1">
            <h4 className="mb-4 sm:mb-6 text-xs sm:text-sm font-black uppercase tracking-wider" style={{ color: '#2563EB' }}>Contact</h4>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-2 sm:gap-3">
                <svg className="mt-0.5 h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#2563EB' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="text-xs sm:text-sm text-neutral-300">123 Rue de l&apos;Emballage<br />75001 Paris, France</span>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <svg className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#2563EB' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:contact@omegapack.fr" className="text-xs sm:text-sm text-neutral-300 transition-colors truncate" style={{ textDecoration: 'none' }} onMouseEnter={(e) => e.currentTarget.style.color = '#2563EB'} onMouseLeave={(e) => e.currentTarget.style.color = ''}>contact@omegapack.fr</a>
              </li>
              <li className="flex items-center gap-2 sm:gap-3">
                <svg className="h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: '#2563EB' }}>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:+33123456789" className="text-xs sm:text-sm text-neutral-300 transition-colors" style={{ textDecoration: 'none' }} onMouseEnter={(e) => e.currentTarget.style.color = '#2563EB'} onMouseLeave={(e) => e.currentTarget.style.color = ''}>+33 1 23 45 67 89</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar - Responsive */}
        <div className="mt-8 sm:mt-10 md:mt-12 border-t pt-6 sm:pt-8" style={{ borderColor: '#2563EB20' }}>
          <div className="flex flex-col items-center justify-between gap-3 sm:gap-4 md:flex-row">
            <p className="text-xs sm:text-sm text-neutral-400 text-center md:text-left">
              © {new Date().getFullYear()} <span className="font-bold" style={{ color: '#2563EB' }}>Omegapack</span>. Tous droits réservés.
            </p>
            <div className="flex flex-wrap justify-center gap-3 sm:gap-4 md:gap-6 text-xs sm:text-sm text-neutral-400">
              {["Mentions", "Confidentialité", "CGV"].map((text) => (
                <Link key={text} href="#" className="transition-colors" onMouseEnter={(e) => e.currentTarget.style.color = '#2563EB'} onMouseLeave={(e) => e.currentTarget.style.color = ''}>{text}</Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

