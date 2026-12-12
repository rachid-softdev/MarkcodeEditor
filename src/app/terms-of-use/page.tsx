import type { Metadata } from 'next';
import { LegalDocument } from '../_legal/LegalDocument';

export const metadata: Metadata = {
  title: "Conditions d'utilisation",
  description: "Conditions générales d'utilisation du service.",
  alternates: { canonical: "/terms-of-use" },
};

export default function TermsOfUsePage() {
  return <LegalDocument slug="terms-of-use" lang="fr" />;
}
