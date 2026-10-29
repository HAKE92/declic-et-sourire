// Les articles du blog "Conseils".
// Pour ajouter un article : copie un bloc existant, change le slug (l'adresse), le titre, etc.
// Chaque élément de "contenu" est : { t: 'p', texte } paragraphe, { t: 'h2', texte } sous-titre,
// { t: 'ul', items: [...] } liste à puces.
// "produits" = les ids des guides proposés à la fin de l'article.

export const articles = [
  {
    slug: 'devenir-freelance-quand-on-part-de-zero',
    titre: 'Comment devenir freelance quand on part de zéro',
    description:
      "Pas de réseau, pas de clients, pas d'expérience en freelance ? Voici les étapes simples pour démarrer, dans l'ordre.",
    date: '2026-10-29',
    lecture: 4,
    produits: ['ebook-01', 'ebook-05', 'ebook-06'],
    contenu: [
      { t: 'p', texte: "Tu as envie de te lancer à ton compte, mais tu n'as ni clients, ni réseau, ni expérience du freelance ? Bonne nouvelle : presque tout le monde démarre comme ça. Ce qui compte, c'est l'ordre dans lequel tu avances. Voici une méthode en cinq étapes, sans jargon." },
      { t: 'h2', texte: '1. Fais l\'inventaire de ce que tu sais déjà faire' },
      { t: 'p', texte: "Quand on change de métier, on a souvent l'impression de repartir de rien. C'est faux. Tes années de travail t'ont appris des choses qui se transfèrent : organiser, écouter un client, tenir des délais, gérer un imprévu. Prends une feuille et note trois colonnes : ce que tu sais faire, ce que tu aimes faire, et ce que des gens pourraient te payer pour faire." },
      { t: 'p', texte: "Ancien hôtelier moi-même, j'ai découvert que la gestion de la relation client et le sang-froid dans les coups de feu servent aussi dans le digital. Cherche tes propres atouts cachés." },
      { t: 'h2', texte: '2. Choisis une offre simple et un public précis' },
      { t: 'p', texte: "« Je fais un peu de tout » ne donne envie à personne. Une offre claire tient en une phrase : j'aide [quel type de personne] à [obtenir quel résultat]. Mieux vaut commencer étroit et précis, tu pourras élargir plus tard. Si tu hésites, choisis l'offre pour laquelle tu as déjà des preuves, même modestes : un projet réalisé, un retour positif, une formation suivie." },
      { t: 'h2', texte: '3. Mets les bases administratives en place' },
      { t: 'p', texte: "En France, beaucoup de débutants passent par le statut de micro-entrepreneur, car il est simple à créer et à gérer. Les démarches se font en ligne, sur les sites officiels (service-public.fr, autoentrepreneur.urssaf.fr). Les règles évoluent : vérifie toujours les conditions actuelles (plafonds, cotisations, aides possibles) avant de te décider, et demande conseil à un professionnel si ta situation est particulière." },
      { t: 'h2', texte: '4. Va chercher tes premiers clients, un par un' },
      { t: 'p', texte: "Inutile de viser cent clients. Vise-en trois. Pour ça :" },
      { t: 'ul', items: [
        "annonce ton projet à ton entourage et à ton réseau, sans pression, juste pour savoir qui connaît quelqu'un qui a le besoin ;",
        "contacte directement des personnes ou des petites entreprises qui pourraient avoir ce besoin, avec un message court et personnalisé ;",
        "montre ce que tu sais faire : un exemple, une courte étude de cas, un avant/après.",
      ] },
      { t: 'p', texte: "Les premiers clients arrivent rarement tout seuls : ils viennent d'une démarche active et régulière, même modeste." },
      { t: 'h2', texte: '5. Fixe un tarif sans te brader' },
      { t: 'p', texte: "Le piège classique du débutant : se mettre à un prix trop bas « pour commencer ». Ça attire des clients qui négocient tout et ça t'épuise. Pars de ce que tu dois couvrir (cotisations, matériel, temps non facturé) et de ce que ton client y gagne, pas seulement de ton nombre d'heures." },
      { t: 'h2', texte: 'En résumé' },
      { t: 'p', texte: "Démarrer de zéro, c'est possible, mais ça demande de la méthode et de la régularité, pas de la chance. Avance par petites étapes, teste, ajuste. Aucun résultat n'est garanti : tout dépend de ton offre, de ton travail et de ton marché." },
    ],
  },
  {
    slug: 'salarie-envie-de-changer-par-ou-commencer',
    titre: 'Salarié et envie de changer : par où commencer sans tout quitter',
    description:
      "Tu veux changer de voie mais tu ne peux pas tout plaquer du jour au lendemain ? Voici comment préparer ta transition étape par étape.",
    date: '2026-10-29',
    lecture: 4,
    produits: ['pack-salarie-en-transition', 'ebook-03', 'ebook-01'],
    contenu: [
      { t: 'p', texte: "Tu as un emploi, des charges, peut-être une famille, et pourtant l'envie de changer revient sans cesse. Bonne nouvelle : tu n'as pas besoin de démissionner demain. La plupart des transitions réussies se préparent tranquillement, en parallèle du travail actuel." },
      { t: 'h2', texte: '1. Comprends ce que tu veux vraiment changer' },
      { t: 'p', texte: "Avant de chercher une nouvelle voie, demande-toi ce qui ne va pas : le métier lui-même, l'entreprise, les horaires, le manque de sens, la rémunération ? La réponse change tout. Parfois, un simple changement de poste ou d'employeur suffit. Parfois, il faut vraiment une autre activité. Prends quelques jours pour l'écrire noir sur blanc." },
      { t: 'h2', texte: '2. Relis ton contrat de travail' },
      { t: 'p', texte: "Avant de lancer une activité à côté, vérifie ce que ton contrat et ta convention collective prévoient : clause d'exclusivité, clause de non-concurrence, obligation de loyauté envers ton employeur. En cas de doute, renseigne-toi auprès des ressources humaines, d'un représentant du personnel ou d'un conseiller. Mieux vaut le savoir avant qu'après." },
      { t: 'h2', texte: '3. Teste en petit, sans tout risquer' },
      { t: 'p', texte: "Plutôt que de sauter dans le vide, essaie ta nouvelle voie en miniature : quelques heures par semaine le soir ou le week-end, un premier petit projet, une mission d'essai. Tu vérifies ainsi si l'activité te plaît vraiment et si des gens sont prêts à payer pour ce que tu proposes, avant de prendre une décision lourde." },
      { t: 'h2', texte: '4. Prépare ton filet de sécurité' },
      { t: 'p', texte: "Fais le point sur ton budget : combien te faut-il par mois, et combien peux-tu mettre de côté ? Constituer une réserve de quelques mois de dépenses t'évite de décider sous la pression. Plus tu es serein côté finances, mieux tu choisis." },
      { t: 'h2', texte: '5. Connais les façons de quitter ton poste' },
      { t: 'p', texte: "Quand le moment viendra, il existe plusieurs chemins : la démission, la rupture conventionnelle (qui se négocie avec l'employeur et peut ouvrir des droits sous conditions), un congé pour création d'entreprise ou un projet de transition professionnelle, selon ta situation. Chaque option a ses règles et ses conséquences : informe-toi sur les sites officiels avant de décider." },
      { t: 'h2', texte: '6. Fixe-toi un plan sur 90 jours' },
      { t: 'ul', items: [
        "mois 1 : clarifier ton objectif, vérifier ton contrat, faire ton budget ;",
        "mois 2 : tester ton idée en petit (premier projet, premières discussions) ;",
        "mois 3 : analyser ce qui a marché, ajuster, puis décider de la suite.",
      ] },
      { t: 'p', texte: "Un plan court te garde en mouvement sans te mettre la pression." },
      { t: 'h2', texte: 'En résumé' },
      { t: 'p', texte: "Changer de voie quand on est salarié, c'est avant tout une question de préparation, pas de courage aveugle. Avance à ton rythme, protège ta stabilité, et teste avant de décider. Chaque situation est différente et ces conseils sont généraux : pour les points juridiques ou financiers, rapproche-toi d'un professionnel ou des organismes officiels." },
    ],
  },
  {
    slug: 'erreurs-a-eviter-avant-de-se-lancer',
    titre: 'Les erreurs à éviter avant de se lancer à son compte',
    description:
      "Démissionner trop vite, brader ses prix, négliger les charges… Les erreurs les plus courantes des débutants, et comment les éviter.",
    date: '2026-10-29',
    lecture: 4,
    produits: ['pack-avant-de-te-lancer', 'ebook-06', 'ebook-07'],
    contenu: [
      { t: 'p', texte: "Se lancer à son compte, c'est excitant. Mais beaucoup de débutants font les mêmes faux pas, et la plupart se corrigent si on les connaît à l'avance. Voici les erreurs les plus fréquentes." },
      { t: 'h2', texte: '1. Démissionner trop vite' },
      { t: 'p', texte: "L'enthousiasme pousse à tout quitter d'un coup. Or, les premiers mois sont souvent irréguliers. Sans réserve financière ni premiers clients, la pression monte vite et tu acceptes n'importe quoi. Avance d'abord en parallèle, tant que c'est possible." },
      { t: 'h2', texte: '2. Vouloir tout peaufiner avant de commencer' },
      { t: 'p', texte: "Logo parfait, site complet, réseaux sociaux impeccables… Tout ça compte moins que de parler à de vrais clients. Un site simple et une offre claire suffisent pour démarrer. Tu améliores ensuite avec les retours réels." },
      { t: 'h2', texte: '3. Proposer une offre floue' },
      { t: 'p', texte: "Si tu ne sais pas expliquer en une phrase ce que tu fais et pour qui, tes clients non plus ne le sauront pas. Précise ta cible et le résultat que tu apportes." },
      { t: 'h2', texte: '4. Brader ses tarifs' },
      { t: 'p', texte: "Un prix trop bas ne rassure pas, il attire les clients difficiles et te laisse sans marge. Calcule ce que tu dois couvrir (cotisations, matériel, temps de prospection) et vends la valeur de ton travail, pas seulement ton temps." },
      { t: 'h2', texte: '5. Oublier les charges et les impôts' },
      { t: 'p', texte: "Le chiffre d'affaires n'est pas ton revenu. Une partie sert à payer les cotisations sociales et, selon ta situation, les impôts. Prends l'habitude de mettre de côté un pourcentage de chaque encaissement et renseigne-toi sur les règles qui s'appliquent à toi sur les sites officiels." },
      { t: 'h2', texte: '6. Négliger la prospection' },
      { t: 'p', texte: "Faire du bon travail ne suffit pas, il faut aussi être vu. Réserve chaque semaine un créneau fixe pour contacter de nouveaux clients, même quand tu es occupé. C'est ce qui évite les périodes creuses." },
      { t: 'h2', texte: '7. Croire aux promesses faciles' },
      { t: 'p', texte: "Méfie-toi des discours qui promettent des revenus rapides sans effort. Construire une activité prend du temps, de la régularité et des ajustements. Les résultats varient selon chacun et rien n'est garanti." },
      { t: 'h2', texte: 'En résumé' },
      { t: 'p', texte: "Éviter ces erreurs ne garantit pas le succès, mais te fait gagner du temps et de l'énergie. Prépare-toi, avance par étapes et garde les pieds sur terre. Ces conseils sont généraux : pour toute question juridique, fiscale ou comptable, rapproche-toi d'un professionnel." },
    ],
  },
]

export function trouverArticle(slug) {
  return articles.find((a) => a.slug === slug)
}

export function formatDate(iso) {
  return new Date(iso).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
}
