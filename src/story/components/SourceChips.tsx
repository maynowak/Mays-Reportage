import type { Source } from '../../content/types';
import { sourceLabel } from '../../content/types';
import { formatTemplate } from '../../i18n/format';
import { useLocale } from '../../i18n/locale-context';

export function SourceChips({
  ids,
  sources,
}: {
  ids: string[];
  sources: Source[];
}) {
  const { locale, messages } = useLocale();
  const byId = new Map(sources.map((source) => [source.id, source]));
  if (ids.length === 0) return null;

  return (
    <div className="source-chips" aria-label={messages.story.sourceChipsLabel}>
      <span className="source-chips__label">{messages.story.sourceChipsLabel}:</span>
      {ids.map((id) => {
        const source = byId.get(id);
        if (!source) {
          return (
            <span key={id} className="source-chip source-chip--missing">
              {id}
            </span>
          );
        }
        return (
          <a
            key={id}
            className="source-chip"
            href={`#quelle-${id.toLowerCase()}`}
            aria-label={formatTemplate(messages.story.sourceChipAria, {
              id,
              label: sourceLabel(source, locale),
            })}
          >
            {id}
          </a>
        );
      })}
    </div>
  );
}
