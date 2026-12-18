import type { LocaleCode, ProjectType } from '../types/credit';

export interface ProjectDetailSpec {
  project: ProjectType;
  headline: string;
  summary: string;
  amountRange: string;
  durationRange: string;
  rateAdvantage: string;
  taxOrLegalNote: string;
  useCases: string[];
  documentsHint: string;
  imageType: 'lifestyle' | 'auto' | 'renovation' | 'advisor';
}

export interface DetailPageDictionary {
  shared: {
    backToOverview: string;
    exploreDetailsBtn: string;
    navLabels: {
      simulator: string;
      comparator: string;
      projects: string;
      process: string;
      faq: string;
    };
  };
  simulatorDetail: {
    eyebrow: string;
    title: string;
    subtitle: string;
    offerSelectorLabel: string;
    capitalLabel: string;
    interestLabel: string;
    monthlyLabel: string;
    totalCostLabel: string;
    scheduleTitle: string;
    scheduleSubtitle: string;
    filterAllMonths: string;
    filterYearPrefix: string;
    colMonth: string;
    colOpening: string;
    colPayment: string;
    colPrincipal: string;
    colInterest: string;
    colBalance: string;
    earlyRepayTitle: string;
    earlyRepayText: string;
    earlyRepaySavedLabel: string;
    ctaSubscribe: string;
    ctaCompare: string;
  };
  comparatorDetail: {
    eyebrow: string;
    title: string;
    subtitle: string;
    matrixTitle: string;
    criteriaLabels: {
      apr: string;
      monthly: string;
      totalInterest: string;
      totalDue: string;
      originationFee: string;
      earlyRepayment: string;
      payoutSpeed: string;
      flexibility: string;
      documents: string;
      oversight: string;
    };
    flexibilityByOffer: Record<string, string>;
    documentsByOffer: Record<string, string>;
    scorecardNoteTitle: string;
    scorecardNoteBody: string;
  };
  projectsDetail: {
    eyebrow: string;
    title: string;
    subtitle: string;
    amountLabel: string;
    durationLabel: string;
    advantageLabel: string;
    legalLabel: string;
    useCasesLabel: string;
    docsLabel: string;
    simulateThisBtn: string;
    subscribeThisBtn: string;
    items: ProjectDetailSpec[];
  };
  processDetail: {
    eyebrow: string;
    title: string;
    subtitle: string;
    timelineTitle: string;
    timeline: {
      time: string;
      title: string;
      description: string;
    }[];
    checklistTitle: string;
    checklistSubtitle: string;
    checklistGroups: {
      title: string;
      items: string[];
    }[];
    securityTitle: string;
    securityCards: {
      title: string;
      description: string;
    }[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaBtn: string;
  };
  faqDetail: {
    eyebrow: string;
    title: string;
    subtitle: string;
    categories: {
      id: string;
      label: string;
    }[];
    questions: {
      category: string;
      question: string;
      answer: string;
    }[];
    rightsTitle: string;
    rights: {
      title: string;
      description: string;
    }[];
    advisorTitle: string;
    advisorText: string;
    advisorMeta: string;
  };
}

export const DETAIL_LOCALES: Record<LocaleCode, DetailPageDictionary> = {
  'fr-CH': {
    shared: {
      backToOverview: 'Retour à l’accueil',
      exploreDetailsBtn: 'Voir la page détaillée',
      navLabels: {
        simulator: 'Détail Simulateur',
        comparator: 'Matrice Comparateur',
        projects: 'Détail Projets',
        process: 'Guide Souscription',
        faq: 'Centre Réglementaire & FAQ',
      },
    },
    simulatorDetail: {
      eyebrow: 'Analyse financière complète',
      title: 'Simulateur détaillé et tableau d’amortissement',
      subtitle:
        'Visualisez la répartition exacte entre capital remboursé et intérêts mois par mois avant de souscrire directement en ligne.',
      offerSelectorLabel: 'Offre de référence pour le calcul',
      capitalLabel: 'Capital emprunté',
      interestLabel: 'Total des intérêts',
      monthlyLabel: 'Mensualité fixe',
      totalCostLabel: 'Total remboursé',
      scheduleTitle: 'Échéancier d’amortissement complet',
      scheduleSubtitle: 'Calcul actuariel mensuel à taux fixe garanti sans frais cachés.',
      filterAllMonths: 'Toutes les échéances',
      filterYearPrefix: 'Année',
      colMonth: 'Mois',
      colOpening: 'Capital initial',
      colPayment: 'Mensualité',
      colPrincipal: 'Capital amorti',
      colInterest: 'Intérêts',
      colBalance: 'Solde restant',
      earlyRepayTitle: 'Simulation de remboursement anticipé (LCC Suisse)',
      earlyRepayText:
        'En soldant votre crédit à mi-parcours sans frais de résiliation, vous économisez intégralement les intérêts des mensualités restantes :',
      earlyRepaySavedLabel: 'Économie estimée à mi-durée',
      ctaSubscribe: 'Souscrire cette offre en ligne',
      ctaCompare: 'Comparer les 5 prêteurs en détail',
    },
    comparatorDetail: {
      eyebrow: 'Comparatif technique ligne par ligne',
      title: 'Matrice complète des 5 offres de crédit',
      subtitle:
        'Analysez chaque critère contractuel — TAEG fixe, frais, modularité, justificatifs et rapidité de virement — avant de choisir.',
      matrixTitle: 'Comparaison détaillée des conditions',
      criteriaLabels: {
        apr: 'TAEG fixe annuel',
        monthly: 'Mensualité calculée',
        totalInterest: 'Coût total des intérêts',
        totalDue: 'Montant total dû',
        originationFee: 'Frais de dossier',
        earlyRepayment: 'Remboursement anticipé',
        payoutSpeed: 'Délai de versement',
        flexibility: 'Modularité des paiements',
        documents: 'Justificatifs demandés',
        oversight: 'Cadre réglementaire',
      },
      flexibilityByOffer: {
        express: 'Date de prélèvement fixe · 100% digital',
        prime: 'Taux fixe bloqué · Attestation fiscale annuelle',
        eco: 'Bonus -0.45% auto/travaux · Virement direct',
        flex: 'Jusqu’à 2 reports de mensualité / an',
        consolidation: 'Prise en charge directe des soldes existants',
      },
      documentsByOffer: {
        express: 'Pièce d’identité + 3 fiches de salaire',
        prime: 'Pièce d’identité / Permis + 3 fiches de salaire',
        eco: 'Pièce d’identité + devis ou contrat véhicule',
        flex: 'Pièce d’identité + 3 fiches de salaire',
        consolidation: 'Pièce d’identité + décomptes crédits en cours',
      },
      scorecardNoteTitle: 'Comment sont classées nos offres ?',
      scorecardNoteBody:
        'Le classement s’effectue exclusivement sur des critères financiers objectifs (TAEG fixe, coût total et délai d’octroi), sans commission cachée ni ordre sponsorisé.',
    },
    projectsDetail: {
      eyebrow: 'Solutions dédiées par besoin',
      title: 'Tout savoir sur chaque type de financement',
      subtitle:
        'Découvrez les plafonds, bonus de taux, justificatifs et avantages fiscaux propres à chaque catégorie de projet en Suisse.',
      amountLabel: 'Fourchette de montant',
      durationLabel: 'Durées disponibles',
      advantageLabel: 'Condition tarifaire',
      legalLabel: 'Fiscalité & cadre légal',
      useCasesLabel: 'Exemples d’utilisation',
      docsLabel: 'Pièces usuelles',
      simulateThisBtn: 'Charger dans le simulateur',
      subscribeThisBtn: 'Souscrire ce projet',
      items: [
        {
          project: 'personal',
          headline: 'Prêt personnel libre sans justificatif d’utilisation',
          summary:
            'Financez un événement familial, une formation, un voyage ou reconstituez une réserve de trésorerie avec des mensualités fixes prévisibles.',
          amountRange: '1 000 – 80 000 CHF',
          durationRange: '12 à 84 mois',
          rateAdvantage: 'TAEG fixe dès 4.40% · 0 CHF de dossier',
          taxOrLegalNote: 'Intérêts déductibles du revenu imposable en Suisse (déclaration fiscale cantonale).',
          useCases: ['Mariage ou événement privé', 'Formation continue ou MBA', 'Trésorerie de transition'],
          documentsHint: 'Pièce d’identité / permis B ou C + 3 derniers bulletins de salaire.',
          imageType: 'lifestyle',
        },
        {
          project: 'auto',
          headline: 'Crédit Auto, Moto & Mobilité Électrique',
          summary:
            'Contrairement au leasing, vous devenez propriétaire immédiat du véhicule sans premier loyer majoré, sans limite kilométrique et avec liberté d’assurance.',
          amountRange: '5 000 – 80 000 CHF',
          durationRange: '12 à 84 mois',
          rateAdvantage: 'Bonus taux -0.45% appliqué automatiquement',
          taxOrLegalNote: 'Intérêts du crédit auto déductibles fiscalement (contrairement aux mensualités de leasing).',
          useCases: ['Véhicule électrique ou hybride neuf', 'Voiture d’occasion auprès d’un particulier', 'Borne de recharge & moto'],
          documentsHint: 'Pièce d’identité + justificatif de revenu + offre ou annonce du véhicule (optionnel).',
          imageType: 'auto',
        },
        {
          project: 'renovation',
          headline: 'Crédit Travaux, Rénovation & Transition Énergétique',
          summary:
            'Modernisez votre logement, rénovez votre cuisine ou installez des panneaux solaires et pompes à chaleur sans toucher à votre hypothèque.',
          amountRange: '3 000 – 80 000 CHF',
          durationRange: '12 à 84 mois',
          rateAdvantage: 'Bonus taux -0.45% sur travaux & énergie',
          taxOrLegalNote: 'Compatible avec les subventions cantonales d’efficacité énergétique ; intérêts déductibles.',
          useCases: ['Cuisine équipée ou salle de bain', 'Pompe à chaleur & isolation', 'Panneaux photovoltaïques'],
          documentsHint: 'Pièce d’identité + 3 bulletins de salaire + devis artisan si > 30 000 CHF.',
          imageType: 'renovation',
        },
        {
          project: 'consolidation',
          headline: 'Rachat & Regroupement de Crédits en Suisse',
          summary:
            'Regroupez vos cartes de crédit (souvent à 12–14%), soldes de leasing et crédits en cours en un seul prêt à taux fixe nettement inférieur.',
          amountRange: '5 000 – 80 000 CHF',
          durationRange: '12 à 84 mois',
          rateAdvantage: 'Réduction dédiée -0.40% sur le regroupement',
          taxOrLegalNote: 'Simplification administrative avec remboursement direct des anciens créanciers selon LCC.',
          useCases: ['Solde de cartes de crédit renouvelables', 'Rachat de 2 à 4 crédits actifs', 'Allègement mensuel du budget'],
          documentsHint: 'Pièce d’identité + 3 bulletins de salaire + décomptes de solde des crédits existants.',
          imageType: 'advisor',
        },
        {
          project: 'equipment',
          headline: 'Équipement du Foyer, High-Tech & Loisirs',
          summary:
            'Équipez votre intérieur, votre atelier ou financez du matériel professionnel léger avec réponse immédiate et 0 CHF de frais de dossier.',
          amountRange: '1 000 – 35 000 CHF',
          durationRange: '12 à 60 mois',
          rateAdvantage: 'Décision 24h–48h · Sans apport',
          taxOrLegalNote: 'Remboursement anticipé total ou partiel gratuit à tout moment.',
          useCases: ['Mobilier design & électroménager', 'Informatique & équipement studio', 'Vélo cargo ou matériel sportif'],
          documentsHint: 'Pièce d’identité + 3 derniers bulletins de salaire.',
          imageType: 'lifestyle',
        },
      ],
    },
    processDetail: {
      eyebrow: 'Parcours transparent',
      title: 'Comment fonctionne la souscription directe sans espace client',
      subtitle:
        'Chaque étape est conçue pour éliminer les frictions : aucun compte à créer, aucun mot de passe, un suivi clair par référence et e-mail.',
      timelineTitle: 'Chronologie complète de votre demande',
      timeline: [
        {
          time: '00 min',
          title: 'Simulation & Comparaison libre',
          description: 'Choisissez votre projet, montant et durée. Aucune donnée personnelle ni inscription n’est demandée pour comparer les 5 offres.',
        },
        {
          time: '02 min',
          title: 'Saisie des informations & analyse budgétaire',
          description: 'Renseignez votre identité, situation professionnelle, charges et IBAN. Notre moteur calcule votre taux d’endettement en direct.',
        },
        {
          time: '04 min',
          title: 'Signature électronique & référence immédiate',
          description: 'Signez votre demande en ligne et téléchargez immédiatement votre dossier complet ainsi que votre numéro de référence unique.',
        },
        {
          time: '14 jours (LCC)',
          title: 'Délai légal suisse & virement sur IBAN',
          description: 'Conformément à la LCC, les fonds sont versés sur votre compte bancaire suisse dès l’échéance du délai légal de révocation de 14 jours.',
        },
      ],
      checklistTitle: 'Documents utiles selon votre situation (Suisse)',
      checklistSubtitle: 'Préparez ces éléments pour accélérer la validation finale après votre souscription en ligne.',
      checklistGroups: [
        {
          title: 'Salarié(e) en Suisse',
          items: ['Carte d’identité, passeport ou permis B/C', '3 derniers décomptes de salaire', 'Numéro IBAN suisse à votre nom'],
        },
        {
          title: 'Indépendant(e)',
          items: ['Pièce d’identité ou permis d’établissement C', 'Dernière taxation fiscale définitive', 'Extrait du registre du commerce (si applicable)'],
        },
        {
          title: 'Rachat de crédits',
          items: ['3 derniers bulletins de salaire', 'Décomptes de solde actualisés des prêts en cours', 'IBAN suisse'],
        },
      ],
      securityTitle: 'Sécurité des données & conformité',
      securityCards: [
        {
          title: 'Chiffrement de bout en bout TLS 1.3',
          description: 'Vos données financières sont transmises directement aux partenaires agréés sans stockage superflu dans un portail tiers.',
        },
        {
          title: 'Aucun impact ZEK lors de la simulation',
          description: 'Les comparaisons et calculs de capacité restent strictement privés tant que vous n’avez pas signé votre demande.',
        },
        {
          title: 'Signature conforme ZertES / LCC',
          description: 'Chaque dossier génère une référence horodatée et un récapitulatif téléchargeable faisant foi.',
        },
      ],
      ctaTitle: 'Prêt à finaliser en 3 clics ?',
      ctaSubtitle: 'Lancez votre demande directe avec vos paramètres actuels — sans ouvrir de compte client.',
      ctaBtn: 'Ouvrir le formulaire de souscription',
    },
    faqDetail: {
      eyebrow: 'Base de connaissances & droit suisse',
      title: 'Réglementation LCC, droits de l’emprunteur et FAQ complète',
      subtitle:
        'Toutes les réponses détaillées sur le fonctionnement sans espace client, la fiscalité suisse, la ZEK et vos garanties légales.',
      categories: [
        { id: 'all', label: 'Toutes les questions' },
        { id: 'direct', label: 'Souscription sans compte' },
        { id: 'rates', label: 'Taux, frais & fiscalité' },
        { id: 'legal', label: 'Loi LCC, ZEK & révocation' },
      ],
      questions: [
        {
          category: 'direct',
          question: 'Comment suivre mon dossier sans espace client ?',
          answer:
            'Dès la validation de votre signature électronique à l’étape 3, vous recevez un numéro de référence unique (ex. VLT-CH-482910) et téléchargez votre récapitulatif complet. Toute mise à jour contractuelle vous est envoyée directement par e-mail avec cette référence.',
        },
        {
          category: 'direct',
          question: 'Combien de temps prend la souscription directe en ligne ?',
          answer:
            'Environ 3 à 4 minutes : étape 1 pour votre identité et résidence, étape 2 pour vos revenus et calcul budgétaire, étape 3 pour votre IBAN et votre signature électronique.',
        },
        {
          category: 'rates',
          question: 'Les intérêts de mon crédit sont-ils déductibles des impôts en Suisse ?',
          answer:
            'Oui. Contrairement au leasing automobile, les intérêts d’un crédit privé en Suisse sont déductibles de votre revenu imposable. Vous recevez chaque année une attestation fiscale récapitulative par courrier ou e-mail.',
        },
        {
          category: 'rates',
          question: 'Y a-t-il des frais cachés ou de dossier ?',
          answer:
            'Sur les offres Veltia Direct, Helvetia Prime, Zürich Eco et Veltia Flex+, les frais de dossier sont de 0 CHF. Tout coût éventuel est affiché dans la colonne TAEG fixe avant votre signature.',
        },
        {
          category: 'legal',
          question: 'Pourquoi dois-je attendre 14 jours avant le versement en Suisse ?',
          answer:
            'C’est une protection légale imposée par l’article 16 de la Loi fédérale sur le crédit à la consommation (LCC). Vous pouvez révoquer le contrat par écrit durant 14 jours calendaires sans justification ni frais.',
        },
        {
          category: 'legal',
          question: 'Quelle est la règle de la ZEK et de la capacité financière ?',
          answer:
            'La loi interdit l’octroi d’un crédit s’il entraîne un surendettement (art. 28 LCC). Le budget est calculé de sorte que la part saisissable du revenu permette de rembourser la totalité du crédit en 36 mois maximum sur le plan légal.',
        },
      ],
      rightsTitle: 'Vos 4 garanties légales en Suisse',
      rights: [
        { title: 'Droit de révocation 14 jours', description: 'Annulation écrite sans frais ni motif pendant 14 jours calendaires.' },
        { title: 'Remboursement anticipé 0 CHF', description: 'Soldez tout ou partie de votre prêt à tout moment avec déduction des intérêts futurs.' },
        { title: 'Plafond légal du TAEG', description: 'Taux d’intérêt effectif strictement encadré par l’ordonnance du Conseil fédéral.' },
        { title: 'Protection contre le surendettement', description: 'Vérification obligatoire de la capacité budgétaire avant engagement définitif.' },
      ],
      advisorTitle: 'Une question spécifique sur votre situation ?',
      advisorText:
        'Nos spécialistes basés à Zurich et Genève répondent en français et en allemand sur les dossiers complexes (permis B, indépendants, regroupement multi-crédits).',
      advisorMeta: 'Équipe Veltia Credit AG · Zurich & Genève · Réponse sous 2h ouvrées',
    },
  },

  'de-CH': {
    shared: {
      backToOverview: 'Zurück zur Übersicht',
      exploreDetailsBtn: 'Detailseite öffnen',
      navLabels: {
        simulator: 'Detail Kreditrechner',
        comparator: 'Vergleichsmatrix',
        projects: 'Projekte im Detail',
        process: 'Antragsleitfaden',
        faq: 'KKG & FAQ Center',
      },
    },
    simulatorDetail: {
      eyebrow: 'Vollständige Finanzanalyse',
      title: 'Detailrechner & monatlicher Tilgungsplan',
      subtitle:
        'Prüfen Sie vor dem direkten Online-Abschluss die exakte Aufteilung zwischen Amortisation und Zins für jeden einzelnen Monat.',
      offerSelectorLabel: 'Referenzangebot für die Berechnung',
      capitalLabel: 'Kreditbetrag',
      interestLabel: 'Gesamtzinsen',
      monthlyLabel: 'Feste Monatsrate',
      totalCostLabel: 'Gesamtrückzahlung',
      scheduleTitle: 'Vollständiger Amortisationsplan',
      scheduleSubtitle: 'Exakte monatliche Berechnung mit festem Effektivzins ohne versteckte Kosten.',
      filterAllMonths: 'Alle Monate',
      filterYearPrefix: 'Jahr',
      colMonth: 'Monat',
      colOpening: 'Restschuld Start',
      colPayment: 'Monatsrate',
      colPrincipal: 'Tilgung',
      colInterest: 'Zinsanteil',
      colBalance: 'Restschuld Ende',
      earlyRepayTitle: 'Vorzeitige Rückzahlung nach Schweizer KKG',
      earlyRepayText:
        'Wenn Sie den Kredit zur Hälfte der Laufzeit kostenlos ablösen, entfallen alle zukünftigen Zinsen vollständig:',
      earlyRepaySavedLabel: 'Zinsersparnis bei Ablösung zur Halbzeit',
      ctaSubscribe: 'Dieses Angebot direkt abschliessen',
      ctaCompare: 'Alle 5 Anbieter im Detail vergleichen',
    },
    comparatorDetail: {
      eyebrow: 'Technischer Angebotsvergleich',
      title: 'Vollständige Vergleichsmatrix aller 5 Kreditangebote',
      subtitle:
        'Vergleichen Sie jedes vertragliche Detail — effektiver Jahreszins, Gebühren, Flexibilität, Unterlagen und Auszahlungsdauer.',
      matrixTitle: 'Detaillierte Konditionsmatrix',
      criteriaLabels: {
        apr: 'Effektiver Jahreszins',
        monthly: 'Berechnete Monatsrate',
        totalInterest: 'Zinskosten total',
        totalDue: 'Gesamtbetrag',
        originationFee: 'Bearbeitungsgebühr',
        earlyRepayment: 'Vorzeitige Tilgung',
        payoutSpeed: 'Auszahlungsdauer',
        flexibility: 'Ratenflexibilität',
        documents: 'Erforderliche Belege',
        oversight: 'Regulierung',
      },
      flexibilityByOffer: {
        express: 'Fester Abbuchungstag · 100% digital',
        prime: 'Garantierter Fixzins · Jährlicher Zinsausweis',
        eco: '-0.45% Öko-Rabatt · Direkte Auszahlung',
        flex: 'Bis zu 2 Ratenpausen pro Jahr möglich',
        consolidation: 'Direkte Ablösung bestehender Verpflichtungen',
      },
      documentsByOffer: {
        express: 'Ausweis / Pass + 3 Lohnabrechnungen',
        prime: 'Ausweis / Bewilligung + 3 Lohnabrechnungen',
        eco: 'Ausweis + Fahrzeug- oder Umbauofferte',
        flex: 'Ausweis + 3 Lohnabrechnungen',
        consolidation: 'Ausweis + aktuelle Schlussabrechnungen',
      },
      scorecardNoteTitle: 'Objektive Sortierkriterien',
      scorecardNoteBody:
        'Alle Angebote werden ausschliesslich nach effektiven Zinsen, Gesamtkosten und Auszahlungsgeschwindigkeit geordnet — ohne bezahlte Platzierungen.',
    },
    projectsDetail: {
      eyebrow: 'Kredite nach Verwendungszweck',
      title: 'Alle Finanzierungsprojekte im ausführlichen Überblick',
      subtitle:
        'Erfahren Sie für jede Kategorie in der Schweiz alles über Kreditlimiten, Zinsrabatte, Steuervorteile und benötigte Nachweise.',
      amountLabel: 'Kreditrahmen',
      durationLabel: 'Mögliche Laufzeiten',
      advantageLabel: 'Zinskondition',
      legalLabel: 'Steuern & Rechtliches',
      useCasesLabel: 'Typische Einsatzzwecke',
      docsLabel: 'Übliche Unterlagen',
      simulateThisBtn: 'In Rechner übernehmen',
      subscribeThisBtn: 'Projekt direkt beantragen',
      items: [
        {
          project: 'personal',
          headline: 'Freier Privatkredit ohne Verwendungsnachweis',
          summary:
            'Finanzieren Sie Weiterbildungen, Familienereignisse oder schaffen Sie Liquidität mit klaren, gleichbleibenden Monatsraten.',
          amountRange: '1 000 – 80 000 CHF',
          durationRange: '12 bis 84 Monate',
          rateAdvantage: 'Eff. Jahreszins ab 4.40% · 0 CHF Gebühr',
          taxOrLegalNote: 'Schuldzinsen sind in der Schweiz vom steuerbaren Einkommen abzugsfähig.',
          useCases: ['Weiterbildung / EMBA', 'Familienfeier & Reise', 'Liquiditätsreserve'],
          documentsHint: 'Pass / ID / Ausweis B oder C + 3 aktuelle Lohnabrechnungen.',
          imageType: 'lifestyle',
        },
        {
          project: 'auto',
          headline: 'Autokredit & E-Mobilität als Leasing-Alternative',
          summary:
            'Mit einem Autokredit gehört das Fahrzeug sofort Ihnen — ohne Anzahlung, ohne Kilometerlimite und mit freier Versicherungswahl.',
          amountRange: '5 000 – 80 000 CHF',
          durationRange: '12 bis 84 Monate',
          rateAdvantage: '-0.45% Zinsrabatt automatisch berücksichtigt',
          taxOrLegalNote: 'Im Gegensatz zum Leasing sind Kreditzinsen steuerlich absetzbar.',
          useCases: ['Elektro- oder Hybridfahrzeug', 'Occasion von Privat', 'Motorrad & Ladestation'],
          documentsHint: 'Ausweis + Einkommensnachweis + Kaufvertrag (optional).',
          imageType: 'auto',
        },
        {
          project: 'renovation',
          headline: 'Umbau, Küche & energetische Sanierung',
          summary:
            'Investieren Sie in Wärmepumpen, Photovoltaik oder einen Innenausbau, ohne Ihre bestehende Hypothek anzutasten.',
          amountRange: '3 000 – 80 000 CHF',
          durationRange: '12 bis 84 Monate',
          rateAdvantage: '-0.45% Rabatt für Umbau & Energie',
          taxOrLegalNote: 'Kombinierbar mit kantonalen Förderprogrammen; Zinsen steuerlich absetzbar.',
          useCases: ['Küche & Badumbau', 'Wärmepumpe & Isolation', 'Solaranlage'],
          documentsHint: 'Ausweis + 3 Lohnabrechnungen + Offerte bei Beträgen > 30 000 CHF.',
          imageType: 'renovation',
        },
        {
          project: 'consolidation',
          headline: 'Kreditablösung & Umschuldung zu einer Rate',
          summary:
            'Lösen Sie teure Kreditkartensaldi (oft 12–14%) und laufende Teilzahlungen ab und senken Sie Ihre monatliche Belastung spürbar.',
          amountRange: '5 000 – 80 000 CHF',
          durationRange: '12 bis 84 Monate',
          rateAdvantage: '-0.40% Umschuldungskondition',
          taxOrLegalNote: 'Direkte Saldierung bestehender Darlehen gemäss KKG.',
          useCases: ['Ablösung von Kreditkarten', 'Bündelung mehrerer Kredite', 'Reduktion der Monatsrate'],
          documentsHint: 'Ausweis + 3 Lohnabrechnungen + Schlussabrechnungen der Altkredite.',
          imageType: 'advisor',
        },
        {
          project: 'equipment',
          headline: 'Wohnungseinrichtung, Technik & Freizeit',
          summary:
            'Finanzieren Sie Möbel, Elektronik oder professionelle Ausrüstung mit rascher Online-Zusage ohne Gebühren.',
          amountRange: '1 000 – 35 000 CHF',
          durationRange: '12 bis 60 Monate',
          rateAdvantage: 'Entscheid in 24h–48h · Ohne Anzahlung',
          taxOrLegalNote: 'Jederzeit kostenlose vorzeitige Rückzahlung möglich.',
          useCases: ['Möbel & Haushalt', 'IT & Studioausrüstung', 'E-Bike oder Sportgerät'],
          documentsHint: 'Ausweis + 3 aktuelle Lohnabrechnungen.',
          imageType: 'lifestyle',
        },
      ],
    },
    processDetail: {
      eyebrow: 'Direkter Online-Ablauf',
      title: 'So funktioniert der Kreditabschluss ohne Kundenportal',
      subtitle:
        'Kein Login, kein vergessenes Passwort: Sie vergleichen, erfassen Ihren Antrag und erhalten alle Unterlagen samt Referenznummer sofort.',
      timelineTitle: 'Zeitlicher Ablauf Ihres Antrags',
      timeline: [
        {
          time: '00 Min.',
          title: 'Unverbindlich berechnen & vergleichen',
          description: 'Testen Sie Beträge und Laufzeiten frei. Für die Simulation sind keine persönlichen Daten erforderlich.',
        },
        {
          time: '02 Min.',
          title: '3-Schritte-Formular & Live-Budgetprüfung',
          description: 'Erfassen Sie Personalien, Einkommen und IBAN. Die Tragbarkeit wird sofort nach Schweizer Richtlinien berechnet.',
        },
        {
          time: '04 Min.',
          title: 'Digitale Signatur & Referenzbestätigung',
          description: 'Unterschreiben Sie elektronisch und laden Sie Ihre Vertragsübersicht mit eindeutiger Referenz sofort herunter.',
        },
        {
          time: '14 Tage (KKG)',
          title: 'Gesetzliche Frist & Auszahlung',
          description: 'Nach Ablauf der gesetzlichen 14-tägigen Widerrufsfrist wird der Betrag direkt auf Ihre Schweizer IBAN überwiesen.',
        },
      ],
      checklistTitle: 'Hilfreiche Unterlagen je nach Status (Schweiz)',
      checklistSubtitle: 'Halten Sie diese Dokumente für die abschliessende Prüfung nach Ihrem Antrag bereit.',
      checklistGroups: [
        {
          title: 'Angestellte in der Schweiz',
          items: ['ID, Pass oder Ausweis B/C', 'Letzte 3 Lohnabrechnungen', 'Schweizer IBAN auf Ihren Namen'],
        },
        {
          title: 'Selbständigerwerbende',
          items: ['Pass / ID oder Niederlassung C', 'Letzte definitive Steuerveranlagung', 'Handelsregisterauszug (falls vorhanden)'],
        },
        {
          title: 'Umschuldung',
          items: ['Letzte 3 Lohnabrechnungen', 'Aktuelle Saldobestätigungen der Altkredite', 'Schweizer IBAN'],
        },
      ],
      securityTitle: 'Datensicherheit & Zertifizierung',
      securityCards: [
        {
          title: 'TLS 1.3 Verschlüsselung',
          description: 'Direkte Übermittlung an lizenzierte Schweizer Partner ohne unnötige Kontoprofile.',
        },
        {
          title: 'Keine ZEK-Meldung bei Simulation',
          description: 'Erst nach Ihrer elektronischen Unterschrift im Direktantrag erfolgt die gesetzliche Bonitätsprüfung.',
        },
        {
          title: 'ZertES-konforme Bestätigung',
          description: 'Jeder Antrag erhält einen zeitgestempelten Referenzcode und ein speicherbares Protokoll.',
        },
      ],
      ctaTitle: 'Direkt in 3 Klicks beantragen?',
      ctaSubtitle: 'Starten Sie jetzt den Online-Antrag mit Ihrer aktuellen Berechnung — ganz ohne Login.',
      ctaBtn: 'Antragsformular öffnen',
    },
    faqDetail: {
      eyebrow: 'Wissensdatenbank & Schweizer Recht',
      title: 'KKG-Bestimmungen, ZEK und ausführliche FAQ',
      subtitle:
        'Klare Antworten zu Direktabschluss ohne Kundenkonto, Steuerabzug, Widerrufsfrist und Kreditfähigkeitsprüfung.',
      categories: [
        { id: 'all', label: 'Alle Themen' },
        { id: 'direct', label: 'Abschluss ohne Portal' },
        { id: 'rates', label: 'Zinsen, Gebühren & Steuern' },
        { id: 'legal', label: 'KKG, ZEK & Widerruf' },
      ],
      questions: [
        {
          category: 'direct',
          question: 'Wie verfolge ich meinen Antrag ohne Kundenkonto?',
          answer:
            'Direkt nach der digitalen Signatur erhalten Sie eine eindeutige Antragsreferenz (z. B. VLT-CH-482910) sowie eine herunterladbare Übersicht. Alle weiteren Statusinformationen erhalten Sie direkt per E-Mail unter Angabe dieser Referenz.',
        },
        {
          category: 'direct',
          question: 'Wie lange dauert der gesamte Online-Abschluss?',
          answer:
            'In der Regel 3 bis 4 Minuten: Schritt 1 für Personalien und Wohnsitz, Schritt 2 für Einkommen und Budgetcheck, Schritt 3 für IBAN und E-Signatur.',
        },
        {
          category: 'rates',
          question: 'Sind die Kreditzinsen in der Schweiz steuerlich absetzbar?',
          answer:
            'Ja. Im Gegensatz zum Leasing können bezahlte Privatkreditzinsen vollständig vom steuerbaren Einkommen abgezogen werden. Eine jährliche Zinsbescheinigung wird automatisch ausgestellt.',
        },
        {
          category: 'rates',
          question: 'Fallen Bearbeitungsgebühren an?',
          answer:
            'Bei Veltia Direct, Helvetia Prime, Zürich Eco und Veltia Flex+ beträgt die Bearbeitungsgebühr 0 CHF.',
        },
        {
          category: 'legal',
          question: 'Warum gilt in der Schweiz eine 14-tägige Wartefrist?',
          answer:
            'Art. 16 des Konsumkreditgesetzes (KKG) schützt Konsumenten durch ein 14-tägiges Widerrufsrecht. Erst danach darf die Auszahlung erfolgen.',
        },
        {
          category: 'legal',
          question: 'Wie prüft die ZEK meine Kreditfähigkeit?',
          answer:
            'Gemäss Art. 28 KKG muss der Kreditbetrag einschliesslich Zinsen innerhalb von 36 Monaten aus dem pfändbaren Einkommensanteil rückzahlbar sein.',
        },
      ],
      rightsTitle: 'Ihre 4 gesetzlichen Garantien in der Schweiz',
      rights: [
        { title: '14 Tage Widerrufsrecht', description: 'Kostenloser schriftlicher Widerruf innert 14 Kalendertagen ohne Angabe von Gründen.' },
        { title: '0 CHF bei vorzeitiger Tilgung', description: 'Jederzeitige Rückzahlung mit vollem Erlass nicht beanspruchter Zinsen.' },
        { title: 'Gesetzlicher Höchstzinssatz', description: 'Effektivzins streng reguliert gemäss Verordnung des Bundesrates.' },
        { title: 'Überschuldungsschutz', description: 'Verbindliche Budgetprüfung vor jeder definitiven Kreditzusage.' },
      ],
      advisorTitle: 'Individuelle Fragen zu Ihrem Antrag?',
      advisorText:
        'Unser Team in Zürich und Genf berät Sie auf Deutsch und Französisch bei besonderen Konstellationen (Ausweis B, Selbständige, Umschuldung).',
      advisorMeta: 'Veltia Credit AG · Zürich & Genf · Antwort innert 2 Arbeitsstunden',
    },
  },

  'es-ES': {
    shared: {
      backToOverview: 'Volver al inicio',
      exploreDetailsBtn: 'Ver página de detalle',
      navLabels: {
        simulator: 'Detalle Simulador',
        comparator: 'Matriz Comparador',
        projects: 'Detalle Proyectos',
        process: 'Guía Contratación',
        faq: 'Centro Legal y FAQ',
      },
    },
    simulatorDetail: {
      eyebrow: 'Análisis financiero completo',
      title: 'Simulador avanzado y cuadro de amortización',
      subtitle:
        'Consulta mes a mes el desglose exacto entre capital amortizado e intereses antes de contratar directamente online.',
      offerSelectorLabel: 'Oferta de referencia para el cuadro',
      capitalLabel: 'Capital solicitado',
      interestLabel: 'Intereses totales',
      monthlyLabel: 'Cuota mensual fija',
      totalCostLabel: 'Total adeudado',
      scheduleTitle: 'Cuadro de amortización mensual',
      scheduleSubtitle: 'Cálculo actuarial francés a tipo fijo garantizado sin costes ocultos.',
      filterAllMonths: 'Todas las cuotas',
      filterYearPrefix: 'Año',
      colMonth: 'Mes',
      colOpening: 'Capital inicial',
      colPayment: 'Cuota',
      colPrincipal: 'Capital amortizado',
      colInterest: 'Intereses',
      colBalance: 'Capital pendiente',
      earlyRepayTitle: 'Simulación de amortización anticipada',
      earlyRepayText:
        'Si cancelas tu préstamo a mitad del plazo sin comisiones de cancelación, ahorras todos los intereses futuros:',
      earlyRepaySavedLabel: 'Ahorro estimado a mitad de plazo',
      ctaSubscribe: 'Contratar esta oferta online',
      ctaCompare: 'Comparar las 5 entidades en detalle',
    },
    comparatorDetail: {
      eyebrow: 'Comparativa técnica detallada',
      title: 'Matriz completa de las 5 ofertas de préstamo',
      subtitle:
        'Compara cada condición contractual — TAE fija, apertura, cancelación, documentos y tiempo de abono — en una sola vista.',
      matrixTitle: 'Comparación criterio por criterio',
      criteriaLabels: {
        apr: 'TAE fija anual',
        monthly: 'Cuota mensual',
        totalInterest: 'Coste total intereses',
        totalDue: 'Importe total adeudado',
        originationFee: 'Comisión de apertura',
        earlyRepayment: 'Cancelación anticipada',
        payoutSpeed: 'Plazo de ingreso',
        flexibility: 'Flexibilidad de cuotas',
        documents: 'Documentación requerida',
        oversight: 'Marco regulatorio',
      },
      flexibilityByOffer: {
        express: 'Día de cobro fijo · 100% digital',
        prime: 'TAE fija garantizada · Sin vinculaciones',
        eco: 'Bonificación -0.45% auto/reforma',
        flex: 'Hasta 2 aplazamientos de cuota al año',
        consolidation: 'Cancelación directa de tarjetas y créditos',
      },
      documentsByOffer: {
        express: 'DNI/NIE + última nómina',
        prime: 'DNI/NIE + 2 últimas nóminas',
        eco: 'DNI/NIE + presupuesto o factura',
        flex: 'DNI/NIE + 2 últimas nóminas',
        consolidation: 'DNI/NIE + recibos de préstamos actuales',
      },
      scorecardNoteTitle: 'Transparencia de clasificación',
      scorecardNoteBody:
        'Todas las ofertas se ordenan únicamente por criterios objetivos (TAE, coste total y rapidez de transferencia), sin resultados patrocinados.',
    },
    projectsDetail: {
      eyebrow: 'Financiación por finalidad',
      title: 'Guía detallada de cada tipo de préstamo',
      subtitle:
        'Descubre importes máximos, bonificaciones de TAE, documentación y ventajas específicas según tu proyecto en España.',
      amountLabel: 'Rango de importe',
      durationLabel: 'Plazos disponibles',
      advantageLabel: 'Ventaja de tipo',
      legalLabel: 'Normativa y condiciones',
      useCasesLabel: 'Casos habituales',
      docsLabel: 'Documentos habituales',
      simulateThisBtn: 'Cargar en el simulador',
      subscribeThisBtn: 'Solicitar este proyecto',
      items: [
        {
          project: 'personal',
          headline: 'Préstamo Personal flexible sin justificar destino',
          summary:
            'Financia estudios, imprevistos, celebraciones o liquidez familiar con cuotas fijas y sin cambiar de banco.',
          amountRange: '1 000 – 60 000 €',
          durationRange: '12 a 84 meses',
          rateAdvantage: 'TAE fija desde 4.95% · 0 € apertura',
          taxOrLegalNote: 'Regulado por Ley 16/2011 con derecho de desistimiento de 14 días.',
          useCases: ['Máster o estudios', 'Boda o evento familiar', 'Liquidez inmediata'],
          documentsHint: 'DNI/NIE en vigor + 2 últimas nóminas + IBAN español.',
          imageType: 'lifestyle',
        },
        {
          project: 'auto',
          headline: 'Préstamo Coche, Moto y Vehículo Eléctrico',
          summary:
            'Adquiere tu coche nuevo o de segunda mano siendo propietario desde el primer día, sin reserva de dominio.',
          amountRange: '3 000 – 60 000 €',
          durationRange: '12 a 84 meses',
          rateAdvantage: 'Bonificación -0.45% TAE incluida',
          taxOrLegalNote: 'Sin entrada obligatoria ni seguros vinculados.',
          useCases: ['Vehículo eléctrico o híbrido', 'Coche de ocasión', 'Moto o cargador doméstico'],
          documentsHint: 'DNI/NIE + nómina + contrato o reserva del vehículo (opcional).',
          imageType: 'auto',
        },
        {
          project: 'renovation',
          headline: 'Préstamo Reforma del Hogar y Eficiencia',
          summary:
            'Renueva cocina, baños, ventanas o instala placas solares con respuesta inmediata y sin comisiones de apertura.',
          amountRange: '2 000 – 60 000 €',
          durationRange: '12 a 84 meses',
          rateAdvantage: 'Bonificación -0.45% en reformas',
          taxOrLegalNote: 'Compatible con ayudas públicas de eficiencia energética.',
          useCases: ['Reforma integral o cocina', 'Aerotermia y ventanas', 'Paneles fotovoltaicos'],
          documentsHint: 'DNI/NIE + nóminas + presupuesto si supera 25 000 €.',
          imageType: 'renovation',
        },
        {
          project: 'consolidation',
          headline: 'Reunificación de Préstamos y Tarjetas',
          summary:
            'Agrupa tarjetas revolving y varios préstamos en una sola cuota mensual más baja y manejable.',
          amountRange: '4 000 – 60 000 €',
          durationRange: '12 a 84 meses',
          rateAdvantage: 'Descuento -0.40% en reunificación',
          taxOrLegalNote: 'Gestión integral de cancelación de tus deudas previas.',
          useCases: ['Liquidar tarjetas de crédito', 'Unificar 2 a 4 préstamos', 'Reducir cuota mensual'],
          documentsHint: 'DNI/NIE + nóminas + certificados de deuda pendiente.',
          imageType: 'advisor',
        },
        {
          project: 'equipment',
          headline: 'Equipamiento del Hogar y Tecnología',
          summary:
            'Financia mobiliario, electrodomésticos o material profesional con aprobación en 24h–48h.',
          amountRange: '1 000 – 25 000 €',
          durationRange: '12 a 60 meses',
          rateAdvantage: 'Aprobación rápida · 0 € apertura',
          taxOrLegalNote: 'Cancelación anticipada sin comisión.',
          useCases: ['Mobiliario y cocina', 'Equipos informáticos', 'Bicicleta eléctrica'],
          documentsHint: 'DNI/NIE + última nómina.',
          imageType: 'lifestyle',
        },
      ],
    },
    processDetail: {
      eyebrow: 'Proceso 100% online',
      title: 'Cómo funciona la contratación directa sin área de cliente',
      subtitle:
        'Sin contraseñas ni portales privados: compara, completa los 3 pasos, firma electrónicamente y recibe tu comprobante al instante.',
      timelineTitle: 'Cronología paso a paso',
      timeline: [
        {
          time: '00 min',
          title: 'Simulación y comparativa abierta',
          description: 'Ajusta importe y plazo libremente sin registrarte ni facilitar datos de contacto.',
        },
        {
          time: '02 min',
          title: 'Formulario guiado y análisis de viabilidad',
          description: 'Introduce tus datos personales, ingresos netos e IBAN español con cálculo instantáneo de ratio.',
        },
        {
          time: '04 min',
          title: 'Firma digital y número de expediente',
          description: 'Firma tu solicitud en línea y descarga de inmediato tu certificado de contratación.',
        },
        {
          time: '24h – 48h',
          title: 'Transferencia directa a tu cuenta bancaria',
          description: 'Tras la verificación documental estándar, recibes el dinero en tu IBAN habitual en España.',
        },
      ],
      checklistTitle: 'Documentación habitual en España',
      checklistSubtitle: 'Ten a mano estos documentos tras completar la firma online.',
      checklistGroups: [
        {
          title: 'Trabajadores por cuenta ajena',
          items: ['DNI o NIE vigente', '2 últimas nóminas', 'Titularidad de cuenta IBAN en España'],
        },
        {
          title: 'Autónomos',
          items: ['DNI o NIE', 'Últimas declaraciones trimestrales / Renta', 'Certificado de alta en RETA'],
        },
        {
          title: 'Reunificación',
          items: ['DNI o NIE + nóminas', 'Recibos o saldos de préstamos a cancelar', 'IBAN español'],
        },
      ],
      securityTitle: 'Seguridad y cumplimiento eIDAS',
      securityCards: [
        {
          title: 'Cifrado TLS 1.3',
          description: 'Transmisión segura directa sin almacenar contraseñas ni cuentas de usuario.',
        },
        {
          title: 'Sin huella en CIRBE al simular',
          description: 'La simulación es 100% privada y no genera consultas bancarias previas.',
        },
        {
          title: 'Firma electrónica verificable',
          description: 'Genera al instante un justificante descargable con referencia única.',
        },
      ],
      ctaTitle: '¿Listo para solicitar tu préstamo?',
      ctaSubtitle: 'Inicia ahora los 3 pasos de contratación directa sin crear cuenta.',
      ctaBtn: 'Abrir formulario de solicitud',
    },
    faqDetail: {
      eyebrow: 'Centro legal y dudas',
      title: 'Ley 16/2011, TAE y preguntas frecuentes detalladas',
      subtitle:
        'Resolvemos todas tus dudas sobre la contratación sin área privada, comisiones, desistimiento y plazos de ingreso.',
      categories: [
        { id: 'all', label: 'Todas' },
        { id: 'direct', label: 'Contratación sin registro' },
        { id: 'rates', label: 'TAE y comisiones' },
        { id: 'legal', label: 'Derechos y Ley 16/2011' },
      ],
      questions: [
        {
          category: 'direct',
          question: '¿Cómo consulto el estado de mi operación si no hay área de cliente?',
          answer:
            'Al completar la firma digital obtienes un número de expediente (p. ej. VLT-ES-482910) y descargas tu resumen en el acto. Todas las comunicaciones y la copia contractual llegan directamente a tu correo electrónico.',
        },
        {
          category: 'direct',
          question: '¿Debo cambiar de banco o domiciliar la nómina?',
          answer:
            'No. El préstamo se ingresa directamente en tu cuenta bancaria actual en España.',
        },
        {
          category: 'rates',
          question: '¿Qué diferencia hay entre TIN y TAE?',
          answer:
            'El TIN es el tipo de interés nominal puro, mientras que la TAE incluye además las comisiones y el plazo, reflejando el coste real anual del préstamo.',
        },
        {
          category: 'legal',
          question: '¿Puedo desistir después de firmar online?',
          answer:
            'Sí, la Ley 16/2011 garantiza 14 días naturales desde la firma para desistir sin penalización ni necesidad de justificación.',
        },
      ],
      rightsTitle: 'Tus 4 garantías en España',
      rights: [
        { title: '14 días de desistimiento', description: 'Derecho legal de anulación sin penalización.' },
        { title: 'Información INE previa', description: 'Condiciones transparentes antes de firmar.' },
        { title: 'Sin vinculaciones ocultas', description: 'No necesitas contratar seguros ni tarjetas.' },
        { title: 'Transferencia a tu banco', description: 'Abono directo en tu IBAN español en 24h–48h.' },
      ],
      advisorTitle: '¿Necesitas aclaración adicional?',
      advisorText:
        'Nuestro equipo de atención en España te orienta sobre documentación, reunificación y plazos de verificación.',
      advisorMeta: 'Veltia Credit España · Madrid · Respuesta en menos de 2h hábiles',
    },
  },

  'sr-RS': {
    shared: {
      backToOverview: 'Nazad na početnu',
      exploreDetailsBtn: 'Otvori detaljnu stranicu',
      navLabels: {
        simulator: 'Detaljni Simulator',
        comparator: 'Matrica Poređenja',
        projects: 'Detalji Projekata',
        process: 'Vodič za Prijavu',
        faq: 'NBS Regulativa & FAQ',
      },
    },
    simulatorDetail: {
      eyebrow: 'Kompletna finansijska analiza',
      title: 'Detaljni simulator i plan otplate po mesecima',
      subtitle:
        'Pogledajte tačan odnos glavnice i kamate za svaki mesec otplate pre nego što direktno podnesete zahtev online.',
      offerSelectorLabel: 'Izabrana ponuda za plan otplate',
      capitalLabel: 'Iznos kredita',
      interestLabel: 'Ukupna kamata',
      monthlyLabel: 'Fiksna mesečna rata',
      totalCostLabel: 'Ukupno za vraćanje',
      scheduleTitle: 'Kompletan anuitetni plan otplate',
      scheduleSubtitle: 'Precizan mesečni obračun sa fiksnim EKS-om bez skrivenih naknada.',
      filterAllMonths: 'Svi meseci',
      filterYearPrefix: 'Godina',
      colMonth: 'Mesec',
      colOpening: 'Početni dug',
      colPayment: 'Rata',
      colPrincipal: 'Otplata glavnice',
      colInterest: 'Kamata',
      colBalance: 'Ostatak duga',
      earlyRepayTitle: 'Procena prevremene otplate bez naknade',
      earlyRepayText:
        'Ukoliko zatvorite kredit na polovini roka otplate bez naknade za prevremeno zatvaranje, štedite preostalu kamatu:',
      earlyRepaySavedLabel: 'Ušteda na kamati na polovini roka',
      ctaSubscribe: 'Podnesi zahtev za ovu ponudu',
      ctaCompare: 'Uporedi svih 5 banaka detaljno',
    },
    comparatorDetail: {
      eyebrow: 'Tehničko poređenje ponuda',
      title: 'Detaljna matrica svih 5 kreditnih paketa',
      subtitle:
        'Uporedite fiksni EKS, troškove obrade, fleksibilnost pauze rate, potrebna dokumenta i brzinu isplate u jednom pregledu.',
      matrixTitle: 'Poređenje po svim kriterijumima',
      criteriaLabels: {
        apr: 'Fiksni EKS godišnje',
        monthly: 'Mesečna rata',
        totalInterest: 'Ukupna kamata',
        totalDue: 'Ukupan iznos vraćanja',
        originationFee: 'Trošak obrade zahteva',
        earlyRepayment: 'Prevremena otplata',
        payoutSpeed: 'Brzina isplate',
        flexibility: 'Fleksibilnost otplate',
        documents: 'Potrebna dokumentacija',
        oversight: 'Regulativa',
      },
      flexibilityByOffer: {
        express: 'Fiksni datum rate · 100% online potpis',
        prime: 'Garantovan fiksni EKS · Bez prenosa zarade',
        eco: 'Popust -0.45% za auto i adaptaciju',
        flex: 'Do 2 pauze rate godišnje',
        consolidation: 'Direktno zatvaranje postojećih kredita',
      },
      documentsByOffer: {
        express: 'Lična karta + potvrda o zaposlenju/primanjima',
        prime: 'Lična karta + poslednja 3 platna listića',
        eco: 'Lična karta + predračun ili kupoprodajni ugovor',
        flex: 'Lična karta + potvrda o primanjima',
        consolidation: 'Lična karta + potvrde o stanju duga',
      },
      scorecardNoteTitle: 'Transparentan redosled ponuda',
      scorecardNoteBody:
        'Ponude se rangiraju isključivo prema realnom EKS-u, ukupnom trošku kredita i roku isplate, bez sponzorisanih pozicija.',
    },
    projectsDetail: {
      eyebrow: 'Namenski krediti',
      title: 'Detaljan pregled svih kreditnih namena u Srbiji',
      subtitle:
        'Saznajte limite iznosa, posebne popuste na kamatu i potrebnu dokumentaciju za svaku vrstu projekta.',
      amountLabel: 'Raspon iznosa',
      durationLabel: 'Rokovi otplate',
      advantageLabel: 'Kamatna pogodnost',
      legalLabel: 'Uslovi i regulativa',
      useCasesLabel: 'Najčešće namene',
      docsLabel: 'Uobičajena dokumenta',
      simulateThisBtn: 'Učitaj u simulator',
      subscribeThisBtn: 'Podnesi zahtev',
      items: [
        {
          project: 'personal',
          headline: 'Gotovinski dinarski kredit bez pravdanja namene',
          summary:
            'Finansirajte porodične planove, edukaciju ili nepredviđene troškove uz fiksnu dinarsku ratu bez valutnog rizika.',
          amountRange: '100 000 – 3 500 000 RSD',
          durationRange: '12 do 84 meseca',
          rateAdvantage: 'Fiksni EKS već od 6.90% · 0 RSD obrada',
          taxOrLegalNote: 'Usklađeno sa Zakonom o zaštiti korisnika finansijskih usluga NBS.',
          useCases: ['Školarine i kursevi', 'Porodične proslave i putovanja', 'Lična likvidnost'],
          documentsHint: 'Lična karta + poslednja 3 platna listića ili penzioni ček.',
          imageType: 'lifestyle',
        },
        {
          project: 'auto',
          headline: 'Auto kredit za nova, polovna i električna vozila',
          summary:
            'Postanite vlasnik vozila odmah bez obaveznog učešća i kasko uslova kod nižih iznosa, uz popust na kamatu.',
          amountRange: '250 000 – 3 500 000 RSD',
          durationRange: '12 do 84 meseca',
          rateAdvantage: 'Popust -0.45% automatski uračunat',
          taxOrLegalNote: 'Dinarska fiksna rata bez vezivanja za evro.',
          useCases: ['Polovni ili novi automobil', 'Električno ili hibridno vozilo', 'Motocikl'],
          documentsHint: 'Lična karta + potvrda o primanjima + ponuda prodavca (opciono).',
          imageType: 'auto',
        },
        {
          project: 'renovation',
          headline: 'Kredit za renoviranje i energetsku efikasnost',
          summary:
            'Zamenite stolariju, uredite kuhinju ili ugradite toplotnu pumpu uz nižu kamatnu stopu.',
          amountRange: '200 000 – 3 500 000 RSD',
          durationRange: '12 do 84 meseca',
          rateAdvantage: 'Popust -0.45% za adaptaciju doma',
          taxOrLegalNote: 'Isplata na račun bez obaveze polaganja hipoteke.',
          useCases: ['Adaptacija stana i kupatila', 'PVC/Alu stolarija i izolacija', 'Solarni paneli i grejanje'],
          documentsHint: 'Lična karta + potvrda o primanjima + predračun radova.',
          imageType: 'renovation',
        },
        {
          project: 'consolidation',
          headline: 'Kredit za refinansiranje postojećih obaveza',
          summary:
            'Zatvorite kreditne kartice, dozvoljeni minus i stare kredite jednom manjom mesečnom ratom uz mogućnost dodatnog keša.',
          amountRange: '250 000 – 3 500 000 RSD',
          durationRange: '12 do 84 meseca',
          rateAdvantage: 'Specijalni popust -0.40% za refinansiranje',
          taxOrLegalNote: 'Direktno zatvaranje starih zaduženja u drugim bankama.',
          useCases: ['Zatvaranje kreditnih kartica', 'Spajanje više kredita u jedan', 'Smanjenje mesečne rate'],
          documentsHint: 'Lična karta + 3 platna listića + potvrde o ostatku duga.',
          imageType: 'advisor',
        },
        {
          project: 'equipment',
          headline: 'Opremanje doma, tehnika i oprema',
          summary:
            'Kupite nameštaj, belu tehniku ili radnu opremu bez naknade za obradu zahteva.',
          amountRange: '100 000 – 1 800 000 RSD',
          durationRange: '12 do 60 meseci',
          rateAdvantage: 'Odgovor za 3 minuta · Isplata za 24h',
          taxOrLegalNote: 'Besplatna prevremena otplata u svakom trenutku.',
          useCases: ['Nameštaj i bela tehnika', 'Računarska oprema', 'Alati i oprema'],
          documentsHint: 'Lična karta + potvrda o prihodima.',
          imageType: 'lifestyle',
        },
      ],
    },
    processDetail: {
      eyebrow: 'Direktna prijava',
      title: 'Kako funkcioniše online zahtev bez korisničkog portala',
      subtitle:
        'Bez otvaranja naloga i pamćenja lozinki — sve podatke unosite jednom i odmah dobijate referentni broj zahteva.',
      timelineTitle: 'Koraci od simulacije do isplate',
      timeline: [
        {
          time: '00 min',
          title: 'Slobodno poređenje u simulatoru',
          description: 'Testirajte različite iznose i rokove bez ostavljanja ličnih podataka.',
        },
        {
          time: '02 min',
          title: 'Unos podataka i provera opterećenja zarade',
          description: 'Unesite lične podatke, mesečna primanja i tekući račun uz trenutnu procenu kreditne sposobnosti.',
        },
        {
          time: '04 min',
          title: 'Elektronski potpis i preuzimanje potvrde',
          description: 'Potpišite zahtev online i odmah preuzmite potvrdu sa jedinstvenim referentnim brojem.',
        },
        {
          time: '24h – 48h',
          title: 'Isplata na vaš dinarski tekući račun',
          description: 'Nakon standardne provere dokumentacije, sredstva ležu direktno na vaš račun.',
        },
      ],
      checklistTitle: 'Potrebna dokumenta u Srbiji',
      checklistSubtitle: 'Pripremite navedena dokumenta za brzu finalnu verifikaciju.',
      checklistGroups: [
        {
          title: 'Zaposleni na neodređeno',
          items: ['Važeća lična karta', 'Poslednja 3 platna listića ili potvrda poslodavca', 'Broj tekućeg računa'],
        },
        {
          title: 'Penzioneri',
          items: ['Važeća lična karta', 'Poslednja 3 penziona čeka', 'Broj dinarskog računa'],
        },
        {
          title: 'Refinansiranje',
          items: ['Lična karta + potvrda o primanjima', 'Potvrde o stanju postojećih dugovanja', 'Tekući račun'],
        },
      ],
      securityTitle: 'Bezbednost i zaštita podataka',
      securityCards: [
        {
          title: 'TLS 1.3 enkripcija',
          description: 'Vaši podaci putuju direktno ka licenciranim finansijskim partnerima.',
        },
        {
          title: 'Simulacija bez upita Kreditnom birou',
          description: 'Poređenje ponuda ne ostavlja nikakav trag u Kreditnom birou.',
        },
        {
          title: 'Trenutna pisana potvrda',
          description: 'Odmah dobijate referentni broj i fajl sa svim uslovima zahteva.',
        },
      ],
      ctaTitle: 'Spremni za podnošenje zahteva?',
      ctaSubtitle: 'Završite prijavu u 3 koraka bez kreiranja korisničkog naloga.',
      ctaBtn: 'Otvori formular za prijavu',
    },
    faqDetail: {
      eyebrow: 'Prava korisnika i NBS propisi',
      title: 'Regulativa u Srbiji i detaljna najčešća pitanja',
      subtitle:
        'Sve važne informacije o direktnom online zahtevu, EKS stopi, prevremenoj otplati i pravu na odustanak.',
      categories: [
        { id: 'all', label: 'Sva pitanja' },
        { id: 'direct', label: 'Prijava bez naloga' },
        { id: 'rates', label: 'EKS i troškovi' },
        { id: 'legal', label: 'NBS prava i odustanak' },
      ],
      questions: [
        {
          category: 'direct',
          question: 'Kako pratim svoj zahtev bez korisničkog portala?',
          answer:
            'Odmah nakon elektronskog potpisa dobijate referentni broj (npr. VLT-RS-482910) i potvrdu za preuzimanje. Sva obaveštenja o isplati stižu direktno na vašu e-mail adresu.',
        },
        {
          category: 'direct',
          question: 'Da li je prenos zarade obavezan?',
          answer:
            'Ne, isplata se vrši na vaš postojeći dinarski tekući račun u Srbiji.',
        },
        {
          category: 'rates',
          question: 'Šta sve ulazi u fiksnu EKS stopu?',
          answer:
            'Efektivna kamatna stopa (EKS) obuhvata nominalnu kamatu i sve eventualne prateće troškove kredita, pružajući tačnu sliku ukupne cene.',
        },
        {
          category: 'legal',
          question: 'Imam li pravo na odustanak od ugovora?',
          answer:
            'Da, u skladu sa zakonom imate pravo da odustanete od ugovora o kreditu u roku od 14 dana bez navođenja razloga.',
        },
      ],
      rightsTitle: 'Vaše 4 zakonske garancije u Srbiji',
      rights: [
        { title: 'Rok za odustanak 14 dana', description: 'Pravo na odustanak bez navođenja razloga.' },
        { title: '0 RSD prevremena otplata', description: 'Umanjenje preostale kamate pri ranijem zatvaranju.' },
        { title: 'Fiksna dinarska rata', description: 'Bez valutnog rizika tokom celog perioda otplate.' },
        { title: 'Jasna EKS informacija', description: 'Potpuna transparentnost troškova pre potpisa.' },
      ],
      advisorTitle: 'Imate dodatno pitanje o kreditu?',
      advisorText:
        'Naš tim savetnika stoji na raspolaganju za pojašnjenja oko refinansiranja i potrebne dokumentacije.',
      advisorMeta: 'Veltia Credit Srbija · Novi Beograd · Odgovor u roku od 2 radna sata',
    },
  },
};
