import type { Locale } from '../i18n/types';
import { getMessages } from '../i18n/messages';
import { STATIC_ROUTES } from '../i18n/routes';
import type { Reportage, Source } from './types';
import { sourceLabel } from './types';
import { getStory } from './stories';
import type { Story, StoryChapter } from '../story/types';
import { getScientificReference, scientificKeywords, scientificReferences } from './scientific';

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

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function renderSource(source: Source, locale: Locale, includeSummary: boolean): string {
  const scientific = getScientificReference(source.id);
  const label = sourceLabel(source, locale);
  const type = scientific ? TYPE_LABELS[scientific.type]?.[locale] : undefined;
  const summary = scientific
    ? locale === 'en'
      ? scientific.editorialSummary.en
      : scientific.editorialSummary.de
    : '';
  const review =
    scientific?.medicalReviewStatus === 'requires-medical-review'
      ? `<em>${locale === 'en' ? 'Medical review pending' : 'Medizinische Fachprüfung ausstehend'}</em>`
      : '';
  return `<li><strong>${escapeHtml(source.id)}</strong> ${escapeHtml(label)}${
    type ? ` <span>${escapeHtml(type)}</span>` : ''
  }${scientific?.institution ? ` <span>${escapeHtml(scientific.institution)}</span>` : ''}${
    includeSummary && summary ? `<p>${escapeHtml(summary)}</p>` : ''
  }${review}<p><a href="${escapeHtml(source.url)}" rel="noreferrer noopener">${
    locale === 'en' ? 'Open original source' : 'Originalquelle öffnen'
  }</a>${
    scientific?.doi
      ? ` · <a href="https://doi.org/${escapeHtml(scientific.doi)}" rel="noreferrer noopener">DOI ${escapeHtml(scientific.doi)}</a>`
      : ''
  }</p></li>`;
}

function renderFurtherReference(id: string, locale: Locale): string {
  const reference = scientificReferences.find((item) => item.id === id);
  if (!reference) return '';
  const summary = locale === 'en' ? reference.editorialSummary.en : reference.editorialSummary.de;
  const review =
    reference.medicalReviewStatus === 'requires-medical-review'
      ? `<em>${locale === 'en' ? 'Medical review pending' : 'Medizinische Fachprüfung ausstehend'}</em>`
      : '';
  return `<li><strong>${escapeHtml(reference.id)}</strong> ${escapeHtml(reference.originalTitle)}${
    reference.institution ? ` — <span>${escapeHtml(reference.institution)}</span>` : ''
  }${reference.publicationDate ? `, ${escapeHtml(reference.publicationDate)}` : ''}<p>${escapeHtml(summary)}</p>${review}<p><a href="${escapeHtml(reference.url)}" rel="noreferrer noopener">${
    locale === 'en' ? 'Open reference' : 'Referenz öffnen'
  }</a>${
    reference.doi
      ? ` · <a href="https://doi.org/${escapeHtml(reference.doi)}" rel="noreferrer noopener">DOI ${escapeHtml(reference.doi)}</a>`
      : ''
  }</p></li>`;
}

function renderChapter(chapter: StoryChapter, locale: Locale): string {
  const heading = `<p>${escapeHtml(chapter.kicker)}</p>${
    chapter.question ? `<p>${escapeHtml(chapter.question)}</p>` : ''
  }<h2>${escapeHtml(chapter.title)}</h2><p>${escapeHtml(chapter.lead)}</p>`;
  switch (chapter.kind) {
    case 'intro':
      return `<section id="${escapeHtml(chapter.id)}">${heading}${chapter.paragraphs
        .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
        .join('')}${
        chapter.pullquote
          ? `<blockquote><p>${escapeHtml(chapter.pullquote.text)}</p><cite>${escapeHtml(chapter.pullquote.attribution)}</cite></blockquote>`
          : ''
      }</section>`;
    case 'phage-cycle':
      return `<section id="${escapeHtml(chapter.id)}">${heading}${chapter.stages
        .map(
          (stage) =>
            `<h3>${escapeHtml(stage.title)}</h3><p>${escapeHtml(stage.short)} ${escapeHtml(stage.detail)}</p>`,
        )
        .join('')}<p>${escapeHtml(chapter.caption)}</p></section>`;
    case 'process':
      return `<section id="${escapeHtml(chapter.id)}">${heading}${chapter.steps
        .map((step) => `<h3>${escapeHtml(step.title)}</h3><p>${escapeHtml(step.text)}</p>`)
        .join('')}<p><strong>${locale === 'en' ? 'Important' : 'Wichtig'}:</strong> ${escapeHtml(chapter.warning)}</p></section>`;
    case 'timeline':
      return `<section id="${escapeHtml(chapter.id)}">${heading}${chapter.events
        .map(
          (event) =>
            `<h3>${escapeHtml(event.date)} — ${escapeHtml(event.title)}</h3><p>${escapeHtml(event.text)}</p>`,
        )
        .join('')}</section>`;
    case 'evidence':
      return `<section id="${escapeHtml(chapter.id)}">${heading}${chapter.metrics
        .map(
          (metric) =>
            `<h3>${escapeHtml(metric.display)} — ${escapeHtml(metric.label)}</h3><p>${escapeHtml(metric.denominator)} ${escapeHtml(metric.caveat)}</p>`,
        )
        .join('')}<ul>${chapter.limitations
        .map((limitation) => `<li>${escapeHtml(limitation)}</li>`)
        .join('')}</ul><h3>${escapeHtml(chapter.adverse.title)}</h3><p>${escapeHtml(chapter.adverse.text)}</p></section>`;
    case 'institutions':
      return `<section id="${escapeHtml(chapter.id)}">${heading}${chapter.places
        .map(
          (place) =>
            `<h3>${escapeHtml(place.name)} — ${escapeHtml(place.location)}</h3><p>${escapeHtml(place.type)}. ${escapeHtml(place.text)}</p><p><strong>${locale === 'en' ? 'Offer' : 'Angebot'}:</strong> ${escapeHtml(place.offer)}</p>`,
        )
        .join('')}<p>${escapeHtml(chapter.caveat)}</p></section>`;
    case 'factcheck':
      return `<section id="${escapeHtml(chapter.id)}">${heading}${chapter.items
        .map(
          (item) =>
            `<h3>${escapeHtml(item.question)}</h3><p>${escapeHtml(item.answer)}</p>`,
        )
        .join('')}<p>${escapeHtml(chapter.note)}</p></section>`;
  }
}

