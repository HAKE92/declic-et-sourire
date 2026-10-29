import { Link } from 'react-router-dom'
import { articles, formatDate } from '../data/articles'
import { useTitre } from '../utils/useTitre'

export default function Conseils() {
  useTitre('Conseils pour te lancer en freelance', "Des articles simples et concrets pour réussir ta reconversion et te lancer en freelance, étape par étape.")

  return (
    <>
      <section className="bandeau bandeau--turquoise">
        <div className="conteneur">
          <Link to="/" className="retour">← Accueil</Link>
          <h1>Conseils</h1>
          <p className="bandeau__intro">Des articles simples et concrets pour préparer ta reconversion et te lancer, étape par étape.</p>
        </div>
      </section>

      <section className="section">
        <div className="conteneur blog-liste">
          {articles.map((a) => (
            <article key={a.slug} className="blog-carte">
              <p className="blog-carte__meta">{formatDate(a.date)} · {a.lecture} min de lecture</p>
              <h2><Link to={`/conseils/${a.slug}`}>{a.titre}</Link></h2>
              <p>{a.description}</p>
              <Link to={`/conseils/${a.slug}`} className="bouton bouton--petit">Lire l'article</Link>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
