import { useState } from 'react';
import type { InstitutionsChapter, PlaceCategory } from '../../types';
import type { Source } from '../../../content/types';
import { formatTemplate } from '../../../i18n/format';
import { useLocale } from '../../../i18n/locale-context';
import { SourceChips } from '../SourceChips';

type Filter = 'all' | PlaceCategory;

export function InstitutionsView({
  chapter,
  sources,
}: {
  chapter: InstitutionsChapter;
  sources: Source[];
}) {
  const [filter, setFilter] = useState<Filter>('all');
  const { messages } = useLocale();
  const labels = new Map(chapter.categories.map((category) => [category.id, category.label]));
  const visiblePlaces =
    filter === 'all'
      ? chapter.places
      : chapter.places.filter((place) => place.categories.includes(filter));

  const countTemplate =
    visiblePlaces.length === 1
      ? messages.story.institutionsCountSingular
      : messages.story.institutionsCountPlural;
  const countLabel =
    formatTemplate(countTemplate, { count: visiblePlaces.length }) +
    (filter === 'all'
      ? messages.story.institutionsAllSuffix
      : messages.story.institutionsCategorySuffix);

  return (
    <div className="institutions-view">
      <dl className="institution-legend">
        {chapter.categories.map((category) => (
          <div key={category.id}>
            <dt>{category.label}</dt>
            <dd>{category.description}</dd>
          </div>
        ))}
      </dl>

      <div
        className="institution-filter"
        role="group"
        aria-label={messages.story.institutionsFilterAria}
      >
        <button
          type="button"
          className={`institution-filter__button${filter === 'all' ? ' is-active' : ''}`}
          aria-pressed={filter === 'all'}
          onClick={() => setFilter('all')}
        >
          {messages.story.institutionsAll}
        </button>
        {chapter.categories.map((category) => (
          <button
            key={category.id}
            type="button"
            className={`institution-filter__button${filter === category.id ? ' is-active' : ''}`}
            aria-pressed={filter === category.id}
            onClick={() => setFilter(category.id)}
          >
            {category.label}
          </button>
        ))}
      </div>

      <p className="institution-count" aria-live="polite">
        {countLabel}
      </p>

      <div className="institution-grid">
        {visiblePlaces.map((place) => (
          <article key={place.id} className="institution-card">
            <ul className="institution-card__badges" aria-label={messages.story.institutionsCategoriesAria}>
              {place.categories.map((category) => (
                <li key={category} className="badge">
                  {labels.get(category) ?? category}
                </li>
              ))}
            </ul>
            <p className="institution-card__location">{place.location}</p>
            <h3>{place.name}</h3>
            <p className="institution-card__type">{place.type}</p>
            <p>{place.text}</p>
            <p className="institution-card__offer">
              <strong>{messages.story.institutionsOffer}</strong> {place.offer}
            </p>
            <SourceChips ids={place.sourceIds} sources={sources} />
          </article>
        ))}
      </div>

      <aside className="story-callout story-callout--warning">
        <h3>{messages.story.institutionsCaveatTitle}</h3>
        <p>{chapter.caveat}</p>
      </aside>
    </div>
  );
}
