// Met en minuscules et enlève les accents : "Rupture conventionnelle" -> "rupture conventionnelle".
// Sert à la recherche : taper "salarie" trouve "salarié".
export function normaliser(texte) {
  return texte.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')
}
