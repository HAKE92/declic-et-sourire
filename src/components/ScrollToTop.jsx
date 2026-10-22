import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// À chaque changement de page, on remonte tout en haut (sauf si l'adresse contient une ancre #).
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}
