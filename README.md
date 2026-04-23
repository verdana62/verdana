# Forêt Vivante - Next.js + Supabase

Projet starter pour une organisation qui plante des arbres et ramasse des déchets dans les forêts.

## Stack
- Next.js 15
- TypeScript
- Supabase
- Leaflet / React Leaflet

## Fonctionnalités incluses
- page d'accueil en français
- carte des villes d'intervention
- points de plantation d'arbres
- connexion Supabase
- schéma SQL prêt à exécuter
- données de démo

## Installation

```bash
npm install
cp .env.example .env.local
```

Renseigne ensuite :

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## Lancer le projet

```bash
npm run dev
```

## Base Supabase

Dans Supabase SQL Editor, exécute :

1. `supabase/schema.sql`
2. `supabase/seed.sql`

## Structure

```txt
app/
components/
lib/
public/
supabase/
types/
```

## Évolutions conseillées
- dashboard admin sécurisé
- authentification admin Supabase
- CRUD arbres / villes / nettoyages
- photos des plantations
- filtres par ville, région, statut
- statistiques déchets ramassés
- événements bénévoles
