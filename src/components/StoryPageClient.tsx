'use client';

import { ArrowLeft, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import type { StudentStory } from '@/data/dcgData';
import { useDcg } from './DcgProvider';

interface StoryPageClientProps {
  story: StudentStory;
  allStories: StudentStory[];
}

export function StoryPageClient({ story, allStories }: StoryPageClientProps) {
  const { openModal } = useDcg();
  const [imgError, setImgError] = useState(false);

  const currentIndex = allStories.findIndex((s) => s.slug === story.slug);
  const prevStory = currentIndex > 0 ? allStories[currentIndex - 1] : null;
  const nextStory = currentIndex < allStories.length - 1 ? allStories[currentIndex + 1] : null;

  return (
    <main id="main-content" className="min-h-[calc(100vh-72px)] bg-black py-12 lg:py-20">
      <div className="mx-auto w-full max-w-[920px] px-4 md:px-8">
        <Link
          href="/#testimonials"
          className="mb-10 inline-flex min-h-[44px] items-center gap-2 border border-[#b8c7c7]/22 bg-[#072122] px-4 py-2 text-[14px] font-semibold text-white transition-colors hover:border-[#00c97d] hover:text-[#00c97d]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Homepage</span>
        </Link>

        <article className="flex flex-col gap-10">
          <header className="flex flex-col gap-6 border-b border-[#b8c7c7]/22 pb-10 sm:flex-row sm:items-center">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-full border border-[#00c97d] bg-[#072122]">
              {!imgError ? (
                <img
                  src={story.avatarUrl}
                  alt={story.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center font-heading text-[24px] font-bold text-[#00c97d]">
                  {story.initials}
                </div>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00c97d]">
                <span>{story.cohort}</span>
                <span aria-hidden="true">·</span>
                <span>{story.track}</span>
                <span aria-hidden="true">·</span>
                <span>{story.duration}</span>
              </div>
              <h1 className="font-heading text-[clamp(32px,4.5vw,48px)] font-bold text-white">{story.name}</h1>
              <p className="text-[16px] text-[#b8c7c7]">Capstone: {story.projectBuilt}</p>
            </div>
          </header>

          <blockquote className="border-l-[3px] border-[#00c97d] bg-[#072122] px-6 py-5 font-heading text-[clamp(20px,2.6vw,26px)] font-medium leading-snug text-white">
            “{story.quote}”
          </blockquote>

          <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="border border-[#b8c7c7]/22 bg-[#072122] p-6">
              <h2 className="font-heading text-[14px] font-bold uppercase tracking-[0.1em] text-[#cc3366]">
                Before DCG
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#b8c7c7]">{story.before}</p>
            </div>
            <div className="border border-[#b8c7c7]/22 bg-[#072122] p-6">
              <h2 className="font-heading text-[14px] font-bold uppercase tracking-[0.1em] text-[#00c97d]">
                The Shift
              </h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#b8c7c7]">{story.shift}</p>
            </div>
            <div className="border border-[#b8c7c7]/22 bg-[#072122] p-6">
              <h2 className="font-heading text-[14px] font-bold uppercase tracking-[0.1em] text-white">Outcome</h2>
              <p className="mt-3 text-[14px] leading-relaxed text-[#b8c7c7]">{story.outcome}</p>
            </div>
          </section>

          <section className="flex flex-col gap-5 text-[16px] leading-[1.75] text-[#b8c7c7]">
            <h2 className="font-heading text-[28px] font-bold text-white">In their own words</h2>
            {story.reflection.map((paragraph, idx) => (
              <p key={idx} className="max-w-[70ch]">
                {paragraph}
              </p>
            ))}
          </section>

          <section className="border border-[#b8c7c7]/22 bg-[#072122] p-6 md:p-8">
            <h2 className="font-heading text-[20px] font-bold text-white">Habits that made the difference</h2>
            <ul className="mt-4 flex flex-col gap-3 text-[15px] text-[#b8c7c7]">
              {story.keyLessons.map((lesson, idx) => (
                <li key={lesson} className="flex items-start gap-3">
                  <span className="font-mono text-[13px] font-semibold text-[#00c97d]">0{idx + 1}</span>
                  <span>{lesson}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="flex flex-col items-start justify-between gap-4 border-t border-[#b8c7c7]/22 pt-8 sm:flex-row sm:items-center">
            <p className="max-w-[44ch] text-[14px] text-[#b8c7c7]">
              Curious whether this structured approach fits your current stage?
            </p>
            <button
              type="button"
              onClick={() => openModal('callback')}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center border border-[#008673] bg-[#008673] px-6 py-2.5 text-[14px] font-semibold text-white transition-colors hover:border-[#00c97d] hover:bg-[#072122]"
            >
              Request Callback
            </button>
          </div>

          <nav
            className="grid grid-cols-1 gap-4 border-t border-[#b8c7c7]/22 pt-8 sm:grid-cols-2"
            aria-label="More student stories"
          >
            {prevStory ? (
              <Link
                href={`/stories/${prevStory.slug}`}
                className="flex min-h-[72px] flex-col items-start justify-center border border-[#b8c7c7]/22 bg-[#072122] px-5 py-4 text-left transition-colors hover:border-[#00c97d]"
              >
                <span className="inline-flex items-center gap-1.5 text-[12px] text-[#b8c7c7]">
                  <ArrowLeft className="h-3.5 w-3.5" /> Previous Story
                </span>
                <span className="mt-1 font-heading text-[18px] font-bold text-white">{prevStory.name}</span>
              </Link>
            ) : (
              <div />
            )}

            {nextStory && (
              <Link
                href={`/stories/${nextStory.slug}`}
                className="flex min-h-[72px] flex-col items-end justify-center border border-[#b8c7c7]/22 bg-[#072122] px-5 py-4 text-right transition-colors hover:border-[#00c97d]"
              >
                <span className="inline-flex items-center gap-1.5 text-[12px] text-[#b8c7c7]">
                  Next Story <ArrowRight className="h-3.5 w-3.5" />
                </span>
                <span className="mt-1 font-heading text-[18px] font-bold text-white">{nextStory.name}</span>
              </Link>
            )}
          </nav>
        </article>
      </div>
    </main>
  );
}
