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
    accroche: "De l'idée au premier client : valider, choisir un modèle, te rendre visible.",
    galerie: ['/images/galerie/ebook-08-1.jpg', '/images/galerie/ebook-08-2.jpg'],
    description: [
      "Ce guide t'aide à valider une idée en 4 étapes avant d'y investir du temps, puis à choisir parmi 4 modèles pour démarrer : vendre un service, un produit digital, l'affiliation ou le contenu monétisé.",
      'Tu y trouves aussi comment te rendre visible et décrocher ton premier client, avec des schémas simples qui rendent la démarche concrète.',
    ],
    inclus: [
      'Guide PDF de 11 chapitres, à toi pour toujours',
      "Schémas et outils visuels pour passer à l'action",
      "Téléchargement immédiat après l'achat",
    ],
    apports: [
      { titre: "Tu testes ton idée avant de t'engager", texte: "Tu identifies un problème réel et tu vérifies qu'il intéresse vraiment du monde." },
      { titre: 'Tu choisis un modèle adapté', texte: 'Service, produit digital, affiliation ou contenu : tu sais lequel convient à ta situation.' },
      { titre: 'Tu vises ton premier client', texte: "Tu avances par petites étapes plutôt que de tout construire d'un coup." },
    ],
  },
  'ebook-09': {
    accroche: 'CPF, VAE, financements : comprendre tes vraies options pour te former, sans repartir de zéro.',
    galerie: ['/images/galerie/ebook-09-1.jpg', '/images/galerie/ebook-09-2.jpg'],
    description: [
      "Pas de diplôme dans ton domaine ? Ce guide t'aide à y voir clair : CPF, VAE, financements et choix de formation. Un schéma t'aide à identifier quel dispositif financer selon que tu es demandeur d'emploi ou salarié.",
      'Tu y suis aussi un parcours type en 5 étapes : vérifier ton solde, choisir le bon dispositif, contrôler la certification, monter le dossier puis te former.',
    ],
    inclus: [
      'Guide PDF de 11 chapitres, à toi pour toujours',
      "Schémas et outils visuels pour passer à l'action",
      "Téléchargement immédiat après l'achat",
    ],
    apports: [
      { titre: 'Tu connais tes vraies options', texte: 'Tu comprends ce qui existe pour financer ta formation, sans te perdre dans le jargon.' },
      { titre: 'Tu choisis la bonne formation', texte: "Tu sais vérifier qu'une certification est reconnue avant de t'engager." },
      { titre: 'Tu avances pas à pas', texte: "Un parcours type en 5 étapes t'évite de repartir de zéro." },
    ],
  },
  'ebook-10': {
    accroche: "Comprendre le doute, sortir du cercle et avancer malgré l'échec.",
    galerie: ['/images/galerie/ebook-10-1.jpg', '/images/galerie/ebook-10-2.jpg'],
    description: [
      "Ce guide t'aide à comprendre le syndrome de l'imposteur : les 5 profils qui se cachent derrière le doute (perfectionniste, expert, solitaire, surhomme ou surfemme, génie naturel) et le cercle du doute, avec la manière de le casser.",
      "Tu y trouves des repères concrets pour reprendre confiance, digérer un échec et te reconstruire, sans faire semblant d'être sûr de toi.",
    ],
    inclus: [
      'Guide PDF de 11 chapitres, à toi pour toujours',
      "Schémas et outils visuels pour passer à l'action",
      "Téléchargement immédiat après l'achat",
    ],
    apports: [
      { titre: 'Tu mets un nom sur ton doute', texte: 'Tu reconnais ton profil et tu vois que ce blocage est courant, pas une faiblesse.' },
      { titre: 'Tu casses le cercle du doute', texte: "Tu comprends comment il s'entretient et à quel moment agir." },
      { titre: "Tu avances malgré l'échec", texte: 'Tu apprends à rebondir au lieu de te remettre en cause à chaque obstacle.' },
    ],
  },
  'pack-freelance-solide': {
    accroche: 'Trouve des clients, puis fixe le bon prix : deux guides complémentaires.',
    galerie: ['/images/galerie/pack-freelance-solide-1.jpg', '/images/galerie/pack-freelance-solide-2.jpg', '/images/galerie/pack-freelance-solide-3.jpg', '/images/galerie/ebook-05-3.jpg'],
    description: [
      "Ce pack réunit « 0 à 3 clients : le guide de prospection » et « Oser ses tarifs : le guide anti-bradage ». Le premier t'aide à décrocher tes premières missions, le second à les facturer au juste prix et à gérer les clients difficiles (impayés, demandes à répétition).",
      "Un duo cohérent pour une activité qui tient, à un prix plus avantageux qu'à l'unité. 49 pages au total, 2 PDF inclus.",
    ],
    inclus: [
      '2 guides au format PDF (49 pages au total)',
      "Checklists et modèles prêts à l'emploi",
      "Téléchargement immédiat après l'achat",
    ],
    apports: [
      { titre: 'Tu trouves tes premiers clients', texte: 'Une méthode de prospection pensée pour démarrer sans réseau.' },
      { titre: 'Tu les factures au juste prix', texte: 'Tu calcules ton tarif et tu le défends sans te brader.' },
      { titre: 'Tu économises', texte: 'Le pack coûte moins cher que les deux guides achetés séparément.' },
    ],
  },
  'pack-salarie-en-transition': {
    accroche: "Pars en sécurité, rebondis vite : ton départ du salariat, de la décision à l'activité lancée.",
    galerie: ['/images/galerie/pack-salarie-en-transition-1.jpg', '/images/galerie/pack-salarie-en-transition-2.jpg', '/images/galerie/ebook-01-3.jpg', '/images/galerie/ebook-03-3.jpg'],
    description: [
      'Ce pack réunit « De salarié à freelance », le guide administratif complet de la reconversion, et « Rupture conventionnelle : le guide du salarié », mis à jour avec la réforme 2026, pour négocier et sécuriser ton départ.',
      "Tu avances dans le bon ordre : de la décision de partir jusqu'à l'activité lancée. 49 pages au total, 2 PDF inclus.",
    ],
    inclus: [
      '2 guides au format PDF (49 pages au total)',
      "Checklists et modèles prêts à l'emploi",
      "Téléchargement immédiat après l'achat",
    ],
    apports: [
      { titre: 'Tu prépares ton départ', texte: 'Négociation, indemnité, procédure et chômage sont expliqués pas à pas.' },
      { titre: 'Tu construis ton activité', texte: "Statut, financement, charges et facturation sont couverts dans l'ordre." },
      { titre: 'Tu économises', texte: 'Le pack coûte moins cher que les deux guides achetés séparément.' },
    ],
  },
  'pack-avant-de-te-lancer': {
    accroche: 'Valide ton idée, lance-toi bien : deux guides pour bien démarrer.',
    galerie: ['/images/galerie/pack-avant-de-te-lancer-1.jpg', '/images/galerie/ebook-08-2.jpg', '/images/galerie/ebook-09-2.jpg'],
    description: [
      'Ce pack réunit « Se former sans diplôme : les bases » (CPF, VAE, financer sa formation) et « Créer son premier business en ligne » (valider une idée avant de foncer, 4 modèles simples pour démarrer).',
      "Un duo pour faire le point avant de te lancer : te former sans dépendre d'un titre, puis passer de l'idée au premier produit.",
    ],
    inclus: [
      '2 guides au format PDF, à prix réduit',
      'Un duo complet pour te lancer',
      "Téléchargement immédiat après l'achat",
    ],
    apports: [
      { titre: 'Tu te formes avec méthode', texte: "Tu connais tes options de financement avant d'engager un centime." },
      { titre: 'Tu valides avant de foncer', texte: 'Tu testes ton idée et tu choisis un modèle adapté.' },
      { titre: 'Tu économises', texte: 'Le pack coûte moins cher que les deux guides achetés séparément.' },
    ],
  },
  'pack-mental-du-freelance': {
    accroche: "Le mental qui fait tenir : confiance d'un côté, méthode concrète de l'autre.",
    galerie: ['/images/galerie/pack-mental-du-freelance-1.jpg', '/images/galerie/ebook-10-2.jpg', '/images/galerie/ebook-05-3.jpg'],
    description: [
      "Ce pack réunit « Le syndrome de l'imposteur : reprendre confiance » et « 0 à 3 clients : le guide de prospection ». Le premier t'aide à sortir du cercle du doute, le second à passer à l'action en acceptant que 8 refus sur 10, c'est normal.",
      'Un duo pour tenir sur la durée quand les débuts sont lents.',
    ],
    inclus: [
      '2 guides au format PDF, à prix réduit',
      'Un duo complet pour tenir sur la durée',
      "Téléchargement immédiat après l'achat",
    ],
    apports: [
      { titre: 'Tu désamorces le doute', texte: 'Tu comprends ce qui te bloque et comment en sortir.' },
      { titre: "Tu passes à l'action", texte: 'Tu prospectes avec une méthode, en sachant que les refus font partie du jeu.' },
      { titre: 'Tu économises', texte: 'Le pack coûte moins cher que les deux guides achetés séparément.' },
    ],
  },
  'kit-complet': {
    accroche: 'Les 10 guides LeDeclicPro en un seul achat : de la reconversion à la confiance en soi.',
    galerie: ['/images/galerie/kit-complet-1.jpg', '/images/galerie/ebook-05-3.jpg', '/images/galerie/ebook-08-2.jpg', '/images/galerie/ebook-10-2.jpg'],
    description: [
      "Le Kit Complet regroupe les 10 guides de la gamme LeDeclicPro : de la décision de te lancer jusqu'à la gestion de ton activité, en passant par la prospection, les tarifs, la fiscalité et la confiance en soi.",
      "C'est la formule la plus avantageuse si tu veux tout avoir sous la main et avancer à ton rythme.",
    ],
    inclus: [
      'Les 10 guides de la gamme au format PDF',
      "Checklists, schémas et modèles prêts à l'emploi",
      "Téléchargement immédiat après l'achat",
    ],
    apports: [
      { titre: 'Tu as toute la gamme sous la main', texte: 'Tu retrouves tous les sujets du freelance dans un seul dossier.' },
      { titre: 'Tu avances à ton rythme', texte: "Tu pioches le guide qu'il te faut au moment où tu en as besoin." },
      { titre: 'Tu fais la meilleure affaire', texte: "C'est la formule la plus avantageuse de la gamme." },
    ],
  },
  'tableau-de-bord': {
    accroche: "Factures, clients, dépenses, URSSAF : ton activité d'un seul coup d'œil.",
    galerie: ['/images/galerie/tableau-de-bord-1.jpg', '/images/galerie/tableau-de-bord-2.jpg', '/images/galerie/tableau-de-bord-3.jpg', '/images/galerie/tableau-de-bord-4.jpg'],
    description: [
      "Un tableau de bord prêt à l'emploi pour micro-entrepreneurs, sous Excel et Google Sheets. Il suit tes factures (statuts, échéances et alertes de retard calculés automatiquement), tes clients et ton chiffre d'affaires, tes projets et ton temps passé.",
      "Il t'indique aussi ta prochaine échéance URSSAF, le chiffre d'affaires à déclarer et tes cotisations estimées, pour ne plus avoir de surprise.",
    ],
    inclus: [
      'Version vierge + exemple rempli',
      "Mode d'emploi PDF inclus",
      'Compatible Excel et Google Sheets',
    ],
    apports: [
      { titre: 'Tu vois où tu en es', texte: "Chiffre d'affaires, dépenses et progression réunis sur un seul écran." },
      { titre: 'Tu gardes tes factures sous contrôle', texte: 'Tu repères tout de suite les retards de paiement.' },
      { titre: "Tu anticipes l'URSSAF", texte: 'Tu connais ta prochaine échéance et tes cotisations estimées.' },
    ],
  },
}
