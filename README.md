# Déclic & Sourire

Site vitrine de LeDeclicPro : ebooks, cartes humoristiques, liens d'affiliation.
Stack : React + Vite. Catalogue dans `src/data/products.json`.

## Commandes
- `npm install` : installe les dépendances (une seule fois)
- `npm run dev` : lance le site en local sur http://localhost:5173
- `npm run build` : crée la version à mettre en ligne (dossier `dist`)
- `npm audit` : vérifie les failles de sécurité des dépendances

## Règles de sécurité
- Ne jamais mettre de mot de passe ou de clé dans le code. Utiliser `.env` (ignoré par Git).
- `.env.example` montre les noms de variables, sans valeurs secrètes.
