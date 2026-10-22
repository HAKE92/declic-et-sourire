// Transforme 14 en "14 €" et 8.99 en "8,99 €" (format français).
export function formatPrix(prix) {
  return prix.toLocaleString('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: Number.isInteger(prix) ? 0 : 2,
  })
}
