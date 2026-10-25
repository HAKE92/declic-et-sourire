import { useState } from 'react'
import { contact } from '../data/contact'
import { formatPrix } from '../utils/formatPrix'
import { boutiques } from '../data/boutiques'
import { Link } from 'react-router-dom'
import { Lien } from './Icones'

export default function ProduitCard({ produit }) {
  // Cas particulier : une formation en affiliation a sa propre présentation
  if (produit.type === 'affiliation') return <CarteAffiliation produit={produit} />

  // Boutiques où le produit est vendu : on enlève celles qui valent null (pas vendu là).
  // Pour chacune, lien direct du produit s'il est rempli, sinon page d'accueil de la boutique.
  const liens = Object.entries(produit.boutiques)
    .filter(([, lien]) => lien !== null)
    .map(([cle, lien]) => ({ cle, nom: boutiques[cle].nom, url: lien || boutiques[cle].url }))

  // Produits de la gamme LeDeclicPro : un clic mène à leur fiche (page intermédiaire) avant les boutiques
  const versFiche = produit.rubrique === 'gamme-ledeclicpro'
  const urlFiche = `/gamme-ledeclicpro/${produit.id}`

  return (
    <article className={`carte-produit${produit.vedette ? ' carte-produit--vedette' : ''}`}>
      {produit.vedette && <span className="badge-vedette">Le plus avantageux</span>}
      {produit.image ? (
        versFiche ? (
          <Link to={urlFiche} aria-label={`Voir ${produit.titre}`}>
            <img src={produit.image} alt={produit.titre} className="carte-produit__image" loading="lazy" />
          </Link>
        ) : (
          <img src={produit.image} alt={produit.titre} className="carte-produit__image" loading="lazy" />
        )
      ) : (
        <div className="carte-produit__image carte-produit__image--vide">Visuel à venir</div>
      )}
      <div className="carte-produit__corps">
        <h3>{produit.titre}</h3>
        <p className="carte-produit__desc">{produit.description}</p>
        <div className="carte-produit__bas">
          <span className="prix"><small className="prix__des">dès</small> {formatPrix(produit.prix)}</span>
        </div>
        <div className="carte-produit__boutiques">
          {versFiche ? (
            <Link to={urlFiche} className="bouton bouton--petit">Voir le produit</Link>
          ) : (
            liens.map((l) => (
              <a key={l.cle} href={l.url} target="_blank" rel="noopener noreferrer" className="bouton bouton--petit">
                {l.nom}
              </a>
            ))
          )}
        </div>
      </div>
    </article>
  )
}

// Carte d'une formation recommandée (lien d'affiliation)
function CarteAffiliation({ produit }) {
  // useState : retient si l'e-mail vient d'être copié, pour afficher "Copié !"
  const [copie, setCopie] = useState(false)
  const copier = () => {
    navigator.clipboard?.writeText(contact.emailAffiliation).then(() => {
      setCopie(true)
      setTimeout(() => setCopie(false), 2000)
    })
  }

  return (
    <article className="carte-produit carte-produit--affilie">
      <div className="carte-produit__image carte-produit__image--affilie">
        {produit.image ? <img src={produit.image} alt={produit.titre} loading="lazy" /> : <Lien taille={56} />}
      </div>
      <div className="carte-produit__corps">
        <span className="badge-affiliation">Lien d'affiliation</span>
        <h3>{produit.titre}</h3>
        <p className="carte-produit__desc">{produit.description}</p>
        {produit.lienAffiliation && (
          <div className="consigne-affiliation">
            <p>
              <strong>Important :</strong> au moment de ton achat sur Stan, ajoute mon adresse e-mail
              pour que l'affiliation me soit attribuée (sans surcoût pour toi).
            </p>
            <p className="consigne-affiliation__email">
              <span>{contact.emailAffiliation}</span>
              <button type="button" onClick={copier} className="bouton bouton--petit">
                {copie ? 'Copié !' : 'Copier'}
              </button>
            </p>
          </div>
        )}
        <div className="carte-produit__boutiques">
          {produit.lienAffiliation ? (
            // rel="sponsored" indique à Google que c'est un lien affilié
            <a href={produit.lienAffiliation} target="_blank" rel="sponsored noopener noreferrer" className="bouton bouton--corail">
              Découvrir la formation
            </a>
          ) : (
            <span className="bientot">Lien bientôt disponible</span>
          )}
        </div>
      </div>
    </article>
  )
}
