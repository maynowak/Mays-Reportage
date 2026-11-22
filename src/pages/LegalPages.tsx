import { Link } from 'react-router-dom';
import {
  REQUIRED_LEGAL_FIELDS,
  isLegalComplete,
  legalInfo,
} from '../content/legal';
import { RichText } from '../i18n/RichText';
import { useLocale } from '../i18n/locale-context';
import { STATIC_ROUTES } from '../i18n/routes';
import { useSeo } from '../lib/seo';
import { buildWebPageJsonLd } from '../lib/structured-data';

function legalDate(locale: 'de' | 'en'): string {
  return locale === 'en' ? legalInfo.updated.replace(/\./g, '') : legalInfo.updated;
}

function DraftNotice() {
  const { messages } = useLocale();
  if (isLegalComplete) return null;
  return (
    <div className="draft-notice" role="status">
      <strong>{messages.legal.draftTitle}</strong>{' '}
      {messages.legal.draftBody.replace('{count}', String(REQUIRED_LEGAL_FIELDS.length))}
    </div>
  );
}

function TranslationNotice() {
  const { locale, messages } = useLocale();
  if (locale !== 'en' || !messages.legal.translationNotice) return null;
  return (
    <div className="legal-translation-note" role="note">
      {messages.legal.translationNotice}
    </div>
  );
}

function Field({ label, value }: { label: string; value: string | null }) {
  const { messages } = useLocale();
  return (
    <p className="legal-field">
      <span>{label}</span>
      <strong className={value ? undefined : 'legal-field__missing'}>
        {value ?? messages.legal.placeholder}
      </strong>
    </p>
  );
}

function EmailField() {
  const { messages } = useLocale();
  if (!legalInfo.contactEmail) {
    return <Field label={messages.legal.fieldEmail} value={null} />;
  }
  return (
    <p className="legal-field">
      <span>{messages.legal.fieldEmail}</span>
      <strong>
        <a className="inline-link" href={`mailto:${legalInfo.contactEmail}`}>
          {legalInfo.contactEmail}
        </a>
      </strong>
    </p>
  );
}

function ResponsibleAddressField() {
  const { messages } = useLocale();
  const value =
    legalInfo.responsibleAddress && legalInfo.responsibleAddress === legalInfo.operatorAddress
      ? messages.legal.fieldSameAddress
      : legalInfo.responsibleAddress;
  return <Field label={messages.legal.fieldAddress} value={value} />;
}

export function ImpressumPage() {
  const { locale, messages, staticPath } = useLocale();

  useSeo({
    title: messages.seo.imprint.title,
    description: messages.seo.imprint.description,
    canonicalPath: staticPath('imprint'),
    locale,
    alternates: STATIC_ROUTES.imprint,
    image: '/media/phagen/og-phagen.jpg',
    imageAlt: messages.common.siteName,
    noIndex: !isLegalComplete,
    jsonLd: buildWebPageJsonLd({
      name: messages.seo.imprint.title,
      description: messages.seo.imprint.description,
      path: staticPath('imprint'),
      locale,
    }),
  });

  return (
    <div className="page legal-page">
      <div className="container legal-page__inner">
        <p className="section-kicker">{messages.legal.kicker}</p>
        <h1>{messages.legal.imprint.title}</h1>
        <p className="legal-page__intro">{messages.legal.imprint.intro}</p>

        <DraftNotice />
        <TranslationNotice />

        <section className="legal-section" aria-labelledby="impressum-anbieter">
          <h2 id="impressum-anbieter">{messages.legal.imprint.providerHeading}</h2>
          <Field label={messages.legal.fieldOperator} value={legalInfo.operatorName} />
          <Field label={messages.legal.fieldAddress} value={legalInfo.operatorAddress} />
          <EmailField />
        </section>

        <section className="legal-section" aria-labelledby="impressum-verantwortlich">
          <h2 id="impressum-verantwortlich">{messages.legal.imprint.responsibleHeading}</h2>
          <p>{messages.legal.imprint.responsibleIntro}</p>
          <Field label={messages.legal.fieldName} value={legalInfo.responsiblePerson} />
          <ResponsibleAddressField />
        </section>

        <section className="legal-section" aria-labelledby="impressum-bilder">
          <h2 id="impressum-bilder">{messages.legal.imprint.imagesHeading}</h2>
          <p>
            <RichText parts={messages.legal.imprint.images} />
          </p>
        </section>

        <p className="legal-page__stand">
          {messages.legal.updatedLabel}: {legalDate(locale)}
        </p>
      </div>
    </div>
  );
}