function renderGlossary(locale: Locale): string {
  return scientificKeywords
    .map((entry) => {
      const term = locale === 'en' ? entry.en[0] : entry.de[0];
      const description = (locale === 'en' ? entry.en.slice(1) : entry.de.slice(1)).join(' · ');
      return `<dt>${escapeHtml(term)}</dt><dd>${escapeHtml(description)}</dd>`;
    })
    .join('');
}

function staticStoryFor(reportage: Reportage, locale: Locale): Story | undefined {
  return getStory(locale, reportage.slug);
}

/**
 * Renders the public reportage body from the same content/source registry as the
 * interactive React story. It is injected into #root before React mounts; React
 * replaces it on hydration, so there is no duplicate visible content.
 */
export function buildStaticReportageBody(reportage: Reportage, locale: Locale): string {
  const story = staticStoryFor(reportage, locale);
  const messages = getMessages(locale);
  const sourceIds = new Set(reportage.sources.map((source) => source.id));
  const furtherIds = scientificReferences
    .filter((reference) => !sourceIds.has(reference.id))
    .map((reference) => reference.id);
  const english = locale === 'en';
  const counterpartPath = english ? '/reportagen/bakteriophagen' : '/en/reportages/bacteriophages';
  const counterpartLabel = english ? 'Deutsch' : 'English';

  const nav = `<header><nav aria-label="${english ? 'Primary navigation' : 'Hauptnavigation'}"><a href="${STATIC_ROUTES.home[locale]}">Mays-Reportagen</a> · <a href="${STATIC_ROUTES.archive[locale]}">${escapeHtml(messages.header.nav.archive)}</a> · <a href="${counterpartPath}" hreflang="${english ? 'de' : 'en'}" lang="${english ? 'de' : 'en'}">${counterpartLabel}</a></nav></header>`;
  const chapters = story ? story.chapters.map((chapter) => renderChapter(chapter, locale)).join('') : reportage.sections
    .map(
      (section) =>
        `<section><h2>${escapeHtml(section.title)}</h2>${section.paragraphs
          .map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`)
          .join('')}</section>`,
    )
    .join('');

  return `${nav}<main><article><h1>${escapeHtml(reportage.title)}</h1><p>${escapeHtml(
    reportage.seoDescription ?? reportage.teaser,
  )}</p><p>${escapeHtml(reportage.researchDate)}</p>${chapters}<section id="quellen"><h2>${escapeHtml(
    messages.story.sourcesTitle,
  )}</h2><p>${escapeHtml(messages.story.sourcesIntro)}</p><ol>${reportage.sources
    .map((source) => renderSource(source, locale, true))
    .join('')}</ol></section>${
    furtherIds.length
      ? `<section id="weiterfuehrende-quellen"><h2>${
          english ? 'Further scientific reading' : 'Weiterführende wissenschaftliche Quellen'
        }</h2><ul>${furtherIds.map((id) => renderFurtherReference(id, locale)).join('')}</ul></section>`
      : ''
  }<section id="glossar"><h2>${
    english ? 'Scientific glossary' : 'Wissenschaftliches Glossar'
  }</h2><dl>${renderGlossary(locale)}</dl></section><section id="hinweis"><h2>${escapeHtml(
    messages.story.medicalNoteTitle,
  )}</h2><p>${escapeHtml(story?.medicalNote ?? reportage.medicalNote)}</p></section><footer><p>${escapeHtml(
    messages.story.footerText,
  )}</p></footer></article></main>`;
}
