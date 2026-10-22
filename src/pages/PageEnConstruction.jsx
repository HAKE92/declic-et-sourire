import { Link } from 'react-router-dom'

export default function PageEnConstruction({ titre }) {
  return (
    <section className="section">
      <div className="conteneur vide">
        <h1>{titre}</h1>
        <p>Cette page arrive bientôt.</p>
        <Link to="/" className="bouton bouton--petit">Retour à l'accueil</Link>
      </div>
    </section>
  )
}
