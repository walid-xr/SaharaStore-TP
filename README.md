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

## Préparer le dépôt existant

Le dépôt racine d'origine contient une URL `origin` d'exemple et un dépôt Git imbriqué `saharaStorre`. Créer d'abord un dépôt vide sur GitHub et utiliser son URL dans les commandes ci-dessous.

`node_modules` et `dist` étaient déjà suivis par Git ; `.gitignore` seul ne les retire pas de l'index. Il existe aussi un lien Git vers le dépôt imbriqué. Ces fichiers restent dans l'historique même après leur retrait de l'index. Pour un historique propre, créer un nouveau dépôt local à partir d'une copie contenant uniquement `src`, `.github/workflows`, `index.html`, `package.json`, `package-lock.json`, `vite.config.js`, `.gitignore` et ce fichier README. Ne pas copier les dossiers `.git`, `node_modules`, `dist` ou le dépôt imbriqué. Dans cette copie :

```powershell
git init -b main
git add .
git status
git commit -m "Add SaharaStore and CI/CD workflows"
git remote add origin https://github.com/VOTRE-UTILISATEUR/VOTRE-DEPOT.git
git push -u origin main
```

Ne pas ajouter de secrets ni de fichiers `.env` au dépôt. Le dossier `dist` est généré automatiquement par le workflow. Le panier et la newsletter sont des démonstrations locales ; le paiement n'est pas connecté à un service réel.
