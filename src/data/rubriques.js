// Les 3 rubriques du site. "id" = champ "rubrique" de products.json, "type" = champ "type" des produits.
export const rubriques = [
  {
    id: 'gamme-ledeclicpro',
    chemin: '/gamme-ledeclicpro',
    titre: 'Gamme LeDeclicPro',
    couleur: 'marine',
    resume: 'Des ebooks pour réussir ta reconversion et te lancer en freelance.',
    icone: 'livre',
    vignette: '/images/logos/logo-ledeclicpro.png', // image affichée sur la carte de l'accueil
    intro:
      "Changer de statut, se lancer à son compte, oser ses tarifs, gérer ses impôts : ce sont les questions que tout le monde se pose. La gamme LeDeclicPro réunit des guides numériques pour t'accompagner pas à pas, dans un langage simple, avec des conseils directement applicables. Tu peux les prendre un par un, en pack thématique ou en Kit Complet.",
    bouton: 'Explorer la gamme',
    sections: [
      { type: 'ebook', titre: 'Les ebooks', intro: 'Dix guides pour avancer, chacun sur un sujet précis.' },
      { type: 'pack', titre: 'Les packs', intro: 'Plusieurs guides autour d\'un même objectif, à prix réduit.' },
      { type: 'outil', titre: 'Le tableau de bord', intro: 'Ton activité d\'un seul coup d\'œil, prête à l\'emploi.' },
    ],
  },
  {
    id: 'cartes-humoristiques',
    chemin: '/cartes-humoristiques',
    titre: 'Cartes Humoristiques',
    couleur: 'corail',
    resume: 'Des cartes d\'anniversaire digitales qui font rire les 20 à 60 ans.',
    icone: 'smiley',
    vignette: '/images/cartes/pack-anniversaires-carre.png',
    intro:
      "Une carte banale se range dans un tiroir. Une carte drôle, on la garde. Anniversaire, départ de collègue, remerciement, fêtes de fin d'année : des packs de 4 cartes à 8,99 €, à télécharger et à imprimer.",
    bouton: 'Voir les cartes',
    sections: [{ type: 'cartes', titre: 'Les packs de cartes', intro: 'Quatre cartes par pack, un seul prix.' }],
  },
  {
    id: 'liens-affiliation',
    chemin: '/liens-affiliation',
    titre: "Liens d'affiliation",
    couleur: 'turquoise',
    affiliation: true,
    resume: "Les formations que je recommande, avec un lien d'affiliation signalé clairement.",
    icone: 'lien',
    vignette: '/images/logos/logo-affiliation.png',
    intro:
      "Avec mes guides, je vais à l'essentiel. Mais parfois, tu as besoin d'aller plus loin. Voici une sélection de formations que je recommande. Tu ne paies pas plus cher en passant par mes liens, et tu soutiens mon travail de créateur indépendant.",
    bouton: 'Voir la sélection',
    sections: [{ type: 'affiliation', titre: 'La sélection', intro: 'Chaque formation porte le badge « Lien d\'affiliation ».' }],
  },
]
