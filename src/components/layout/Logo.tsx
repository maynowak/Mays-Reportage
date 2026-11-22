import { Link } from 'react-router-dom';
import { useLocale } from '../../i18n/locale-context';
import { PhageGlyph } from '../ui/icons';

export function Logo({ compact = false }: { compact?: boolean }) {
  const { messages, staticPath } = useLocale();

  return (
    <Link to={staticPath('home')} className={`logo${compact ? ' logo--compact' : ''}`}>
      <span className="logo__mark" aria-hidden="true">
        <PhageGlyph />
      </span>
      <span className="logo__text">
        <span className="logo__word">
          Mays<span className="logo__slash">/</span>Reportagen
        </span>
        <span className="logo__claim">{messages.brand.claimShort}</span>
      </span>
      <span className="visually-hidden">{messages.common.home}</span>
    </Link>
  );
}
