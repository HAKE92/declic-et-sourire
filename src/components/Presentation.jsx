const piliers = [
  { titre: 'Concret', texte: 'Des guides faits pour être appliqués, pas seulement lus.' },
  { titre: 'Accessible', texte: 'Des prix clairs, à partir de 8,99 €, sans abonnement.' },
  { titre: 'Immédiat', texte: 'Fichiers téléchargeables dès l\'achat, sur Etsy, Gumroad ou Payhip.' },
  { titre: 'Humain', texte: 'Un créateur indépendant, un ton direct, et le sourire en prime.' },
]

export default function Presentation() {
  return (
    <section className="section" id="a-propos">
      <div className="conteneur presentation">
        <div>
          <h2>Bienvenue sur Déclic &amp; Sourire</h2>
          <p>
            Je m'appelle Hamid, et j'ai créé LeDeclicPro avec une conviction simple : on avance
            mieux quand on comprend clairement les étapes, et quand on garde le sourire en chemin.
          </p>
          <p>
            Ici, pas de jargon ni de grandes promesses. Des guides concrets pour passer de salarié
            à freelance, travailler à distance, négocier une rupture conventionnelle ou décrocher
            tes premiers clients. Des cartes humoristiques pour souhaiter un anniversaire, un
            nouveau départ ou un merci avec un vrai sourire. Et une sélection de formations que je
            recommande, présentées en toute transparence.
          </p>
          <p>
            Chaque produit est disponible sur la boutique de ton choix (Etsy, Gumroad ou Payhip) :
            tu achètes où tu te sens le plus à l'aise, et tu reçois ton fichier immédiatement.
          </p>
        </div>
        <ul className="piliers">
          {piliers.map((p) => (
            <li key={p.titre}>
              <strong>{p.titre}</strong>
              <span>{p.texte}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
