'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Erreur lors de la création du compte');
      }

      router.push('/login');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erreur serveur');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 sm:px-6 py-8 sm:py-12" style={{ background: 'linear-gradient(to bottom right, #fafafa, #fffef0, #fffde0)' }}>
      {/* Animated Background Orbs - Yellow Theme */}
      <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 animate-pulse rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(37,99,235,0.2), transparent)' }} />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 animate-pulse rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(29,78,216,0.2), transparent)', animationDelay: '1s' }} />
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(204,204,0,0.15), transparent)', animationDelay: '2s' }} />

      {/* Signup Card */}
      <div className="relative w-full max-w-md">
        {/* Glow Effect - Yellow */}
        <div className="absolute -inset-1 rounded-2xl sm:rounded-3xl opacity-20 blur-2xl" style={{ background: 'linear-gradient(to right, #2563EB, #1D4ED8, #1D4ED8)' }}></div>

        {/* Card */}
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border-2 shadow-2xl backdrop-blur-2xl animate-glow-pulse" style={{ borderColor: '#2563EB40', background: 'rgba(255,255,255,0.95)' }}>
          {/* Header with Yellow Gradient */}
          <div className="relative overflow-hidden px-6 sm:px-8 py-8 sm:py-12 text-center" style={{ background: 'linear-gradient(135deg, #2563EB, #1D4ED8, #1D4ED8)' }}>
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>

            <div className="relative">
              <div className="mb-3 sm:mb-4 inline-flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl text-3xl sm:text-4xl shadow-lg backdrop-blur-xl" style={{ background: 'rgba(255,255,255,0.2)' }}>
                ✨
              </div>
              <h1 className="mb-2 text-2xl sm:text-3xl font-black text-white drop-shadow-lg">Rejoignez-nous !</h1>
              <p className="text-xs sm:text-sm font-medium text-white/90">Créez votre compte en quelques secondes</p>
            </div>
          </div>

          {/* Form Content */}
          <div className="p-6 sm:p-8">
            {/* Signup Form */}
            <form onSubmit={handleSignup} className="space-y-5">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-bold text-neutral-700 dark:text-neutral-300">
                  Nom complet
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border-2 bg-white dark:bg-neutral-800 px-4 py-3 text-sm font-medium text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 shadow-sm outline-none transition-all focus:ring-4"
                  style={{ borderColor: '#e5e5e5' }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = '#2563EB'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(37,99,235,0.1)'; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e5e5'; e.currentTarget.style.boxShadow = 'none'; }}
                  placeholder="Jean Dupont"
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-bold text-neutral-700 dark:text-neutral-300">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border-2 bg-white dark:bg-neutral-800 px-4 py-3 text-sm font-medium text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 shadow-sm outline-none transition-all focus:ring-4"
                  style={{ borderColor: '#e5e5e5' }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = '#2563EB'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(37,99,235,0.1)'; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e5e5'; e.currentTarget.style.boxShadow = 'none'; }}
                  placeholder="votre@email.com"
                />
              </div>

              <div>
                <label htmlFor="password" className="mb-2 block text-sm font-bold text-neutral-700 dark:text-neutral-300">
                  Mot de passe
                </label>
                <div className="relative">
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleChange}
                    required
                    minLength={6}
                    className="w-full rounded-xl border-2 bg-white dark:bg-neutral-800 px-4 py-3 pr-12 text-sm font-medium text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 shadow-sm outline-none transition-all focus:ring-4"
                    style={{ borderColor: '#e5e5e5' }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = '#2563EB'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(37,99,235,0.1)'; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e5e5'; e.currentTarget.style.boxShadow = 'none'; }}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-neutral-500 transition-colors hover:text-neutral-700"
                    style={{ background: 'transparent' }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(37,99,235,0.1)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
                  >
                    {showPassword ? (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    )}
                  </button>
                </div>
                <p className="mt-2 text-xs text-neutral-500">Minimum 6 caractères</p>
              </div>

              {error && (
                <div className="rounded-xl border-2 border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300">
                  {error}
                </div>
              )}

              <button
                type="submit"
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
                      <span>Création en cours...</span>
                    </>
                  ) : (
                    <>
                      <span>Créer mon compte</span>
                      <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </>
                  )}
                </span>
              </button>
            </form>

            {/* Login Link */}
            <div className="mt-8 text-center">
              <p className="text-sm text-neutral-600">
                Déjà inscrit ?{' '}
                <a href="/login" className="font-bold transition-colors" style={{ color: '#1D4ED8' }} onMouseEnter={(e) => e.currentTarget.style.color = '#2563EB'} onMouseLeave={(e) => e.currentTarget.style.color = '#1D4ED8'}>
                  Se connecter
                </a>
              </p>
            </div>

            {/* Terms */}
            <div className="mt-6 rounded-xl bg-neutral-50 dark:bg-neutral-900/80 px-4 py-3 text-center">
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                En créant un compte, vous acceptez nos{' '}
                <a href="#" className="font-medium text-neutral-700 dark:text-neutral-200 hover:text-neutral-900 dark:hover:text-neutral-50">
                  conditions d&apos;utilisation
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}



