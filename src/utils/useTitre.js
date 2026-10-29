import { useEffect } from 'react'

// Change le titre de l'onglet et la description pour Google quand on arrive sur une page.
const TITRE_DEFAUT = 'Déclic & Sourire – Guides pratiques et cartes humoristiques'

export function useTitre(titre, description) {
  useEffect(() => {
    document.title = titre ? `${titre} – Déclic & Sourire` : TITRE_DEFAUT
    const meta = document.querySelector('meta[name="description"]')
    const ancienne = meta ? meta.getAttribute('content') : null
    if (meta && description) meta.setAttribute('content', description)
    return () => {
      document.title = TITRE_DEFAUT
      if (meta && ancienne) meta.setAttribute('content', ancienne)
    }
  }, [titre, description])
}
