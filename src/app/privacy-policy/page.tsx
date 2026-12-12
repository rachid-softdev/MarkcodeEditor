import type { Metadata } from 'next';
import { LegalDocument } from '../_legal/LegalDocument';

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Traitement des données personnelles et droits des utilisateurs.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return <LegalDocument slug="privacy-policy" lang="fr" />;
}
