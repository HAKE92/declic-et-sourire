import { Link } from 'react-router-dom'
import { boutiques } from '../data/boutiques'

// Pour afficher ta photo : mets ton fichier dans public/images/a-propos/ puis écris son chemin ici,
// par exemple : const PHOTO = '/images/a-propos/hamid.jpg'
// Tant que c'est null, on affiche une pastille avec la lettre "H".
const PHOTO = '/images/a-propos/hamid.jpg'

const valeurs = [
  { titre: 'Clarté', texte: 'Dire les choses simplement, sans jargon.' },
  { titre: 'Honnêteté', texte: 'Pas de promesses magiques, des conseils concrets.' },
  { titre: 'Bonne humeur', texte: 'Avancer, oui, mais avec le sourire.' },
]

// Nom affiché pour chaque boutique (Gumroad et Payhip ont un nom de boutique différent)
const nomsBoutiques = { etsy: 'LeDeclicPro', gumroad: "L'Atelier Hake", payhip: 'LeDeclicPro' }

export default function APropos() {
  return (
    <>
      <section className="bandeau bandeau--marine">
        <div className="conteneur">
          <Link to="/" className="retour">← Accueil</Link>
          <h1>Derrière Déclic &amp; Sourire</h1>
          <p className="bandeau__intro">Le créateur, l'histoire et l'idée derrière LeDeclicPro.</p>
        </div>
      </section>

      <section className="section">
        <div className="conteneur apropos">
          <aside className="apropos__carte">
            {PHOTO ? (
              <img src={PHOTO} alt="Hamid, créateur de LeDeclicPro" className="apropos__photo" />
            ) : (
              <span className="apropos__photo apropos__photo--lettre" aria-hidden="true">H</span>
            )}
            <h2>Hamid</h2>
            <p className="apropos__sous-titre">Ancien hôtelier, créateur de LeDeclicPro</p>
          </aside>

          <div className="apropos__texte">
            <p className="apropos__accroche">
              Hamid, 44 ans, ancien hôtelier qui se lance dans l'aventure du digital.
            </p>
            <p>
              Après des années dans l'hôtellerie, j'ai choisi de changer de cap, et LeDeclicPro est né
              d'une envie simple : rendre l'information claire, utile et accessible à celles et ceux qui
              veulent reprendre la main sur leur vie professionnelle. En vivant moi-même cette
              reconversion, j'ai voulu transformer ce que j'apprends en guides concrets, sans jargon.
            </p>
            <p>
              Déclic &amp; Sourire réunit sous un même toit tout ce que je crée : des ebooks et des outils
              pour avancer (LeDeclicPro), des cartes humoristiques pour mettre un peu de légèreté dans
              les moments importants, et une sélection de formations que je recommande.
            </p>
            <p>
              Mon fil rouge : <strong>du sérieux, mais pas trop.</strong> On peut prendre sa carrière très
              au sérieux sans se prendre soi-même trop au sérieux.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--blanc">
        <div className="conteneur">
          <h2>Mes valeurs</h2>
          <div className="grille grille--3">
            {valeurs.map((v) => (
              <article key={v.titre} className="valeur">
                <h3>{v.titre}</h3>
                <p>{v.texte}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="conteneur">
          <h2>Où me trouver</h2>
          <p className="section__intro">Mes produits sont disponibles sur ces trois boutiques.</p>
          <div className="grille grille--3">
            {/* Object.entries transforme l'objet "boutiques" en liste que map peut parcourir */}
            {Object.entries(boutiques).map(([cle, b]) => (
              <a key={cle} href={b.url} target="_blank" rel="noopener noreferrer" className="boutique-lien">
                <strong>{b.nom}</strong>
                <span>{nomsBoutiques[cle]}</span>
              </a>
            ))}
          </div>
          <p className="centre">
            <Link to="/contact" className="bouton bouton--corail">Une question ? Écris-moi</Link>
          </p>
        </div>
      </section>
    </>
  )
}
