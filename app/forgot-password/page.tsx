'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const res = await fetch('/api/forgot-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Erreur lors de l\'envoi de l\'email');
      }

      setSuccess(true);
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
      <div aria-hidden className="pointer-events-none absolute top-1/2 left-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 animate-pulse rounded-full bg-gradient-to-br from-purple-400/20 to-pink-400/20 blur-3xl" style={{ animationDelay: '2s' }} />

      {/* Forgot Password Card */}
      <div className="relative w-full max-w-md">
        {/* Glow Effect */}
        <div className="absolute -inset-1 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 opacity-20 blur-2xl"></div>

        {/* Card */}
        <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-white/40 dark:border-neutral-700/40 bg-white/80 dark:bg-neutral-900/80 shadow-2xl backdrop-blur-2xl">
          {/* Header with Gradient */}
          <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600 dark:from-blue-700 dark:via-cyan-700 dark:to-teal-700 px-6 sm:px-8 py-8 sm:py-12 text-center">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>

            <div className="relative">
              <div className="mb-3 sm:mb-4 inline-flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl bg-white/20 text-3xl sm:text-4xl shadow-lg backdrop-blur-xl">
                🔑
              </div>
              <h1 className="mb-2 text-2xl sm:text-3xl font-black text-white drop-shadow-lg">Mot de passe oublié ?</h1>
              <p className="text-xs sm:text-sm font-medium text-white/90">Pas de souci, nous allons vous aider</p>
            </div>
          </div>

          {/* Form Content */}
          <div className="p-6 sm:p-8">
            {success ? (
              <div className="space-y-6 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-3xl">
                  ✅
                </div>
                <div>
                  <h2 className="text-xl font-bold text-neutral-900">Email envoyé !</h2>
                  <p className="mt-2 text-sm text-neutral-600">
                    Vérifiez votre boîte de réception. Nous vous avons envoyé un lien pour réinitialiser votre mot de passe.
                  </p>
                </div>
                <button
                  onClick={() => router.push('/login')}
                  className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-cyan-600 px-6 py-3 font-bold text-white shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl"
                >
                  Retour à la connexion
                </button>
              </div>
            ) : (
              <>
                <div className="mb-6 rounded-xl bg-blue-50 dark:bg-blue-950 px-4 py-3 text-sm text-blue-700 dark:text-blue-200">
                  <p>Entrez votre adresse email et nous vous enverrons un lien pour réinitialiser votre mot de passe.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-bold text-neutral-700 dark:text-neutral-300">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full rounded-xl border-2 border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 px-4 py-3 text-sm font-medium text-neutral-900 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 shadow-sm outline-none transition-all focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10"
                      placeholder="votre@email.com"
                    />
                  </div>

                  {error && (
                    <div className="rounded-xl border-2 border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950 px-4 py-3 text-sm font-medium text-red-700 dark:text-red-300">
                      {error}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="group relative w-full overflow-hidden rounded-2xl bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 px-6 py-4 font-bold text-white shadow-lg transition-all hover:scale-[1.02] hover:shadow-xl disabled:opacity-60 disabled:hover:scale-100"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-cyan-700 to-teal-700 opacity-0 transition-opacity group-hover:opacity-100"></div>
                    <span className="relative flex items-center justify-center gap-2">
                      {loading ? (
                        <>
                          <svg className="h-5 w-5 animate-spin" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          <span>Envoi en cours...</span>
                        </>
                      ) : (
                        <>
                          <span>Envoyer le lien</span>
                          <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </>
                      )}
                    </span>
                  </button>
                </form>
              </>
            )}

            {/* Back to Login Link */}
            {!success && (
              <div className="mt-8 text-center">
                <a href="/login" className="text-sm font-semibold text-blue-600 transition-colors hover:text-blue-700">
                  ← Retour à la connexion
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}


