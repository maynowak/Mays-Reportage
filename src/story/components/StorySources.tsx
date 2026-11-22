import type { Source } from '../../content/types';
import { sourceLabel } from '../../content/types';
import { useLocale } from '../../i18n/locale-context';
import { IconExternal } from '../../components/ui/icons';

export function StorySources({ sources }: { sources: Source[] }) {
  const { locale, messages } = useLocale();

  return (
    <section className="story-sources" id="quellen" aria-labelledby="quellen-title">
      <p className="section-kicker">{messages.story.sourcesKicker}</p>
      <h2 id="quellen-title">{messages.story.sourcesTitle}</h2>
      <p className="story-sources__intro">{messages.story.sourcesIntro}</p>
      <ol className="source-list">
        {sources.map((source) => (
          <li
            key={source.id}
            className="source-list__item"
            id={`quelle-${source.id.toLowerCase()}`}
          >
            <span className="source-list__id">{source.id}</span>
            <div>
              <span className="source-list__label">{sourceLabel(source, locale)}</span>
              <a
                className="source-list__link"
                href={source.url}
                target="_blank"
                rel="noreferrer noopener"
              >
                {messages.story.openOriginalSource}
                <IconExternal className="source-list__icon" />
              </a>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
