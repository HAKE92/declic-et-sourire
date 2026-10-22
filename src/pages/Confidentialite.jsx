import { Link } from 'react-router-dom'
import { contact } from '../data/contact'
import { legal } from '../data/legal'

export default function Confidentialite() {
  return (
    <>
      <section className="bandeau bandeau--marine">
        <div className="conteneur">
          <Link to="/" className="retour">← Accueil</Link>
          <h1>Politique de confidentialité</h1>
          <p className="bandeau__intro">Dernière mise à jour : {legal.miseAJour}</p>
        </div>
      </section>

      <section className="section">
        <div className="conteneur texte-legal">
          <h2>L'essentiel</h2>
          <p>
            Ce site est une simple vitrine : il n'a ni compte client, ni formulaire, ni espace de commentaires.
            Je ne collecte donc pas de données personnelles directement sur le site, et je n'y utilise ni
            outil de statistiques, ni cookie publicitaire.
          </p>

          <h2>Responsable du traitement</h2>
          <p>
            {legal.marque}, exploitée par {legal.nomComplet} (SIRET {legal.siret}). Contact :{' '}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>.
          </p>

          <h2>Quand tu m'écris</h2>
          <p>
            Si tu m'envoies un e-mail, j'utilise ton adresse et ton message uniquement pour te répondre. Je ne
            les transmets à personne et je les supprime quand l'échange n'est plus utile.
          </p>

          <h2>Données techniques</h2>
          <p>
            Comme pour tout site, l'hébergeur ({legal.hebergeur.nom}) peut enregistrer des informations
            techniques de connexion (adresse IP, date, page demandée) à des fins de sécurité et de
            fonctionnement. Le site charge également ses polices de caractères depuis les serveurs de Google
            Fonts, ce qui transmet ton adresse IP à Google.
          </p>

          <h2>Sites externes</h2>
          <p>
            Les boutons « Etsy », « Gumroad » et « Payhip », ainsi que mes liens vers TikTok, Instagram,
            Threads, Pinterest et Linktree, t'emmènent sur des sites tiers qui ont leurs propres règles de
            confidentialité et leurs propres cookies. Tes achats et paiements sont gérés par ces plateformes,
            pas par ce site.
          </p>

          <h2>Tes droits</h2>
          <p>
            Tu peux demander l'accès, la rectification ou la suppression des données te concernant, ou
            t'opposer à leur traitement, en m'écrivant à{' '}
            <a href={`mailto:${contact.email}`}>{contact.email}</a>. Tu peux aussi saisir la CNIL
            (<a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">cnil.fr</a>) si tu estimes
            que tes droits ne sont pas respectés.
          </p>

          <p>Voir aussi les <Link to="/mentions-legales">mentions légales</Link>.</p>
        </div>
      </section>
    </>
  )
}
