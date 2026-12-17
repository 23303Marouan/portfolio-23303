# Portfolio-23303

Site personnel de Marouan Jaghou, réalisé pour le cours Web Technologies (ECAM) : Next.js, Tailwind CSS, PostgreSQL et Drizzle ORM.

## Pages

- `/` : accueil
- `/blog` : liste des articles, avec un bouton pour supprimer
- `/blog/[id]` : un article
- `/blog/new` : formulaire pour créer un article
- `/blog/edit/[id]` : formulaire pour modifier un article

## Lancer le projet en développement

1. Copier `.env.example` en `.env` et choisir un mot de passe.
2. Démarrer la base de données : `docker compose up db adminer`
3. Créer les tables : `npx drizzle-kit push`
4. Installer et démarrer le site : `npm install` puis `npm run dev`

Le site est sur http://localhost:3003 et Adminer sur http://localhost:8082 (serveur `db`, identifiants du `.env`).

## Lancer tout le site avec Docker

```bash
docker compose up --build
```
