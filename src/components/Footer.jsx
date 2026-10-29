import { contact } from '../data/contact'
import { Link } from 'react-router-dom'
import { rubriques } from '../data/rubriques'
import { logosReseaux } from './Icones'

const reseaux = [
  { nom: 'TikTok', url: 'https://www.tiktok.com/@hake_digital' },
  { nom: 'Instagram', url: 'https://www.instagram.com/hake_digital92' },
  { nom: 'Pinterest', url: contact.pinterest || '#' }, // vient de src/data/contact.js
  { nom: 'Threads', url: 'https://www.threads.net/@hake_digital92' },
  { nom: 'Linktree', url: contact.linktree },
]

export default function Footer() {
  return (
    <footer className="footer">
      <div className="conteneur">
        <div className="footer__grille">
          <div>
            <p className="footer__marque">Déclic <span className="logo__et">&amp;</span> Sourire</p>
            <p className="footer__texte">Ebooks, cartes humoristiques et formations recommandées.</p>
          </div>
          <div>
            <p className="footer__titre">Rubriques</p>
            <ul>
              {rubriques.map((r) => (
                <li key={r.id}><Link to={r.chemin}>{r.titre}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="footer__titre">Infos</p>
            <ul>
              <li><Link to="/conseils">Conseils</Link></li>
              <li><Link to="/a-propos">À propos</Link></li>
              <li><Link to="/contact">Contact</Link></li>
              <li><Link to="/mentions-legales">Mentions légales</Link></li>
              <li><Link to="/confidentialite">Politique de confidentialité</Link></li>
            </ul>
          </div>
          <div>
            <p className="footer__titre">Réseaux</p>
            <ul>
              {reseaux.map((r) => {
                const Logo = logosReseaux[r.nom]
                return (
                  <li key={r.nom}>
                    <a href={r.url} target="_blank" rel="noopener noreferrer" className="lien-reseau">
                      <Logo taille={18} /> {r.nom}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        </div>
        <p className="footer__copyright">© 2026 Déclic &amp; Sourire · Site édité par LeDeclicPro</p>
      </div>
    </footer>
  )
}
