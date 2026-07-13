# Portfolio — Grâce ZONGO

Portfolio personnel (Chargée de Communication) : accueil, projets, parcours, compétences et contact.

## Fichiers
- `index.html` — page d'accueil
- `projets.html` — réalisations (créations visuelles, SEO, chartes graphiques)
- `style.css` — styles
- `script.js` — animations + menu mobile
- `contact.php` — traitement du formulaire (nécessite un hébergement PHP, ne fonctionne pas sur GitHub Pages)
- PDF / images — les pièces du portfolio

## Mise en ligne sur GitHub Pages
1. Créer un dépôt sur GitHub (ex. `portfolio`).
2. Uploader **tous** les fichiers de ce dossier à la racine du dépôt (Add file → Upload files).
3. Aller dans **Settings → Pages**.
4. Sous *Build and deployment*, choisir **Deploy from a branch**, brancher `main` et dossier `/ (root)`, puis **Save**.
5. Après 1–2 min, le site est en ligne sur `https://<ton-pseudo>.github.io/portfolio/`.
   La page projets sera sur `https://<ton-pseudo>.github.io/portfolio/projets.html`.

## Intégrer dans Notion
Notion n'héberge pas de HTML/CSS/JS. Deux options :
- **Embed du site** : mets d'abord le site en ligne (GitHub Pages ci-dessus), puis dans Notion tape `/embed`, colle l'URL `https://<ton-pseudo>.github.io/portfolio/projets.html`.
- **PDF un par un** : dans Notion, tape `/pdf` et téléverse chaque PDF (`plaquette_ripayon.pdf`, etc.) pour un rendu natif.

## Formulaire de contact
`contact.php` ne fonctionne que sur un hébergeur PHP (OVH, Hostinger, o2switch…).
Sur GitHub Pages, le formulaire affiche un message de succès mais **n'envoie pas d'email**.
Pour recevoir les messages sur un site statique, remplacer l'attribut du formulaire dans `index.html` par un service comme Formspree :
`action="https://formspree.io/f/TON_ID" method="POST"` et supprimer le `onsubmit="event.preventDefault(); sendForm();"`.
