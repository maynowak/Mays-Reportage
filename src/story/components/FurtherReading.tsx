import { scientificReferences } from '../../content/scientific';
import { useLocale } from '../../i18n/locale-context';
import { IconExternal } from '../../components/ui/icons';

export function FurtherReading({ excludeIds }: { excludeIds: string[] }) {
  const { locale } = useLocale();
  const english = locale === 'en';
  const excluded = new Set(excludeIds);
  const references = scientificReferences.filter((reference) => !excluded.has(reference.id));

  if (references.length === 0) return null;

  return (
    <section className="further-reading" id="weiterfuehrende-quellen" aria-labelledby="further-reading-title">
      <p className="section-kicker">{english ? 'Research trail' : 'Forschungsspur'}</p>
      <h2 id="further-reading-title">
        {english ? 'Further scientific reading' : 'Weiterführende wissenschaftliche Quellen'}
      </h2>
      <p className="further-reading__intro">
        {english
          ? 'Additional verified references for readers who want to go deeper. Summaries are editorial; medical review is pending where marked.'
          : 'Zusätzliche geprüfte Referenzen für Leserinnen und Leser, die tiefer einsteigen möchten. Zusammenfassungen sind redaktionell; wo markiert, steht die medizinische Fachprüfung aus.'}
      </p>
      <ul className="further-reading__list">
        {references.map((reference) => (
          <li key={reference.id} className="further-reading__item">
            <div className="further-reading__meta">
              <span>{reference.id}</span>
              <span>{reference.institution}</span>
              {reference.publicationDate && <span>{reference.publicationDate}</span>}
              <span>{reference.evidenceLevel}</span>
            </div>
            <h3>{reference.originalTitle}</h3>
            <p>{english ? reference.editorialSummary.en : reference.editorialSummary.de}</p>
            {reference.medicalReviewStatus === 'requires-medical-review' && (
              <p className="further-reading__review">
                {english ? 'Medical review pending' : 'Medizinische Fachprüfung ausstehend'}
              </p>
            )}
            <div className="further-reading__links">
              <a href={reference.url} target="_blank" rel="noreferrer noopener">
                {english ? 'Open reference' : 'Referenz öffnen'}
                <IconExternal className="source-list__icon" />
              </a>
              {reference.doi && (
                <a href={`https://doi.org/${reference.doi}`} target="_blank" rel="noreferrer noopener">
                  DOI {reference.doi}
                  <IconExternal className="source-list__icon" />
                </a>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
