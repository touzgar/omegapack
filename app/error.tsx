'use client';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: ErrorProps) {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="text-3xl font-semibold tracking-tight text-neutral-900">Une erreur est survenue</h1>
      <p className="mt-2 max-w-xl text-sm leading-6 text-neutral-600">
        {error?.message || "Veuillez r\u00e9essayer dans un instant."}
      </p>
      <button
        onClick={() => reset()}
        className="mt-6 rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800"
      >
        Recharger la page
      </button>
    </main>
  );
}

