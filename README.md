# DoctoCars — Frontend

Interface web du projet **DoctoCars** : une plateforme qui met en relation un conducteur en panne avec un mécanicien indépendant qui se déplace à domicile ou sur le lieu de travail.

Ce dépôt contient le frontend. Le backend est dans [doctocars-backend](https://github.com/Chris2ccnd/doctocars-backend).

## Pages

| Page | Chemin | Rôle |
|---|---|---|
| Accueil | `/` | Présentation et choix du profil |
| Conducteur | `/client` | Assistant de demande de dépannage en plusieurs étapes |
| Garagiste | `/garagiste` | Tableau de bord pro : demandes en attente et bouton « Accepter » |

L'assistant conducteur (`components/Wizard.tsx`) demande le type de panne, la description, le lieu (ville ou code postal) et le véhicule (plaque ou saisie manuelle), envoie la demande à l'API, puis affiche les mécaniciens disponibles les plus proches.

## Stack technique

- [Next.js](https://nextjs.org/) 16 (App Router)
- React 18 et TypeScript
- ESLint

## Lancer le projet

```bash
npm install
npm run dev
```

Ouvrir ensuite `http://localhost:3000`.

Le frontend appelle l'API déployée sur Render :

`https://doctocars-backend-1.onrender.com`

## Limites connues

- L'identifiant du garagiste connecté est fixé à `1` dans la page garagiste (pas encore de connexion réelle).
- La lecture de plaque utilise la simulation SIV du backend.
- Le dossier `src/` contient encore les fichiers du modèle de départ de Next.js et peut être supprimé.

## Licence

Ce projet est publié sous licence [MIT](LICENSE).
