import { Info } from './Icones'

export default function Transparence() {
  return (
    <aside className="transparence">
      <div className="conteneur">
        <p className="transparence__boite">
          <Info taille={20} />
          <span>
            Transparence : certains liens de la rubrique « Liens d'affiliation » me rapportent une
            petite commission, sans surcoût pour toi.
          </span>
        </p>
      </div>
    </aside>
  )
}
