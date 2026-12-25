'use client';

import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  scrollProgress: number;
  signedInEmail: string | null;
  savedCount: number;
  onOpenModal: (mode: 'signin' | 'callback') => void;
  onSignOut: () => void;
  onNavigateSection: (sectionId: string) => void;
  onGoHome: () => void;
}

const NAV_LINKS = [
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'courses', label: 'Free Courses' },
  { id: 'audience', label: 'Who It’s For' },
  { id: 'projects', label: 'Projects' },
  { id: 'faq', label: 'FAQ' },
];

export function Header({
  scrollProgress,
  signedInEmail,
  savedCount,
  onOpenModal,
  onSignOut,
  onNavigateSection,
  onGoHome,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigateSection(id);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#b8c7c7]/22 bg-black/90 backdrop-blur-md">
      <div className="mx-auto flex min-h-[72px] w-full max-w-[1280px] items-center justify-between gap-4 px-4 md:px-8 lg:px-12">
        <button
          type="button"
          onClick={() => {
            setMobileOpen(false);
            onGoHome();
          }}
          className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-3 whitespace-nowrap font-heading text-[18px] font-bold tracking-tight text-white"
          aria-label="DCode Gurukul Home"
        >
          <span
            className="inline-flex h-8 w-8 items-center justify-center border border-[#00c97d] bg-[#008673] text-[13px] font-bold tracking-normal text-white"
            aria-hidden="true"
          >
            DCG
          </span>
          <span>DCode Gurukul</span>
        </button>

        <nav className="hidden items-center gap-2 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <button
              key={link.id}
              type="button"
              onClick={() => handleLinkClick(link.id)}
              className="group relative inline-flex min-h-[44px] shrink-0 cursor-pointer items-center whitespace-nowrap px-3 text-[14px] text-[#b8c7c7] transition-colors duration-150 hover:text-white"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute bottom-2 left-3 right-3 h-px origin-left scale-x-0 bg-[#00c97d] transition-transform duration-150 group-hover:scale-x-100"
              />
            </button>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          {signedInEmail ? (
            <div className="flex items-center gap-3">
              <span className="max-w-[160px] truncate text-[13px] text-[#b8c7c7]" title={signedInEmail}>
                {signedInEmail}
                {savedCount > 0 ? ` · ${savedCount} saved` : ''}
              </span>
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap border border-[#b8c7c7]/22 bg-black px-4 py-2 text-[13px] font-semibold text-white transition-colors duration-150 hover:border-[#00c97d] hover:bg-[#072122]"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => onOpenModal('signin')}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap border border-transparent bg-transparent px-3 text-[14px] font-semibold text-white transition-colors duration-150 hover:border-[#b8c7c7]/22 hover:text-[#00c97d]"
            >
              Sign In
            </button>
          )}

          <button
            type="button"
            onClick={() => onOpenModal('callback')}
            className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center whitespace-nowrap border border-[#008673] bg-[#008673] px-5 py-2.5 text-[14px] font-semibold text-white transition-all duration-150 hover:-translate-y-px hover:border-[#00c97d] hover:bg-[#072122] active:translate-y-px"
          >
            Request Callback
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center border border-[#b8c7c7]/22 bg-[#072122] p-2 text-white transition-colors duration-150 hover:border-[#00c97d] lg:hidden"
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div id="mobile-nav-drawer" className="border-t border-[#b8c7c7]/22 bg-black py-6 lg:hidden">
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-8">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className="inline-flex min-h-[44px] w-full cursor-pointer items-center px-2 text-left text-[15px] text-[#b8c7c7] transition-colors hover:text-[#00c97d]"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="mt-6 flex flex-col gap-3 border-t border-[#b8c7c7]/22 pt-6">
              {signedInEmail ? (
                <>
                  <p className="truncate text-[13px] text-[#b8c7c7]">
                    Signed in as {signedInEmail}
                    {savedCount > 0 ? ` · ${savedCount} saved` : ''}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onSignOut();
                    }}
                    className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center border border-[#b8c7c7]/22 bg-black px-6 py-3 text-[14px] font-semibold text-white hover:border-[#00c97d] hover:bg-[#072122]"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenModal('signin');
                  }}
                  className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center border border-[#b8c7c7]/22 bg-black px-6 py-3 text-[14px] font-semibold text-white hover:border-[#00c97d] hover:bg-[#072122]"
                >
                  Sign In
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal('callback');
                }}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center border border-[#008673] bg-[#008673] px-6 py-3 text-[14px] font-semibold text-white hover:border-[#00c97d] hover:bg-[#072122]"
              >
                Request Callback
              </button>
            </div>
          </div>
        </div>
      )}

      <div
        className="pointer-events-none absolute -bottom-px left-0 right-0 h-[2px] origin-left bg-[#00c97d]"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />
    </header>
  );
}
