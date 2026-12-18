import type { LocaleCode, ProjectType } from '../types/credit';

export interface FaqItem {
  question: string;
  answer: string;
}

export interface LocaleDictionary {
  nav: {
    simulator: string;
    comparator: string;
    projects: string;
    howItWorks: string;
    faq: string;
    primaryCta: string;
  };
  hero: {
    marketNotice: string;
    headline: string;
    subheadline: string;
    trustLine: string;
    imageAlt: string;
  };
  kpis: {
    value: string;
    label: string;
  }[];
  simulator: {
    title: string;
    subtitle: string;
    projectLabel: string;
    amountLabel: string;
    durationLabel: string;
    monthsUnit: string;
    monthlyLabel: string;
    aprLabel: string;
    totalDueLabel: string;
    totalInterestLabel: string;
    compareCta: string;
    directCta: string;
    noAccountNote: string;
  };
  projects: Record<ProjectType, string>;
  comparator: {
    eyebrow: string;
    title: string;
    subtitle: string;
    sortLabel: string;
    sortBestRate: string;
    sortLowestMonthly: string;
    sortFastest: string;
    filterAll: string;
    filterZeroFee: string;
    filterExpress: string;
    colOffer: string;
    colApr: string;
    colMonthly: string;
    colTotalCost: string;
    colPayout: string;
    colAction: string;
    earlyRepayPrefix: string;
    feesZero: string;
    feesLabel: string;
    subscribeBtn: string;
    showingCount: string;
  };
  showcase: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cards: {
      project: ProjectType;
      title: string;
      description: string;
      rateHint: string;
      cta: string;
      imageType: 'auto' | 'renovation' | 'advisor';
    }[];
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: {
      num: string;
      title: string;
      description: string;
    }[];
    bannerTitle: string;
    bannerText: string;
    bannerCta: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    items: FaqItem[];
  };
  subscription: {
    headerLabel: string;
    noPortalNote: string;
    step1Title: string;
    step2Title: string;
    step3Title: string;
    summaryOffer: string;
    summaryAmount: string;
    summaryMonthly: string;
    summaryApr: string;
    civilityLabel: string;
    mr: string;
    mrs: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    birthDate: string;
    residencyLabel: string;
    residencyOptions: string[];
    maritalLabel: string;
    maritalOptions: string[];
    streetAddress: string;
    postalCode: string;
    city: string;
    employmentLabel: string;
    employmentOptions: string[];
    employmentSince: string;
    netIncomeLabel: string;
    housingCostLabel: string;
    existingLoansLabel: string;
    dependentsLabel: string;
    affordabilityTitle: string;
    affordabilityOk: string;
    affordabilityTight: string;
    affordabilityRatioLabel: string;
    ibanLabel: string;
    signatureLabel: string;
    signaturePlaceholder: string;
    consent1: string;
    consent2: string;
    consent3: string;
    prevBtn: string;
    nextBtn: string;
    submitBtn: string;
    validationRequired: string;
    validationEmail: string;
    validationIban: string;
    successTitle: string;
    successSubtitle: string;
    referenceLabel: string;
    contractSummaryTitle: string;
    downloadReceiptBtn: string;
    newSimulationBtn: string;
    closeBtn: string;
  };
  footer: {
    legalExampleTitle: string;
    legalExampleBody: string;
    marketSwitchTitle: string;
    copyright: string;
    regulatoryNote: string;
  };
}

