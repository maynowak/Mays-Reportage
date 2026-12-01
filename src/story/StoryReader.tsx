import { Fragment } from 'react';
import { NeonButton } from '../components/ui/NeonButton';
import { ScienceBand } from '../components/science/ScienceBand';
import { IconArrow } from '../components/ui/icons';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';
import { formatTemplate } from '../i18n/format';
import { useLocale } from '../i18n/locale-context';
import type { Story } from './types';
import { ShareBar } from './components/ShareBar';
import { StoryChapterFrame } from './components/StoryChapterFrame';
import { StoryChapterNav } from './components/StoryChapterNav';
import { StorySources } from './components/StorySources';
import { ScientificGlossary } from './components/ScientificGlossary';
import { FurtherReading } from './components/FurtherReading';

export function StoryReader({
  story,
  researchDate,
}: {
  story: Story;
  researchDate: string;
}) {
  const reducedMotion = usePrefersReducedMotion();
  const { messages, staticPath } = useLocale();

  return (
    <div className="container story-layout">
      <StoryChapterNav chapters={story.chapters} />

      <article className="story" aria-label={messages.story.articleAria}>
        {story.chapters.map((chapter, index) => (
          <Fragment key={chapter.id}>
            <StoryChapterFrame
              chapter={chapter}
              sources={story.sources}
              reducedMotion={reducedMotion}
            />
            {index === 1 && <ScienceBand variant="story" />}
          </Fragment>
        ))}

        <ScienceBand variant="story-end" />

        <StorySources sources={story.sources} />
        <ScientificGlossary />
        <FurtherReading excludeIds={story.sources.map((source) => source.id)} />

        <aside className="medical-note" id="hinweis" aria-labelledby="medical-note-title">
          <span className="medical-note__icon" aria-hidden="true">
            +
          </span>
          <div>
            <h2 id="medical-note-title">{messages.story.medicalNoteTitle}</h2>
            <p>{story.medicalNote}</p>
          </div>
        </aside>

        <ShareBar title={story.title} />

        <footer className="story-footer">
          <p>
            {formatTemplate(messages.story.footerResearch, { date: researchDate })}{' '}
            {messages.story.footerText}
          </p>
          <NeonButton variant="ghost" to={staticPath('archive')}>
            {messages.story.allReportages}
            <IconArrow className="btn__icon" />
          </NeonButton>
        </footer>
      </article>
    </div>
  );
}
