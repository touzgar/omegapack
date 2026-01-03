'use client';

import { signOut } from 'next-auth/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SignOutPage() {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSignOut = async () => {
    setLoading(true);
    await signOut({ callbackUrl: '/' });
  };

  const handleCancel = () => {
    router.back();
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-12" style={{ background: 'linear-gradient(to bottom right, #fafafa, #fffef0, #fffde0)' }}>
      {/* Animated Background Orbs - Yellow Theme */}
      <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 animate-pulse rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.2), transparent)' }} />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 animate-pulse rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(29,78,216,0.2), transparent)', animationDelay: '1s' }} />
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(204,204,0,0.15), transparent)', animationDelay: '2s' }} />

      {/* Sign Out Card */}
      <div className="relative w-full max-w-md">
        {/* Glow Effect - Yellow */}
        <div className="absolute -inset-1 rounded-3xl opacity-20 blur-2xl" style={{ background: 'linear-gradient(to right, #2563EB, #1D4ED8, #1D4ED8)' }}></div>

        {/* Card */}
        <div className="relative overflow-hidden rounded-3xl border-2 shadow-2xl backdrop-blur-2xl animate-glow-pulse" style={{ borderColor: '#2563EB40', background: 'rgba(255,255,255,0.95)' }}>
          {/* Header with Yellow Gradient */}
          <div className="relative overflow-hidden px-8 py-12 text-center" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8, #1D4ED8)' }}>
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>

            <div className="relative">
              <div className="mb-4 inline-flex h-20 w-20 items-center justify-center rounded-2xl text-4xl shadow-lg backdrop-blur-xl" style={{ background: 'rgba(255,255,255,0.2)' }}>
                👋
              </div>
              <h1 className="mb-2 text-3xl font-black text-white drop-shadow-lg">Déconnexion</h1>
              <p className="text-sm font-medium text-white/90">Êtes-vous sûr de vouloir vous déconnecter ?</p>
            </div>
          </div>

          {/* Content */}
          <div className="p-8">
            {/* Info Message - Yellow Theme */}
            <div className="mb-8 rounded-2xl border-2 p-6" style={{ borderColor: '#2563EB40', background: 'linear-gradient(to bottom right, #2563EB10, #1D4ED820)' }}>
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl text-xl shadow-lg" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8)' }}>
                  ℹ️
                </div>
                <h3 className="text-lg font-black text-neutral-900">Avant de partir...</h3>
              </div>
              <p className="text-sm leading-relaxed text-neutral-700">
                Vous serez déconnecté de votre compte. Vos données seront sauvegardées et vous pourrez vous reconnecter à tout moment.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              {/* Sign Out Button - Yellow Theme */}
              <button
                onClick={handleSignOut}
                disabled={loading}
                className="group relative w-full overflow-hidden rounded-2xl px-6 py-4 font-bold text-white shadow-2xl transition-all hover:scale-110 disabled:opacity-60 disabled:hover:scale-100"
                style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8, #1D4ED8)', boxShadow: '0 20px 50px rgba(37,99,235,0.3)' }}
                onMouseEnter={(e) => !loading && (e.currentTarget.style.boxShadow = '0 25px 60px rgba(37,99,235,0.5)')}
                onMouseLeave={(e) => !loading && (e.currentTarget.style.boxShadow = '0 20px 50px rgba(37,99,235,0.3)')}
              >
                <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-full"></div>
                <span className="relative flex items-center justify-center gap-2">
                  {loading ? (
                    <>
                      <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      <span>Déconnexion en cours...</span>
                    </>
                  ) : (
                    <>
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      <span>Oui, me déconnecter</span>
                    </>
                  )}
                </span>
              </button>

              {/* Cancel Button */}
              <button
                onClick={handleCancel}
                disabled={loading}
                className="group relative w-full overflow-hidden rounded-2xl border-2 bg-white px-6 py-4 font-bold text-neutral-900 shadow-lg transition-all hover:scale-105 disabled:opacity-60 disabled:hover:scale-100"
                style={{ borderColor: '#e5e5e5' }}
                onMouseEnter={(e) => { e.currentTarget.style.borderColor = '#2563EB'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(37,99,235,0.2)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.borderColor = '#e5e5e5'; e.currentTarget.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)'; }}
              >
                <div className="absolute inset-0 opacity-0 transition-opacity group-hover:opacity-100" style={{ background: 'linear-gradient(to right, rgba(37,99,235,0.05), rgba(29,78,216,0.05))' }}></div>
                <span className="relative flex items-center justify-center gap-2">
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  <span>Non, rester connecté</span>
                </span>
              </button>
            </div>

            {/* Quick Links */}
            <div className="mt-8 rounded-2xl border p-6" style={{ borderColor: '#2563EB40', background: 'rgba(37,99,235,0.05)' }}>
              <h4 className="mb-4 text-sm font-bold text-neutral-900">Liens rapides</h4>
              <div className="space-y-2">
                <Link href="/" className="flex items-center gap-2 text-sm text-neutral-600 transition-colors" style={{ color: '#666' }} onMouseEnter={(e) => e.currentTarget.style.color = '#1D4ED8'} onMouseLeave={(e) => e.currentTarget.style.color = '#666'}>
                  <span>Retour à l&apos;accueil</span>
                </Link>
                <a href="/products" className="flex items-center gap-2 text-sm text-neutral-600 transition-colors" style={{ color: '#666' }} onMouseEnter={(e) => e.currentTarget.style.color = '#1D4ED8'} onMouseLeave={(e) => e.currentTarget.style.color = '#666'}>
                  <span>Voir nos produits</span>
                </a>
                <a href="/profile" className="flex items-center gap-2 text-sm text-neutral-600 transition-colors" style={{ color: '#666' }} onMouseEnter={(e) => e.currentTarget.style.color = '#1D4ED8'} onMouseLeave={(e) => e.currentTarget.style.color = '#666'}>
                  <span>Mon profil</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}