export function PrivacyPage() {
  const { locale, messages, staticPath } = useLocale();

  useSeo({
    title: messages.seo.privacy.title,
    description: messages.seo.privacy.description,
    canonicalPath: staticPath('privacy'),
    locale,
    alternates: STATIC_ROUTES.privacy,
    image: '/media/phagen/og-phagen.jpg',
    imageAlt: messages.common.siteName,
    noIndex: !isLegalComplete,
    jsonLd: buildWebPageJsonLd({
      name: messages.seo.privacy.title,
      description: messages.seo.privacy.description,
      path: staticPath('privacy'),
      locale,
    }),
  });

  const { privacy } = messages.legal;

  return (
    <div className="page legal-page">
      <div className="container legal-page__inner">
        <p className="section-kicker">{messages.legal.kicker}</p>
        <h1>{privacy.title}</h1>
        <p className="legal-page__intro">{privacy.intro}</p>

        <DraftNotice />
        <TranslationNotice />

        <section className="legal-section" aria-labelledby="ds-verantwortlich">
          <h2 id="ds-verantwortlich">{privacy.responsibleHeading}</h2>
          <Field label={messages.legal.fieldName} value={legalInfo.operatorName} />
          <EmailField />
          <p className="legal-page__note">
            <RichText parts={privacy.responsiblePostal} />
          </p>
        </section>

        <section className="legal-section" aria-labelledby="ds-hosting">
          <h2 id="ds-hosting">{privacy.hostingHeading}</h2>
          <p>
            <RichText parts={privacy.hostingIntro} />
          </p>
          <Field label={messages.legal.fieldHosting} value={legalInfo.hostingProvider} />
          {privacy.hostingNotes.map((note, index) => (
            <p className="legal-page__note" key={index}>
              <RichText parts={note} />
            </p>
          ))}
        </section>

        <section className="legal-section" aria-labelledby="ds-keine-cookies">
          <h2 id="ds-keine-cookies">{privacy.cookiesHeading}</h2>
          <p>{privacy.cookiesText}</p>
        </section>

        <section className="legal-section" aria-labelledby="ds-schriften">
          <h2 id="ds-schriften">{privacy.fontsHeading}</h2>
          <p>{privacy.fontsText}</p>
        </section>

        <section className="legal-section" aria-labelledby="ds-rechte">
          <h2 id="ds-rechte">{privacy.rightsHeading}</h2>
          <p>{privacy.rightsText}</p>
          <p>{privacy.rightsContact}</p>
        </section>

        <p className="legal-page__stand">
          {messages.legal.updatedLabel}: {legalDate(locale)}
        </p>
      </div>
    </div>
  );
}

export function ImageCreditsPage() {
  const { locale, messages, staticPath } = useLocale();
  const { credits } = messages.legal;

  useSeo({
    title: messages.seo.credits.title,
    description: messages.seo.credits.description,
    canonicalPath: staticPath('credits'),
    locale,
    alternates: STATIC_ROUTES.credits,
    image: '/media/phagen/og-phagen.jpg',
    imageAlt: messages.common.siteName,
    jsonLd: buildWebPageJsonLd({
      name: messages.seo.credits.title,
      description: messages.seo.credits.description,
      path: staticPath('credits'),
      locale,
    }),
  });

  return (
    <div className="page legal-page">
      <div className="container legal-page__inner">
        <p className="section-kicker">{messages.about.transparencyKicker}</p>
        <h1>{credits.title}</h1>
        <p className="legal-page__intro">{credits.intro}</p>

        <TranslationNotice />

        <section className="legal-section">
          <h2>{credits.storyHeading}</h2>
          {credits.storyTexts.map((paragraph, index) => (
            <p key={index}>
              <RichText parts={paragraph} />
            </p>
          ))}
          {credits.storyFiles.length > 0 && (
            <p>
              <RichText parts={credits.storyFiles} />
            </p>
          )}
        </section>

        <section className="legal-section">
          <h2>{credits.referencesHeading}</h2>
          <p>
            <RichText parts={credits.referencesText} />
          </p>
        </section>

        <section className="legal-section">
          <h2>{credits.principleHeading}</h2>
          <p>{credits.principleText}</p>
        </section>

        <p className="legal-page__stand">
          {messages.legal.updatedLabel}: {legalDate(locale)}
        </p>

        <p className="legal-page__note">
          <Link className="inline-link" to={staticPath('imprint')}>
            {messages.legal.imprint.title}
          </Link>
        </p>
      </div>
    </div>
  );
}
