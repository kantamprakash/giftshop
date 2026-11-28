import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-display text-4xl font-semibold">Page not found</h1>
      <p className="mt-3 text-muted">The page or product you&apos;re looking for isn&apos;t here.</p>
      <Link href="/" className="btn-primary mt-6">Back to home</Link>
    </div>
  );
}
