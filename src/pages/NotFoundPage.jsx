import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="flex min-h-[55vh] flex-col items-center justify-center px-4 py-16 text-center">
      <p className="mb-3 font-mono text-sm font-semibold uppercase tracking-[0.2em] text-emerald-700 dark:text-emerald-400">
        404
      </p>
      <h1 className="m-0 text-3xl font-bold tracking-tight sm:text-5xl">
        404 &mdash; Page Not Found
      </h1>
      <p className="mt-4 max-w-lg text-sm text-zinc-600 dark:text-zinc-400 sm:text-base">
        The page you are looking for does not exist or may have been moved.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-11 items-center justify-center rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:bg-emerald-600"
      >
        Return to home
      </Link>
    </section>
  );
}
