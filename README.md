# Mpitendry Malagasy Ofisialy

Site vitrine bilingue (français et malgache) pour le projet Mpitendry Malagasy Ofisialy, développé par Hasina El Music. Le site est statique et compte deux pages : `/` en français et `/mg/` en malgache.

## Prérequis

- Node.js 22.23.4 ou version ultérieure
- npm

## Développement

```sh
npm install
npm run dev -- --host 0.0.0.0
```

L’adresse réseau affichée par Astro permet de vérifier le site depuis un téléphone connecté au même réseau local.

## Version de production

```sh
npm run build
npm run preview -- --host 0.0.0.0
```

Astro génère le site statique dans `dist/`. Pour le publier, déployer le contenu de ce dossier sur un hébergeur de sites statiques avec HTTPS. Le site est prévu pour Netlify. Son adresse publique est définie par `site` dans `astro.config.mjs` : la mettre à jour si le domaine change.

## Formulaire de contact

Le formulaire prépare un e-mail vers `razakamahefaharoavo9@gmail.com` dans l’application de messagerie du visiteur. Il ne stocke pas et ne transmet pas de formulaire à un serveur.

## Structure

- `src/components/HomePage.astro` : contenu, styles et scripts de la page, rendue dans la langue demandée.
- `src/i18n/translations.json` : tous les textes en français et en malgache (clés `data-t`).
- `src/pages/index.astro` et `src/pages/mg/index.astro` : les deux pages.
- `src/seo.ts` : titres et descriptions affichés dans les moteurs de recherche.
- `src/layouts/Layout.astro` : balises meta, URL canonique, liens `hreflang`, aperçus de partage et données structurées.
- `src/pages/sitemap.xml.ts` et `src/pages/robots.txt.ts` : sitemap et robots.txt générés à partir de `site`.

## Référencement après la mise en ligne

1. Ajouter le site dans Google Search Console et valider la propriété.
2. Soumettre `https://<domaine>/sitemap.xml`.
3. Demander l’indexation de `/` et de `/mg/` avec l’outil d’inspection d’URL.
4. Faire pointer vers le site les pages Facebook, YouTube, TikTok et les autres profils du projet.
