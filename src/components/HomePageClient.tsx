'use client';

import { ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, ChevronDown, Play, Star } from 'lucide-react';
import Link from 'next/link';
import { PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from 'react';
import { ArchitectureThumb } from '@/components/ArchitectureThumb';
import { useDcg } from '@/components/DcgProvider';
import { DetailModal } from '@/components/DetailModal';
import { Hero3DCanvas } from '@/components/Hero3DCanvas';
import {
  AUDIENCE_ITEMS,
  COMPANIES_CONTEXT,
  DIFFERENTIATORS,
  FAQ_ITEMS,
  FOUNDER,
  FREE_COURSES,
  LEARNER_REVIEWS,
  SHOULD_JOIN_ITEMS,
  SHOULDNT_JOIN_ITEMS,
  STUDENT_PROJECTS,
  STUDENT_STORIES,
  type FreeCourse,
  type StudentProject,
} from '@/data/dcgData';

function handleCardSpotlight(e: ReactPointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
}

function AvatarImage({
  src,
  alt,
  initials,
  sizeClass,
}: {
  src: string;
  alt: string;
  initials: string;
  sizeClass: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`${sizeClass} shrink-0 overflow-hidden rounded-full border border-[#00c97d] bg-black`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          className="flex h-full w-full items-center justify-center font-heading text-[18px] font-bold text-[#00c97d]"
          aria-hidden="true"
        >
          {initials}
        </div>
      )}
    </div>
  );
}

