// Textes des fiches produit de la Gamme LeDeclicPro.
// Clé = "id" du produit dans products.json.
//  - accroche : une phrase sous le titre
//  - description : 2 paragraphes (« Ce que tu vas y trouver »)
//  - apports : 3 bénéfices concrets pour la quête de freelance
//  - galerie (facultatif) : d'autres photos du produit, ex. ['/images/ebooks/ebook01-2.png']
//    -> la photo principale (champ "image" de products.json) est toujours affichée en premier.

export const inclusParType = {
  ebook: ['Guide au format PDF, à toi pour toujours', "Téléchargement immédiat après l'achat", 'Lisible sur téléphone, tablette et ordinateur'],
  pack: ['2 guides au format PDF, à prix réduit', "Téléchargement immédiat après l'achat", 'Lisibles sur téléphone, tablette et ordinateur'],
  outil: ['Modèle compatible Excel et Google Sheets', "Téléchargement immédiat après l'achat", 'Prêt à remplir, sans formule à écrire'],
}

export const badgeParType = { ebook: 'Guide pratique · PDF', pack: 'Pack de guides · PDF', outil: 'Outil · Excel / Google Sheets' }

export const fiches = {
  'ebook-01': {
    accroche: "Le guide administratif complet de la reconversion, dans l'ordre et sans erreur.",
    galerie: ['/images/galerie/ebook-01-1.jpg', '/images/galerie/ebook-01-2.jpg', '/images/galerie/ebook-01-3.jpg'],
    description: [
      "De la décision de quitter ton emploi jusqu'à ta première facture, ce guide te prend par la main : quitter son poste sans tout perdre, choisir son statut, activer ses droits (CPF et autres dispositifs), financer sa transition et monter son dossier.",
      "Tu y trouves aussi un calendrier réaliste de la reconversion, la création de ton auto-entreprise pas à pas, la compréhension des charges et cotisations, puis la facturation et la déclaration de ton chiffre d'affaires.",
    ],
    inclus: [
      'Guide PDF de 11 chapitres, à toi pour toujours',
      "Checklist complète et modèles prêts à l'emploi",
      "Téléchargement immédiat après l'achat",
    ],
    apports: [
      { titre: 'Tu vois clair sur les étapes', texte: 'Tu sais dans quel ordre avancer, de la décision à la première facture.' },
      { titre: 'Tu finances ta transition avec méthode', texte: 'Tu repères les dispositifs possibles et tu prépares ton dossier sans te perdre.' },
      { titre: 'Tu te lances avec un cadre clair', texte: 'Tu choisis ton statut en connaissance de cause et tu poses des bases administratives propres.' },
    ],
  },
  'ebook-02': {
    accroche: "Le guide complet pour vivre et travailler à l'étranger sans perdre pied.",
    galerie: ['/images/galerie/ebook-02-1.jpg', '/images/galerie/ebook-02-2.jpg', '/images/galerie/ebook-02-3.jpg'],
    description: [
      "Outils, organisation et administratif : ce guide couvre ce qu'il faut régler avant de partir et une fois sur place. Choisir sa destination au-delà de la carte postale, le matériel indispensable, les outils de productivité, gérer le décalage horaire et trouver un cadre de travail fiable.",
      "Il traite aussi le visa et le statut légal, la santé et l'assurance à l'étranger, et le budget réel. En bonus : une checklist de départ complète et un kit d'outils recommandés.",
    ],
    inclus: [
      'Guide PDF de 11 chapitres, à toi pour toujours',
      "Checklist de départ et kit d'outils recommandés",
      "Téléchargement immédiat après l'achat",
    ],
    apports: [
      { titre: 'Tu pars en connaissant les règles', texte: 'Tu vérifies visa, statut légal et assurance avant de réserver.' },
      { titre: 'Tu gardes un travail efficace', texte: "Tu t'organises avec les bons outils et un rythme compatible avec tes clients." },
      { titre: 'Tu maîtrises ton budget', texte: "Tu calcules ce que coûte vraiment la vie à l'étranger, sans te fier au chiffre Instagram." },
    ],
  },
  'ebook-03': {
    accroche: 'Négocier, calculer et sécuriser ton départ, avec la réforme de septembre 2026 intégrée.',
    galerie: ['/images/galerie/ebook-03-1.jpg', '/images/galerie/ebook-03-2.jpg', '/images/galerie/ebook-03-3.jpg'],
    description: [
      "Ce guide t'explique ce qu'est vraiment une rupture conventionnelle (et ce qu'elle n'est pas), ce qui change avec la réforme de septembre 2026 et comment vérifier ton éligibilité.",
      "Tu y apprends à aborder le sujet avec ton employeur, à calculer ton indemnité et à négocier au-dessus du minimum, puis à sécuriser l'entretien, la convention, la rétractation et l'homologation. Checklist et modèles prêts à l'emploi inclus.",
    ],
    inclus: [
      'Guide PDF de 11 chapitres, à toi pour toujours',
      "Checklist complète et modèles prêts à l'emploi",
      "Téléchargement immédiat après l'achat",
    ],
    apports: [
      { titre: 'Tu comprends la procédure', texte: "Étapes, délais et pièges sont expliqués dans l'ordre." },
      { titre: 'Tu prépares ta négociation', texte: 'Tu sais comment aborder le sujet et calculer ce que tu peux demander.' },
      { titre: 'Tu sécurises ton départ', texte: 'Tu avances avec des repères clairs avant de te lancer à ton compte.' },
    ],
  },
  'ebook-04': {
    accroche: 'Le coût réel, la procédure et le budget : le guide côté employeur.',
    galerie: ['/images/galerie/ebook-04-1.jpg', '/images/galerie/ebook-04-2.jpg', '/images/galerie/ebook-04-3.jpg'],
    description: [
      "Ce guide s'adresse aux RH et aux dirigeants : recevoir et traiter une demande de rupture conventionnelle, calculer le coût réel pour l'entreprise, choisir entre rupture conventionnelle, licenciement, plan de départ volontaire ou rupture collective.",
      "Il détaille aussi comment sécuriser la procédure, gérer la suite côté équipe, anticiper la réforme de septembre 2026 et construire le budget RH. Checklist, modèles prêts à l'emploi et FAQ inclus.",
    ],
    inclus: [
      'Guide PDF de 11 chapitres, à toi pour toujours',
      "Checklist RH et modèles prêts à l'emploi",
      "Téléchargement immédiat après l'achat",
    ],
    apports: [
      { titre: "Tu comprends l'autre côté de la table", texte: 'Utile pour anticiper les réactions de ton employeur avant de négocier.' },
      { titre: 'Tu vois le coût réel', texte: "Tu sais ce que ton départ représente pour l'entreprise, et pourquoi." },
      { titre: 'Tu prépares ta discussion', texte: 'Tu choisis le bon moment et les bons arguments pour ta propre demande.' },
    ],
  },
  'ebook-05': {
    accroche: 'Trouver tes premiers clients freelance, étape par étape, même sans réseau ni portfolio.',
    galerie: ['/images/galerie/ebook-05-1.jpg', '/images/galerie/ebook-05-2.jpg', '/images/galerie/ebook-05-3.jpg'],
    description: [
      "Ce guide t'aide à te positionner avant de prospecter : formuler une offre claire en 10 secondes, construire un portfolio crédible, choisir les canaux qui marchent vraiment pour démarrer, et prospecter sans avoir l'impression de mendier.",
      "Il aborde ensuite le premier appel, la rédaction d'une proposition commerciale, la gestion du silence et des refus. Mini-script en 4 étapes, checklist et modèles de messages prêts à l'emploi inclus.",
    ],
    inclus: [
      'Guide PDF de 11 chapitres, à toi pour toujours',
      'Mini-script, checklist et modèles de messages',
      "Téléchargement immédiat après l'achat",
    ],
    apports: [
      { titre: 'Tu sais comment te présenter', texte: 'Tu formules une offre claire que tes futurs clients comprennent vite.' },
      { titre: 'Tu sais où chercher', texte: 'Tu choisis un canal rapide et un canal lent plutôt que de te disperser.' },
      { titre: 'Tu gères refus et silences', texte: 'Tu apprends que les refus font partie du processus et tu relances sereinement.' },
    ],
  },
  'ebook-06': {
    accroche: 'Fixer ton prix, le défendre et gérer les clients difficiles sans te brader.',
    galerie: ['/images/galerie/ebook-06-1.jpg', '/images/galerie/ebook-06-2.jpg', '/images/galerie/ebook-06-3.jpg'],
    description: [
      'Pourquoi sous-tarifer coûte plus cher que ça ne rapporte, comment calculer ton tarif journalier réel étape par étape, et comment annoncer ton prix sans trembler ni te justifier.',
      "Ce guide te donne aussi des réponses à « c'est trop cher », les concessions à faire (et celles à éviter), la marche à suivre face à un client qui paie en retard, qui change sans cesse les demandes ou qui manque de respect. Checklist et modèles prêts à l'emploi inclus.",
    ],
    inclus: [
      'Guide PDF de 11 chapitres, à toi pour toujours',
      'Checklist de la relation client et modèles de relance',
      "Téléchargement immédiat après l'achat",
    ],
    apports: [
      { titre: 'Tu poses un tarif cohérent', texte: 'Tu pars de tes charges et de tes jours facturables, pas de ton ressenti.' },
      { titre: 'Tu défends ton prix', texte: 'Tu as des réponses prêtes face aux objections et aux demandes de remise.' },
      { titre: 'Tu gères les clients difficiles', texte: 'Impayés, changements de dernière minute, manque de respect : tu sais quoi faire.' },
    ],
  },
  'ebook-07': {
    accroche: "Comprendre l'Urssaf, les impôts et ta trésorerie pour ne plus rien subir.",
    galerie: ['/images/galerie/ebook-07-1.jpg', '/images/galerie/ebook-07-2.jpg', '/images/galerie/ebook-07-3.jpg'],
    description: [
      'Ce guide te fait comprendre ce que tu dois vraiment payer : cotisations sociales, impôt sur le revenu, micro-fiscal ou versement libératoire, taux, délais et pénalités. Tu y vois aussi comment faire ta déclaration annuelle de revenus.',
      "Il t'apprend à gérer ta trésorerie au quotidien : mettre de côté, anticiper les creux, séparer argent perso et argent pro. Il traite aussi les frais réellement déductibles, les contrôles et le moment de faire appel à un expert-comptable. Checklist fiscale, calendrier annuel et tableau de suivi inclus.",
    ],
    inclus: [
      'Guide PDF de 12 chapitres, à toi pour toujours',
      'Checklist fiscale, calendrier annuel et tableau de suivi',
      "Téléchargement immédiat après l'achat",
    ],
    apports: [
      { titre: 'Tu comprends ce que tu dois payer', texte: 'Cotisations, impôt, pénalités : tu sais quoi, quand et pourquoi.' },
      { titre: 'Tu sécurises ta trésorerie', texte: 'Tu mets de côté au bon moment pour ne plus être pris au dépourvu.' },
      { titre: 'Tu gardes des comptes propres', texte: 'Tu sépares perso et pro et tu suis un calendrier fiscal clair.' },
    ],
  },
  'ebook-08': {
    accroche: "De l'idée au premier produit, la route simplifiée pour démarrer.",
    description: [
      "Lancer un business en ligne peut sembler flou au départ. Ce guide simplifie la route : de l'idée de départ jusqu'à ton premier produit.",
      'Des étapes claires, dans un ordre logique, pour avancer sans te disperser.',
    ],
    apports: [
      { titre: 'Tu transformes une idée en projet', texte: 'Tu passes du « j\'aimerais » à un plan concret.' },
      { titre: 'Tu avances étape par étape', texte: 'Tu sais quoi faire maintenant et quoi laisser pour plus tard.' },
      { titre: 'Tu poses les bases de ta vitrine', texte: 'Tu prépares ton premier produit et sa mise en ligne.' },
    ],
  },
  'ebook-09': {
    accroche: 'Prouver ta valeur et progresser sans dépendre d\'un titre.',
    description: [
      "Pas de diplôme dans ton domaine ? Ce n'est pas un blocage définitif. Ce guide te donne les bases pour te former par toi-même et rendre tes compétences visibles.",
      'Des pistes concrètes pour apprendre, montrer ce que tu sais faire et gagner en crédibilité.',
    ],
    apports: [
      { titre: 'Tu te formes par toi-même', texte: 'Tu apprends à choisir quoi apprendre et comment avancer.' },
      { titre: 'Tu rends tes compétences visibles', texte: 'Tu montres ce que tu sais faire plutôt que ce que tu as sur ton CV.' },
      { titre: 'Tu gagnes en crédibilité', texte: "Tu te présentes avec assurance face à tes futurs clients." },
    ],
  },
  'ebook-10': {
    accroche: 'Comprendre ce blocage, le désamorcer et avancer avec plus d\'assurance.',
    description: [
      "« Je ne suis pas légitime » : ce doute freine beaucoup de freelances au moment de se lancer. Ce guide t'aide à comprendre le syndrome de l'imposteur et à le désamorcer.",
      'Des exercices simples et des repères pour reprendre confiance et passer à l\'action.',
    ],
    apports: [
      { titre: 'Tu comprends ce qui se passe', texte: 'Tu mets des mots sur ce doute et tu vois que tu n\'es pas seul.' },
      { titre: 'Tu reprends confiance', texte: 'Tu gagnes des outils simples pour calmer la petite voix qui te freine.' },
      { titre: 'Tu passes à l\'action', texte: 'Tu oses proposer tes services même quand tu doutes encore un peu.' },
    ],
  },
  'pack-freelance-solide': {
    accroche: 'Trouve des clients, puis fixe le bon prix : deux guides complémentaires.',
    galerie: ['/images/galerie/ebook-05-2.jpg', '/images/galerie/ebook-05-3.jpg', '/images/galerie/ebook-06-2.jpg', '/images/galerie/ebook-06-3.jpg'],
    description: [
      "Ce pack réunit « 0 à 3 clients : le guide de prospection » et « Oser ses tarifs : le guide anti-bradage ». Le premier t'aide à décrocher tes premières missions, le second à les facturer au juste prix et à gérer les clients difficiles.",
      "Un duo cohérent pour poser des bases solides, à un prix plus avantageux qu'à l'unité.",
    ],
    inclus: [
      '2 guides au format PDF, à prix réduit',
      'Chaque guide avec checklist et modèles',
      "Téléchargement immédiat après l'achat",
    ],
    apports: [
      { titre: 'Tu trouves tes premiers clients', texte: 'Une méthode de prospection pensée pour démarrer sans réseau.' },
      { titre: 'Tu les factures au juste prix', texte: 'Tu calcules ton tarif et tu le défends sans te brader.' },
      { titre: 'Tu économises', texte: 'Le pack coûte moins cher que les deux guides achetés séparément.' },
    ],
  },
  'pack-salarie-en-transition': {
    accroche: 'Préparer ton départ du salariat, côté administratif et côté négociation.',
    galerie: ['/images/galerie/ebook-01-2.jpg', '/images/galerie/ebook-01-3.jpg', '/images/galerie/ebook-03-2.jpg', '/images/galerie/ebook-03-3.jpg'],
    description: [
      'Ce pack réunit « De salarié à freelance », le guide administratif complet de la reconversion, et « Rupture conventionnelle : le guide du salarié », pour négocier et sécuriser ton départ.',
      "Tu avances dans le bon ordre : d'abord comment quitter ton poste dans de bonnes conditions, puis comment construire ton activité.",
    ],
    inclus: [
      '2 guides au format PDF, à prix réduit',
      'Chaque guide avec checklist et modèles',
      "Téléchargement immédiat après l'achat",
    ],
    apports: [
      { titre: 'Tu prépares ton départ', texte: 'Négociation, indemnité, procédure et chômage sont expliqués pas à pas.' },
      { titre: 'Tu construis ton activité', texte: "Statut, financement, charges et facturation sont couverts dans l'ordre." },
      { titre: 'Tu économises', texte: 'Le pack coûte moins cher que les deux guides achetés séparément.' },
    ],
  },
  'pack-avant-de-te-lancer': {
    accroche: 'Tout vérifier avant de franchir le pas.',
    description: [
      "Ce pack réunit « Se former sans diplôme : les bases » et « Créer son premier business en ligne ». Deux guides pour faire le point avant de te lancer : prouver ta valeur sans dépendre d'un titre, puis aller de l'idée au premier produit.",
      'Un duo pour partir avec un plan clair plutôt que de tout découvrir en route, à un prix plus avantageux qu\'à l\'unité.',
    ],
    apports: [
      { titre: 'Tu fais le point avant de démarrer', texte: 'Tu passes en revue les sujets essentiels avant le grand saut.' },
      { titre: 'Tu limites les mauvaises surprises', texte: 'Tu repères à l\'avance les points qui peuvent te ralentir.' },
      { titre: 'Tu économises', texte: "Le pack est plus avantageux que les guides pris un par un." },
    ],
  },
  'pack-mental-du-freelance': {
    accroche: 'Tenir la distance, gérer le doute et garder confiance.',
    description: [
      "Ce pack réunit « Le syndrome de l'imposteur : reprendre confiance » et « 0 à 3 clients : le guide de prospection ». Le premier t'aide à désamorcer le doute, le second à passer à l'action pour trouver tes premiers clients.",
      'Un duo pour tenir sur la durée : confiance d\'un côté, méthode concrète de l\'autre, à un prix plus avantageux qu\'à l\'unité.',
    ],
    apports: [
      { titre: 'Tu gères le doute', texte: 'Tu as des outils simples pour les moments où tu hésites.' },
      { titre: 'Tu tiens sur la durée', texte: 'Tu avances à ton rythme sans te décourager.' },
      { titre: 'Tu économises', texte: "Le pack coûte moins cher que les guides achetés séparément." },
    ],
  },
  'kit-complet': {
    galerie: ['/images/galerie/ebook-02-3.jpg', '/images/galerie/ebook-05-3.jpg', '/images/galerie/ebook-06-3.jpg', '/images/galerie/ebook-07-3.jpg'],
    accroche: "L'ensemble de la gamme LeDeclicPro réuni en un seul achat.",
    description: [
      "Le Kit Complet regroupe les 10 guides de la gamme LeDeclicPro : de la décision de te lancer jusqu'à la gestion de ton activité, en passant par la prospection, les tarifs et le mental.",
      "C'est la formule la plus avantageuse si tu veux tout avoir sous la main et avancer à ton rythme.",
    ],
    inclus: ['Les 10 guides de la gamme au format PDF', "Téléchargement immédiat après l'achat", 'Lisibles sur téléphone, tablette et ordinateur'],
    apports: [
      { titre: 'Tu as toute la gamme sous la main', texte: 'Tu retrouves tous les sujets du freelance dans un seul dossier.' },
      { titre: "Tu avances à ton rythme", texte: 'Tu pioches le guide qu\'il te faut au moment où tu en as besoin.' },
      { titre: 'Tu fais la meilleure affaire', texte: "C'est la formule la plus avantageuse de la gamme." },
    ],
  },
  'tableau-de-bord': {
    accroche: "Ton activité d'un seul coup d'œil.",
    description: [
      "Un tableau de bord prêt à l'emploi pour suivre ton chiffre d'affaires, tes dépenses et ta progression, sans partir d'une feuille blanche.",
      "Compatible Excel et Google Sheets, il t'aide à garder une vision claire de ton activité au fil des mois.",
    ],
    apports: [
      { titre: 'Tu vois où tu en es', texte: "Chiffre d'affaires, dépenses et progression sont réunis au même endroit." },
      { titre: 'Tu gagnes du temps', texte: 'Tu remplis, le tableau fait le reste : plus besoin de tout construire.' },
      { titre: 'Tu prends de meilleures décisions', texte: 'Tu t\'appuies sur tes chiffres plutôt que sur ton ressenti.' },
    ],
  },
}
