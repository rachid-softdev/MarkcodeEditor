import type { Metadata } from 'next';
import { LegalDocument } from '../_legal/LegalDocument';

export const metadata: Metadata = {
  title: "Politique de cookies",
  description: "Cookies utilisés, finalités et gestion du consentement.",
  alternates: { canonical: "/cookie-policy" },
};

export default function CookiePolicyPage() {
  return <LegalDocument slug="cookie-policy" lang="fr" />;
}
