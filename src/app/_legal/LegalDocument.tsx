import { getLegalDoc, type LegalLang, type LegalSlug } from './legal-content';

type Props = {
  slug: LegalSlug;
  lang?: LegalLang;
  basePath?: string;
};

const LABELS = {
  fr: { back: "Retour à l'accueil", legal: 'Informations légales' },
  en: { back: 'Back to home', legal: 'Legal information' },
};

export function LegalDocument({ slug, lang = 'fr', basePath = '' }: Props) {
  const doc = getLegalDoc(slug, lang);
  const labels = LABELS[lang];
  return (
    <main
      style={{
        minHeight: '100vh',
        background: '#f8fafc',
        color: '#0f172a',
        padding: '48px 20px',
        fontFamily: 'system-ui, -apple-system, Segoe UI, Roboto, sans-serif',
      }}
    >
      <div
        style={{
          maxWidth: 880,
          margin: '0 auto',
          background: '#ffffff',
          border: '1px solid #e2e8f0',
          borderRadius: 16,
          padding: '40px 28px',
          boxShadow: '0 1px 2px rgba(15, 23, 42, 0.04)',
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: 12,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: '#64748b',
          }}
        >
          {labels.legal}
        </p>
        <h1 style={{ margin: '12px 0 8px', fontSize: 34, lineHeight: 1.15 }}>{doc.title}</h1>
        <p style={{ margin: '0 0 24px', color: '#64748b', fontSize: 14 }}>{doc.updated}</p>
        <p style={{ margin: '0 0 28px', color: '#334155', lineHeight: 1.7 }}>{doc.description}</p>
        {doc.sections.map((section) => (
          <section key={section.title} style={{ marginTop: 28 }}>
            <h2 style={{ fontSize: 20, margin: '0 0 10px' }}>{section.title}</h2>
            {section.paragraphs.map((paragraph, index) => (
              <p key={index} style={{ margin: '0 0 10px', lineHeight: 1.7, color: '#334155' }}>
                {paragraph}
              </p>
            ))}
            {section.bullets && section.bullets.length > 0 ? (
              <ul style={{ margin: '8px 0 0', paddingLeft: 22, color: '#334155', lineHeight: 1.7 }}>
                {section.bullets.map((bullet, index) => (
                  <li key={index}>{bullet}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        <hr style={{ margin: '36px 0 20px', border: 0, borderTop: '1px solid #e2e8f0' }} />
        <a
          href={basePath || '/'}
          style={{ color: '#2563eb', textDecoration: 'none', fontWeight: 600 }}
        >
          {labels.back}
        </a>
      </div>
    </main>
  );
}
