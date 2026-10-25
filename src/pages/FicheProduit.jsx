import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import produits from '../data/products.json'
import { fiches, inclusParType, badgeParType } from '../data/fiches'
import { boutiques } from '../data/boutiques'
import { formatPrix } from '../utils/formatPrix'
import PageIntrouvable from './PageIntrouvable'

// Liens vers les boutiques (Etsy, Gumroad, Payhip) d'un produit
function liensBoutiques(produit) {
  return Object.entries(produit.boutiques)
    .filter(([, lien]) => lien !== null)
    .map(([cle, lien]) => ({ cle, nom: boutiques[cle].nom, url: lien || boutiques[cle].url }))
}

export default function FicheProduit() {
  // useParams : récupère la partie "id" de l'adresse /gamme-ledeclicpro/ebook-01
  const { id } = useParams()
  const produit = produits.find((p) => p.id === id && p.rubrique === 'gamme-ledeclicpro')
  const fiche = produit && fiches[produit.id]
  // useState : la photo actuellement affichée en grand (0 = la première)
  const [indexPhoto, setIndexPhoto] = useState(0)

  if (!produit || !fiche) return <PageIntrouvable />

  const photos = [produit.image, ...(fiche.galerie || [])].filter(Boolean)
  const liens = liensBoutiques(produit)
  const inclus = fiche.inclus || inclusParType[produit.type]
  // 3 autres produits de la gamme, du même type d'abord
  const autres = produits
    .filter((p) => p.rubrique === 'gamme-ledeclicpro' && p.id !== produit.id && fiches[p.id])
    .sort((a, b) => (b.type === produit.type) - (a.type === produit.type))
    .slice(0, 3)

  return (
    <>
      <div className="conteneur fil-ariane">
        <Link to="/">Accueil</Link> <span>›</span> <Link to="/gamme-ledeclicpro">Gamme LeDeclicPro</Link> <span>›</span>{' '}
        <strong>{produit.titre}</strong>
      </div>

      <section className="conteneur fiche">
        <div className="fiche__galerie">
          <img src={photos[indexPhoto]} alt={produit.titre} className="fiche__photo" />
          {photos.length > 1 && (
            <div className="fiche__miniatures">
              {photos.map((src, i) => (
                <button key={src} type="button" onClick={() => setIndexPhoto(i)}
                  className={i === indexPhoto ? 'actif' : ''} aria-label={`Voir la photo ${i + 1}`}>
                  <img src={src} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="fiche__infos">
          <span className="fiche__badge">{badgeParType[produit.type]}</span>
          <h1>{produit.titre}</h1>
          <p className="fiche__accroche">{fiche.accroche}</p>
          <p className="fiche__prix"><small>dès</small> {formatPrix(produit.prix)}</p>
          <ul className="fiche__inclus">
            {inclus.map((t) => <li key={t}>{t}</li>)}
          </ul>
          <p className="fiche__label">Choisis ta boutique pour l'acheter</p>
          <div className="fiche__boutiques">
            {liens.map((l) => (
              <a key={l.cle} href={l.url} target="_blank" rel="noopener noreferrer" className="bouton bouton--marine">{l.nom}</a>
            ))}
          </div>
          <p className="fiche__note">Tu es redirigé vers la boutique choisie. Les prix peuvent légèrement varier d'une boutique à l'autre.</p>
        </div>
      </section>

      <section className="conteneur fiche-description">
        <div>
          <span className="fiche-etiquette">Le produit</span>
          <h2>Ce que tu vas y trouver</h2>
        </div>
        <div>
          {fiche.description.map((t) => <p key={t}>{t}</p>)}
        </div>
      </section>

      <section className="fiche-apports">
        <div className="conteneur">
          <span className="fiche-etiquette fiche-etiquette--or">Ton projet freelance</span>
          <h2>Ce que ça t'apporte dans ta quête de freelance</h2>
          <div className="fiche-apports__cartes">
            {fiche.apports.map((a, i) => (
              <article key={a.titre} className="apport">
                <span className="apport__num">{i + 1}</span>
                <h3>{a.titre}</h3>
                <p>{a.texte}</p>
              </article>
            ))}
          </div>
          <p className="fiche-apports__mention">
            Ce produit t'aide à te préparer et à te repérer. Il ne garantit aucun résultat ni aucun revenu : tout dépend de ta situation et de ton engagement.
          </p>
        </div>
      </section>

      <section className="conteneur fiche-cta">
        <div className="fiche-cta__bandeau">
          <div>
            <h2>Prêt à franchir le cap ?</h2>
            <p>Choisis ta boutique préférée et télécharge-le.</p>
          </div>
          <div className="fiche__boutiques">
            {liens.map((l) => (
              <a key={l.cle} href={l.url} target="_blank" rel="noopener noreferrer" className="bouton bouton--blanc">{l.nom}</a>
            ))}
          </div>
        </div>
      </section>

      <section className="conteneur fiche-autres">
        <h2>À découvrir aussi</h2>
        <div className="grille grille--3">
          {autres.map((p) => (
            <Link key={p.id} to={`/gamme-ledeclicpro/${p.id}`} className="carte-produit carte-produit--lien">
              <img src={p.image} alt={p.titre} className="carte-produit__image" loading="lazy" />
              <div className="carte-produit__corps">
                <h3>{p.titre}</h3>
                <span className="prix"><small className="prix__des">dès</small> {formatPrix(p.prix)}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  )
}
