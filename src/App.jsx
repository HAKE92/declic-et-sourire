import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import ScrollToTop from './components/ScrollToTop'
import Accueil from './pages/Accueil'
import RubriquePage from './pages/RubriquePage'
import PageEnConstruction from './pages/PageEnConstruction'
import APropos from './pages/APropos'
import Contact from './pages/Contact'
import PageIntrouvable from './pages/PageIntrouvable'
import MentionsLegales from './pages/MentionsLegales'
import Confidentialite from './pages/Confidentialite'
import FicheProduit from './pages/FicheProduit'
import Conseils from './pages/Conseils'
import Article from './pages/Article'
import { rubriques } from './data/rubriques'

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Accueil />} />
          {/* Une route par rubrique, créée automatiquement avec map */}
          {rubriques.map((r) => (
            <Route key={r.id} path={r.chemin} element={<RubriquePage key={r.id} rubrique={r} />} />
          ))}
          <Route path="/gamme-ledeclicpro/:id" element={<FicheProduit />} />
          <Route path="/conseils" element={<Conseils />} />
          <Route path="/conseils/:slug" element={<Article />} />
          <Route path="/a-propos" element={<APropos />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/mentions-legales" element={<MentionsLegales />} />
          <Route path="/confidentialite" element={<Confidentialite />} />
          <Route path="*" element={<PageIntrouvable />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
