# GymFlow — Atelier DevOps avec GitHub Actions

Mini-application React pour montrer le passage du code à la production. Durée conseillée : 15 à 20 minutes (préparer le dépôt et le premier déploiement avant la séance). Aucun backend ni base de données : les inscriptions sont fictives et restent en mémoire jusqu'au rechargement. Ne pas saisir de données personnelles réelles.

## 1. Objectif pédagogique

**User Story** : en tant que réceptionniste, je veux inscrire un adhérent afin de gérer les inscriptions.

Critères d'acceptation : le nom et l'e-mail sont obligatoires, l'e-mail doit être valide et ne doit pas déjà exister. Le test des doublons est insensible à la casse. Le formulaire appelle la même fonction `registerMember` que les tests.

## 2. Préparation sur votre ordinateur

Prérequis : Git, Node.js 22 (au moins 22.12), npm, un compte GitHub, un accès Internet.

Décompresser le ZIP, ouvrir un terminal dans le dossier `demo-devops-gym` :

```bash
npm install
npm test
npm run dev
```

Ouvrir l'adresse indiquée par Vite (habituellement http://localhost:5173). Tester `demo@example.com` avec un nom, puis une adresse fictive différente. Arrêter le serveur avec Ctrl+C, puis :

```bash
npm run build
```

Le premier `npm install` génère `package-lock.json` (absent du ZIP) : **il faut impérativement le versionner** pour que `npm ci` fonctionne sur GitHub Actions.

## 3. Dépôt GitHub et publication

1. Sur GitHub, créer un dépôt public vide nommé `demo-devops-gym`. Ne pas cocher l'ajout d'un README, d'une licence ou d'un .gitignore.
2. Dans le dépôt, ouvrir **Settings → Pages → Build and deployment → Source → GitHub Actions**. Un dépôt public convient pour l'atelier sur GitHub Free. Ne pas sélectionner un modèle de workflow supplémentaire : celui du projet est déjà fourni. Si l'option Pages n'est pas encore accessible, terminer le premier push puis l'activer et relancer le workflow depuis Actions.
3. Dans le terminal, remplacer `VOTRE_USERNAME` par votre identifiant :

```bash
git init -b main
git add .
git commit -m "feat: inscription des adherents"
git remote add origin https://github.com/VOTRE_USERNAME/demo-devops-gym.git
git push -u origin main
```

Si Git demande votre identité, configurez `git config user.name "Votre nom"` et `git config user.email "Votre adresse Git"`. Authentifiez-vous avec Git Credential Manager ou GitHub CLI si nécessaire. Ne collez jamais de mot de passe ou de token dans le code.

4. Ouvrir **Actions → CI/CD - GymFlow**. Cliquer sur l'exécution et sur chaque job pour voir les logs. Le workflow effectue trois jobs successifs : tests, build, déploiement.
5. Une fois le déploiement vert, ouvrir l'URL affichée dans le job de déploiement ou dans Settings → Pages. L'URL habituelle est `https://VOTRE_USERNAME.github.io/demo-devops-gym/`.

Si Pages n'était pas activé avant le premier push, sélectionner GitHub Actions dans les paramètres puis utiliser **Actions → CI/CD - GymFlow → Run workflow → main** (ou relancer les jobs). Vérifier aussi que les Actions sont autorisées dans les paramètres du dépôt.

## 4. Démonstration en direct — pipeline vert

- Montrer l'application publiée. Inscrire un membre fictif, puis essayer `demo@example.com` : le doublon est refusé.
- Montrer `src/members.js` : c'est la logique métier, pas le composant React.
- Montrer `tests/members.test.js` : 5 cas contrôlent les règles.
- Montrer `.github/workflows/ci-cd.yml` : un push sur `main` déclenche le workflow ; `needs` impose l'ordre des jobs.
- Montrer le log `npm test`, le résultat `npm run build`, l'artifact Pages et l'URL publique.

## 5. Démonstration en direct — pipeline rouge

Sur ce dépôt de démonstration uniquement, modifier `src/members.js` : supprimer ou commenter les trois lignes qui vérifient les doublons. Ne modifier aucun test.

