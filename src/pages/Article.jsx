import { Link, useParams } from 'react-router-dom'
import { articles, trouverArticle, formatDate } from '../data/articles'
import produits from '../data/products.json'
import { formatPrix } from '../utils/formatPrix'
import { useTitre } from '../utils/useTitre'
import PageIntrouvable from './PageIntrouvable'

export default function Article() {
  const { slug } = useParams()
  const article = trouverArticle(slug)
  useTitre(article && article.titre, article && article.description)

  if (!article) return <PageIntrouvable />

  const guides = article.produits.map((id) => produits.find((p) => p.id === id)).filter(Boolean)
  const autres = articles.filter((a) => a.slug !== article.slug)

  return (
    <>
      <div className="conteneur fil-ariane">
        <Link to="/">Accueil</Link> <span>›</span> <Link to="/conseils">Conseils</Link> <span>›</span>{' '}
        <strong>{article.titre}</strong>
      </div>

      <article className="conteneur article">
        <header className="article__entete">
          <p className="blog-carte__meta">{formatDate(article.date)} · {article.lecture} min de lecture</p>
          <h1>{article.titre}</h1>
          <p className="article__intro">{article.description}</p>
        </header>

        <div className="article__corps">
          {article.contenu.map((bloc, i) => {
            if (bloc.t === 'h2') return <h2 key={i}>{bloc.texte}</h2>
            if (bloc.t === 'ul') return <ul key={i}>{bloc.items.map((it) => <li key={it}>{it}</li>)}</ul>
            return <p key={i}>{bloc.texte}</p>
          })}
        </div>

        <p className="article__avertissement">
          Ces conseils sont généraux et ne remplacent pas l'avis d'un professionnel. Aucun résultat ni revenu n'est garanti.
        </p>
      </article>

      <section className="conteneur article-guides">
        <h2>Pour aller plus loin</h2>
        <div className="article-guides__grille">
          {guides.map((p) => (
            <Link key={p.id} to={`/gamme-ledeclicpro/${p.id}`} className="article-guide">
              <img src={p.image} alt={p.titre} />
              <div>
                <strong>{p.titre}</strong>
                <span>dès {formatPrix(p.prix)} · Voir le produit</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {autres.length > 0 && (
        <section className="conteneur article-autres">
          <h2>À lire aussi</h2>
          <ul>
            {autres.map((a) => (
              <li key={a.slug}><Link to={`/conseils/${a.slug}`}>{a.titre}</Link></li>
            ))}
          </ul>
        </section>
      )}
    </>
  )
}
