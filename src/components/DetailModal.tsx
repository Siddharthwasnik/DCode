'use client';

import { Bookmark, ExternalLink, X } from 'lucide-react';
import { useEffect, useRef } from 'react';
import type { FreeCourse, StudentProject } from '../data/dcgData';
import { ArchitectureThumb } from './ArchitectureThumb';

interface DetailModalProps {
  course: FreeCourse | null;
  project: StudentProject | null;
  isSaved: boolean;
  onToggleSaveCourse: (courseId: string) => void;
  onRequestCallback: () => void;
  onClose: () => void;
}

export function DetailModal({
  course,
  project,
  isSaved,
  onToggleSaveCourse,
  onRequestCallback,
  onClose,
}: DetailModalProps) {
  const closeRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!course && !project) return;
    const frame = requestAnimationFrame(() => closeRef.current?.focus());
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', handleKey);
    };
  }, [course, project, onClose]);

  if (!course && !project) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-black/88 p-4 backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="dcg-detail-title"
        className="max-h-[90vh] w-full max-w-[640px] overflow-y-auto border border-[#00c97d] bg-[#072122] p-6"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <span className="text-[12px] font-semibold uppercase tracking-[0.14em] text-[#00c97d]">
              {course ? 'Free Course Syllabus' : 'Project Breakdown'}
            </span>
            <h2 id="dcg-detail-title" className="mt-1 font-heading text-[26px] font-bold text-white">
              {course ? course.title : project?.title}
            </h2>
            <p className="mt-1 text-[13px] text-[#b8c7c7]">
              {course
                ? `${course.level} · ${course.duration} · ${course.lessonCount} lessons`
                : project?.stack}
            </p>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center border border-[#b8c7c7]/22 bg-black text-white transition-colors hover:border-[#00c97d]"
            aria-label="Close dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {course && (
          <div className="flex flex-col gap-6">
            <div className="aspect-video w-full overflow-hidden border border-[#b8c7c7]/22 bg-black">
              {course.thumbType === 'image' && course.thumbnailUrl ? (
                <img
                  src={course.thumbnailUrl}
                  alt={course.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <ArchitectureThumb />
              )}
            </div>

            <p className="text-[15px] leading-relaxed text-[#b8c7c7]">{course.description}</p>

            <div>
              <h3 className="mb-3 font-heading text-[16px] font-bold text-white">Playlist modules</h3>
              <div className="border-t border-[#b8c7c7]/22">
                {course.chapters.map((chapter) => (
                  <div
                    key={chapter.index}
                    className="flex items-center justify-between gap-4 border-b border-[#b8c7c7]/22 py-3 text-[14px]"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-[12px] text-[#00c97d]">{chapter.index}</span>
                      <span className="text-white">{chapter.title}</span>
                    </div>
                    <span className="shrink-0 font-mono text-[12px] text-[#b8c7c7] tabular-nums">
                      {chapter.length}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-2 font-heading text-[16px] font-bold text-white">What you’ll practice</h3>
              <ul className="flex flex-col gap-2 text-[14px] text-[#b8c7c7]">
                {course.takeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-0.5 text-[#00c97d]" aria-hidden="true">
                      ✓
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 border-t border-[#b8c7c7]/22 pt-5">
              <a
                href={course.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#008673] bg-[#008673] px-5 py-2.5 text-[14px] font-semibold text-white transition-colors hover:border-[#00c97d] hover:bg-black"
              >
                <span>Open on YouTube</span>
                <ExternalLink className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={() => onToggleSaveCourse(course.id)}
                className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 border px-5 py-2.5 text-[14px] font-semibold transition-colors ${
                  isSaved
                    ? 'border-[#00c97d] bg-black text-[#00c97d]'
                    : 'border-[#b8c7c7]/22 bg-black text-white hover:border-[#00c97d]'
                }`}
              >
                <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
                <span>{isSaved ? 'Saved to List' : 'Save Course'}</span>
              </button>
            </div>
          </div>
        )}

        {project && (
          <div className="flex flex-col gap-5">
            <div className="border-t border-[#b8c7c7]/22 pt-4">
              <h3 className="font-heading text-[15px] font-bold text-[#00c97d]">Problem context</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[#b8c7c7]">{project.problem}</p>
            </div>

            <div className="border-t border-[#b8c7c7]/22 pt-4">
              <h3 className="font-heading text-[15px] font-bold text-[#00c97d]">Core architecture</h3>
              <p className="mt-1.5 text-[15px] leading-relaxed text-[#b8c7c7]">{project.architecture}</p>
            </div>

            <div className="border-t border-[#b8c7c7]/22 pt-4">
              <h3 className="font-heading text-[15px] font-bold text-white">Engineering trade-offs</h3>
              <ul className="mt-2 flex flex-col gap-2 text-[14px] text-[#b8c7c7]">
                {project.tradeoffs.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="mt-0.5 text-[#cc3366]" aria-hidden="true">
                      →
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border border-[#00c97d]/40 bg-black p-4">
              <p className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#00c97d]">Learning outcome</p>
              <p className="mt-1 text-[14px] text-white">{project.outcome}</p>
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestCallback();
                }}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center border border-[#008673] bg-[#008673] px-5 py-2.5 text-[14px] font-semibold text-white hover:border-[#00c97d] hover:bg-black"
              >
                Ask About Project Track
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center border border-[#b8c7c7]/22 bg-black px-5 py-2.5 text-[14px] font-semibold text-[#b8c7c7] hover:border-[#00c97d] hover:text-white"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