```js
// if (members.some(member => member.email.toLowerCase() === email)) {
//   throw new Error('Cette adresse e-mail existe déjà.');
// }
```

```bash
npm test
git add src/members.js
git commit -m "demo: introduire un bug sur les doublons"
git push
```

Le premier `npm test` doit échouer : c'est volontaire. Le test des doublons échoue, les quatre autres passent. GitHub Actions affiche le job Test en rouge, les jobs Build et Deploy sont ignorés (skipped). La version déjà publiée reste disponible : montrer qu'elle refuse encore le doublon. Ce n'est pas un rollback, mais un blocage avant déploiement.

**Question aux étudiants** : pourquoi le code compilable ne suffit-il pas à garantir qu'une fonctionnalité fonctionne correctement ?

## 6. Corriger et relancer

Rétablir la condition supprimée dans `src/members.js`, puis :

```bash
npm test
git add src/members.js
git commit -m "fix: refuser les emails en double"
git push
```

Les cinq tests doivent réussir. Les jobs Build et Deploy s'exécutent à nouveau. Pour une modification visible, vous pouvez aussi changer `VERSION 1.0` en `VERSION 1.1` dans `src/main.jsx` et l'inclure dans le commit correctif (`git add src/main.jsx`). Actualiser le site après le déploiement.

## 7. Relier la démonstration aux huit étapes DevOps

| Étape | Dans le projet |
|---|---|
| Plan | User Story, critères d'acceptation |
| Code | React, fonction de validation, commit et push |
| Build | npm ci installe les dépendances ; npm run build produit dist/ |
| Test | npm test exécute 5 tests Node.js |
| Release | dist/ empaqueté dans l'artifact Pages |
| Deploy | actions/deploy-pages publie sur GitHub Pages |
| Operate | Ouvrir le site public et vérifier le formulaire |
| Monitor | Vérifier l'état des workflows, la console navigateur et recueillir les retours (contrôle manuel, pas de monitoring production automatique) |

Note : le modèle DevOps est conceptuel ; dans ce workflow les tests métier précèdent le build final pour éviter de construire une version défectueuse. Les pull requests sont testées et construites sans déployer. Seuls les pushs (ou exécutions manuelles) sur main peuvent publier. Sans approbation obligatoire configurée dans l'environnement github-pages, c'est un exemple de déploiement continu.

## 8. GitLab vs GitHub Actions

| GitLab CI/CD | GitHub Actions |
|---|---|
| .gitlab-ci.yml | .github/workflows/ci-cd.yml |
| Pipeline | Workflow |
| Stage | Groupe logique de jobs et dépendances needs |
| Job | Job |
| Script | steps / run |
| GitLab Runner | GitHub Actions runner |
| Artifact | Artifact |

## 9. Texte oral (FR / darija)

« Ici nous avons une application React très simple. Agile nous aide à définir le besoin : inscrire un adhérent avec un e-mail unique. DevOps nous aide à automatiser les vérifications et la livraison. Quand je pousse le code, GitHub Actions démarre un workflow. Le runner installe les dépendances, exécute les tests et, si tout est correct, construit puis publie l'application. Je vais maintenant introduire un bug volontaire. Le test détecte le doublon accepté et empêche la version de partir en production. Après correction, les tests réussissent et le déploiement reprend. »

الأجايل كيساعدنا نحددو شنو خاصنا نطورو، وDevOps كيساعدنا نختبرو وننشرو التطبيق. ملي كنديرو push، GitHub Actions كيشغل الاختبارات بشكل تلقائي. إلا فشل اختبار البريد المكرر، النشر كيتوقف. منين كنصلحو الخطأ وكنعاودو push، الاختبارات كينجحو والنشر كيعاود يخدم.

## 10. Sources et limites

- GitHub Pages : https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages
- Vite : https://vite.dev/guide/static-deploy
- GitHub Actions / Node : https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs
- Tests Node.js : https://nodejs.org/api/test.html

Les tests métier sont exécutables sans installer les dépendances React. Le build et le déploiement nécessitent npm et GitHub. Ce prototype n'est pas un système de gestion de salle de sport réel : pas d'API, de base de données, d'authentification ni de monitoring automatisé.
