"use client";

import { useCart } from "@/contexts/CartContext";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useTheme } from "@/contexts/ThemeContext";
import { Moon, Sun, Settings, ShoppingCart, LogOut, User, LayoutDashboard } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();
  const { totalItems } = useCart();
  const { theme, toggleTheme } = useTheme();
  const role = (session?.user as { role?: string })?.role as "ADMIN" | "USER" | undefined;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  // Handle scroll effects - hide on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Add shadow when scrolled
      setScrolled(currentScrollY > 20);

      // Hide navbar on scroll down, show on scroll up
      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setHidden(true);
      } else {
        setHidden(false);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${hidden ? '-translate-y-full' : 'translate-y-0'}`}
      style={{
        borderBottom: scrolled ? '1px solid rgba(37,99,235,0.2)' : '1px solid transparent',
        background: scrolled ? 'rgba(255, 255, 255, 0.95)' : 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(20px)',
        boxShadow: scrolled ? '0 10px 40px rgba(37,99,235,0.1), 0 2px 10px rgba(0,0,0,0.05)' : 'none'
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 transition-all duration-300" style={{ paddingTop: scrolled ? '0.5rem' : '0.75rem', paddingBottom: scrolled ? '0.5rem' : '0.75rem' }}>
        {/* Logo - Innovative Design */}
        <Link href="/" className="group flex items-center gap-2 sm:gap-3">
          <div className="relative">
            <div className="absolute inset-0 rounded-full blur-md transition-all duration-300 group-hover:blur-lg group-hover:scale-125" style={{ background: 'linear-gradient(to bottom right, #2563EB, #1D4ED8)' }}></div>
            <span className="relative inline-flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full text-base sm:text-lg font-black text-white shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:rotate-12" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)', boxShadow: '0 8px 25px rgba(37,99,235,0.4)' }}>
              Ω
            </span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm sm:text-base font-black tracking-tight transition-all" style={{ color: '#1D4ED8' }}>
              <span className="hidden sm:inline">OMEGAPACK</span>
              <span className="sm:hidden">OMEGA</span>
            </span>
            <span className="text-[10px] font-medium tracking-wider" style={{ color: '#1D4ED880' }}>EMBALLAGE</span>
          </div>
        </Link>

        {/* Desktop Navigation - Flexible Pills */}
        <nav className="hidden lg:flex items-center gap-1 rounded-full px-2 py-1" style={{ background: 'rgba(37,99,235,0.08)' }}>
          {[
            { href: "/", label: "Accueil" },
            { href: "/#a-propos", label: "À Propos" },
            { href: "/products", label: "Produits" },
            { href: "/#faq", label: "FAQ" },
            { href: "/#contact", label: "Contact" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative px-5 py-2.5 text-sm font-semibold text-neutral-600 transition-all duration-300 hover:text-neutral-900 group rounded-full"
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'linear-gradient(135deg, #2563EB, #1D4ED8)';
                e.currentTarget.style.color = 'white';
                e.currentTarget.style.boxShadow = '0 4px 15px rgba(37,99,235,0.4)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.color = '#525252';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <span className="relative z-10">{link.label}</span>
            </Link>
          ))}
        </nav>

        {/* Right Actions - Flexible & Innovative */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {session ? (
            <>
              {/* User Dashboard/Admin */}
              <Link
                href={role === "ADMIN" ? "/admin" : "/dashboard"}
                className="group relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl transition-all duration-300 hover:scale-110"
                style={{ background: 'rgba(37,99,235,0.1)' }}
                title={role === "ADMIN" ? "Admin" : "Dashboard"}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #2563EB, #1D4ED8)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(37,99,235,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(37,99,235,0.1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <LayoutDashboard className="h-4 w-4 sm:h-5 sm:w-5 transition-all duration-300 group-hover:text-white" style={{ color: '#1D4ED8' }} />
              </Link>

              {/* Settings Icon */}
              <Link
                href="/settings"
                className="group relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl transition-all duration-300 hover:scale-110"
                style={{ background: 'rgba(37,99,235,0.1)' }}
                title="Paramètres"
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #2563EB, #1D4ED8)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(37,99,235,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(37,99,235,0.1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <Settings className="h-4 w-4 sm:h-5 sm:w-5 transition-all duration-300 group-hover:rotate-90 group-hover:text-white" style={{ color: '#1D4ED8' }} />
              </Link>

              {/* Cart Icon */}
              <Link
                href="/panier"
                className="group relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl transition-all duration-300 hover:scale-110"
                style={{ background: 'rgba(37,99,235,0.1)' }}
                title="Panier"
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #2563EB, #1D4ED8)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(37,99,235,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(37,99,235,0.1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                <ShoppingCart className="h-4 w-4 sm:h-5 sm:w-5 transition-all duration-300 group-hover:text-white" style={{ color: '#1D4ED8' }} />
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold shadow-lg animate-bounce" style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)', color: 'white', boxShadow: '0 4px 12px rgba(239,68,68,0.4)' }}>
                    {totalItems}
                  </span>
                )}
              </Link>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="group relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl transition-all duration-300 hover:scale-110"
                style={{ background: 'rgba(37,99,235,0.1)' }}
                aria-label="Toggle theme"
                title={theme === "dark" ? "Mode clair" : "Mode sombre"}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #2563EB, #1D4ED8)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(37,99,235,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(37,99,235,0.1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4 sm:h-5 sm:w-5 transition-all duration-300 group-hover:rotate-180 group-hover:text-white" style={{ color: '#1D4ED8' }} />
                ) : (
                  <Moon className="h-4 w-4 sm:h-5 sm:w-5 transition-all duration-300 group-hover:-rotate-12 group-hover:text-white" style={{ color: '#1D4ED8' }} />
                )}
              </button>

              {/* Logout Button */}
              <form action="/api/auth/signout" method="post" className="hidden sm:block">
                <input type="hidden" name="callbackUrl" value="/" />
                <button
                  type="submit"
                  className="group relative flex h-9 sm:h-10 items-center gap-2 rounded-full px-5 text-sm font-bold shadow-lg transition-all duration-300 hover:scale-105 overflow-hidden"
                  style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)', color: 'white', boxShadow: '0 8px 25px rgba(37,99,235,0.35)' }}
                  title="Se déconnecter"
                  onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 12px 35px rgba(37,99,235,0.5)'}
                  onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 8px 25px rgba(37,99,235,0.35)'}
                >
                  <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-500 group-hover:translate-x-full"></div>
                  <LogOut className="relative h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
                  <span className="relative hidden md:inline">Déconnexion</span>
                </button>
              </form>
            </>
          ) : (
            <>
              {/* Cart Icon for non-logged users */}
              <Link
                href="/panier"
                className="group relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl transition-all duration-300 hover:scale-110"
                style={{ background: 'rgba(37,99,235,0.1)' }}
                title="Panier"
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #2563EB, #1D4ED8)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(37,99,235,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(37,99,235,0.1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {totalItems > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold shadow-lg animate-bounce" style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)', color: 'white', boxShadow: '0 4px 12px rgba(239,68,68,0.4)' }}>
                    {totalItems}
                  </span>
                )}
              </Link>

              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="group relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl transition-all duration-300 hover:scale-110"
                style={{ background: 'rgba(37,99,235,0.1)' }}
                aria-label="Toggle theme"
                title={theme === "dark" ? "Mode clair" : "Mode sombre"}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'linear-gradient(135deg, #2563EB, #1D4ED8)';
                  e.currentTarget.style.boxShadow = '0 8px 25px rgba(37,99,235,0.4)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(37,99,235,0.1)';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                {theme === "dark" ? (
                  <Sun className="h-4 w-4 sm:h-5 sm:w-5 transition-all duration-300 group-hover:rotate-180 group-hover:text-white" style={{ color: '#1D4ED8' }} />
                ) : (
                  <Moon className="h-4 w-4 sm:h-5 sm:w-5 transition-all duration-300 group-hover:-rotate-12 group-hover:text-white" style={{ color: '#1D4ED8' }} />
                )}
              </button>

              {/* Login Button */}
              <Link
                href="/login"
                className="group hidden sm:flex h-9 sm:h-10 items-center gap-2 rounded-full px-5 text-sm font-bold shadow-lg transition-all duration-300 hover:scale-105 overflow-hidden"
                style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)', color: 'white', boxShadow: '0 8px 25px rgba(37,99,235,0.35)' }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 12px 35px rgba(37,99,235,0.5)'}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 8px 25px rgba(37,99,235,0.35)'}
              >
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-500 group-hover:translate-x-full"></div>
                <User className="relative h-4 w-4" />
                <span className="relative hidden md:inline">Connexion</span>
              </Link>
            </>
          )}

          {/* Mobile Menu Button - Animated */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden group relative flex h-9 w-9 items-center justify-center rounded-xl transition-all duration-300 hover:scale-110"
            style={{ background: mobileMenuOpen ? 'linear-gradient(135deg, #2563EB, #1D4ED8)' : 'rgba(37,99,235,0.1)' }}
          >
            <svg className={`h-5 w-5 transition-all duration-300 ${mobileMenuOpen ? 'rotate-90' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" style={{ color: mobileMenuOpen ? 'white' : '#1D4ED8' }}>
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu - Innovative Slide Down Design */}
      <div
        className={`lg:hidden border-t backdrop-blur-xl transition-all duration-500 overflow-hidden ${mobileMenuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
        style={{ borderColor: 'rgba(37,99,235,0.2)', background: 'rgba(255, 255, 255, 0.98)' }}
      >
        <nav className="mx-auto max-w-7xl space-y-1 px-4 py-4 sm:px-6">
          {[
            { href: "/", label: "Accueil", icon: "🏠" },
            { href: "/#a-propos", label: "À Propos", icon: "ℹ️" },
            { href: "/products", label: "Nos Produits", icon: "📦" },
            { href: "/#faq", label: "FAQ", icon: "❓" },
            { href: "/#contact", label: "Contact", icon: "📧" },
          ].map((link, index) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold text-neutral-700 transition-all duration-300"
              style={{
                background: 'transparent',
                transitionDelay: `${index * 50}ms`,
                transform: mobileMenuOpen ? 'translateX(0)' : 'translateX(-20px)',
                opacity: mobileMenuOpen ? 1 : 0
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'linear-gradient(135deg, rgba(37,99,235,0.15), rgba(29,78,216,0.1))';
                e.currentTarget.style.transform = 'translateX(8px)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'transparent';
                e.currentTarget.style.transform = 'translateX(0)';
              }}
              onClick={() => setMobileMenuOpen(false)}
            >
              <span className="text-lg">{link.icon}</span>
              {link.label}
            </Link>
          ))}

          {/* Mobile User Actions */}
          <div className="border-t pt-4 mt-4 space-y-3" style={{ borderColor: 'rgba(37,99,235,0.2)' }}>
            {session ? (
              <>
                {role === "ADMIN" ? (
                  <Link
                    href="/admin"
                    className="group flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-bold shadow-lg transition-all duration-300"
                    style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)', color: 'white', boxShadow: '0 8px 25px rgba(37,99,235,0.35)' }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <LayoutDashboard className="h-5 w-5" />
                    Espace Admin
                    <svg className="ml-auto h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                ) : (
                  <Link
                    href="/dashboard"
                    className="group flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-bold shadow-lg transition-all duration-300"
                    style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)', color: 'white', boxShadow: '0 8px 25px rgba(37,99,235,0.35)' }}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <LayoutDashboard className="h-5 w-5" />
                    Mon Espace
                    <svg className="ml-auto h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                )}
                <Link
                  href="/settings"
                  className="flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-300"
                  style={{ background: 'rgba(37,99,235,0.1)', color: '#1D4ED8' }}
                  onClick={() => setMobileMenuOpen(false)}
                  onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(37,99,235,0.2)'}
                  onMouseLeave={(e) => e.currentTarget.style.background = 'rgba(37,99,235,0.1)'}
                >
                  <Settings className="h-5 w-5" />
                  Paramètres
                </Link>
                <form action="/api/auth/signout" method="post">
                  <input type="hidden" name="callbackUrl" value="/" />
                  <button className="w-full flex items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold text-white shadow-lg transition-all duration-300" style={{ background: 'linear-gradient(135deg, #1f2937, #111827)' }}>
                    <LogOut className="h-5 w-5" />
                    Se déconnecter
                  </button>
                </form>
              </>
            ) : (
              <Link
                href="/login"
                className="group flex items-center justify-center gap-3 rounded-xl px-4 py-3.5 text-sm font-bold shadow-lg transition-all duration-300"
                style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)', color: 'white', boxShadow: '0 8px 25px rgba(37,99,235,0.35)' }}
                onClick={() => setMobileMenuOpen(false)}
              >
                <User className="h-5 w-5" />
                Se connecter
              </Link>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}


