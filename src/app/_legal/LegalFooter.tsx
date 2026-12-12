import type { LegalLang, LegalSlug } from './legal-content';

const LINKS: Record<LegalLang, { slug: LegalSlug; label: string }[]> = {
  fr: [
    { slug: 'terms-of-use', label: "Conditions d'utilisation" },
    { slug: 'terms-and-conditions-of-sale', label: 'CGV' },
    { slug: 'privacy-policy', label: 'Confidentialité' },
    { slug: 'cookie-policy', label: 'Cookies' },
    { slug: 'legal-notice', label: 'Mentions légales' },
  ],
  en: [
    { slug: 'terms-of-use', label: 'Terms of Use' },
    { slug: 'terms-and-conditions-of-sale', label: 'Terms of Sale' },
    { slug: 'privacy-policy', label: 'Privacy' },
    { slug: 'cookie-policy', label: 'Cookies' },
    { slug: 'legal-notice', label: 'Legal Notice' },
  ],
};

type Props = {
  brand: string;
  lang?: LegalLang;
  basePath?: string;
  paid?: boolean;
};

export function LegalFooter({ brand, lang = 'fr', basePath = '', paid = false }: Props) {
  const links = LINKS[lang].filter((link) => paid || link.slug !== 'terms-and-conditions-of-sale');
  return (
    <footer
      style={{
        borderTop: '1px solid #e2e8f0',
        background: '#ffffff',
        padding: '28px 20px',
        marginTop: 0,
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 16,
          justifyContent: 'space-between',
          alignItems: 'center',
          fontSize: 13,
          color: '#64748b',
        }}
      >
        <span>
          © 2026 {brand}.{' '}
          {lang === 'fr' ? 'Tous droits réservés.' : 'All rights reserved.'}
        </span>
        <nav style={{ display: 'flex', flexWrap: 'wrap', gap: 14 }}>
          {links.map((link) => (
            <a
              key={link.slug}
              href={basePath + '/' + link.slug}
              style={{ color: '#475569', textDecoration: 'none' }}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
