import type { CSSProperties } from 'react';
import type { EvidenceChapter } from '../../types';
import type { Source } from '../../../content/types';
import { useLocale } from '../../../i18n/locale-context';
import { InfoDialog } from '../InfoDialog';
import { SourceChips } from '../SourceChips';

export function EvidenceView({
  chapter,
  sources,
  reducedMotion,
}: {
  chapter: EvidenceChapter;
  sources: Source[];
  reducedMotion: boolean;
}) {
  const { messages } = useLocale();

  return (
    <div className="evidence-view">
      <div className="evidence-metrics">
        {chapter.metrics.map((metric) => (
          <article key={metric.id} className="metric-card" aria-labelledby={`${metric.id}-label`}>
            <p className="metric-card__value">{metric.display}</p>
            <h3 id={`${metric.id}-label`}>{metric.label}</h3>
            <p className="metric-card__denominator">{metric.denominator}</p>
            <div className="metric-bar" aria-hidden="true">
              <span
                className={reducedMotion ? 'is-static' : undefined}
                style={{ '--metric-value': `${metric.value}%` } as CSSProperties}
              />
            </div>
            <p className="metric-card__caveat">{metric.caveat}</p>
            <SourceChips ids={metric.sourceIds} sources={sources} />
          </article>
        ))}
      </div>

      <div className="evidence-grid">
        <section className="evidence-panel" aria-labelledby="evidence-limits-title">
          <div className="evidence-panel__head">
            <h3 id="evidence-limits-title">{messages.story.evidenceLimitsTitle}</h3>
            <InfoDialog
              title={messages.story.evidenceGlossaryTitle}
              trigger={messages.story.evidenceGlossaryTrigger}
            >
              <dl className="term-list">
                <dt>{messages.story.evidenceRetrospective}</dt>
                <dd>{messages.story.evidenceRetrospectiveText}</dd>
                <dt>{messages.story.evidenceObservational}</dt>
                <dd>{messages.story.evidenceObservationalText}</dd>
                <dt>{messages.story.evidenceRandomised}</dt>
                <dd>{messages.story.evidenceRandomisedText}</dd>
              </dl>
            </InfoDialog>
          </div>
          <ul className="bullet-block">
            {chapter.limitations.map((limitation) => (
              <li key={limitation}>{limitation}</li>
            ))}
          </ul>
        </section>

        <aside className="story-callout story-callout--warning" aria-labelledby="adverse-title">
          <h3 id="adverse-title">{chapter.adverse.title}</h3>
          <p>{chapter.adverse.text}</p>
          <SourceChips ids={chapter.adverse.sourceIds} sources={sources} />
        </aside>
      </div>

      <p className="evidence-note">{messages.story.evidenceNote}</p>
    </div>
  );
}