export const LOCALES: Record<LocaleCode, LocaleDictionary> = {
  'fr-CH': {
    nav: {
      simulator: 'Simulateur',
      comparator: 'Comparateur',
      projects: 'Projets',
      howItWorks: 'Comment ça marche',
      faq: 'FAQ',
      primaryCta: 'Simuler mon prêt',
    },
    hero: {
      marketNotice: 'Marché suisse · Conforme LCC & ZEK · Sans espace client requis',
      headline: 'Comparez votre crédit et souscrivez en ligne en quelques clics.',
      subheadline:
        'Simulez votre montant, comparez les taux fixes transparents des meilleurs prêteurs suisses et finalisez votre demande directement en ligne — sans créer de compte client.',
      trustLine: 'Réponse de principe en 3 minutes · Taux fixe dès 4.4% · Versement sous 24h après délai légal',
      imageAlt: 'Couple dans un appartement lumineux en Suisse planifiant son projet financier',
    },
    kpis: [
      { value: '3 min', label: 'Réponse de principe immédiate' },
      { value: '4.4%', label: 'TAEG fixe annuel dès' },
      { value: '0 CHF', label: 'Frais de dossier sur offres Direct' },
      { value: '0 compte', label: 'Souscription directe sans espace client' },
    ],
    simulator: {
      title: 'Simulateur de crédit en ligne',
      subtitle: 'Ajustez votre besoin et comparez instantanément',
      projectLabel: 'Votre projet',
      amountLabel: 'Montant souhaité',
      durationLabel: 'Durée de remboursement',
      monthsUnit: 'mois',
      monthlyLabel: 'Mensualité estimée dès',
      aprLabel: 'TAEG fixe dès',
      totalDueLabel: 'Montant total dû',
      totalInterestLabel: 'Coût total des intérêts',
      compareCta: 'Comparer les 5 offres',
      directCta: 'Souscrire directement l’offre N°1',
      noAccountNote: 'Sans engagement · Aucun impact ZEK lors de la simulation',
    },
    projects: {
      personal: 'Prêt personnel',
      auto: 'Véhicule',
      renovation: 'Rénovation',
      consolidation: 'Rachat de crédit',
      equipment: 'Équipement',
    },
    comparator: {
      eyebrow: 'Comparateur en temps réel',
      title: '5 offres de financement adaptées à votre simulation',
      subtitle: 'Classement transparent sans frais cachés. Cliquez sur « Souscrire en ligne » pour finaliser en 3 étapes.',
      sortLabel: 'Trier par',
      sortBestRate: 'Meilleur TAEG',
      sortLowestMonthly: 'Mensualité la plus basse',
      sortFastest: 'Versement le plus rapide',
      filterAll: 'Toutes les offres',
      filterZeroFee: '0 CHF frais de dossier',
      filterExpress: 'Réponse 24h–48h',
      colOffer: 'Établissement & offre',
      colApr: 'TAEG fixe',
      colMonthly: 'Mensualité',
      colTotalCost: 'Coût total crédit',
      colPayout: 'Disponibilité fonds',
      colAction: 'Souscription directe',
      earlyRepayPrefix: 'Remb. anticipé :',
      feesZero: '0 CHF frais',
      feesLabel: 'Frais :',
      subscribeBtn: 'Souscrire en ligne',
      showingCount: 'offres comparées pour',
    },
    showcase: {
      eyebrow: 'Financements ciblés',
      title: 'Des conditions préférentielles selon la nature de votre projet',
      subtitle: 'Sélectionnez un projet pour pré-configurer votre simulation et activer les bonus de taux.',
      cards: [
        {
          project: 'auto',
          title: 'Véhicule neuf, occasion ou électrique',
          description: 'Financez votre voiture sans apport obligatoire et profitez du bonus mobilité durable de -0.45%.',
          rateHint: 'Bonus taux -0.45% inclus',
          cta: 'Simuler un crédit auto',
          imageType: 'auto',
        },
        {
          project: 'renovation',
          title: 'Rénovation & efficacité énergétique',
          description: 'Cuisine, isolation, pompe à chaleur ou aménagement intérieur avec mensualités fixes et déductibles.',
          rateHint: 'Jusqu’à 80 000 CHF',
          cta: 'Simuler des travaux',
          imageType: 'renovation',
        },
        {
          project: 'consolidation',
          title: 'Rachat & regroupement de crédits',
          description: 'Unifiez vos cartes de crédit, leasings et prêts en une seule mensualité simplifiée.',
          rateHint: 'Gestion directe des soldes',
          cta: 'Alléger mes mensualités',
          imageType: 'advisor',
        },
      ],
    },
    process: {
      eyebrow: 'Souscription simplifiée',
      title: 'Du comparateur au virement, en 3 étapes directes',
      subtitle: 'Aucun mot de passe à retenir, aucun espace client à gérer. Tout est transmis et signé en ligne de manière chiffrée.',
      steps: [
        {
          num: '01.',
          title: 'Simulez et comparez librement',
          description: 'Réglez votre montant et votre durée pour visualiser les TAEG fixes, mensualités et délais réels des partenaires suisses.',
        },
        {
          num: '02.',
          title: 'Complétez votre dossier en 3 clics',
          description: 'Saisissez votre identité, vos revenus et votre IBAN suisse dans notre parcours guidé avec calcul instantané de solvabilité.',
        },
        {
          num: '03.',
          title: 'Signez en ligne et recevez votre contrat',
          description: 'Validez par signature électronique sécurisée et téléchargez immédiatement votre récapitulatif et numéro de référence.',
        },
      ],
      bannerTitle: 'Prêt à bloquer votre taux fixe ?',
      bannerText: 'Lancez la souscription directe maintenant avec vos paramètres actuels — sans création de compte.',
      bannerCta: 'Démarrer la souscription',
    },
    faq: {
      eyebrow: 'Questions fréquentes',
      title: 'Transparence réglementaire & fonctionnement',
      items: [
        {
          question: 'Pourquoi n’y a-t-il pas d’espace client ?',
          answer:
            'Veltia agit comme comparateur et guichet de souscription directe. Une fois votre demande signée électroniquement, vous recevez immédiatement votre référence de dossier et vos documents contractuels complets par e-mail ainsi qu’en téléchargement direct.',
        },
        {
          question: 'Comment fonctionne le délai légal de révocation en Suisse (LCC) ?',
          answer:
            'Conformément à la Loi fédérale sur le crédit à la consommation (LCC), vous disposez d’un droit de révocation écrit de 14 jours calendaires après signature. Les fonds sont versés sur votre IBAN dès l’expiration de ce délai légal.',
        },
        {
          question: 'Quelles sont les conditions d’éligibilité en Suisse ?',
          answer:
            'Vous devez être majeur(e), résider en Suisse (citoyen suisse, permis C, ou permis B depuis plus de 12 mois), disposer d’un revenu régulier et ne pas faire l’objet de poursuites ou d’actes de défaut de biens.',
        },
        {
          question: 'Puis-je rembourser mon crédit par anticipation sans pénalité ?',
          answer:
            'Oui. Selon la LCC suisse, le remboursement anticipé total ou partiel est possible à tout moment sans frais de résiliation, et les intérêts non courus sont intégralement déduits.',
        },
      ],
    },
    subscription: {
      headerLabel: 'Souscription directe en ligne',
      noPortalNote: 'Parcours direct sans création d’espace client',
      step1Title: 'Identité & résidence',
      step2Title: 'Revenus & capacité',
      step3Title: 'IBAN & signature',
      summaryOffer: 'Offre choisie',
      summaryAmount: 'Montant',
      summaryMonthly: 'Mensualité',
      summaryApr: 'TAEG fixe',
      civilityLabel: 'Civilité',
      mr: 'Monsieur',
      mrs: 'Madame',
      firstName: 'Prénom',
      lastName: 'Nom',
      email: 'Adresse e-mail',
      phone: 'Téléphone mobile',
      birthDate: 'Date de naissance',
      residencyLabel: 'Statut de résidence en Suisse',
      residencyOptions: ['Citoyen(ne) suisse', 'Permis C (Établissement)', 'Permis B (> 12 mois)', 'Permis G (Frontalier)'],
      maritalLabel: 'État civil',
      maritalOptions: ['Célibataire', 'Marié(e) / Partenariat enregistré', 'Divorcé(e)', 'Veuf / Veuve'],
      streetAddress: 'Rue et numéro',
      postalCode: 'NPA',
      city: 'Localité',
      employmentLabel: 'Situation professionnelle',
      employmentOptions: ['Employé(e) CDI', 'Fonctionnaire / Secteur public', 'Indépendant(e) (> 2 ans)', 'Retraité(e) AVS / LPP'],
      employmentSince: 'Année d’entrée en poste',
      netIncomeLabel: 'Revenu mensuel net (CHF)',
      housingCostLabel: 'Loyer / hypothèque mensuel (CHF)',
      existingLoansLabel: 'Autres crédits ou leasings / mois (CHF)',
      dependentsLabel: 'Enfants à charge',
      affordabilityTitle: 'Analyse de budget en temps réel',
      affordabilityOk: 'Capacité financière favorable — éligible à la souscription immédiate.',
      affordabilityTight: 'Taux d’endettement élevé — ajustez éventuellement la durée ou le montant.',
      affordabilityRatioLabel: 'Part des charges + nouvelle mensualité',
      ibanLabel: 'IBAN suisse pour le versement',
      signatureLabel: 'Signature électronique (tapez votre nom complet)',
      signaturePlaceholder: 'Prénom Nom',
      consent1: 'Je certifie l’exactitude des informations financières transmises.',
      consent2: 'J’autorise la consultation ZEK / IKO conformément aux exigences légales LCC.',
      consent3: 'Je prends acte du droit de révocation légal de 14 jours calendaires après signature.',
      prevBtn: 'Retour',
      nextBtn: 'Étape suivante',
      submitBtn: 'Signer et finaliser la demande',
      validationRequired: 'Veuillez renseigner tous les champs obligatoires.',
      validationEmail: 'Veuillez saisir une adresse e-mail valide.',
      validationIban: 'Veuillez saisir un IBAN valide et cocher toutes les confirmations légales.',
      successTitle: 'Demande validée et transmise avec succès',
      successSubtitle: 'Votre dossier est pré-approuvé sous réserve de vérification usuelle des pièces. Vous n’avez aucun espace client à créer : conservez votre référence ci-dessous.',
      referenceLabel: 'Référence de souscription',
      contractSummaryTitle: 'Récapitulatif contractuel',
      downloadReceiptBtn: 'Télécharger le récapitulatif (.txt)',
      newSimulationBtn: 'Effectuer une nouvelle simulation',
      closeBtn: 'Fermer',
    },
    footer: {
      legalExampleTitle: 'Exemple légal représentatif (Suisse — LCC)',
      legalExampleBody:
        'L’octroi d’un crédit est interdit s’il occasionne un surendettement (art. 3 LCD). Pour un prêt de 10 000 CHF sur 12 mois à un taux d’intérêt effectif annuel de 4.9% à 9.9%, le coût total des intérêts s’élève entre 264 CHF et 528 CHF. Mensualités fixes, aucun frais de dossier caché.',
      marketSwitchTitle: 'Pays & langue',
      copyright: '© 2026 Veltia Credit AG · Bahnhofstrasse, Zurich · Tous droits réservés.',
      regulatoryNote: 'Comparateur et souscription directe régulée.',
    },
  },

  'de-CH': {
    nav: {
      simulator: 'Kreditrechner',
      comparator: 'Vergleich',
      projects: 'Projekte',
      howItWorks: 'Ablauf',
      faq: 'FAQ',
      primaryCta: 'Kredit berechnen',
    },
    hero: {
      marketNotice: 'Schweizer Markt · KKG & ZEK konform · Ohne Kundenportal',
      headline: 'Kredite vergleichen und direkt online abschliessen.',
      subheadline:
        'Berechnen Sie Ihre Wunschrate, vergleichen Sie transparente Fixzinssätze führender Schweizer Anbieter und schliessen Sie Ihren Antrag in wenigen Klicks ab — ganz ohne Kundenkonto.',
      trustLine: 'Antwort innert 3 Minuten · Effektiver Jahreszins ab 4.4% · Auszahlung nach KKG-Frist',
      imageAlt: 'Paar in einer hellen Schweizer Wohnung bei der Finanzplanung',
    },
    kpis: [
      { value: '3 Min.', label: 'Sofortige Vorprüfung' },
      { value: '4.4%', label: 'Eff. Jahreszins ab' },
      { value: '0 CHF', label: 'Bearbeitungsgebühr bei Direct' },
      { value: '0 Login', label: 'Direktabschluss ohne Kundenbereich' },
    ],
    simulator: {
      title: 'Online-Kreditrechner',
      subtitle: 'Betrag wählen und Angebote sofort vergleichen',
      projectLabel: 'Ihr Vorhaben',
      amountLabel: 'Kreditbetrag',
      durationLabel: 'Laufzeit',
      monthsUnit: 'Monate',
      monthlyLabel: 'Monatliche Rate ab',
      aprLabel: 'Eff. Jahreszins ab',
      totalDueLabel: 'Gesamtbetrag',
      totalInterestLabel: 'Gesamtzinsen',
      compareCta: 'Alle 5 Angebote vergleichen',
      directCta: 'Top-Angebot direkt beantragen',
      noAccountNote: 'Unverbindlich · Kein ZEK-Eintrag durch die Berechnung',
    },
    projects: {
      personal: 'Privatkredit',
      auto: 'Fahrzeug',
      renovation: 'Renovation',
      consolidation: 'Umschuldung',
      equipment: 'Anschaffung',
    },
    comparator: {
      eyebrow: 'Echtzeit-Vergleich',
      title: '5 passende Kreditangebote für Ihre Berechnung',
      subtitle: 'Transparente Konditionen ohne versteckte Gebühren. Klicken Sie auf «Online abschliessen», um direkt zu beantragen.',
      sortLabel: 'Sortieren',
      sortBestRate: 'Tiefster Zins',
      sortLowestMonthly: 'Tiefste Monatsrate',
      sortFastest: 'Schnellste Auszahlung',
      filterAll: 'Alle Angebote',
      filterZeroFee: '0 CHF Gebühren',
      filterExpress: '24h–48h Entscheid',
      colOffer: 'Anbieter & Produkt',
      colApr: 'Eff. Jahreszins',
      colMonthly: 'Monatsrate',
      colTotalCost: 'Zinskosten total',
      colPayout: 'Auszahlung',
      colAction: 'Direktantrag',
      earlyRepayPrefix: 'Vorzeitige Tilgung:',
      feesZero: '0 CHF Gebühr',
      feesLabel: 'Gebühr:',
      subscribeBtn: 'Online abschliessen',
      showingCount: 'Angebote verglichen für',
    },
    showcase: {
      eyebrow: 'Projektfinanzierung',
      title: 'Massgeschneiderte Konditionen je nach Verwendungszweck',
      subtitle: 'Wählen Sie ein Projekt, um Ihren Kreditrechner und mögliche Zinsrabatte direkt zu übernehmen.',
      cards: [
        {
          project: 'auto',
          title: 'Neuwagen, Occasion oder E-Mobilität',
          description: 'Finanzieren Sie Ihr Fahrzeug ohne Anzahlung und profitieren Sie vom -0.45% Öko-Zinsrabatt.',
          rateHint: 'Inkl. -0.45% Zinsvorteil',
          cta: 'Autokredit berechnen',
          imageType: 'auto',
        },
        {
          project: 'renovation',
          title: 'Umbau, Küche & energetische Sanierung',
          description: 'Feste Raten für Ihr Eigenheim — inklusive steuerlicher Abzugsfähigkeit der Schuldzinsen.',
          rateHint: 'Bis zu 80 000 CHF',
          cta: 'Umbaukredit berechnen',
          imageType: 'renovation',
        },
        {
          project: 'consolidation',
          title: 'Kreditablösung & Umschuldung',
          description: 'Fassen Sie Kreditkarten, Leasing und bestehende Darlehen zu einer einzigen tieferen Rate zusammen.',
          rateHint: 'Direkte Ablösung inklusive',
          cta: 'Raten senken',
          imageType: 'advisor',
        },
      ],
    },
    process: {
      eyebrow: 'Ohne Umwege',
      title: 'In 3 direkten Schritten zum unterzeichneten Kredit',
      subtitle: 'Kein Passwort, kein separates Kundenportal. Alles erfolgt verschlüsselt in einem einzigen Online-Ablauf.',
      steps: [
        {
          num: '01.',
          title: 'Vergleichen & Angebot wählen',
          description: 'Passen Sie Betrag und Laufzeit an und vergleichen Sie die effektiven Jahreszinsen aller Partner auf einen Blick.',
        },
        {
          num: '02.',
          title: 'Angaben in wenigen Klicks erfassen',
          description: 'Tragen Sie Personalien, Einkommen und Ihre Schweizer IBAN direkt ein — inklusive sofortiger Budgetprüfung.',
        },
        {
          num: '03.',
          title: 'Digital signieren & Referenz sichern',
          description: 'Bestätigen Sie Ihren Antrag per E-Signatur und laden Sie Ihre Antragsbestätigung sofort herunter.',
        },
      ],
      bannerTitle: 'Wunschkonditionen jetzt sichern?',
      bannerText: 'Starten Sie den Direktantrag mit Ihren gewählten Werten — ohne Registrierung.',
      bannerCta: 'Direktantrag starten',
    },
    faq: {
      eyebrow: 'Häufige Fragen',
      title: 'Rechtliche Hinweise & Ablauf in der Schweiz',
      items: [
        {
          question: 'Warum gibt es keinen separaten Kundenbereich?',
          answer:
            'Veltia ist auf schnelle Vergleiche und den direkten Online-Abschluss ausgelegt. Alle Vertragsunterlagen und Ihre persönliche Referenznummer erhalten Sie unmittelbar nach dem Abschluss per E-Mail und als Download.',
        },
        {
          question: 'Wie funktioniert die gesetzliche Widerrufsfrist nach KKG?',
          answer:
            'Gemäss dem Schweizer Konsumkreditgesetz (KKG) gilt eine 14-tägige Widerrufsfrist ab Vertragsunterzeichnung. Nach Ablauf dieser Frist erfolgt die Auszahlung direkt auf Ihr Bankkonto.',
        },
        {
          question: 'Wer kann in der Schweiz einen Kredit beantragen?',
          answer:
            'Antragsberechtigt sind volljährige Personen mit Wohnsitz in der Schweiz (Schweizer Bürgerrecht, Ausweis C oder Ausweis B seit über 12 Monaten) mit regelmässigem Einkommen und ohne offene Betreibungen.',
        },
        {
          question: 'Kann ich den Kredit vorzeitig zurückzahlen?',
          answer:
            'Ja, nach KKG ist eine vollständige oder teilweise Rückzahlung jederzeit kostenlos möglich. Nicht beanspruchte Zinsen werden Ihnen vollumfänglich erlassen.',
        },
      ],
    },
    subscription: {
      headerLabel: 'Direkter Online-Antrag',
      noPortalNote: 'Direktabschluss ohne Kundenkonto',
      step1Title: 'Person & Wohnsitz',
      step2Title: 'Einkommen & Budget',
      step3Title: 'IBAN & Signatur',
      summaryOffer: 'Gewähltes Angebot',
      summaryAmount: 'Kreditbetrag',
      summaryMonthly: 'Monatsrate',
      summaryApr: 'Eff. Jahreszins',
      civilityLabel: 'Anrede',
      mr: 'Herr',
      mrs: 'Frau',
      firstName: 'Vorname',
      lastName: 'Nachname',
      email: 'E-Mail-Adresse',
      phone: 'Mobiltelefon',
      birthDate: 'Geburtsdatum',
      residencyLabel: 'Aufenthaltsstatus in der Schweiz',
      residencyOptions: ['Schweizer Bürger/in', 'Niederlassungsbewilligung C', 'Aufenthaltsbewilligung B (> 12 Mon.)', 'Grenzgängerbewilligung G'],
      maritalLabel: 'Zivilstand',
      maritalOptions: ['Ledig', 'Verheiratet / Eingetragene Partnerschaft', 'Geschieden', 'Verwitwet'],
      streetAddress: 'Strasse und Hausnummer',
      postalCode: 'PLZ',
      city: 'Ort',
      employmentLabel: 'Berufliche Situation',
      employmentOptions: ['Unbefristet angestellt', 'Öffentlicher Dienst / Beamte', 'Selbständig (> 2 Jahre)', 'Rentner/in AHV / BVG'],
      employmentSince: 'Angestellt seit (Jahr)',
      netIncomeLabel: 'Monatliches Nettoeinkommen (CHF)',
      housingCostLabel: 'Monatliche Wohnkosten / Miete (CHF)',
      existingLoansLabel: 'Bestehende Kredite / Leasing pro Monat (CHF)',
      dependentsLabel: 'Unterhaltspflichtige Kinder',
      affordabilityTitle: 'Live-Budgetprüfung',
      affordabilityOk: 'Solide Tragbarkeit — Sie erfüllen die Voraussetzungen für den Direktabschluss.',
      affordabilityTight: 'Hohe Belastungsquote — prüfen Sie ggf. eine längere Laufzeit.',
      affordabilityRatioLabel: 'Belastungsquote inkl. neuer Rate',
      ibanLabel: 'Schweizer IBAN für die Auszahlung',
      signatureLabel: 'Elektronische Signatur (vollständigen Namen eingeben)',
      signaturePlaceholder: 'Vorname Nachname',
      consent1: 'Ich bestätige die Richtigkeit aller gemachten finanziellen Angaben.',
      consent2: 'Ich ermächtige die ZEK-/IKO-Prüfung gemäss Konsumkreditgesetz (KKG).',
      consent3: 'Ich nehme das gesetzliche 14-tägige Widerrufsrecht zur Kenntnis.',
      prevBtn: 'Zurück',
      nextBtn: 'Weiter',
      submitBtn: 'Digital signieren & absenden',
      validationRequired: 'Bitte füllen Sie alle Pflichtfelder aus.',
      validationEmail: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
      validationIban: 'Bitte geben Sie eine gültige IBAN ein und bestätigen Sie alle Hinweise.',
      successTitle: 'Antrag erfolgreich übermittelt',
      successSubtitle: 'Ihr Antrag wurde vorab genehmigt (vorbehaltlich regulärer Dokumentenprüfung). Da kein Kundenkonto nötig ist, bewahren Sie bitte Ihre Referenznummer auf.',
      referenceLabel: 'Antragsreferenz',
      contractSummaryTitle: 'Vertragsübersicht',
      downloadReceiptBtn: 'Bestätigung herunterladen (.txt)',
      newSimulationBtn: 'Neue Berechnung starten',
      closeBtn: 'Schliessen',
    },
    footer: {
      legalExampleTitle: 'Gesetzliches Berechnungsbeispiel (Schweiz — KKG)',
      legalExampleBody:
        'Die Kreditvergabe ist verboten, falls sie zur Überschuldung führt (Art. 3 UWG). Bei einem Kredit von 10 000 CHF über 12 Monate und einem effektiven Jahreszins zwischen 4.9% und 9.9% betragen die Gesamtzinskosten 264 CHF bis 528 CHF. Feste Monatsraten ohne versteckte Gebühren.',
      marketSwitchTitle: 'Markt & Sprache',
      copyright: '© 2026 Veltia Credit AG · Bahnhofstrasse, Zürich · Alle Rechte vorbehalten.',
      regulatoryNote: 'Regulierter Kreditvergleich & Direktabschluss.',
    },
  },

  'es-ES': {
    nav: {
      simulator: 'Simulador',
      comparator: 'Comparador',
      projects: 'Proyectos',
      howItWorks: 'Cómo funciona',
      faq: 'FAQ',
      primaryCta: 'Simular préstamo',
    },
    hero: {
      marketNotice: 'Mercado español · Ley 16/2011 · Sin área de cliente ni registros',
      headline: 'Compara tu préstamo y contrátalo online en pocos clics.',
      subheadline:
        'Calcula tu cuota al instante, compara las TAE fijas más competitivas de España y firma tu solicitud directamente en línea, sin crear área privada ni cambiar de banco.',
      trustLine: 'Respuesta inmediata en 3 minutos · TAE fija desde 4.95% · Ingreso en 24h–48h',
      imageAlt: 'Pareja planificando su financiación personal en un hogar luminoso',
    },
    kpis: [
      { value: '3 min', label: 'Respuesta de viabilidad al instante' },
      { value: '4.95%', label: 'TAE fija anual desde' },
      { value: '0 €', label: 'Comisión de apertura en ofertas Direct' },
      { value: '100%', label: 'Contratación directa sin registro previo' },
    ],
    simulator: {
      title: 'Simulador de préstamo online',
      subtitle: 'Configura importe y plazo para comparar ofertas reales',
      projectLabel: 'Finalidad del préstamo',
      amountLabel: 'Importe solicitado',
      durationLabel: 'Plazo de devolución',
      monthsUnit: 'meses',
      monthlyLabel: 'Cuota mensual desde',
      aprLabel: 'TAE fija desde',
      totalDueLabel: 'Importe total adeudado',
      totalInterestLabel: 'Coste total intereses',
      compareCta: 'Comparar las 5 ofertas',
      directCta: 'Solicitar oferta recomendada',
      noAccountNote: 'Sin compromiso · Sin impacto en CIRBE durante la simulación',
    },
    projects: {
      personal: 'Préstamo personal',
      auto: 'Vehículo',
      renovation: 'Reforma hogar',
      consolidation: 'Reunificación',
      equipment: 'Equipamiento',
    },
    comparator: {
      eyebrow: 'Comparador actualizado',
      title: '5 ofertas transparentes ajustadas a tu simulación',
      subtitle: 'Compara TAE, cuota exacta y rapidez de transferencia. Pulsa «Contratar online» para completar tu solicitud en 3 pasos.',
      sortLabel: 'Ordenar por',
      sortBestRate: 'Menor TAE',
      sortLowestMonthly: 'Cuota más baja',
      sortFastest: 'Más rápido',
      filterAll: 'Todas',
      filterZeroFee: '0 € apertura',
      filterExpress: '24h–48h',
      colOffer: 'Entidad y producto',
      colApr: 'TAE fija',
      colMonthly: 'Cuota mensual',
      colTotalCost: 'Coste total',
      colPayout: 'Plazo de abono',
      colAction: 'Contratación',
      earlyRepayPrefix: 'Cancelación anticipada:',
      feesZero: '0 € apertura',
      feesLabel: 'Apertura:',
      subscribeBtn: 'Contratar online',
      showingCount: 'ofertas comparadas para',
    },
    showcase: {
      eyebrow: 'Soluciones por proyecto',
      title: 'Condiciones optimizadas según lo que quieras financiar',
      subtitle: 'Haz clic en cualquier proyecto para cargar automáticamente su bonificación en el comparador.',
      cards: [
        {
          project: 'auto',
          title: 'Coche nuevo, segunda mano o eléctrico',
          description: 'Financiación sin entrada ni reserva de dominio y con bonificación ecológica de -0.45% TAE.',
          rateHint: 'Bonificación -0.45% incluida',
          cta: 'Simular préstamo coche',
          imageType: 'auto',
        },
        {
          project: 'renovation',
          title: 'Reformas del hogar y eficiencia',
          description: 'Renueva tu vivienda, cocina o climatización con cuotas fijas y sin productos vinculados.',
          rateHint: 'Hasta 60 000 €',
          cta: 'Simular préstamo reforma',
          imageType: 'renovation',
        },
        {
          project: 'consolidation',
          title: 'Reunificación de préstamos y tarjetas',
          description: 'Unifica tus deudas en una sola cuota mensual más cómoda y transparente.',
          rateHint: 'Gestión directa incluida',
          cta: 'Calcular reunificación',
          imageType: 'advisor',
        },
      ],
    },
    process: {
      eyebrow: 'Proceso 100% digital',
      title: 'De la comparación al abono en tu cuenta en 3 clics',
      subtitle: 'Sin contraseñas ni áreas privadas. Tramita y firma tu contrato en un único flujo cifrado.',
      steps: [
        {
          num: '01.',
          title: 'Simula y elige la mejor oferta',
          description: 'Compara al instante las cuotas y TAE reales entre nuestras entidades colaboradoras y ofertas directas.',
        },
        {
          num: '02.',
          title: 'Completa tus datos en 3 pasos',
          description: 'Introduce tu perfil personal, ingresos mensuales e IBAN español con análisis instantáneo de solvencia.',
        },
        {
          num: '03.',
          title: 'Firma electrónicamente al momento',
          description: 'Valida con tu firma digital y descarga de inmediato tu certificado de referencia contractual.',
        },
      ],
      bannerTitle: '¿Listo para asegurar tu tipo fijo?',
      bannerText: 'Completa tu solicitud directa ahora sin crear ninguna cuenta de usuario.',
      bannerCta: 'Empezar solicitud ahora',
    },
    faq: {
      eyebrow: 'Preguntas frecuentes',
      title: 'Claridad legal y funcionamiento en España',
      items: [
        {
          question: '¿Necesito crear un área de cliente para contratar?',
          answer:
            'No. Todo el proceso de comparación, estudio de viabilidad y firma electrónica se realiza directamente en línea. Recibirás tu copia contractual y número de expediente al instante por correo y descarga directa.',
        },
        {
          question: '¿Tengo derecho de desistimiento tras firmar?',
          answer:
            'Sí. Conforme a la Ley 16/2011 de contratos de crédito al consumo, dispones de 14 días naturales desde la firma para desistir sin penalización alguna.',
        },
        {
          question: '¿Debo cambiar de banco para recibir el dinero?',
          answer:
            'En absoluto. Recibes la transferencia directamente en tu cuenta bancaria habitual en España (IBAN ES).',
        },
        {
          question: '¿Cuáles son los requisitos básicos?',
          answer:
            'Ser mayor de edad residente en España (DNI o NIE vigente), contar con ingresos regulares demostrables y estar libre de incidencias en ficheros de solvencia.',
        },
      ],
    },
    subscription: {
      headerLabel: 'Contratación directa online',
      noPortalNote: 'Solicitud directa sin área de cliente',
      step1Title: 'Identidad y domicilio',
      step2Title: 'Ingresos y solvencia',
      step3Title: 'IBAN y firma digital',
      summaryOffer: 'Oferta seleccionada',
      summaryAmount: 'Importe',
      summaryMonthly: 'Cuota mensual',
      summaryApr: 'TAE fija',
      civilityLabel: 'Tratamiento',
      mr: 'Sr.',
      mrs: 'Sra.',
      firstName: 'Nombre',
      lastName: 'Apellidos',
      email: 'Correo electrónico',
      phone: 'Teléfono móvil',
      birthDate: 'Fecha de nacimiento',
      residencyLabel: 'Documento y residencia en España',
      residencyOptions: ['DNI (Nacionalidad española)', 'NIE permanente / comunitario', 'NIE residencia temporal (> 1 año)'],
      maritalLabel: 'Estado civil',
      maritalOptions: ['Soltero/a', 'Casado/a', 'Divorciado/a', 'Viudo/a'],
      streetAddress: 'Dirección postal',
      postalCode: 'Código postal',
      city: 'Ciudad',
      employmentLabel: 'Situación laboral',
      employmentOptions: ['Contrato indefinido', 'Funcionario / Sector público', 'Autónomo (> 2 años)', 'Pensionista'],
      employmentSince: 'Año de antigüedad',
      netIncomeLabel: 'Ingresos netos mensuales (€)',
      housingCostLabel: 'Alquiler o hipoteca mensual (€)',
      existingLoansLabel: 'Otras cuotas de préstamos / mes (€)',
      dependentsLabel: 'Personas a cargo',
      affordabilityTitle: 'Evaluación instantánea de capacidad',
      affordabilityOk: 'Ratio de endeudamiento saludable — solicitud apta para firma inmediata.',
      affordabilityTight: 'Esfuerzo financiero elevado — te recomendamos ampliar el plazo.',
      affordabilityRatioLabel: 'Ratio deuda / ingresos con esta cuota',
      ibanLabel: 'IBAN español para el ingreso',
      signatureLabel: 'Firma electrónica (escribe tu nombre completo)',
      signaturePlaceholder: 'Nombre y Apellidos',
      consent1: 'Declaro que los datos económicos proporcionados son veraces.',
      consent2: 'Autorizo la consulta de solvencia conforme a la Ley 16/2011.',
      consent3: 'Acepto la información precontractual normalizada (INE) y el desistimiento de 14 días.',
      prevBtn: 'Anterior',
      nextBtn: 'Siguiente paso',
      submitBtn: 'Firmar y finalizar solicitud',
      validationRequired: 'Por favor, completa todos los campos obligatorios.',
      validationEmail: 'Introduce un correo electrónico válido.',
      validationIban: 'Introduce un IBAN válido y marca todas las casillas legales.',
      successTitle: 'Solicitud firmada y registrada',
      successSubtitle: 'Tu operación cuenta con preaprobación inmediata. No necesitas contraseña ni área de cliente: guarda tu número de expediente.',
      referenceLabel: 'Número de referencia',
      contractSummaryTitle: 'Resumen de contratación',
      downloadReceiptBtn: 'Descargar comprobante (.txt)',
      newSimulationBtn: 'Realizar otra simulación',
      closeBtn: 'Cerrar',
    },
    footer: {
      legalExampleTitle: 'Ejemplo representativo (España — Ley 16/2011)',
      legalExampleBody:
        'Para un préstamo de 10 000 € a 48 meses con un TIN fijo del 4.84% (TAE 4.95%, sin comisión de apertura), la cuota mensual sería de 229.58 € y el importe total adeudado de 11 019.84 € (intereses totales: 1 019.84 €). Oferta sujeta a análisis de solvencia.',
      marketSwitchTitle: 'País e idioma',
      copyright: '© 2026 Veltia Credit España · Paseo de la Castellana, Madrid · Todos los derechos reservados.',
      regulatoryNote: 'Comparador y contratación directa regulada.',
    },
  },

  'sr-RS': {
    nav: {
      simulator: 'Simulator',
      comparator: 'Poređenje',
      projects: 'Projekti',
      howItWorks: 'Kako funkcioniše',
      faq: 'Pitanja',
      primaryCta: 'Izračunaj kredit',
    },
    hero: {
      marketNotice: 'Tržište Srbije · Usklađeno sa NBS · Bez korisničkog portala',
      headline: 'Uporedite ponude kredita i podnesite zahtev online u par klikova.',
      subheadline:
        'Izračunajte mesečnu ratu u realnom vremenu, uporedite fiksne EKS stope i zaključite ugovor direktno na mreži — bez otvaranja korisničkog naloga i čekanja u banci.',
      trustLine: 'Odgovor za 3 minuta · Fiksni EKS već od 6.90% · Isplata za 24h–48h',
      imageAlt: 'Par u svetlom stanu planira kućni budžet i kredit',
    },
    kpis: [
      { value: '3 min', label: 'Brza procena kreditne sposobnosti' },
      { value: '6.90%', label: 'Fiksna EKS stopa već od' },
      { value: '0 RSD', label: 'Trošak obrade zahteva kod Direct ponuda' },
      { value: '100%', label: 'Direktna prijava bez korisničkog naloga' },
    ],
    simulator: {
      title: 'Online simulator kredita',
      subtitle: 'Podesite iznos i rok otplate i odmah uporedite ponude',
      projectLabel: 'Namena kredita',
      amountLabel: 'Željeni iznos kredita',
      durationLabel: 'Rok otplate',
      monthsUnit: 'meseci',
      monthlyLabel: 'Mesečna rata već od',
      aprLabel: 'Fiksni EKS od',
      totalDueLabel: 'Ukupan iznos za vraćanje',
      totalInterestLabel: 'Ukupna kamata',
      compareCta: 'Uporedi svih 5 ponuda',
      directCta: 'Apliciraj odmah za 1. ponudu',
      noAccountNote: 'Bez obaveze · Simulacija ne utiče na Kreditni biro',
    },
    projects: {
      personal: 'Gotovinski kredit',
      auto: 'Auto kredit',
      renovation: 'Renoviranje',
      consolidation: 'Refinansiranje',
      equipment: 'Oprema i tehnika',
    },
    comparator: {
      eyebrow: 'Poređenje ponuda uživo',
      title: '5 transparentnih kreditnih ponuda za vaš unos',
      subtitle: 'Uporedite fiksni EKS, mesečnu ratu i brzinu isplate bez skrivenih troškova. Kliknite na «Podnesi zahtev» za direktno zaključenje.',
      sortLabel: 'Sortiraj po',
      sortBestRate: 'Najniži EKS',
      sortLowestMonthly: 'Najniža rata',
      sortFastest: 'Najbrža isplata',
      filterAll: 'Sve ponude',
      filterZeroFee: '0 RSD obrada',
      filterExpress: 'Isplata 24h–48h',
      colOffer: 'Ponuđač i paket',
      colApr: 'Fiksni EKS',
      colMonthly: 'Mesečna rata',
      colTotalCost: 'Ukupan trošak',
      colPayout: 'Brzina isplate',
      colAction: 'Direktna prijava',
      earlyRepayPrefix: 'Prevremena otplata:',
      feesZero: '0 RSD naknada',
      feesLabel: 'Naknada:',
      subscribeBtn: 'Podnesi zahtev',
      showingCount: 'ponuda upoređeno za',
    },
    showcase: {
      eyebrow: 'Namenski paketi',
      title: 'Povoljniji uslovi prilagođeni vašem životnom planu',
      subtitle: 'Izaberite projekat da biste odmah primenili namenski popust na kamatu u simulatoru.',
      cards: [
        {
          project: 'auto',
          title: 'Polovno, novo ili električno vozilo',
          description: 'Finansiranje automobila bez obaveznog učešća i uz -0.45% nižu kamatnu stopu.',
          rateHint: 'Popust -0.45% uključen',
          cta: 'Simuliraj auto kredit',
          imageType: 'auto',
        },
        {
          project: 'renovation',
          title: 'Adaptacija stana i energetska efikasnost',
          description: 'Uredite dom ili zamenite stolariju uz fiksnu dinarsku ratu bez valutnog rizika.',
          rateHint: 'Do 3 500 000 RSD',
          cta: 'Simuliraj renoviranje',
          imageType: 'renovation',
        },
        {
          project: 'consolidation',
          title: 'Refinansiranje postojećih obaveza',
          description: 'Spojite kartice, dozvoljeni minus i stare kredite u jednu manju mesečnu ratu.',
          rateHint: 'Direktno zatvaranje kredita',
          cta: 'Izračunaj refinansiranje',
          imageType: 'advisor',
        },
      ],
    },
    process: {
      eyebrow: 'Jednostavan proces',
      title: 'Od poređenja do isplate na račun u 3 brza koraka',
      subtitle: 'Nema lozinki ni korisničkog portala. Ceo postupak od provere do elektronskog potpisa završavate odmah.',
      steps: [
        {
          num: '01.',
          title: 'Simulirajte i uporedite ponude',
          description: 'Prilagodite iznos i broj meseci kako biste jasno videli fiksnu EKS stopu i tačnu mesečnu ratu.',
        },
        {
          num: '02.',
          title: 'Popunite zahtev u 3 klika',
          description: 'Unesite osnovne podatke, mesečna primanja i broj dinarskog računa uz trenutnu proveru opterećenja.',
        },
        {
          num: '03.',
          title: 'Potpišite elektronski i preuzmite potvrdu',
          description: 'Potvrdite zahtev digitalnim potpisom i odmah preuzmite referentni broj ugovora.',
        },
      ],
      bannerTitle: 'Želite da zaključate fiksnu ratu danas?',
      bannerText: 'Pokrenite direktan zahtev sa vašim parametrima — bez registracije naloga.',
      bannerCta: 'Započni zahtev online',
    },
    faq: {
      eyebrow: 'Česta pitanja',
      title: 'Regulativa u Srbiji i najvažnije informacije',
      items: [
        {
          question: 'Zašto ne postoji korisnički portal / nalog?',
          answer:
            'Veltia je osmišljena za brzo poređenje i direktnu online prijavu bez suvišnih registracija. Odmah nakon elektronskog potpisa dobijate referentni broj i kompletan pregled ugovora za preuzimanje.',
        },
        {
          question: 'Da li je prevremena otplata kredita besplatna?',
          answer:
            'Da. Kod svih naših partnerskih ponuda u Srbiji možete izvršiti delimičnu ili potpunu prevremenu otplatu bez naknade za prevremeno zatvaranje.',
        },
        {
          question: 'Da li moram da prenesem zaradu u drugu banku?',
          answer:
            'Ne morate. Sredstva se isplaćuju direktno na vaš postojeći dinarski tekući račun u Srbiji.',
        },
        {
          question: 'Koji su osnovni uslovi za podnošenje zahteva?',
          answer:
            'Državljanstvo i prebivalište u Republici Srbiji, redovna mesečna primanja (zaposlenje na neodređeno ili penzija) i uredna istorija u Kreditnom birou.',
        },
      ],
    },
    subscription: {
      headerLabel: 'Direktna online prijava',
      noPortalNote: 'Brzi zahtev bez otvaranja portala',
      step1Title: 'Identitet i adresa',
      step2Title: 'Primanja i obaveze',
      step3Title: 'Račun i e-potpis',
      summaryOffer: 'Izabrana ponuda',
      summaryAmount: 'Iznos',
      summaryMonthly: 'Mesečna rata',
      summaryApr: 'Fiksni EKS',
      civilityLabel: 'Oslovljavanje',
      mr: 'Gospodin',
      mrs: 'Gospođa',
      firstName: 'Ime',
      lastName: 'Prezime',
      email: 'E-mail adresa',
      phone: 'Mobilni telefon',
      birthDate: 'Datum rođenja',
      residencyLabel: 'Status prebivališta u Srbiji',
      residencyOptions: ['Državljanin Republike Srbije', 'Stalno nastanjeni stranac'],
      maritalLabel: 'Bračni status',
      maritalOptions: ['Neoženjen / Neudata', 'U braku', 'Razveden / a', 'Udovac / Udovica'],
      streetAddress: 'Ulica i broj',
      postalCode: 'Poštanski broj',
      city: 'Grad',
      employmentLabel: 'Radni status',
      employmentOptions: ['Zaposlen na neodređeno', 'Javni sektor / Državna služba', 'Preduzetnik (> 2 god.)', 'Penzioner'],
      employmentSince: 'Godina zaposlenja',
      netIncomeLabel: 'Mesečna neto primanja (RSD)',
      housingCostLabel: 'Mesečni troškovi stanovanja (RSD)',
      existingLoansLabel: 'Postojeće rate kredita / mesec (RSD)',
      dependentsLabel: 'Broj izdržavanih lica',
      affordabilityTitle: 'Trenutna procena opterećenja',
      affordabilityOk: 'Povoljan kreditni kapacitet — ispunjavate uslove za direktno odobrenje.',
      affordabilityTight: 'Visoko mesečno opterećenje — razmotrite duži rok otplate.',
      affordabilityRatioLabel: 'Ukupno opterećenje zarade sa novom ratom',
      ibanLabel: 'Broj tekućeg računa / IBAN u Srbiji',
      signatureLabel: 'Elektronski potpis (upišite ime i prezime)',
      signaturePlaceholder: 'Ime i Prezime',
      consent1: 'Potvrđujem tačnost svih unetih finansijskih podataka.',
      consent2: 'Saglasan sam sa proverom izveštaja Kreditnog biroa u skladu sa propisima NBS.',
      consent3: 'Upoznat sam sa pravom na odustanak od ugovora u roku od 14 dana.',
      prevBtn: 'Nazad',
      nextBtn: 'Sledeći korak',
      submitBtn: 'Potpiši i pošalji zahtev',
      validationRequired: 'Molimo popunite sva obavezna polja.',
      validationEmail: 'Unesite ispravnu e-mail adresu.',
      validationIban: 'Unesite ispravan broj računa i označite sve saglasnosti.',
      successTitle: 'Zahtev je uspešno podnet i potpisan',
      successSubtitle: 'Vaš zahtev je preliminarno odobren. Nije potreban korisnički nalog — sačuvajte referentni broj ispod.',
      referenceLabel: 'Referentni broj zahteva',
      contractSummaryTitle: 'Pregled ugovorenih uslova',
      downloadReceiptBtn: 'Preuzmi potvrdu (.txt)',
      newSimulationBtn: 'Nova simulacija',
      closeBtn: 'Zatvori',
    },
    footer: {
      legalExampleTitle: 'Reprezentativni primer (Srbija — propisi NBS)',
      legalExampleBody:
        'Za gotovinski kredit od 500 000 RSD na rok od 48 meseci uz fiksnu nominalnu kamatnu stopu od 6.69% (EKS 6.90%, bez naknade za obradu zahteva), mesečna rata iznosi 11 904 RSD, a ukupan iznos za vraćanje je 571 392 RSD (ukupna kamata: 71 392 RSD).',
      marketSwitchTitle: 'Tržište i jezik',
      copyright: '© 2026 Veltia Credit Srbija · Novi Beograd · Sva prava zadržana.',
      regulatoryNote: 'Regulisano poređenje i direktna online prijava.',
    },
  },
};
