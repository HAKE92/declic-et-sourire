import { Link } from 'react-router-dom'

export default function PageIntrouvable() {
  return (
    <section className="section">
      <div className="conteneur vide">
        <h1>Oups, cette page n'existe pas</h1>
        <p>Le lien est peut-être erroné, ou la page a changé d'adresse.</p>
        <p><Link to="/" className="bouton bouton--corail">Retour à l'accueil</Link></p>
      </div>
    </section>
  )
}
