import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main-content" className="flex min-h-[calc(100vh-72px)] items-center bg-black py-24">
      <div className="mx-auto flex w-full max-w-[680px] flex-col items-start gap-6 px-4 md:px-8">
        <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#cc3366]">
          404 — Page Not Found
        </span>
        <h1 className="font-heading text-[clamp(32px,5vw,52px)] font-bold text-white">
          This page doesn’t exist.
        </h1>
        <p className="max-w-[52ch] text-[16px] text-[#b8c7c7]">
          The route you requested may have moved or is no longer available. Head back to the DCode Gurukul homepage to
          explore stories, free courses, and projects.
        </p>
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center justify-center border border-[#008673] bg-[#008673] px-6 py-3 text-[14px] font-semibold text-white transition-colors hover:border-[#00c97d] hover:bg-[#072122]"
        >
          Back to Homepage
        </Link>
      </div>
    </main>
  );
}
