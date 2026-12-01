import { scientificKeywords } from '../../content/scientific';
import { useLocale } from '../../i18n/locale-context';

export function ScientificGlossary() {
  const { locale } = useLocale();
  const english = locale === 'en';
  const entries = scientificKeywords.slice(0, 14);

  return (
    <details className="science-glossary" id="glossar">
      <summary>{english ? 'Scientific glossary' : 'Wissenschaftliches Glossar'}</summary>
      <p className="science-glossary__intro">
        {english
          ? 'Working definitions used in this reportage. They are not a substitute for medical advice.'
          : 'Arbeitsdefinitionen aus dieser Reportage. Sie ersetzen keine medizinische Beratung.'}
      </p>
      <dl>
        {entries.map((entry) => (
          <div key={entry.id} className="science-glossary__item">
            <dt>{english ? entry.en[0] : entry.de[0]}</dt>
            <dd>
              {(english ? entry.en.slice(1) : entry.de.slice(1)).join(' · ')}
            </dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
