import { useState } from 'react'
import { Link } from 'react-router-dom'
import produits from '../data/products.json'
import ProduitCard from '../components/ProduitCard'
import Transparence from '../components/Transparence'
import { normaliser } from '../utils/texte'

export default function RubriquePage({ rubrique }) {
  // useState : la page "se souvient" de ce que tape le visiteur et du tri choisi.
  const [recherche, setRecherche] = useState('')
  const [tri, setTri] = useState('defaut')

  // 1) filter : les produits de CETTE rubrique
  const produitsRubrique = produits.filter((p) => p.rubrique === rubrique.id)

  // 2) recherche : on garde les titres qui contiennent le texte tapé (sans tenir compte des accents)
  const filtrer = (liste) =>
    liste.filter((p) => normaliser(p.titre).includes(normaliser(recherche)))

  // 3) sort : tri par prix. On copie la liste avec [...liste] pour ne pas modifier l'originale.
  const trier = (liste) => {
    if (tri === 'croissant') return [...liste].sort((a, b) => a.prix - b.prix)
    if (tri === 'decroissant') return [...liste].sort((a, b) => b.prix - a.prix)
    return liste
  }

  // Pour chaque section (ebooks, packs, ...), on applique : type -> recherche -> tri
  const sections = rubrique.sections
    .map((s) => ({ ...s, produits: trier(filtrer(produitsRubrique.filter((p) => p.type === s.type))) }))
    .filter((s) => s.produits.length > 0)

  return (
    <>
      <section className={`bandeau bandeau--${rubrique.couleur}`}>
        <div className="conteneur bandeau__contenu">
          <div className="bandeau__texte">
            <Link to="/" className="retour">← Accueil</Link>
            <h1>{rubrique.titre}</h1>
            <p className="bandeau__intro">{rubrique.intro}</p>
          </div>
          {/* Le logo de la rubrique, à droite du texte (sous le texte sur mobile) */}
          {rubrique.vignette && (
            <img src={rubrique.vignette} alt={`Logo ${rubrique.titre}`} className="bandeau__logo" />
          )}
        </div>
      </section>

      {rubrique.affiliation && <Transparence />}

      {/* La recherche et le tri ne servent que s'il y a assez de produits */}
      {produitsRubrique.length > 4 && (
        <div className="conteneur outils">
          <input
            type="search"
            placeholder="Rechercher un produit…"
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            aria-label="Rechercher un produit"
          />
          {!rubrique.affiliation && (
          <select value={tri} onChange={(e) => setTri(e.target.value)} aria-label="Trier par prix">
            <option value="defaut">Ordre par défaut</option>
            <option value="croissant">Prix croissant</option>
            <option value="decroissant">Prix décroissant</option>
          </select>
          )}
        </div>
      )}

      {produitsRubrique.length === 0 && (
        <section className="section">
          <div className="conteneur vide">
            <h2>La sélection arrive bientôt</h2>
            <p>Je prépare cette page avec soin. Reviens vite !</p>
          </div>
        </section>
      )}

      {produitsRubrique.length > 0 && sections.length === 0 && (
        <div className="conteneur vide">
          <p>Aucun produit ne correspond à « {recherche} ».</p>
        </div>
      )}

      {sections.map((s) => (
        <section key={s.type} className="section">
          <div className="conteneur">
            <h2>{s.titre}</h2>
            <p className="section__intro">{s.intro}</p>
            <div className={rubrique.affiliation ? 'grille grille--affiliation' : 'grille grille--4'}>
              {s.produits.map((p) => (
                <ProduitCard key={p.id} produit={p} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  )
}
