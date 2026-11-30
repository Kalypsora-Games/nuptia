# Nuptia

Application web mobile de planification de mariage, conçue comme une PWA installable. Le site s’adapte aussi aux écrans de bureau.

## Démarrer

Prérequis : Node.js 20.19+.

```bash
npm install
npm start
```

Ouvrez l’adresse locale affichée par Vite sur votre ordinateur. Pour l’ouvrir sur un téléphone connecté au même réseau Wi-Fi, utilisez l’adresse `Network` affichée par Vite. Pour tester l’installation PWA et le mode hors connexion, créez un build puis servez-le en HTTPS ou :

```bash
npm run build
npm run preview
```

## MVP inclus

- Création du mariage et choix de la date, du budget et du nombre d’invités
- Tableau de bord avec compte à rebours, suivi du budget et prochaines tâches
- Budget par poste et ajout/suppression de dépenses
- Suggestions de prestataires, estimation par invité et demande de devis WhatsApp
- Liste d’invités avec statuts de réponse
- Liste de tâches avec dates calculées depuis la date du mariage
- Thème clair/sombre et sauvegarde locale dans le navigateur
- Manifest PWA, navigation mobile et cache hors connexion

Les prestataires du MVP sont des exemples issus de la maquette et doivent être vérifiés avant toute réservation. Les données restent sur l’appareil utilisé et ne sont pas synchronisées entre appareils.
