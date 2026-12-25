import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { StoryPageClient } from '@/components/StoryPageClient';
import { STUDENT_STORIES } from '@/data/dcgData';

interface StoryRouteProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return STUDENT_STORIES.map((story) => ({
    slug: story.slug,
  }));
}

export async function generateMetadata({ params }: StoryRouteProps): Promise<Metadata> {
  const { slug } = await params;
  const story = STUDENT_STORIES.find((s) => s.slug === slug);
  if (!story) {
    return {
      title: 'Story Not Found — DCode Gurukul (DCG)',
    };
  }
  return {
    title: `${story.name} — Student Story | DCode Gurukul (DCG)`,
    description: story.quote,
    openGraph: {
      title: `${story.name} — ${story.track} | DCode Gurukul`,
      description: story.quote,
      type: 'article',
    },
  };
}

export default async function StoryPage({ params }: StoryRouteProps) {
  const { slug } = await params;
  const story = STUDENT_STORIES.find((s) => s.slug === slug);
  if (!story) notFound();

  return <StoryPageClient story={story} allStories={STUDENT_STORIES} />;
}
