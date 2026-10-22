import { Link } from 'react-router-dom'
import { contact } from '../data/contact'
import { legal } from '../data/legal'

export default function MentionsLegales() {
  return (
    <>
      <section className="bandeau bandeau--marine">
        <div className="conteneur">
          <Link to="/" className="retour">← Accueil</Link>
          <h1>Mentions légales</h1>
          <p className="bandeau__intro">Dernière mise à jour : {legal.miseAJour}</p>
        </div>
      </section>

      <section className="section">
        <div className="conteneur texte-legal">
          <h2>Éditeur du site</h2>
          <p>
            Le site « Déclic &amp; Sourire » est édité par <strong>{legal.marque}</strong>, entreprise
            individuelle (micro-entrepreneur) exploitée par <strong>{legal.nomComplet}</strong>.
          </p>
          <ul>
            <li>SIRET : {legal.siret}</li>
            <li>Adresse : {legal.adresse}</li>
            <li>E-mail : <a href={`mailto:${contact.email}`}>{contact.email}</a></li>
          </ul>
          <p>Directeur de la publication : {legal.nomComplet}.</p>

          <h2>Hébergeur</h2>
          <p>
            Le site est hébergé par <strong>{legal.hebergeur.nom}</strong>, {legal.hebergeur.adresse} —{' '}
            <a href={legal.hebergeur.site} target="_blank" rel="noopener noreferrer">netlify.com</a>.
          </p>

          <h2>Nature du site et ventes</h2>
          <p>
            Ce site est une vitrine : il présente les produits de {legal.marque} (ebooks, outils, cartes
            humoristiques) et renvoie vers les boutiques Etsy, Gumroad et Payhip. Aucune vente ni aucun
            paiement n'est réalisé directement sur ce site. Les commandes, les paiements et les conditions de
            vente sont gérés par chaque plateforme, selon ses propres conditions.
          </p>

          <h2>Liens d'affiliation</h2>
          <p>
            Certains liens de la rubrique « Liens d'affiliation » sont des liens affiliés : si tu achètes via ces
            liens, je peux percevoir une commission, sans surcoût pour toi. Ces liens sont toujours signalés
            par la mention « Lien d'affiliation ».
          </p>

          <h2>Propriété intellectuelle</h2>
          <p>
            Les textes, images, logos, visuels de produits et la mise en page de ce site sont la propriété de{' '}
            {legal.marque}, sauf mention contraire. Toute reproduction, totale ou partielle, sans autorisation
            écrite préalable est interdite.
          </p>

          <h2>Responsabilité</h2>
          <p>
            Je m'efforce de proposer des informations exactes et à jour, mais je ne peux garantir l'absence
            d'erreur. Les contenus proposés sont des guides d'information et ne constituent pas un conseil
            juridique, fiscal ou financier personnalisé, ni une garantie de résultat. Je ne suis pas
            responsable du contenu des sites externes vers lesquels ce site renvoie.
          </p>

          <h2>Données personnelles</h2>
          <p>
            Pour savoir comment sont traitées tes données, consulte la{' '}
            <Link to="/confidentialite">politique de confidentialité</Link>.
          </p>

          <h2>Droit applicable</h2>
          <p>Le site et ses mentions légales sont soumis au droit français.</p>
        </div>
      </section>
    </>
  )
}