export function HomePageClient() {
  const { savedCourseIds, toggleSaveCourse, openModal } = useDcg();
  const [selectedCourse, setSelectedCourse] = useState<FreeCourse | null>(null);
  const [selectedProject, setSelectedProject] = useState<StudentProject | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');
  const [slideIdx, setSlideIdx] = useState(0);

  const heroParallaxRef = useRef<HTMLDivElement | null>(null);
  const projectsParallaxRef = useRef<HTMLDivElement | null>(null);
  const sliderTrackRef = useRef<HTMLDivElement | null>(null);

  // Subtle vertical parallax on Hero & Projects sections
  useEffect(() => {
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let ticking = false;
    const updateParallax = () => {
      ticking = false;
      const vh = window.innerHeight || 1;
      [
        { el: heroParallaxRef.current, max: 18 },
        { el: projectsParallaxRef.current, max: 16 },
      ].forEach(({ el, max }) => {
        if (!el) return;
        const r = el.getBoundingClientRect();
        const progress = Math.max(-1, Math.min(1, (r.top + r.height / 2 - vh / 2) / vh));
        el.style.transform = `translate3d(0, ${Math.round(progress * max)}px, 0)`;
      });
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateParallax);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    updateParallax();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll reveal observer
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-dcg-reveal]'));
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reducedMotion || !('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.setAttribute('data-visible', 'true'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-visible', 'true');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const scrollToCourses = () => {
    document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const goSlide = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(COMPANIES_CONTEXT.length - 1, nextIndex));
    setSlideIdx(clamped);
    const child = sliderTrackRef.current?.children[clamped] as HTMLElement | undefined;
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    child?.scrollIntoView({
      behavior: reduced ? 'auto' : 'smooth',
      inline: 'start',
      block: 'nearest',
    });
  };

  return (
    <>
      <main id="main-content">
        {/* Hero */}
        <section className="dcg-hero-bg py-12 lg:py-24" aria-labelledby="hero-heading">
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-8 lg:px-12">
            <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
              <div className="flex flex-col gap-6">
                <span className="inline-flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00c97d]">
                  <span className="dcg-status-dot h-2 w-2 shrink-0 rounded-full bg-[#00c97d]" aria-hidden="true" />
                  <span>DCode Gurukul (DCG)</span>
                </span>

                <h1
                  id="hero-heading"
                  className="font-heading text-[clamp(40px,6vw,76px)] font-bold leading-[1.03] tracking-[-0.025em] text-white"
                >
                  Rewire how you think about <span className="text-[#cc3366]">engineering.</span>
                </h1>

                <p className="max-w-[58ch] text-[18px] leading-relaxed text-[#b8c7c7]">
                  Most learners stall not from a lack of syntax, but from mental friction, shallow tutorials, and fear
                  of ambiguity. DCG builds deliberate problem-solving habits before you ever touch a framework.
                </p>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openModal('callback')}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap border border-[#008673] bg-[#008673] px-6 py-3 text-[14px] font-semibold text-white transition-all duration-150 hover:-translate-y-px hover:border-[#00c97d] hover:bg-[#072122] active:translate-y-px"
                  >
                    Request Callback
                  </button>
                  <button
                    type="button"
                    onClick={scrollToCourses}
                    className="inline-flex min-h-[44px] cursor-pointer items-center justify-center whitespace-nowrap border border-[#b8c7c7]/22 bg-black px-6 py-3 text-[14px] font-semibold text-white transition-all duration-150 hover:-translate-y-px hover:border-[#00c97d] hover:bg-[#072122]"
                  >
                    Explore Free Courses
                  </button>
                </div>

                <aside
                  aria-label="Founder introduction"
                  className="flex flex-col gap-4 border border-[#b8c7c7]/22 border-l-[3px] border-l-[#00c97d] bg-[#072122] p-6 transition-colors duration-300 hover:border-[#00c97d] sm:flex-row sm:items-start"
                >
                  <AvatarImage
                    src={FOUNDER.avatarUrl}
                    alt={FOUNDER.name}
                    initials={FOUNDER.initials}
                    sizeClass="h-14 w-14"
                  />
                  <div className="flex flex-col gap-2">
                    <span className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#00c97d]">
                      Founder Introduction
                    </span>
                    <p className="text-[15px] leading-relaxed text-white">{FOUNDER.bio}</p>
                    <p className="text-[12px] tracking-[0.04em] text-[#b8c7c7]">
                      {FOUNDER.name} — {FOUNDER.role} · {FOUNDER.credentials}
                    </p>
                  </div>
                </aside>
              </div>

              <div ref={heroParallaxRef} className="will-change-transform">
                <Hero3DCanvas />
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section
          id="testimonials"
          className="border-t border-[#b8c7c7]/22 py-16 lg:py-24"
          aria-labelledby="testimonials-heading"
        >
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-8 lg:px-12">
            <div className="dcg-reveal mb-12 flex max-w-[760px] flex-col gap-4" data-dcg-reveal>
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00c97d]">
                03 — Student Stories
              </span>
              <h2 id="testimonials-heading" className="font-heading text-[clamp(32px,4.2vw,48px)] font-bold">
                Testimonials
              </h2>
              <p className="text-[18px] text-[#b8c7c7]">
                Reflections from learners who shifted from tutorial dependency to independent engineering judgment.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {STUDENT_STORIES.map((story, idx) => (
                <article
                  key={story.id}
                  data-dcg-reveal
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  onPointerMove={handleCardSpotlight}
                  className="dcg-reveal dcg-card flex flex-col gap-4 p-6"
                >
                  <div className="flex items-center gap-4">
                    <AvatarImage
                      src={story.avatarUrl}
                      alt={story.name}
                      initials={story.initials}
                      sizeClass="h-16 w-16"
                    />
                    <div>
                      <h3 className="font-heading text-[18px] font-bold text-white">{story.name}</h3>
                      <p className="text-[12px] tracking-[0.04em] text-[#b8c7c7]">
                        {story.cohort} · {story.track}
                      </p>
                    </div>
                  </div>

                  <p className="text-[15px] leading-relaxed text-[#b8c7c7]">“{story.quote}”</p>

                  <Link
                    href={`/stories/${story.slug}`}
                    className="mt-auto inline-flex min-h-[44px] w-full items-center justify-between gap-2 border border-[#b8c7c7]/22 bg-black px-4 py-3 text-[14px] font-semibold text-white transition-colors duration-150 hover:border-[#00c97d] hover:text-[#00c97d]"
                  >
                    <span>Open full story</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* YouTube Free Courses */}
        <section
          id="courses"
          className="border-t border-[#b8c7c7]/22 py-16 lg:py-24"
          aria-labelledby="courses-heading"
        >
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-8 lg:px-12">
            <div className="dcg-reveal mb-12 flex max-w-[760px] flex-col gap-4" data-dcg-reveal>
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00c97d]">
                04 — Open Curriculum
              </span>
              <h2 id="courses-heading" className="font-heading text-[clamp(32px,4.2vw,48px)] font-bold">
                YouTube Free Courses
              </h2>
              <p className="text-[18px] text-[#b8c7c7]">
                Public YouTube playlists so you can evaluate our teaching clarity and depth before committing.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {FREE_COURSES.map((course, idx) => {
                const isSaved = savedCourseIds.includes(course.id);
                return (
                  <article
                    key={course.id}
                    data-dcg-reveal
                    style={{ transitionDelay: `${idx * 80}ms` }}
                    onPointerMove={handleCardSpotlight}
                    className="dcg-reveal dcg-card flex flex-col gap-4 p-6"
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedCourse(course)}
                      className="group relative aspect-video w-full cursor-pointer overflow-hidden border border-[#b8c7c7]/22 bg-black text-left"
                      aria-label={`Preview syllabus for ${course.title}`}
                    >
                      {course.thumbType === 'image' && course.thumbnailUrl ? (
                        <img
                          src={course.thumbnailUrl}
                          alt={course.title}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="h-full w-full transition-transform duration-300 group-hover:scale-105">
                          <ArchitectureThumb />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[12px] text-white">
                        <span className="inline-flex items-center gap-1.5 font-medium">
                          <Play className="h-3.5 w-3.5 fill-[#00c97d] text-[#00c97d]" />
                          <span>{course.duration} · YouTube</span>
                        </span>
                        <span className="text-[#b8c7c7] tabular-nums">{course.lessonCount} lessons</span>
                      </div>
                    </button>

                    <div className="flex items-start justify-between gap-2">
                      <span className="text-[12px] font-medium text-[#b8c7c7]">
                        {course.level} · Free Playlist
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleSaveCourse(course.id)}
                        aria-label={isSaved ? `Remove ${course.title} from saved list` : `Save ${course.title}`}
                        aria-pressed={isSaved}
                        className={`inline-flex min-h-[32px] min-w-[32px] cursor-pointer items-center justify-center transition-colors ${
                          isSaved ? 'text-[#00c97d]' : 'text-[#b8c7c7] hover:text-[#00c97d]'
                        }`}
                      >
                        <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
                      </button>
                    </div>

                    <h3 className="font-heading text-[22px] font-bold leading-tight text-white">{course.title}</h3>
                    <p className="text-[14px] leading-relaxed text-[#b8c7c7]">{course.description}</p>

                    <div className="mt-auto grid grid-cols-1 gap-2 sm:grid-cols-2">
                      <button
                        type="button"
                        onClick={() => setSelectedCourse(course)}
                        className="inline-flex min-h-[44px] cursor-pointer items-center justify-center border border-[#b8c7c7]/22 bg-black px-3 py-2 text-[13px] font-semibold text-white transition-colors hover:border-[#00c97d] hover:text-[#00c97d]"
                      >
                        View Syllabus
                      </button>
                      <a
                        href={course.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 border border-[#008673] bg-[#008673]/25 px-3 py-2 text-[13px] font-semibold text-white transition-colors hover:border-[#00c97d] hover:bg-[#008673]"
                      >
                        <span>YouTube</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* Who is DCG for? */}
        <section
          id="audience"
          className="border-t border-[#b8c7c7]/22 py-16 lg:py-24"
          aria-labelledby="audience-heading"
        >
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-8 lg:px-12">
            <div className="dcg-reveal mb-12 flex max-w-[760px] flex-col gap-4" data-dcg-reveal>
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00c97d]">
                05 — Fit &amp; Readiness
              </span>
              <h2 id="audience-heading" className="font-heading text-[clamp(32px,4.2vw,48px)] font-bold">
                Who is DCG for?
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {AUDIENCE_ITEMS.map((item, idx) => (
                <article
                  key={item.index}
                  data-dcg-reveal
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  onPointerMove={handleCardSpotlight}
                  className="dcg-reveal dcg-card flex flex-col gap-4 p-6"
                >
                  <span
                    className="font-heading text-[32px] font-bold leading-none text-[#cc3366] tabular-nums"
                    aria-hidden="true"
                  >
                    {item.index}
                  </span>
                  <h3 className="font-heading text-[24px] font-bold leading-tight text-white">{item.title}</h3>
                  <p className="text-[15px] leading-relaxed text-[#b8c7c7]">{item.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Projects */}
        <section
          id="projects"
          className="border-t border-[#b8c7c7]/22 py-16 lg:py-24"
          aria-labelledby="projects-heading"
        >
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-8 lg:px-12">
            <div className="dcg-reveal mb-12 flex max-w-[760px] flex-col gap-4" data-dcg-reveal>
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00c97d]">
                06 — Applied Craft
              </span>
              <h2 id="projects-heading" className="font-heading text-[clamp(32px,4.2vw,48px)] font-bold">
                Projects that helped our students
              </h2>
            </div>

            <div ref={projectsParallaxRef} className="grid grid-cols-1 gap-6 will-change-transform md:grid-cols-2">
              {STUDENT_PROJECTS.map((project, idx) => (
                <article
                  key={project.id}
                  data-dcg-reveal
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  onPointerMove={handleCardSpotlight}
                  className="dcg-reveal dcg-card flex flex-col gap-4 p-6"
                >
                  <p className="text-[12px] font-medium tracking-[0.04em] text-[#00c97d]">{project.stack}</p>
                  <h3 className="font-heading text-[24px] font-bold leading-tight text-white">{project.title}</h3>
                  <p className="text-[15px] leading-relaxed text-[#b8c7c7]">{project.summary}</p>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="mt-auto inline-flex min-h-[44px] w-full cursor-pointer items-center justify-between border border-[#b8c7c7]/22 bg-black px-4 py-3 text-[14px] font-semibold text-white transition-colors hover:border-[#00c97d] hover:text-[#00c97d]"
                  >
                    <span>Inspect architecture</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0" />
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Honest Filter */}
        <section
          id="fit-comparison"
          className="border-t border-[#b8c7c7]/22 py-16 lg:py-24"
          aria-labelledby="comparison-heading"
        >
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-8 lg:px-12">
            <div className="dcg-reveal mb-12 flex max-w-[760px] flex-col gap-4" data-dcg-reveal>
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00c97d]">
                07 — Honest Filter
              </span>
              <h2 id="comparison-heading" className="font-heading text-[clamp(32px,4.2vw,48px)] font-bold">
                Why you should and shouldn’t join DCG
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <article
                data-dcg-reveal
                onPointerMove={handleCardSpotlight}
                className="dcg-reveal dcg-card dcg-panel-should flex flex-col gap-5 p-6 md:p-8"
              >
                <h3 className="font-heading text-[24px] font-bold text-white">Why you should join</h3>
                <ul className="flex flex-col gap-3.5 text-[15px] leading-relaxed text-[#b8c7c7]">
                  {SHOULD_JOIN_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="font-bold text-[#00c97d]" aria-hidden="true">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>

              <article
                data-dcg-reveal
                style={{ transitionDelay: '80ms' }}
                onPointerMove={handleCardSpotlight}
                className="dcg-reveal dcg-card dcg-panel-shouldnt flex flex-col gap-5 p-6 md:p-8"
              >
                <h3 className="font-heading text-[24px] font-bold text-white">Why you shouldn’t join</h3>
                <ul className="flex flex-col gap-3.5 text-[15px] leading-relaxed text-[#b8c7c7]">
                  {SHOULDNT_JOIN_ITEMS.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="font-bold text-[#ff7a9c]" aria-hidden="true">
                        ✕
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </div>
          </div>
        </section>

        {/* Companies Slider */}
        <section
          id="companies"
          className="border-t border-[#b8c7c7]/22 py-16 lg:py-24"
          aria-labelledby="companies-heading"
        >
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-8 lg:px-12">
            <div className="dcg-reveal mb-10 flex max-w-[760px] flex-col gap-4" data-dcg-reveal>
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00c97d]">
                08 — Industry Context
              </span>
              <h2 id="companies-heading" className="font-heading text-[clamp(32px,4.2vw,48px)] font-bold">
                Companies &amp; Engineering Domains
              </h2>
            </div>

            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <span className="text-[12px] tracking-[0.04em] text-[#b8c7c7] tabular-nums" aria-live="polite">
                Slide {slideIdx + 1} of {COMPANIES_CONTEXT.length}
              </span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => goSlide(slideIdx - 1)}
                  disabled={slideIdx === 0}
                  aria-label="Previous domain"
                  className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-[#b8c7c7]/22 bg-[#072122] text-white transition-colors hover:border-[#00c97d] disabled:cursor-not-allowed disabled:text-[#8a9a9a] disabled:hover:border-[#b8c7c7]/22"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goSlide(slideIdx + 1)}
                  disabled={slideIdx === COMPANIES_CONTEXT.length - 1}
                  aria-label="Next domain"
                  className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center border border-[#b8c7c7]/22 bg-[#072122] text-white transition-colors hover:border-[#00c97d] disabled:cursor-not-allowed disabled:text-[#8a9a9a] disabled:hover:border-[#b8c7c7]/22"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div
              ref={sliderTrackRef}
              role="region"
              aria-roledescription="carousel"
              aria-label="Engineering domains carousel"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') {
                  e.preventDefault();
                  goSlide(slideIdx + 1);
                }
                if (e.key === 'ArrowLeft') {
                  e.preventDefault();
                  goSlide(slideIdx - 1);
                }
              }}
              className="dcg-slider-track grid snap-x snap-mandatory grid-flow-col auto-cols-[minmax(250px,300px)] gap-4 overflow-x-auto pb-4 focus:outline-2 focus:outline-[#00c97d]"
            >
              {COMPANIES_CONTEXT.map((item, idx) => (
                <article
                  key={item.id}
                  onClick={() => goSlide(idx)}
                  className={`flex min-h-[164px] cursor-pointer snap-start flex-col justify-between gap-3 border bg-[#072122] p-6 transition-colors duration-150 ${
                    idx === slideIdx ? 'border-[#00c97d]' : 'border-[#b8c7c7]/22 hover:border-[#00c97d]'
                  }`}
                >
                  <span className="text-[12px] font-medium text-[#00c97d]">{item.sector}</span>
                  <div>
                    <h3 className="font-heading text-[20px] font-bold text-white">{item.name}</h3>
                    <p className="mt-1 text-[13px] text-[#b8c7c7]">{item.focus}</p>
                  </div>
                  <p className="text-[12px] text-[#8a9a9a]">{item.roles}</p>
                </article>
              ))}
            </div>

            <p className="mt-4 border-l-2 border-[#00c97d] bg-[#072122] px-4 py-3 text-[14px] text-[#b8c7c7]">
              <strong className="text-white">Disclosure:</strong> Listing any company or industry domain here does not
              imply job placement, hiring partnerships, or guaranteed referrals.
            </p>
          </div>
        </section>

        {/* How we differ */}
        <section
          id="difference"
          className="border-t border-[#b8c7c7]/22 py-16 lg:py-24"
          aria-labelledby="differ-heading"
        >
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-8 lg:px-12">
            <div className="dcg-reveal mb-12 flex max-w-[760px] flex-col gap-4" data-dcg-reveal>
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00c97d]">
                09 — Philosophy
              </span>
              <h2 id="differ-heading" className="font-heading text-[clamp(32px,4.2vw,48px)] font-bold">
                How we differ from others
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {DIFFERENTIATORS.map((item, idx) => (
                <article
                  key={item.title}
                  data-dcg-reveal
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  onPointerMove={handleCardSpotlight}
                  className="dcg-reveal dcg-card flex flex-col gap-4 p-6 md:p-8"
                >
                  <h3 className="font-heading text-[24px] font-bold text-white">{item.title}</h3>
                  <p className="text-[14px] text-[#b8c7c7]">
                    <strong className="text-white">Typical:</strong> {item.typical}
                  </p>
                  <p className="text-[15px] text-white">
                    <strong className="text-[#00c97d]">DCG:</strong> {item.dcg}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Google Reviews */}
        <section
          id="reviews"
          className="border-t border-[#b8c7c7]/22 py-16 lg:py-24"
          aria-labelledby="reviews-heading"
        >
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-8 lg:px-12">
            <div className="dcg-reveal mb-12 flex max-w-[760px] flex-col gap-4" data-dcg-reveal>
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00c97d]">
                10 — External Feedback
              </span>
              <h2 id="reviews-heading" className="font-heading text-[clamp(32px,4.2vw,48px)] font-bold">
                Google Reviews
              </h2>
            </div>

            <div
              data-dcg-reveal
              onPointerMove={handleCardSpotlight}
              className="dcg-reveal dcg-card mb-6 flex flex-col justify-between gap-4 p-6 sm:flex-row sm:items-center"
            >
              <div className="flex items-center gap-4">
                <span className="font-heading text-[40px] font-bold leading-none text-white tabular-nums">5.0</span>
                <div>
                  <div className="flex items-center gap-1 text-[#00c97d]" aria-label="5 out of 5 stars">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="mt-1 text-[13px] text-[#b8c7c7]">
                    Representative learner feedback format · Verified profile linked on launch
                  </p>
                </div>
              </div>
              <span className="text-[12px] font-medium text-[#b8c7c7] tabular-nums">
                {LEARNER_REVIEWS.length} featured reviews
              </span>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {LEARNER_REVIEWS.map((review, idx) => (
                <article
                  key={review.id}
                  data-dcg-reveal
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  onPointerMove={handleCardSpotlight}
                  className="dcg-reveal dcg-card flex flex-col gap-4 p-6"
                >
                  <div className="flex items-center justify-between gap-2 text-[12px] text-[#b8c7c7]">
                    <div className="flex items-center gap-0.5 text-[#00c97d]" aria-label={`${review.rating} stars`}>
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-current" />
                      ))}
                    </div>
                    <span>{review.date}</span>
                  </div>
                  <p className="text-[15px] leading-relaxed text-[#b8c7c7]">“{review.comment}”</p>
                  <div className="mt-auto border-t border-[#b8c7c7]/22 pt-3">
                    <p className="font-heading text-[15px] font-bold text-white">{review.author}</p>
                    <p className="text-[12px] text-[#b8c7c7]">{review.context}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="border-t border-[#b8c7c7]/22 py-16 lg:py-24" aria-labelledby="faq-heading">
          <div className="mx-auto w-full max-w-[1280px] px-4 md:px-8 lg:px-12">
            <div className="dcg-reveal mb-12 flex max-w-[760px] flex-col gap-4" data-dcg-reveal>
              <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00c97d]">
                11 — Questions
              </span>
              <h2 id="faq-heading" className="font-heading text-[clamp(32px,4.2vw,48px)] font-bold">
                FAQ
              </h2>
            </div>

            <div className="flex max-w-[880px] flex-col gap-3">
              {FAQ_ITEMS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const panelId = `${faq.id}-panel`;
                return (
                  <div
                    key={faq.id}
                    className={`border bg-[#072122] transition-colors duration-150 ${
                      isOpen ? 'border-[#00c97d]' : 'border-[#b8c7c7]/22 hover:border-[#00c97d]'
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        onClick={() => toggleFaq(faq.id)}
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left font-heading text-[18px] font-semibold text-white transition-colors hover:text-[#00c97d]"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#00c97d] transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                    </h3>
                    {isOpen && (
                      <div id={panelId} className="px-6 pb-6 text-[15px] leading-relaxed text-[#b8c7c7]">
                        <p>{faq.answer}</p>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <DetailModal
        course={selectedCourse}
        project={selectedProject}
        isSaved={selectedCourse ? savedCourseIds.includes(selectedCourse.id) : false}
        onToggleSaveCourse={toggleSaveCourse}
        onRequestCallback={() => openModal('callback')}
        onClose={() => {
          setSelectedCourse(null);
          setSelectedProject(null);
        }}
      />
    </>
  );
}
