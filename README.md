# Portfolio BTS SIO SISR – Lionel RAMDE

Portfolio de l’épreuve **E5 (Bloc 1)** du BTS SIO, option SISR.

**Stack** : React + Vite · Tailwind CSS · Firebase (Hosting + Firestore) · PWA installable sur mobile.

## Structure (5 sections, 2 clics maximum)

| Section | Contenu |
| --- | --- |
| Accueil | Présentation courte, CV, contexte des entreprises (SNCF, Hôpital NOVO, Centre Info Jeunes, Snetor) |
| Réalisations | Filtres **Tous / École / Pro / Perso / E6** + filtres par compétence ; une page par réalisation (contexte, démarche, preuves, rapport PDF) |
| Tableau de synthèse | Aperçu fidèle du tableau officiel (Annexe VI-1) + téléchargement du .xlsx |
| Développement professionnel | Lab personnel, badges et certifications Cisco, LinkedIn, projet pro |
| Veille technologique | Exemple daté, axes suivis, méthode et sources |

Présentation : bouton **Présenter** (plein écran, ← → pour avancer, Échap pour quitter) ; recherche rapide **Ctrl + K**.

## Démarrer

```bash
npm install
npm run dev
```

```bash
npm run build
```

## Modifier le contenu

Tout est dans `src/data/` (`missions.js`, `profil.js`, `entreprises.js`, `projets.js`, `veille.js`, `apresBts.js`).

- **Réalisation E6** : passer `e6: true` sur les deux réalisations choisies dans `missions.js`.
- **Preuves** : images dans `public/preuves/`, rapports PDF dans `public/rapports/`.
- **Tableau de synthèse** : remplacer `public/tableau-synthese-E5.xlsx`, puis :

```bash
python3 scripts/import-synthese.py public/tableau-synthese-E5.xlsx
```

Les compétences des RP sur le site suivent automatiquement les croix du tableau.

## Mise en ligne (Firebase)

1. Créer un projet sur la console Firebase, ajouter une application Web.
2. Copier `.env.example` en `.env` et coller la configuration (facultatif : sans `.env`, le site utilise `src/data/`).
3. Mettre l’ID du projet dans `.firebaserc`.

```bash
npm install -g firebase-tools
```

```bash
firebase login
```

```bash
npm run deploy
```

> La présentation E5 retire 10 points si le portfolio est inaccessible le jour J : vérifier le site 48 h avant, puis le matin même, depuis un autre réseau et sur mobile.

## Préparation de l’oral

Voir [`docs/PREPARATION_ORAL.md`](docs/PREPARATION_ORAL.md).
