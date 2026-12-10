// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	// Adresse publique du site : à mettre à jour si le domaine change.
	// Elle sert à l'URL canonique, au sitemap, au robots.txt et aux aperçus de partage.
	site: 'https://mpitendry-malagasy.netlify.app',
	output: 'static',
});
