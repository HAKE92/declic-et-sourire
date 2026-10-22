// Petits confettis décoratifs : position en %, taille en px, rotation en degrés, couleur.
const confettis = [
  [17, 5, 18, 8, -25, '#2E9E94'], [32, 14, 8, 14, -35, '#2E9E94'], [65, 9, 8, 18, 10, '#4A8FB0'],
  [44, 32, 14, 10, -20, '#7C8DB5'], [43, 48, 8, 16, -20, '#2E9E94'], [19, 44, 10, 18, 20, '#B9A88F'],
  [8, 60, 10, 10, -30, '#9AA6C6'], [16, 86, 10, 12, 0, '#C8553D'], [26, 66, 10, 8, 0, '#7C8DB5'],
  [32, 70, 14, 10, -10, '#DDA542'], [57, 28, 16, 12, -20, '#8E7FB5'], [90, 86, 8, 8, 0, '#4A8FB0'],
]

import { Smiley } from './Icones'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__decor" aria-hidden="true">
        <span className="hero__rond hero__rond--gauche" />
        <span className="hero__rond hero__rond--droite" />
        {confettis.map(([gauche, haut, l, h, rot, couleur], i) => (
          <span key={i} className="confetti"
            style={{ left: `${gauche}%`, top: `${haut}%`, width: l, height: h, background: couleur, transform: `rotate(${rot}deg)` }} />
        ))}
      </div>

      <div className="conteneur hero__interieur">
        <div className="hero__texte">
          <p className="hero__chip">Ebooks · Cartes · Formations</p>
          <h1>Change de voie, garde le sourire.</h1>
          <p className="hero__paragraphe">
            Des ebooks pour se reconvertir, des cartes d'anniversaire qui font rire et des
            formations que je recommande : tout est au même endroit.
          </p>
          <div className="hero__boutons">
            <a href="#rubriques" className="bouton bouton--corail">Découvrir les rubriques</a>
            <a href="#produits-phares" className="bouton bouton--contour">Voir les produits phares</a>
          </div>
        </div>

        <div className="collage">
          <div className="collage__fond" aria-hidden="true">
            <span className="blob blob--teal" />
            <span className="blob blob--corail" />
            <span className="blob blob--or" />
          </div>
          <div className="collage__grille">
            <img src="/images/accueil/ebook-salarie-freelance.png" alt="Ebook De salarié à freelance" className="collage__haut" />
            <img src="/images/accueil/ebook-remote-etranger.png" alt="Ebook Travailler en remote depuis l'étranger" className="collage__haut" />
            <img src="/images/accueil/ebook-rupture-conventionnelle.png" alt="Ebook Rupture conventionnelle" className="collage__haut" />
            <img src="/images/accueil/carte-nouvel-an.png" alt="Pack de cartes Nouvel An" className="collage__bas" />
            <img src="/images/accueil/carte-40-ans.png" alt="Carte d'anniversaire 40 ans" className="collage__bas" />
            <img src="/images/accueil/carte-nouveau-moi.png" alt="Carte Nouvelle année, nouveau moi" className="collage__bas" />
          </div>
          <p className="sticker"><Smiley taille={22} /> Sérieux mais pas trop</p>
        </div>
      </div>
    </section>
  )
}
