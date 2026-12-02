# Nuptia

Nuptia est une application web mobile installable (PWA) pour organiser un mariage. Elle fonctionne sur téléphone et ordinateur. Les données du MVP sont enregistrées dans le navigateur de l’appareil : il n’y a pas encore de compte utilisateur ni de synchronisation entre appareils.

## Fonctionnalités

- Date du mariage, budget et nombre d’invités
- Tableau de bord et compte à rebours
- Budget par poste et dépenses
- Suggestions de prestataires avec lien de demande de devis
- Liste des invités et suivi des réponses
- Tâches avec échéances calculées depuis la date du mariage
- Thème clair/sombre et navigation adaptée au mobile
- PWA installable et cache hors connexion après la première visite

## Développement local

Prérequis : Node.js 20.19+ et npm.

Sous WSL avec `nvm`, installe ou sélectionne une version compatible avant de lancer Vite :

```bash
nvm install 22
nvm use 22
node --version
```

```bash
npm install
npm start
```

Ouvre l’adresse locale affichée par Vite. Pour tester sur un téléphone connecté au même réseau Wi-Fi, ouvre l’adresse `Network` affichée dans le terminal.

## Vérification de production

```bash
npm run typecheck
npm run build
npm run preview
```

Le dossier de publication généré est `dist/`.

## Déploiement HTTPS sur GitHub Pages

Le dépôt contient un workflow GitHub Actions qui vérifie le build et publie automatiquement `main` sur GitHub Pages.

1. Dans GitHub, ouvre **Settings → Pages**, puis choisis **GitHub Actions** comme source de publication si ce n’est pas déjà fait.
2. Pousse la branche `main` :

   ```bash
   git push origin main
   ```

3. Vérifie la publication dans l’onglet **Actions** du dépôt.
4. L’adresse du site sera `https://kalypsora-games.github.io/nuptia/`.

Pour une URL sur ton propre domaine, configure-la dans **Settings → Pages → Custom domain** et ajoute les enregistrements DNS demandés par GitHub Pages. Le domaine personnalisé nécessite un domaine que tu contrôles.

## Prestataires

Les fiches affichées renvoient à leur source publique. Le catalogue à Cotonou comprend :

- Lieux et restauration événementielle du [Benin Royal Hotel](https://www.beninroyalhotel.com/en/event-venues) ; les tarifs publiés sont HT/par jour.
- Photographie de mariage de [MESA STUDIO](https://mariage.bj/prestataire/mesa-studio/) ; la fiche publique indique un tarif à partir de 200 000 FCFA.
- Organisation et décoration par [KAEvents](https://kaevents.net/a-propos/) et [Miss R Events](https://www.missrevents.com/) ; décoration de mariage par [Ola Event Company](https://mariage.bj/prestataire/ola-event-company/).
- Restauration, animation et DJ par [Miss R Events](https://www.missrevents.com/) ; service traiteur de [Main Divine Décor](https://www.facebook.com/maindivinedecor).
- Location de bâches, chaises et tables par [Pel-Location](https://www.facebook.com/locationpel).

Les tarifs non publiés sont indiqués sur devis. Confirme directement la disponibilité, les conditions, les coordonnées et le tarif final auprès des prestataires avant toute réservation. Les catégories sans fiche restent sans prestataire fictif.

## Limites du MVP

- Pas de connexion, base de données distante ou partage des données entre appareils.
- Les données du mariage restent dans le stockage local du navigateur ; effacer les données du navigateur peut les supprimer.
- Le cache hors connexion est disponible après une première visite en ligne et dépend du navigateur.
