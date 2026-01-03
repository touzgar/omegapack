'use client';

import Link from "next/link";
import { ReactNode, useState } from "react";
import { usePathname } from "next/navigation";
import NotificationBell from "@/components/NotificationBell";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-slate-50 via-white to-yellow-50/30 dark:from-slate-950 dark:via-neutral-950 dark:to-yellow-950/30">
      {/* Animated background gradients */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
        <div className="absolute -top-[40%] -right-[20%] h-[70rem] w-[70rem] rounded-full blur-3xl animate-pulse" style={{ background: 'radial-gradient(circle, rgba(255,255,0,0.2), rgba(230,230,0,0.15), transparent)', animationDuration: '8s' }} />
        <div className="absolute -bottom-[30%] -left-[10%] h-[60rem] w-[60rem] rounded-full blur-3xl animate-pulse" style={{ background: 'radial-gradient(circle, rgba(255,255,0,0.15), rgba(230,230,0,0.1), transparent)', animationDuration: '10s', animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 h-[50rem] w-[50rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-violet-100/20 to-transparent blur-3xl animate-pulse" style={{ animationDuration: '12s', animationDelay: '4s' }} />
      </div>

      {/* Top navbar */}
      <header className="sticky top-0 z-50 border-b border-white/20 bg-white/70 shadow-sm backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1800px] items-center justify-between px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden rounded-xl border border-neutral-200 bg-white p-2 text-neutral-700 hover:bg-neutral-50"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>

            <Link href="/" className="flex items-center gap-2 sm:gap-3 transition-transform hover:scale-105">
              <div className="flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-500 to-amber-500 text-white shadow-lg shadow-yellow-500/30">
                <span className="text-lg sm:text-xl font-bold">Ω</span>
              </div>
              <div className="hidden sm:block">
                <div className="text-sm sm:text-base font-bold tracking-tight text-neutral-900">Omegapack</div>
                <div className="text-xs font-medium text-yellow-600">Admin Dashboard</div>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="hidden items-center gap-2 rounded-full bg-yellow-50 px-3 sm:px-4 py-1.5 sm:py-2 md:flex">
              <div className="h-2 w-2 animate-pulse rounded-full bg-yellow-500" />
              <span className="text-xs font-medium text-yellow-700">Admin</span>
            </div>

            {/* Notification Bell */}
            <NotificationBell />

            <Link href="/" className="hidden sm:inline-flex rounded-xl border border-neutral-200 bg-white px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-neutral-700 shadow-sm transition-all hover:border-neutral-300 hover:shadow">
              <span className="hidden md:inline">Retour au site</span>
              <span className="md:hidden">Site</span>
            </Link>
            <form action="/api/auth/signout" method="post">
              <input type="hidden" name="callbackUrl" value="/" />
              <button className="rounded-xl bg-gradient-to-r from-neutral-900 to-neutral-700 px-3 sm:px-5 py-2 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-neutral-900/20 transition-all hover:shadow-xl hover:shadow-neutral-900/30">
                <span className="hidden sm:inline">Se déconnecter</span>
                <span className="sm:hidden">Sortir</span>
              </button>
            </form>
          </div>
        </div>
      </header>

      <div className="mx-auto flex max-w-[1800px] gap-4 sm:gap-6 p-4 sm:p-6">
        {/* Sidebar - Desktop */}
        <aside className="hidden lg:block sticky top-24 h-[calc(100vh-7rem)] w-72 shrink-0">
          <div className="h-full overflow-y-auto rounded-3xl border border-white/60 bg-white/80 p-4 shadow-xl shadow-neutral-900/5 backdrop-blur-xl">
            <nav className="space-y-1.5">
              <NavItem href="/admin" label="Dashboard" active={pathname === '/admin'} />
              <NavItem href="/admin/analytics" label="Analytics" active={pathname === '/admin/analytics'} />
              <NavItem href="/admin/users" label="Utilisateurs" active={pathname === '/admin/users'} />
              <NavItem href="/admin/orders" label="Commandes" active={pathname === '/admin/orders'} />
              <NavItem href="/admin/products" label="Produits" active={pathname === '/admin/products'} />
              <NavItem href="/admin/stock-alerts" label="Alertes Stock" active={pathname === '/admin/stock-alerts'} />
              <NavItem href="/admin/categories" label="Catégories" active={pathname === '/admin/categories'} />
              <NavItem href="/admin/messages" label="Messages" active={pathname === '/admin/messages'} />
              <NavItem href="/admin/security" label="Security" active={pathname === '/admin/security' || pathname?.startsWith('/admin/security')} />
            </nav>

            <div className="mt-8 space-y-3 border-t border-neutral-200 pt-6">
              <div className="rounded-2xl bg-gradient-to-br from-yellow-50 to-amber-50 p-4">
                <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-yellow-900">Statistiques</div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-600">Aujourd&apos;hui</span>
                    <span className="font-semibold text-neutral-900">24</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-neutral-600">Ce mois</span>
                    <span className="font-semibold text-neutral-900">847</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Mobile Sidebar */}
        {sidebarOpen && (
          <>
            {/* Backdrop */}
            <div
              className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
              onClick={() => setSidebarOpen(false)}
            />

            {/* Sidebar Panel */}
            <aside className="lg:hidden fixed left-0 top-0 z-50 h-full w-72 overflow-y-auto bg-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-neutral-200 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-yellow-500 to-amber-500 text-white shadow-lg">
                    <span className="text-lg font-bold">Ω</span>
                  </div>
                  <div>
                    <div className="text-sm font-bold text-neutral-900">Omegapack</div>
                    <div className="text-xs text-yellow-600">Admin</div>
                  </div>
                </div>
                <button
                  onClick={() => setSidebarOpen(false)}
                  className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-100"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <nav className="space-y-1.5 p-4">
                <NavItem href="/admin" label="Dashboard" active={pathname === '/admin'} onClick={() => setSidebarOpen(false)} />
                <NavItem href="/admin/analytics" label="Analytics" active={pathname === '/admin/analytics'} onClick={() => setSidebarOpen(false)} />
                <NavItem href="/admin/users" label="Utilisateurs" active={pathname === '/admin/users'} onClick={() => setSidebarOpen(false)} />
                <NavItem href="/admin/orders" label="Commandes" active={pathname === '/admin/orders'} onClick={() => setSidebarOpen(false)} />
                <NavItem href="/admin/products" label="Produits" active={pathname === '/admin/products'} onClick={() => setSidebarOpen(false)} />
                <NavItem href="/admin/stock-alerts" label="Alertes Stock" active={pathname === '/admin/stock-alerts'} onClick={() => setSidebarOpen(false)} />
                <NavItem href="/admin/categories" label="Catégories" active={pathname === '/admin/categories'} onClick={() => setSidebarOpen(false)} />
                <NavItem href="/admin/messages" label="Messages" active={pathname === '/admin/messages'} onClick={() => setSidebarOpen(false)} />
                <NavItem href="/admin/security" label="Security" active={pathname === '/admin/security' || pathname?.startsWith('/admin/security')} onClick={() => setSidebarOpen(false)} />
              </nav>

              <div className="border-t border-neutral-200 p-4">
                <Link
                  href="/"
                  className="block rounded-xl border border-neutral-200 bg-white px-4 py-2 text-center text-sm font-medium text-neutral-700 hover:bg-neutral-50"
                  onClick={() => setSidebarOpen(false)}
                >
                  Retour au site
                </Link>
              </div>
            </aside>
          </>
        )}

        {/* Main content */}
        <main className="min-h-[calc(100vh-7rem)] flex-1">
          <div className="rounded-2xl sm:rounded-3xl border border-white/60 bg-white/60 p-4 sm:p-6 lg:p-8 shadow-xl shadow-neutral-900/5 backdrop-blur-xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}

function NavItem({ href, label, active, onClick }: { href: string; label: string; active: boolean; onClick?: () => void }) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group relative block overflow-hidden rounded-2xl px-4 py-3.5 text-sm font-semibold transition-all ${
        active
          ? 'bg-gradient-to-r from-yellow-500 to-amber-500 text-white shadow-lg shadow-yellow-500/30'
          : 'text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900'
      }`}
    >
      <div className="relative z-10 flex items-center gap-3">
        <span>{label}</span>
      </div>
      {active && (
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-400/20 to-amber-400/20 animate-pulse" style={{ animationDuration: '3s' }} />
      )}
    </Link>
  );
}
