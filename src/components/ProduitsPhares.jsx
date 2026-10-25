import { Link } from 'react-router-dom'
import produits from '../data/products.json'
import { boutiques } from '../data/boutiques'
import { formatPrix } from '../utils/formatPrix'

// Les 4 produits mis en avant : identifiant, boutique choisie, photo, et titre court si besoin.
const configPhares = [
  { id: 'ebook-01', boutique: 'gumroad', image: '/images/accueil/ebook-salarie-freelance.png' },
  { id: 'ebook-02', boutique: 'payhip', image: '/images/accueil/ebook-remote-etranger.png' },
  { id: 'ebook-03', boutique: 'etsy', image: '/images/accueil/ebook-rupture-conventionnelle.png' },
  { id: 'pack-cartes-anniversaire', boutique: 'gumroad', image: '/images/accueil/pack-anniversaires.png',
    titre: "Pack de 4 cartes d'anniversaire", cartes: true },
]

// map + find : pour chaque ligne de config, on retrouve le produit complet dans le catalogue.
const phares = configPhares.map((c) => ({ ...c, produit: produits.find((p) => p.id === c.id) }))

export default function ProduitsPhares() {
  return (
    <section className="section section--blanc" id="produits-phares">
      <div className="conteneur">
        <h2>Produits phares</h2>
        <p className="section__intro">Une sélection de mes produits, avec le lien direct vers la bonne boutique.</p>

        <div className="grille grille--phares">
          {phares.map(({ id, produit, boutique, image, titre, cartes }) => {
            const nomBoutique = boutiques[boutique].nom
            // lien direct du produit s'il est rempli, sinon page de la boutique
            const url = produit.boutiques[boutique] || boutiques[boutique].url
            // les produits de la gamme LeDeclicPro passent d'abord par leur fiche
            const versFiche = produit.rubrique === 'gamme-ledeclicpro'
            return (
              <article key={id} className={`phare${cartes ? ' phare--cartes' : ''}`}>
                <img src={image} alt={titre || produit.titre} className="phare__image" loading="lazy" />
                <div className="phare__corps">
                  {!versFiche && <span className="phare__chip">{nomBoutique}</span>}
                  <h3>{titre || produit.titre}</h3>
                  <p className="phare__prix"><small className="prix__des">dès</small> {formatPrix(produit.prix)}</p>
                  {versFiche ? (
                    <Link to={`/gamme-ledeclicpro/${produit.id}`} className="phare__bouton">Voir le produit</Link>
                  ) : (
                    <a href={url} target="_blank" rel="noopener noreferrer" className="phare__bouton">
                      Voir sur {nomBoutique}
                    </a>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        <p className="centre">
          <Link to="/gamme-ledeclicpro" className="bouton bouton--contour-marine">Voir tous les produits</Link>
        </p>
      </div>
    </section>
  )
}
