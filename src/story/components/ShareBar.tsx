import { useState } from 'react';
import { useLocale } from '../../i18n/locale-context';

export function ShareBar({ title }: { title: string }) {
  const [status, setStatus] = useState('');
  const { messages } = useLocale();

  const copyLink = async () => {
    const url = window.location.href;
    try {
      if (!navigator.clipboard?.writeText) throw new Error('clipboard unavailable');
      await navigator.clipboard.writeText(url);
      setStatus(messages.share.copied);
    } catch {
      setStatus(messages.share.copyFailed);
    }
  };

  const share = async () => {
    if (!navigator.share) return;
    try {
      await navigator.share({ title, url: window.location.href });
      setStatus(messages.share.shared);
    } catch {
      setStatus('');
    }
  };

  const mailto = `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(
    typeof window === 'undefined' ? '' : window.location.href,
  )}`;

  return (
    <section className="share-bar" aria-labelledby="share-title">
      <div>
        <p className="section-kicker">{messages.share.kicker}</p>
        <h2 id="share-title">{messages.share.title}</h2>
      </div>
      <div className="share-bar__actions">
        {typeof navigator !== 'undefined' && 'share' in navigator && (
          <button type="button" className="btn btn--ghost btn--small" onClick={share}>
            {messages.share.share}
          </button>
        )}
        <button type="button" className="btn btn--ghost btn--small" onClick={copyLink}>
          {messages.share.copyLink}
        </button>
        <a className="btn btn--ghost btn--small" href={mailto}>
          {messages.share.email}
        </a>
      </div>
      <p className="share-bar__status" role="status" aria-live="polite">
        {status}
      </p>
      <p className="share-bar__note">{messages.share.note}</p>
    </section>
  );
}
