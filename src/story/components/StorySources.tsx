import type { Source } from '../../content/types';
import { sourceLabel } from '../../content/types';
import { getScientificReference } from '../../content/scientific';
import { useLocale } from '../../i18n/locale-context';
import { IconExternal } from '../../components/ui/icons';

const TYPE_LABELS: Record<string, { de: string; en: string }> = {
  study: { de: 'Studie', en: 'Study' },
  'systematic-review': { de: 'Systematische Übersicht', en: 'Systematic review' },
  guideline: { de: 'Leitlinie', en: 'Guideline' },
  reportage: { de: 'Reportage', en: 'Reportage' },
  documentary: { de: 'Dokumentation', en: 'Documentary' },
  'patient-information': { de: 'Patienteninformation', en: 'Patient information' },
  'institutional-publication': { de: 'Institutionelle Publikation', en: 'Institutional publication' },
  'regulatory-document': { de: 'Regulatorisches Dokument', en: 'Regulatory document' },
};

export function StorySources({ sources }: { sources: Source[] }) {
  const { locale, messages } = useLocale();
  const english = locale === 'en';

  return (
    <section className="story-sources" id="quellen" aria-labelledby="quellen-title">
      <p className="section-kicker">{messages.story.sourcesKicker}</p>
      <h2 id="quellen-title">{messages.story.sourcesTitle}</h2>
      <p className="story-sources__intro">{messages.story.sourcesIntro}</p>
      <ol className="source-list">
        {sources.map((source) => {
          const scientific = getScientificReference(source.id);
          const typeLabel = scientific ? TYPE_LABELS[scientific.type] : undefined;
          return (
            <li
              key={source.id}
              className="source-list__item"
              id={`quelle-${source.id.toLowerCase()}`}
            >
              <span className="source-list__id">{source.id}</span>
              <div>
                <span className="source-list__label">{sourceLabel(source, locale)}</span>
                {scientific && (
                  <>
                    <div className="source-list__meta">
                      {typeLabel && <span>{english ? typeLabel.en : typeLabel.de}</span>}
                      {scientific.institution && <span>{scientific.institution}</span>}
                      {scientific.publicationDate && <span>{scientific.publicationDate}</span>}
                      <span>{scientific.evidenceLevel}</span>
                    </div>
                    <p className="source-list__summary">
                      {english ? scientific.editorialSummary.en : scientific.editorialSummary.de}
                    </p>
                    {scientific.medicalReviewStatus === 'requires-medical-review' && (
                      <p className="source-list__review">
                        {english ? 'Medical review pending' : 'Medizinische Fachprüfung ausstehend'}
                      </p>
                    )}
                  </>
                )}
                <div className="source-list__links">
                  <a
                    className="source-list__link"
                    href={source.url}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    {messages.story.openOriginalSource}
                    <IconExternal className="source-list__icon" />
                  </a>
                  {scientific?.doi && (
                    <a
                      className="source-list__link source-list__link--doi"
                      href={`https://doi.org/${scientific.doi}`}
                      target="_blank"
                      rel="noreferrer noopener"
                    >
                      DOI {scientific.doi}
                      <IconExternal className="source-list__icon" />
                    </a>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
