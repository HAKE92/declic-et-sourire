import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { rubriques } from '../data/rubriques'
import { Smiley, Menu, Croix } from './Icones'

export default function Header() {
  // useState : le menu mobile est ouvert (true) ou fermé (false)
  const [ouvert, setOuvert] = useState(false)
  const fermer = () => setOuvert(false)

  return (
    <header className="header">
      <div className="conteneur header__interieur">
        <Link to="/" className="logo" onClick={fermer}>
          <span className="logo__pastille"><Smiley taille={22} /></span>
          <span>Déclic <span className="logo__et">&amp;</span> Sourire</span>
        </Link>

        <button className="burger" onClick={() => setOuvert(!ouvert)}
          aria-expanded={ouvert} aria-label="Ouvrir le menu">
          {ouvert ? <Croix /> : <Menu />}
        </button>

        <nav className={`menu${ouvert ? ' menu--ouvert' : ''}`} aria-label="Navigation principale">
          {rubriques.map((r) => (
            <NavLink key={r.id} to={r.chemin} onClick={fermer}>{r.titre}</NavLink>
          ))}
          <NavLink to="/conseils" onClick={fermer}>Conseils</NavLink>
          <NavLink to="/a-propos" onClick={fermer}>À propos</NavLink>
          <Link to="/contact" className="menu__contact" onClick={fermer}>Contact</Link>
        </nav>
      </div>
    </header>
  )
}
