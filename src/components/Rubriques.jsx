import { Link } from 'react-router-dom'
import { rubriques } from '../data/rubriques'
import { icones, Fleche } from './Icones'

export default function Rubriques() {
  return (
    <section className="section section--creme" id="rubriques">
      <div className="conteneur">
        <h2>Trois rubriques à explorer</h2>
        <p className="section__intro">
          Choisis ta rubrique : chaque produit renvoie vers sa boutique (Etsy, Gumroad ou Payhip).
        </p>
        <div className="grille grille--3">
          {rubriques.map((r) => {
            const Icone = icones[r.icone] // on retrouve la bonne icône grâce à son nom
            return (
              <article key={r.id} className={`carte-rub carte-rub--${r.couleur}`}>
                {/* Si la rubrique a une vignette (image), on l'affiche ; sinon on affiche l'icône */}
                <span className="carte-rub__vignette">
                  {r.vignette ? (
                    <img src={r.vignette} alt={`Visuel ${r.titre}`} />
                  ) : (
                    <Icone taille={30} />
                  )}
                </span>
                <h3>{r.titre}</h3>
                <p>{r.resume}</p>
                <Link to={r.chemin} className="carte-rub__lien">
                  Voir la rubrique <Fleche taille={18} />
                </Link>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
