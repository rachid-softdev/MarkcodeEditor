export type LegalLang = 'fr' | 'en';
export type LegalSlug =
  | 'terms-of-use'
  | 'terms-and-conditions-of-sale'
  | 'privacy-policy'
  | 'cookie-policy'
  | 'legal-notice';

export type LegalSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export type LegalDoc = {
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
};

export const LEGAL_CONTENT: Record<LegalLang, Record<LegalSlug, LegalDoc>> = {
  "fr": {
    "terms-of-use": {
      "title": "Conditions générales d'utilisation",
      "description": "Conditions générales d'utilisation de MarkFlow : accès, compte, usages autorisés, contenus et responsabilité.",
      "updated": "Décembre 2026",
      "sections": [
        {
          "title": "1. Objet et acceptation",
          "paragraphs": [
            "Les présentes conditions générales d'utilisation (les « CGU ») régissent l'accès et l'utilisation de MarkFlow, accessible à l'adresse https://markflow.dev (le « Service »). En créant un compte, en accédant au Service ou en l'utilisant, vous acceptez sans réserve les présentes CGU.",
            "Les conditions financières applicables aux offres payantes figurent dans les conditions générales de vente, qui complètent les présentes CGU. En cas de contradiction, les conditions générales de vente prévalent pour les questions de prix, de paiement, de renouvellement, de rétractation et de remboursement."
          ]
        },
        {
          "title": "2. Description du service",
          "paragraphs": [
            "MarkFlow est un éditeur Markdown collaboratif avec prévisualisation en temps réel, export multi-format et fonctionnement hors ligne.",
            "Le Service est fourni « en l'état » et peut évoluer, être suspendu ou interrompu pour maintenance, sécurité ou amélioration. L'éditeur s'efforce d'informer les utilisateurs des changements substantiels."
          ]
        },
        {
          "title": "3. Compte et accès",
          "paragraphs": [
            "Lorsque le Service nécessite un compte, vous vous engagez à fournir des informations exactes, à les tenir à jour et à préserver la confidentialité de vos identifiants. Toute activité réalisée depuis votre compte est réputée effectuée par vous, sauf preuve d'un usage frauduleux.",
            "Vous devez nous informer sans délai de toute utilisation non autorisée ou de toute faille de sécurité affectant votre compte."
          ]
        },
        {
          "title": "4. Usages autorisés et interdits",
          "paragraphs": [
            "Vous vous engagez à utiliser le Service conformément à la loi, aux présentes CGU et aux droits des tiers. Sont notamment interdits : l'accès non autorisé aux systèmes, la tentative de contournement des mesures de sécurité, l'extraction massive de données, l'ingénierie inverse, la revente non autorisée du Service et tout usage portant atteinte aux droits de propriété intellectuelle ou à la vie privée d'autrui.",
            "Lorsque le Service produit des contenus assistés par intelligence artificielle, vous êtes responsable de leur vérification avant tout usage professionnel, commercial ou public."
          ]
        },
        {
          "title": "5. Contenus et propriété intellectuelle",
          "paragraphs": [
            "L'éditeur conserve l'ensemble des droits de propriété intellectuelle sur le Service, son code, ses interfaces, ses marques et ses contenus, à l'exception des contenus fournis par les utilisateurs.",
            "Vous conservez vos droits sur les contenus que vous importez ou créez. Vous accordez à l'éditeur une licence limitée, non exclusive et strictement nécessaire à la fourniture du Service, pour héberger, traiter, afficher et sauvegarder ces contenus."
          ]
        },
        {
          "title": "6. Disponibilité et maintenance",
          "paragraphs": [
            "L'éditeur met en œuvre des efforts raisonnables pour assurer la disponibilité du Service, sans garantie de disponibilité continue ou exempte d'erreurs. Des interruptions peuvent survenir pour maintenance, mise à jour, sécurité ou cause extérieure.",
            "Les outils auto-hébergés ou fonctionnant localement ne dépendent pas d'une infrastructure exploitée par l'éditeur ; leur disponibilité et leur configuration relèvent de l'utilisateur."
          ]
        },
        {
          "title": "7. Responsabilité",
          "paragraphs": [
            "Dans les limites permises par la loi, l'éditeur ne répond que des dommages directs et prévisibles causés par un manquement qui lui est imputable. Sauf disposition légale impérative contraire, la responsabilité totale de l'éditeur est plafonnée au montant total payé par l'utilisateur au cours des douze (12) mois précédant le fait générateur, ou à cent (100) euros si aucun paiement n'a été effectué.",
            "L'éditeur n'est pas responsable des dommages indirects, pertes de bénéfices, pertes de données, interruptions d'activité ou dommages résultant d'un usage non conforme, d'un contenu utilisateur ou d'un service tiers. Ces limitations ne s'appliquent pas en cas de faute lourde, de dol, d'atteinte à la vie ou à l'intégrité physique, ni aux droits impératifs des consommateurs."
          ]
        },
        {
          "title": "8. Suspension et résiliation",
          "paragraphs": [
            "L'éditeur peut suspendre ou résilier l'accès au Service en cas de manquement grave ou répété aux présentes CGU, d'usage illicite, de fraude, de non-paiement ou de risque pour la sécurité. L'utilisateur peut cesser d'utiliser le Service à tout moment et demander la suppression de son compte.",
            "La suppression du compte n'affecte pas les obligations de conservation légale ni les droits acquis avant la résiliation."
          ]
        },
        {
          "title": "9. Modification des CGU",
          "paragraphs": [
            "L'éditeur peut modifier les présentes CGU pour tenir compte de l'évolution du Service, de la loi ou des besoins de sécurité. Les modifications substantielles sont notifiées par un moyen raisonnable avant leur entrée en vigueur. La poursuite de l'utilisation du Service vaut acceptation des CGU modifiées."
          ]
        },
        {
          "title": "10. Droit applicable et contact",
          "paragraphs": [
            "Les présentes CGU sont soumises au droit français. Les litiges sont soumis aux tribunaux compétents de Paris, sous réserve des règles impératives protectrices des consommateurs.",
            "Pour toute question relative aux présentes CGU, vous pouvez nous contacter à l'adresse contact@markflow.dev."
          ]
        }
      ]
    },
    "terms-and-conditions-of-sale": {
      "title": "Conditions générales de vente",
      "description": "Conditions générales de vente de MarkFlow : offres payantes, prix, paiement, renouvellement, rétractation et médiation.",
      "updated": "Décembre 2026",
      "sections": [
        {
          "title": "1. Champ d'application",
          "paragraphs": [
            "Les présentes conditions générales de vente (les « CGV ») régissent les offres payantes du Service. Elles complètent les conditions générales d'utilisation. En cas de contradiction, les CGV prévalent pour les questions de prix, de paiement, de renouvellement, de rétractation et de remboursement.",
            "Les offres gratuites ou les fonctionnalités mises à disposition sans contrepartie financière restent régies par les CGU."
          ]
        },
        {
          "title": "2. Services et offres",
          "paragraphs": [
            "MarkFlow est un éditeur Markdown collaboratif avec prévisualisation en temps réel, export multi-format et fonctionnement hors ligne.",
            "Les caractéristiques essentielles des offres payantes sont présentées sur le site au moment de la commande. Les tarifs en vigueur sont affichés sur le site ; aucun prix n'est fixé dans le présent document. L'éditeur peut faire évoluer les offres et les tarifs, sans effet rétroactif sur une période déjà payée."
          ]
        },
        {
          "title": "3. Commande et acceptation",
          "paragraphs": [
            "La commande est passée via le site ou via le prestataire de paiement. Elle vaut acceptation des présentes CGV. L'éditeur peut refuser une commande en cas d'erreur manifeste, de suspicion de fraude, d'indisponibilité ou de manquement antérieur.",
            "Un récapitulatif de la commande et des présentes CGV est mis à disposition avant la validation du paiement."
          ]
        },
        {
          "title": "4. Prix et paiement",
          "paragraphs": [
            "Les prix sont indiqués en euros, selon les mentions affichées au moment de la commande (TTC ou HT). Les taxes applicables sont ajoutées le cas échéant. Le paiement est réalisé par carte bancaire ou par tout autre moyen proposé par le prestataire de paiement.",
            "En cas de retard ou d'échec de paiement, l'accès aux fonctionnalités payantes peut être suspendu après information. Les factures sont mises à disposition dans l'espace client ou par e-mail."
          ]
        },
        {
          "title": "5. Durée, renouvellement et résiliation",
          "paragraphs": [
            "Sauf mention contraire, les abonnements sont souscrits pour la durée choisie lors de la commande et sont renouvelés automatiquement pour une durée identique, sauf résiliation avant la date de renouvellement.",
            "L'utilisateur peut résilier à tout moment depuis son espace client ou en contactant le support. La résiliation prend effet à la fin de la période en cours ; les sommes déjà versées restent acquises, sous réserve du droit de rétractation et des dispositions légales impératives."
          ]
        },
        {
          "title": "6. Droit de rétractation",
          "paragraphs": [
            "Conformément aux articles L221-18 et suivants du Code de la consommation, le consommateur dispose d'un délai de quatorze (14) jours à compter de la conclusion du contrat pour exercer son droit de rétractation, sans avoir à motiver sa décision.",
            "Toutefois, conformément à l'article L221-28, 13° du Code de la consommation, le droit de rétractation ne peut être exercé pour les contenus numériques fournis immédiatement et dont l'exécution a commencé avec l'accord exprès du consommateur et renoncement exprès à son droit de rétractation. Lorsque ce renoncement n'a pas été valablement recueilli, le droit de rétractation s'applique.",
            "Pour exercer ce droit, l'utilisateur peut utiliser le formulaire type de rétractation ou adresser une demande claire à l'adresse de contact. Le remboursement intervient dans les quatorze (14) jours suivant la réception de la demande, par le même moyen de paiement, sauf accord contraire."
          ]
        },
        {
          "title": "7. Obligations et garanties",
          "paragraphs": [
            "L'éditeur fournit le Service avec diligence et conformément aux caractéristiques annoncées. Le Service est fourni « en l'état » ; l'éditeur ne garantit pas un résultat commercial, professionnel ou personnel déterminé.",
            "L'utilisateur est responsable de l'exactitude des informations fournies, de la configuration de son environnement et du respect des lois applicables à son activité."
          ]
        },
        {
          "title": "8. Responsabilité",
          "paragraphs": [
            "Sauf disposition légale impérative contraire, la responsabilité totale de l'éditeur au titre des présentes CGV est plafonnée au montant total payé par l'utilisateur au cours des douze (12) mois précédant le fait générateur. Les dommages indirects, pertes de bénéfices, pertes de données et interruptions d'activité sont exclus.",
            "Ces limitations ne s'appliquent pas en cas de faute lourde, de dol, d'atteinte à la vie ou à l'intégrité physique, ni aux droits impératifs des consommateurs."
          ]
        },
        {
          "title": "9. Médiation et litiges",
          "paragraphs": [
            "En cas de réclamation, l'utilisateur est invité à contacter le support afin de rechercher une solution amiable. Le consommateur peut recourir gratuitement au médiateur de la consommation compétent ; les coordonnées du médiateur sont précisées avant toute souscription à une offre payante et peuvent être obtenues sur demande.",
            "À défaut de résolution amiable, les litiges sont soumis au droit français et aux tribunaux compétents de Paris, sous réserve des règles impératives protectrices des consommateurs."
          ]
        },
        {
          "title": "10. Contact",
          "paragraphs": [
            "Pour toute question relative aux présentes CGV, à une commande ou à un remboursement, vous pouvez nous contacter à l'adresse contact@markflow.dev."
          ]
        }
      ]
    },
    "privacy-policy": {
      "title": "Politique de confidentialité",
      "description": "Politique de confidentialité de MarkFlow : données collectées, finalités, bases légales, durée, destinataires et droits.",
      "updated": "Décembre 2026",
      "sections": [
        {
          "title": "1. Responsable du traitement",
          "paragraphs": [
            "Le responsable du traitement des données personnelles collectées via MarkFlow est ABBOU RACHID, entrepreneur individuel, 47 rue Vivienne, 75002 Paris, France, SIREN 940192545, SIRET 94019254500025.",
            "Contact : contact@markflow.dev."
          ]
        },
        {
          "title": "2. Données collectées",
          "paragraphs": [
            "Selon votre utilisation du Service, nous pouvons collecter : des données d'identification et de compte (nom, adresse e-mail, identifiants), des données de facturation et de paiement traitées par notre prestataire, des données d'usage (pages consultées, fonctionnalités utilisées, journaux techniques), des données de contenu que vous importez ou créez, et des données de communication avec le support.",
            "Les données de paiement complètes ne sont pas stockées par l'éditeur ; elles sont traitées par le prestataire de paiement selon ses propres politiques."
          ]
        },
        {
          "title": "3. Finalités du traitement",
          "paragraphs": [
            "Les données sont traitées pour fournir et sécuriser le Service, gérer les comptes et les abonnements, répondre aux demandes de support, améliorer le Service, envoyer des communications transactionnelles ou d'information, respecter nos obligations légales et comptables, et prévenir la fraude.",
            "Nous ne vendons pas vos données personnelles et ne les utilisons pas pour de la publicité ciblée sans votre consentement."
          ]
        },
        {
          "title": "4. Bases légales",
          "paragraphs": [
            "Les traitements reposent, selon le cas, sur l'exécution du contrat, notre intérêt légitime à exploiter et sécuriser le Service, votre consentement (notamment pour certaines communications ou cookies non essentiels), ou le respect d'une obligation légale.",
            "Vous pouvez retirer votre consentement à tout moment lorsque le traitement repose sur celui-ci, sans affecter la licéité des traitements antérieurs."
          ]
        },
        {
          "title": "5. Durée de conservation",
          "paragraphs": [
            "Les données de compte sont conservées pendant la durée de la relation contractuelle, puis supprimées ou anonymisées après un délai raisonnable. Les journaux techniques sont conservés pour une durée limitée nécessaire à la sécurité et au diagnostic. Les factures et documents comptables sont conservés pendant les durées légales applicables.",
            "Les cookies ont une durée de vie limitée, précisée dans la politique de cookies."
          ]
        },
        {
          "title": "6. Destinataires et sous-traitants",
          "paragraphs": [
            "Les données peuvent être accessibles aux personnes habilitées de l'éditeur et à des sous-traitants techniques, notamment l'hébergeur Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA, le prestataire de paiement, le prestataire d'envoi d'e-mails, les outils de mesure d'audience et les services de support.",
            "Ces destinataires agissent dans les limites nécessaires à leurs missions et sont soumis à des obligations de confidentialité et de sécurité. La liste actualisée des sous-traitants peut être obtenue sur demande."
          ]
        },
        {
          "title": "7. Transferts hors Union européenne",
          "paragraphs": [
            "Certains sous-traitants peuvent être situés hors de l'Union européenne. Dans ce cas, nous mettons en place des garanties appropriées, notamment les clauses contractuelles types de la Commission européenne ou des mécanismes équivalents, et nous veillons à ce que les transferts soient encadrés conformément au RGPD."
          ]
        },
        {
          "title": "8. Sécurité",
          "paragraphs": [
            "Nous mettons en œuvre des mesures techniques et organisationnelles raisonnables pour protéger les données contre l'accès non autorisé, la perte, l'altération ou la divulgation. Ces mesures incluent notamment le chiffrement des communications, la limitation des accès et la surveillance des incidents.",
            "En cas de violation de données susceptible d'engendrer un risque élevé pour vos droits, nous vous informerons et notifierons la CNIL dans les conditions prévues par le RGPD."
          ]
        },
        {
          "title": "9. Vos droits",
          "paragraphs": [
            "Vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation, d'opposition et de portabilité de vos données, ainsi que du droit de retirer votre consentement. Vous pouvez exercer ces droits en nous contactant à l'adresse indiquée ci-dessus.",
            "Vous pouvez également introduire une réclamation auprès de la Commission nationale de l'informatique et des libertés (CNIL), 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, France, ou de l'autorité de contrôle compétente de votre pays de résidence."
          ]
        },
        {
          "title": "10. Contact",
          "paragraphs": [
            "Pour toute question relative à vos données personnelles, vous pouvez nous contacter à l'adresse contact@markflow.dev."
          ]
        }
      ]
    },
    "cookie-policy": {
      "title": "Politique de cookies",
      "description": "Politique de cookies de MarkFlow : cookies nécessaires, mesure d'audience, cookies tiers, consentement et gestion.",
      "updated": "Décembre 2026",
      "sections": [
        {
          "title": "1. Qu'est-ce qu'un cookie ?",
          "paragraphs": [
            "Un cookie est un petit fichier texte déposé sur votre terminal lors de la consultation d'un site. Il permet notamment de mémoriser vos préférences, de maintenir votre session, de mesurer l'audience ou de sécuriser le Service. Des technologies similaires (stockage local, pixels) peuvent être utilisées."
          ]
        },
        {
          "title": "2. Cookies nécessaires",
          "paragraphs": [
            "Certains cookies sont strictement nécessaires au fonctionnement du Service : authentification, sécurité, équilibrage de charge, mémorisation du consentement et préférences essentielles. Ils ne nécessitent pas votre consentement préalable car ils sont indispensables à la fourniture du Service."
          ]
        },
        {
          "title": "3. Cookies de mesure d'audience",
          "paragraphs": [
            "Nous pouvons utiliser des cookies de mesure d'audience pour comprendre l'utilisation du Service et l'améliorer. Lorsqu'ils ne sont pas exemptés du consentement, ils ne sont déposés qu'après votre accord. Les données sont agrégées ou pseudonymisées lorsque cela est possible."
          ]
        },
        {
          "title": "4. Cookies tiers",
          "paragraphs": [
            "Des services tiers (paiement, support, analyse, envoi d'e-mails) peuvent déposer des cookies lorsque vous utilisez leurs fonctionnalités. Ces cookies sont soumis aux politiques de confidentialité de leurs éditeurs. Nous vous invitons à les consulter."
          ]
        },
        {
          "title": "5. Consentement et gestion",
          "paragraphs": [
            "Lorsque des cookies non essentiels sont utilisés, un bandeau ou un panneau de préférences vous permet d'accepter, de refuser ou de paramétrer leur dépôt. Vous pouvez modifier vos choix à tout moment via le lien de gestion des cookies ou les paramètres de votre navigateur.",
            "Le refus des cookies non essentiels n'empêche pas l'accès au Service, mais certaines fonctionnalités peuvent être limitées."
          ]
        },
        {
          "title": "6. Durée de conservation",
          "paragraphs": [
            "Les cookies sont conservés pour une durée maximale de treize (13) mois à compter de leur dépôt, sauf durée plus courte nécessaire à leur finalité. Les choix de consentement sont conservés pour une durée raisonnable permettant de respecter votre décision."
          ]
        },
        {
          "title": "7. Contact",
          "paragraphs": [
            "Pour toute question relative aux cookies, vous pouvez nous contacter à l'adresse contact@markflow.dev."
          ]
        }
      ]
    },
    "legal-notice": {
      "title": "Mentions légales",
      "description": "Mentions légales de MarkFlow : éditeur, directeur de publication, hébergeur, propriété intellectuelle et contact.",
      "updated": "Décembre 2026",
      "sections": [
        {
          "title": "1. Éditeur du site",
          "paragraphs": [
            "MarkFlow est édité par ABBOU RACHID, entrepreneur individuel, 47 rue Vivienne, 75002 Paris, France.",
            "SIREN : 940192545. SIRET : 94019254500025."
          ]
        },
        {
          "title": "2. Directeur de la publication",
          "paragraphs": [
            "Le directeur de la publication est ABBOU RACHID."
          ]
        },
        {
          "title": "3. Contact",
          "paragraphs": [
            "Adresse e-mail : contact@markflow.dev.",
            "Site : https://markflow.dev."
          ]
        },
        {
          "title": "4. Hébergement",
          "paragraphs": [
            "Le Service est hébergé par Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA.",
            "L'hébergeur assure l'hébergement technique des données et des applications, dans le cadre de ses propres conditions de service."
          ]
        },
        {
          "title": "5. Propriété intellectuelle",
          "paragraphs": [
            "L'ensemble des éléments du Service (textes, interfaces, code, marques, logos, images, bases de données) est protégé par le droit de la propriété intellectuelle. Toute reproduction, représentation, adaptation ou exploitation non autorisée est interdite, sauf exception légale ou autorisation écrite préalable."
          ]
        },
        {
          "title": "6. Données personnelles",
          "paragraphs": [
            "Le traitement des données personnelles est décrit dans la politique de confidentialité. Pour exercer vos droits ou poser une question, utilisez l'adresse de contact indiquée ci-dessus."
          ]
        },
        {
          "title": "7. Médiation de la consommation",
          "paragraphs": [
            "Conformément aux articles L612-1 et suivants du Code de la consommation, le consommateur peut recourir gratuitement à un médiateur de la consommation en cas de litige non résolu par une réclamation préalable. Les coordonnées du médiateur compétent sont précisées avant toute souscription à une offre payante et peuvent être obtenues sur demande."
          ]
        },
        {
          "title": "8. Responsabilité",
          "paragraphs": [
            "L'éditeur s'efforce d'assurer l'exactitude des informations publiées, sans garantir qu'elles soient exhaustives ou exemptes d'erreurs. Les liens vers des sites tiers ne sauraient engager la responsabilité de l'éditeur."
          ]
        }
      ]
    }
  },
  "en": {
    "terms-of-use": {
      "title": "Terms of Use",
      "description": "Terms of Use for MarkFlow: access, account, permitted use, content and liability.",
      "updated": "December 2026",
      "sections": [
        {
          "title": "1. Purpose and acceptance",
          "paragraphs": [
            "These Terms of Use (the \"Terms\") govern access to and use of MarkFlow, available at https://markflow.dev (the \"Service\"). By creating an account, accessing or using the Service, you agree to these Terms without reservation.",
            "The financial terms applicable to paid offers are set out in the Terms of Sale, which supplement these Terms. In the event of conflict, the Terms of Sale prevail on price, payment, renewal, withdrawal and refund matters."
          ]
        },
        {
          "title": "2. Service description",
          "paragraphs": [
            "MarkFlow is a collaborative Markdown editor with live preview, multi-format export and offline support.",
            "The Service is provided \"as is\" and may change, be suspended or interrupted for maintenance, security or improvement. The publisher will use reasonable efforts to inform users of material changes."
          ]
        },
        {
          "title": "3. Account and access",
          "paragraphs": [
            "Where the Service requires an account, you agree to provide accurate information, keep it up to date and maintain the confidentiality of your credentials. Any activity carried out from your account is deemed to be yours, unless fraudulent use is proven.",
            "You must notify us without delay of any unauthorised use or security breach affecting your account."
          ]
        },
        {
          "title": "4. Permitted and prohibited use",
          "paragraphs": [
            "You agree to use the Service in compliance with the law, these Terms and the rights of third parties. In particular, you must not: access systems without authorisation, attempt to bypass security measures, scrape or extract data at scale, reverse engineer the Service, resell the Service without authorisation, or infringe intellectual property or privacy rights.",
            "Where the Service produces AI-assisted content, you are responsible for reviewing it before any professional, commercial or public use."
          ]
        },
        {
          "title": "5. Content and intellectual property",
          "paragraphs": [
            "The publisher retains all intellectual property rights in the Service, its code, interfaces, trademarks and content, except for user-provided content.",
            "You retain your rights in the content you import or create. You grant the publisher a limited, non-exclusive licence strictly necessary to provide the Service, including hosting, processing, displaying and backing up that content."
          ]
        },
        {
          "title": "6. Availability and maintenance",
          "paragraphs": [
            "The publisher uses reasonable efforts to keep the Service available, without guaranteeing uninterrupted or error-free availability. Interruptions may occur for maintenance, updates, security or external causes.",
            "Self-hosted or locally run tools do not depend on infrastructure operated by the publisher; their availability and configuration are the user's responsibility."
          ]
        },
        {
          "title": "7. Liability",
          "paragraphs": [
            "To the extent permitted by law, the publisher is liable only for direct and foreseeable damage caused by a breach attributable to it. Unless mandatory law provides otherwise, the publisher's total liability is capped at the total amount paid by the user during the twelve (12) months preceding the triggering event, or one hundred (100) euros if no payment was made.",
            "The publisher is not liable for indirect damage, loss of profits, loss of data, business interruption or damage resulting from non-compliant use, user content or a third-party service. These limitations do not apply in cases of gross negligence, wilful misconduct, death or personal injury, or mandatory consumer rights."
          ]
        },
        {
          "title": "8. Suspension and termination",
          "paragraphs": [
            "The publisher may suspend or terminate access in the event of a serious or repeated breach of these Terms, unlawful use, fraud, non-payment or a security risk. The user may stop using the Service at any time and request deletion of their account.",
            "Account deletion does not affect legal retention obligations or rights accrued before termination."
          ]
        },
        {
          "title": "9. Changes to the Terms",
          "paragraphs": [
            "The publisher may amend these Terms to reflect changes in the Service, the law or security requirements. Material changes will be notified by reasonable means before they take effect. Continued use of the Service constitutes acceptance of the amended Terms."
          ]
        },
        {
          "title": "10. Governing law and contact",
          "paragraphs": [
            "These Terms are governed by French law. Disputes are subject to the competent courts of Paris, subject to mandatory consumer protection rules.",
            "For any question about these Terms, you can contact us at contact@markflow.dev."
          ]
        }
      ]
    },
    "terms-and-conditions-of-sale": {
      "title": "Terms and Conditions of Sale",
      "description": "Terms and Conditions of Sale for MarkFlow: paid offers, price, payment, renewal, withdrawal and mediation.",
      "updated": "December 2026",
      "sections": [
        {
          "title": "1. Scope",
          "paragraphs": [
            "These Terms and Conditions of Sale (the \"Terms of Sale\") govern the paid offers of the Service. They supplement the Terms of Use. In the event of conflict, the Terms of Sale prevail on price, payment, renewal, withdrawal and refund matters.",
            "Free offers or features made available without financial consideration remain governed by the Terms of Use."
          ]
        },
        {
          "title": "2. Services and offers",
          "paragraphs": [
            "MarkFlow is a collaborative Markdown editor with live preview, multi-format export and offline support.",
            "The essential characteristics of paid offers are presented on the website at the time of order. Current prices are displayed on the website; no price is fixed in this document. The publisher may change offers and prices, without retroactive effect on a period already paid for."
          ]
        },
        {
          "title": "3. Order and acceptance",
          "paragraphs": [
            "The order is placed through the website or through the payment provider. It constitutes acceptance of these Terms of Sale. The publisher may refuse an order in the event of a manifest error, suspected fraud, unavailability or prior breach.",
            "A summary of the order and these Terms of Sale is made available before payment is confirmed."
          ]
        },
        {
          "title": "4. Price and payment",
          "paragraphs": [
            "Prices are stated in euros, according to the mentions displayed at the time of order (including or excluding VAT). Applicable taxes are added where required. Payment is made by bank card or any other means offered by the payment provider.",
            "In the event of late or failed payment, access to paid features may be suspended after notice. Invoices are made available in the customer account or by email."
          ]
        },
        {
          "title": "5. Term, renewal and termination",
          "paragraphs": [
            "Unless otherwise stated, subscriptions are taken out for the duration selected at the time of order and are automatically renewed for the same duration, unless terminated before the renewal date.",
            "The user may terminate at any time from their account or by contacting support. Termination takes effect at the end of the current period; amounts already paid remain due, subject to the right of withdrawal and mandatory legal provisions."
          ]
        },
        {
          "title": "6. Right of withdrawal",
          "paragraphs": [
            "In accordance with Articles L221-18 et seq. of the French Consumer Code, consumers have fourteen (14) days from the conclusion of the contract to exercise their right of withdrawal, without having to give reasons.",
            "However, under Article L221-28, 13° of the French Consumer Code, the right of withdrawal cannot be exercised for digital content supplied immediately where performance has begun with the consumer's express consent and express waiver of the right of withdrawal. Where such waiver has not been validly obtained, the right of withdrawal applies.",
            "To exercise this right, the user may use the standard withdrawal form or send a clear request to the contact address. Refunds are made within fourteen (14) days of receipt of the request, using the same payment method, unless otherwise agreed."
          ]
        },
        {
          "title": "7. Obligations and warranties",
          "paragraphs": [
            "The publisher provides the Service diligently and in accordance with the announced characteristics. The Service is provided \"as is\"; the publisher does not guarantee any specific commercial, professional or personal outcome.",
            "The user is responsible for the accuracy of the information provided, the configuration of their environment and compliance with the laws applicable to their activity."
          ]
        },
        {
          "title": "8. Liability",
          "paragraphs": [
            "Unless mandatory law provides otherwise, the publisher's total liability under these Terms of Sale is capped at the total amount paid by the user during the twelve (12) months preceding the triggering event. Indirect damage, loss of profits, loss of data and business interruption are excluded.",
            "These limitations do not apply in cases of gross negligence, wilful misconduct, death or personal injury, or mandatory consumer rights."
          ]
        },
        {
          "title": "9. Mediation and disputes",
          "paragraphs": [
            "In the event of a complaint, the user is invited to contact support to seek an amicable solution. Consumers may use the competent consumer mediator free of charge; the mediator's contact details are provided before any paid subscription and are available on request.",
            "Failing amicable resolution, disputes are governed by French law and submitted to the competent courts of Paris, subject to mandatory consumer protection rules."
          ]
        },
        {
          "title": "10. Contact",
          "paragraphs": [
            "For any question about these Terms of Sale, an order or a refund, you can contact us at contact@markflow.dev."
          ]
        }
      ]
    },
    "privacy-policy": {
      "title": "Privacy Policy",
      "description": "Privacy Policy for MarkFlow: data collected, purposes, legal bases, retention, recipients and rights.",
      "updated": "December 2026",
      "sections": [
        {
          "title": "1. Data controller",
          "paragraphs": [
            "The controller of personal data collected through MarkFlow is ABBOU RACHID, sole trader, 47 rue Vivienne, 75002 Paris, France, SIREN 940192545, SIRET 94019254500025.",
            "Contact: contact@markflow.dev."
          ]
        },
        {
          "title": "2. Data collected",
          "paragraphs": [
            "Depending on your use of the Service, we may collect: identification and account data (name, email address, credentials), billing and payment data processed by our provider, usage data (pages viewed, features used, technical logs), content you import or create, and support communications.",
            "Full payment data is not stored by the publisher; it is processed by the payment provider under its own policies."
          ]
        },
        {
          "title": "3. Purposes",
          "paragraphs": [
            "Data is processed to provide and secure the Service, manage accounts and subscriptions, respond to support requests, improve the Service, send transactional or informational communications, comply with legal and accounting obligations, and prevent fraud.",
            "We do not sell your personal data and do not use it for targeted advertising without your consent."
          ]
        },
        {
          "title": "4. Legal bases",
          "paragraphs": [
            "Processing is based, as applicable, on performance of the contract, our legitimate interest in operating and securing the Service, your consent (including for certain communications or non-essential cookies), or compliance with a legal obligation.",
            "You may withdraw consent at any time where processing is based on it, without affecting the lawfulness of prior processing."
          ]
        },
        {
          "title": "5. Retention",
          "paragraphs": [
            "Account data is retained for the duration of the contractual relationship and then deleted or anonymised after a reasonable period. Technical logs are retained for a limited period necessary for security and diagnostics. Invoices and accounting documents are retained for the applicable legal periods.",
            "Cookies have a limited lifespan, as set out in the cookie policy."
          ]
        },
        {
          "title": "6. Recipients and processors",
          "paragraphs": [
            "Data may be accessed by authorised personnel of the publisher and by technical processors, including the host Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA, the payment provider, the email delivery provider, analytics tools and support services.",
            "These recipients act within the limits necessary for their tasks and are bound by confidentiality and security obligations. An up-to-date list of processors is available on request."
          ]
        },
        {
          "title": "7. Transfers outside the European Union",
          "paragraphs": [
            "Some processors may be located outside the European Union. In that case, we implement appropriate safeguards, including the European Commission's standard contractual clauses or equivalent mechanisms, and ensure that transfers are framed in accordance with the GDPR."
          ]
        },
        {
          "title": "8. Security",
          "paragraphs": [
            "We implement reasonable technical and organisational measures to protect data against unauthorised access, loss, alteration or disclosure. These measures include encrypted communications, access restrictions and incident monitoring.",
            "In the event of a data breach likely to result in a high risk to your rights, we will inform you and notify the CNIL under the conditions provided by the GDPR."
          ]
        },
        {
          "title": "9. Your rights",
          "paragraphs": [
            "You have the right to access, rectify, erase, restrict, object to and port your data, as well as the right to withdraw consent. You can exercise these rights by contacting us at the address above.",
            "You may also lodge a complaint with the French data protection authority (CNIL), 3 place de Fontenoy, TSA 80715, 75334 Paris Cedex 07, France, or with the competent supervisory authority of your country of residence."
          ]
        },
        {
          "title": "10. Contact",
          "paragraphs": [
            "For any question about your personal data, you can contact us at contact@markflow.dev."
          ]
        }
      ]
    },
    "cookie-policy": {
      "title": "Cookie Policy",
      "description": "Cookie Policy for MarkFlow: essential cookies, analytics, third-party cookies, consent and management.",
      "updated": "December 2026",
      "sections": [
        {
          "title": "1. What is a cookie?",
          "paragraphs": [
            "A cookie is a small text file placed on your device when you visit a website. It is used, among other things, to remember your preferences, maintain your session, measure audience or secure the Service. Similar technologies (local storage, pixels) may also be used."
          ]
        },
        {
          "title": "2. Essential cookies",
          "paragraphs": [
            "Some cookies are strictly necessary for the Service to function: authentication, security, load balancing, consent storage and essential preferences. They do not require prior consent because they are indispensable to providing the Service."
          ]
        },
        {
          "title": "3. Analytics cookies",
          "paragraphs": [
            "We may use analytics cookies to understand how the Service is used and improve it. Where they are not exempt from consent, they are placed only after your agreement. Data is aggregated or pseudonymised where possible."
          ]
        },
        {
          "title": "4. Third-party cookies",
          "paragraphs": [
            "Third-party services (payment, support, analytics, email delivery) may place cookies when you use their features. These cookies are subject to the privacy policies of their publishers. We invite you to review them."
          ]
        },
        {
          "title": "5. Consent and management",
          "paragraphs": [
            "Where non-essential cookies are used, a banner or preference panel allows you to accept, refuse or configure them. You can change your choices at any time via the cookie management link or your browser settings.",
            "Refusing non-essential cookies does not prevent access to the Service, but some features may be limited."
          ]
        },
        {
          "title": "6. Retention",
          "paragraphs": [
            "Cookies are retained for a maximum of thirteen (13) months from placement, unless a shorter period is required for their purpose. Consent choices are retained for a reasonable period allowing your decision to be respected."
          ]
        },
        {
          "title": "7. Contact",
          "paragraphs": [
            "For any question about cookies, you can contact us at contact@markflow.dev."
          ]
        }
      ]
    },
    "legal-notice": {
      "title": "Legal Notice",
      "description": "Legal Notice for MarkFlow: publisher, publication director, host, intellectual property and contact.",
      "updated": "December 2026",
      "sections": [
        {
          "title": "1. Publisher",
          "paragraphs": [
            "MarkFlow is published by ABBOU RACHID, sole trader, 47 rue Vivienne, 75002 Paris, France.",
            "SIREN: 940192545. SIRET: 94019254500025."
          ]
        },
        {
          "title": "2. Publication director",
          "paragraphs": [
            "The publication director is ABBOU RACHID."
          ]
        },
        {
          "title": "3. Contact",
          "paragraphs": [
            "Email: contact@markflow.dev.",
            "Website: https://markflow.dev."
          ]
        },
        {
          "title": "4. Hosting",
          "paragraphs": [
            "The Service is hosted by Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, USA.",
            "The host provides technical hosting for data and applications under its own terms of service."
          ]
        },
        {
          "title": "5. Intellectual property",
          "paragraphs": [
            "All elements of the Service (texts, interfaces, code, trademarks, logos, images, databases) are protected by intellectual property law. Any unauthorised reproduction, representation, adaptation or exploitation is prohibited, except for legal exceptions or prior written authorisation."
          ]
        },
        {
          "title": "6. Personal data",
          "paragraphs": [
            "The processing of personal data is described in the privacy policy. To exercise your rights or ask a question, use the contact address above."
          ]
        },
        {
          "title": "7. Consumer mediation",
          "paragraphs": [
            "In accordance with Articles L612-1 et seq. of the French Consumer Code, consumers may use a consumer mediator free of charge in the event of a dispute not resolved by a prior complaint. The contact details of the competent mediator are provided before any paid subscription and are available on request."
          ]
        },
        {
          "title": "8. Liability",
          "paragraphs": [
            "The publisher strives to ensure the accuracy of published information but does not guarantee that it is exhaustive or error-free. Links to third-party sites do not engage the publisher's liability."
          ]
        }
      ]
    }
  }
};

export function getLegalDoc(slug: LegalSlug, lang: LegalLang = 'fr'): LegalDoc {
  return LEGAL_CONTENT[lang][slug] ?? LEGAL_CONTENT.en[slug];
}
