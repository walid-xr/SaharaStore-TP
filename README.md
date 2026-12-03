# SaharaStore — TP CI/CD

Application React/Vite et exercices GitHub Actions / GitHub Pages.

## Exécution locale

Utiliser Node.js 24, puis :

```powershell
npm ci
npm run dev
```

Ouvrir l'adresse indiquée par Vite. Pour vérifier la compilation : `npm run build`.

## GitHub Actions et Pages

- `.github/workflows/ci.yml` installe les dépendances et compile sur chaque push ou pull request vers `main`, ainsi que sur lancement manuel.
- `.github/workflows/deploy.yml` compile et publie `dist` sur GitHub Pages après un push vers `main` ou un lancement manuel.
- Dans le dépôt GitHub, ouvrir **Settings > Pages**, puis choisir **GitHub Actions** comme source. Après le push, consulter **Actions** pour vérifier les deux workflows, puis ouvrir l'URL affichée par le déploiement.
- La configuration Vite utilise automatiquement le nom exact du dépôt fourni par GitHub Actions pour le chemin Pages ; un site utilisateur ou organisation `owner.github.io` utilise la racine `/`. En local, le chemin est `/`.

## Envoyer des modifications

Cette copie est liée au dépôt GitHub du TP. Après avoir modifié les fichiers, vérifier puis envoyer les changements :

```powershell
git add .
git status
git commit -m "Mettre à jour SaharaStore"
git push
```

Ne pas ajouter de secrets ni de fichiers `.env` au dépôt. Le dossier `dist` est généré automatiquement par le workflow. Le panier et la newsletter sont des démonstrations locales ; le paiement n'est pas connecté à un service réel.
