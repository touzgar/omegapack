import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-neutral-900">Page introuvable</h1>
      <p className="mt-2 max-w-md text-sm leading-6 text-neutral-600">
        La page que vous recherchez n&apos;existe pas ou a été déplacée. Retournez à l&apos;accueil pour poursuivre votre visite.
      </p>
      <Link href="/" className="mt-6 rounded-full bg-neutral-900 px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800">
        Retour à l&apos;accueil
      </Link>
    </main>
  );
}

