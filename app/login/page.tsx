'use client';

import { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { signIn } from 'next-auth/react';

function LoginInner() {
  const router = useRouter();
  const params = useSearchParams();
  const callbackUrlParam = params?.get('callbackUrl') || undefined;
  const defaultCallback = '/post-login';
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  async function handleCredentialsSignin(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const res = await signIn('credentials', { email, password, redirect: false, callbackUrl: callbackUrlParam || defaultCallback });
    setLoading(false);
    if (res?.error) {
      setError('Identifiants invalides.');
    } else if (res?.url) {
      const url = res.url;
      if (url.startsWith('http://') || url.startsWith('https://')) {
        window.location.href = url;
      } else if (url.startsWith('/')) {
        router.replace(url);
      } else {
        router.replace('/');
      }
    } else {
      router.replace('/');
    }
  }

  async function handleGoogle() {
    await signIn('google', { callbackUrl: callbackUrlParam || defaultCallback });
  }

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-neutral-50 via-yellow-50/40 to-yellow-100/30 dark:from-neutral-950 dark:via-yellow-950/40 dark:to-yellow-900/30 px-4 sm:px-6 py-8 sm:py-12">
      {/* Animated Background Orbs */}
      <div aria-hidden className="pointer-events-none absolute -top-40 -right-40 h-96 w-96 animate-pulse rounded-full bg-gradient-to-br from-yellow-400/40 to-yellow-500/40 dark:from-yellow-600/30 dark:to-yellow-500/30 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-40 h-96 w-96 animate-pulse rounded-full bg-gradient-to-br from-yellow-300/40 to-yellow-400/40 dark:from-yellow-600/20 dark:to-yellow-500/20 blur-3xl" style={{ animationDelay: '1s' }} />
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full blur-3xl" style={{ background: 'radial-gradient(circle, rgba(204,204,0,0.15), transparent)', animationDelay: '2s' }} />

      {/* Login Card */}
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
                🔐
              </div>
              <h1 className="mb-2 text-2xl sm:text-3xl font-black text-white drop-shadow-lg">Bienvenue !</h1>
              <p className="text-xs sm:text-sm font-medium text-white/90">Connectez-vous à votre espace</p>
            </div>
          </div>

          {/* Form Content */}
          <div className="p-6 sm:p-8">
            {/* Google Sign In */}
            <button
              onClick={handleGoogle}
              className="group relative w-full overflow-hidden rounded-2xl border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-6 py-3.5 font-bold text-neutral-900 dark:text-neutral-100 shadow-lg transition-all hover:scale-[1.02] hover:border-neutral-300 dark:hover:border-neutral-600 hover:shadow-xl"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-950/50 dark:to-purple-950/50 opacity-0 transition-opacity group-hover:opacity-100"></div>
              <div className="relative flex items-center justify-center gap-3">
                <svg className="h-5 w-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                <span>Continuer avec Google</span>
              </div>
            </button>

            {/* Divider */}
            <div className="my-8 flex items-center gap-4">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-neutral-300 dark:via-neutral-700 to-transparent" />
              <span className="text-xs font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">ou</span>
              <div className="h-px flex-1 bg-gradient-to-r from-transparent via-neutral-300 dark:via-neutral-700 to-transparent" />
            </div>

            {/* Login Form */}
            <form onSubmit={handleCredentialsSignin} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-bold text-neutral-700 dark:text-neutral-300">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full rounded-xl border-2 bg-white dark:bg-neutral-800 px-4 py-3 text-sm font-medium text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 shadow-sm outline-none transition-all focus:ring-4"
                  style={{ borderColor: '#e5e5e5' }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = '#2563EB'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(37,99,235,0.1)'; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e5e5'; e.currentTarget.style.boxShadow = 'none'; }}
                  placeholder="votre@email.com"
                />
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between">
                  <label className="block text-sm font-bold text-neutral-700 dark:text-neutral-300">Mot de passe</label>
                  <a href="/forgot-password" className="text-xs font-semibold transition-colors" style={{ color: '#1D4ED8' }} onMouseEnter={(e) => e.currentTarget.style.color = '#2563EB'} onMouseLeave={(e) => e.currentTarget.style.color = '#1D4ED8'}>
                    Mot de passe oublié ?
                  </a>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="w-full rounded-xl border-2 bg-white dark:bg-neutral-800 px-4 py-3 pr-12 text-sm font-medium text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 shadow-sm outline-none transition-all focus:ring-4"
                    style={{ borderColor: '#e5e5e5' }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = '#2563EB'; e.currentTarget.style.boxShadow = '0 0 0 4px rgba(37,99,235,0.1)'; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e5e5'; e.currentTarget.style.boxShadow = 'none'; }}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-neutral-500 dark:text-neutral-400 transition-colors hover:text-neutral-700 dark:hover:text-neutral-200"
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
                      <span>Connexion en cours...</span>
                    </>
                  ) : (
                    <>
                      <span>Se connecter</span>
                      <svg className="h-5 w-5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </>
                  )}
                </span>
              </button>
            </form>

            {/* Sign Up Link */}
            <div className="mt-8 text-center">
              <p className="text-sm text-neutral-600 dark:text-neutral-400">
                Pas encore de compte ?{' '}
                <a href="/signup" className="font-bold transition-colors" style={{ color: '#1D4ED8' }} onMouseEnter={(e) => e.currentTarget.style.color = '#2563EB'} onMouseLeave={(e) => e.currentTarget.style.color = '#1D4ED8'}>
                  Créer un compte
                </a>
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<main className="flex min-h-[60vh] items-center justify-center px-6"><div className="text-sm text-neutral-500">Chargement…</div></main>}>
      <LoginInner />
    </Suspense>
  );
}

