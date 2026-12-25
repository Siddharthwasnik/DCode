'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ReactNode, useCallback, useEffect, useState } from 'react';
import { ActionModal } from './ActionModal';
import { useDcg } from './DcgProvider';
import { Header } from './Header';

export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [scrollProgress, setScrollProgress] = useState(0);

  const {
    signedInEmail,
    savedCourseIds,
    callbackRecords,
    modalMode,
    openModal,
    closeModal,
    signIn,
    signOut,
    saveCallback,
  } = useDcg();

  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      ticking = false;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      setScrollProgress(Math.max(0, Math.min(1, window.scrollY / maxScroll)));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  const handleNavigateSection = useCallback(
    (sectionId: string) => {
      if (pathname === '/') {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        router.push(`/#${sectionId}`);
      }
    },
    [pathname, router]
  );

  const handleGoHome = useCallback(() => {
    if (pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      router.push('/');
    }
  }, [pathname, router]);

  return (
    <div id="top" className="min-h-screen bg-black text-white">
      <a
        href="#main-content"
        className="sr-only z-[1000] border-2 border-[#00c97d] bg-[#008673] px-4 py-3 text-[14px] font-semibold text-white focus:not-sr-only focus:fixed focus:left-2 focus:top-2"
      >
        Skip to main content
      </a>

      <Header
        scrollProgress={scrollProgress}
        signedInEmail={signedInEmail}
        savedCount={savedCourseIds.length}
        onOpenModal={openModal}
        onSignOut={signOut}
        onNavigateSection={handleNavigateSection}
        onGoHome={handleGoHome}
      />

      {children}

      <footer className="border-t border-[#b8c7c7]/22 bg-black pb-12 pt-16">
        <div className="mx-auto w-full max-w-[1280px] px-4 md:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.5fr_1fr_1fr]">
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                className="inline-flex w-fit items-center gap-3 font-heading text-[18px] font-bold text-white"
              >
                <span
                  className="inline-flex h-8 w-8 items-center justify-center border border-[#00c97d] bg-[#008673] text-[13px] font-bold text-white"
                  aria-hidden="true"
                >
                  DCG
                </span>
                <span>DCode Gurukul</span>
              </Link>
              <p className="max-w-[40ch] text-[14px] leading-relaxed text-[#b8c7c7]">
                Psychology-driven technology education built around clear thinking, honest feedback, and deliberate
                craft.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-heading text-[14px] font-bold uppercase tracking-[0.08em] text-white">
                Sections
              </h2>
              <ul className="flex flex-col gap-1">
                {[
                  { id: 'testimonials', label: 'Testimonials' },
                  { id: 'courses', label: 'YouTube Free Courses' },
                  { id: 'projects', label: 'Student Projects' },
                  { id: 'faq', label: 'FAQ' },
                ].map((link) => (
                  <li key={link.id}>
                    <button
                      type="button"
                      onClick={() => handleNavigateSection(link.id)}
                      className="inline-flex min-h-[44px] cursor-pointer items-center text-[14px] text-[#b8c7c7] transition-colors hover:text-[#00c97d]"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="mb-3 font-heading text-[14px] font-bold uppercase tracking-[0.08em] text-white">
                Actions
              </h2>
              <ul className="flex flex-col gap-1">
                <li>
                  <button
                    type="button"
                    onClick={() => openModal('signin')}
                    className="inline-flex min-h-[44px] cursor-pointer items-center text-[14px] text-[#b8c7c7] transition-colors hover:text-[#00c97d]"
                  >
                    Sign In
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => openModal('callback')}
                    className="inline-flex min-h-[44px] cursor-pointer items-center text-[14px] text-[#b8c7c7] transition-colors hover:text-[#00c97d]"
                  >
                    Request Callback
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#b8c7c7]/22 pt-6 text-[12px] tracking-[0.04em] text-[#b8c7c7]">
            <p>© 2026 DCode Gurukul (DCG). Built for deliberate engineering craft.</p>
            <p>WCAG 2.2 AA · Square geometry · Dark UI</p>
          </div>
        </div>
      </footer>

      <ActionModal
        mode={modalMode}
        onClose={closeModal}
        onSignedIn={signIn}
        onCallbackSaved={saveCallback}
        recentCallbacks={callbackRecords}
      />
    </div>
  );
}
