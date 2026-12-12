import type { Metadata } from 'next';
import { LegalDocument } from '../_legal/LegalDocument';

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Éditeur, hébergeur et informations légales.",
  alternates: { canonical: "/legal-notice" },
};

export default function LegalNoticePage() {
  return <LegalDocument slug="legal-notice" lang="fr" />;
}
