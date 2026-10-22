import { Link } from 'react-router-dom'
import { contact } from '../data/contact'
import { logosReseaux } from '../components/Icones'

export default function Contact() {
  // On prépare la liste des moyens de contact ; filter(Boolean) retire ceux dont le lien est vide
  const moyens = [
    { nom: 'E-mail', detail: contact.email, url: `mailto:${contact.email}`, externe: false },
    contact.linktree && { nom: 'Linktree', detail: 'Tous mes liens au même endroit', url: contact.linktree, externe: true },
    contact.pinterest && { nom: 'Pinterest', detail: 'Mes idées et inspirations', url: contact.pinterest, externe: true },
  ].filter(Boolean)

  return (
    <>
      <section className="bandeau bandeau--marine">
        <div className="conteneur">
          <Link to="/" className="retour">← Accueil</Link>
          <h1>Contact</h1>
          <p className="bandeau__intro">Une question sur un produit, une idée, une collaboration ? Écris-moi, je réponds avec plaisir.</p>
        </div>
      </section>

      <section className="section">
        <div className="conteneur">
          <div className="grille grille--3">
            {moyens.map((m) => {
              const Logo = logosReseaux[m.nom]
              return (
              <a
                key={m.nom}
                href={m.url}
                className="boutique-lien"
                {...(m.externe ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <strong>{Logo && <Logo taille={20} />} {m.nom}</strong>
                <span>{m.detail}</span>
              </a>
              )
            })}
          </div>
          <p className="centre">
            <a href={`mailto:${contact.email}`} className="bouton bouton--corail">Envoyer un e-mail</a>
          </p>
        </div>
      </section>
    </>
  )
}
