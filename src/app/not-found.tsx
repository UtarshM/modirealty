import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section-space">
      <div className="container-shell">
        <div className="glass-card rounded-[2.5rem] p-10 text-center">
          <h1 className="font-display text-5xl text-[var(--primary-strong)]">Page not found</h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[var(--muted)]">
            The page you are looking for is not available right now. Explore the property collection or
            return home to continue browsing Ahmedabad options.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Link
              href="/"
              className="rounded-full bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white"
            >
              Back home
            </Link>
            <Link
              href="/properties"
              className="rounded-full border border-[rgba(31,29,26,0.12)] px-6 py-3 text-sm font-semibold text-[var(--primary-strong)]"
            >
              View properties
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
