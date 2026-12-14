import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 text-foreground">
      <div className="w-full max-w-md rounded-2xl border border-border bg-card p-8 text-center">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">Markcode</p>
        <h1 className="mt-3 text-2xl font-bold">Page not found</h1>
        <p className="mt-4 text-muted-foreground">
          This address does not match any page. The link may have changed or the page may have
          moved.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex h-10 items-center justify-center rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground hover:opacity-90"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
