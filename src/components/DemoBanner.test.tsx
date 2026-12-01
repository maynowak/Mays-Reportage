import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { DemoBanner } from './DemoBanner';
import { LocaleContext, defaultLocaleValue } from '../i18n/locale-context';

function renderBanner(locale: 'de' | 'en') {
  return render(
    <LocaleContext.Provider value={defaultLocaleValue(locale)}>
      <DemoBanner />
    </LocaleContext.Provider>,
  );
}

describe('DemoBanner localized contract', () => {
  beforeEach(() => {
    window.localStorage.clear();
    window.history.replaceState({}, '', '/profil');
    window.localStorage.setItem('mj-demo-mode-open', 'true');
  });

  afterEach(() => {
    cleanup();
    window.localStorage.clear();
  });

  it('uses the German tour strings and accessible close label', () => {
    renderBanner('de');
    expect(screen.getByText(/DEMO-MODUS/)).toBeInTheDocument();
    expect(screen.getByLabelText('Schließen')).toBeInTheDocument();
  });

  it('uses the English tour strings and accessible close label', () => {
    renderBanner('en');
    expect(screen.getByText(/DEMO-MODE/)).toBeInTheDocument();
    expect(screen.getByLabelText('Close')).toBeInTheDocument();
  });

  it('switches to the localized collapsed tour string', () => {
    renderBanner('de');
    fireEvent.click(screen.getByText('−'));
    expect(screen.getByText('● DEMO [+]')).toBeInTheDocument();
  });
});
