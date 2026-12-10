import translations from './translations.json';

export type Lang = 'fr' | 'mg';
export const languages: Lang[] = ['fr', 'mg'];
export const defaultLang: Lang = 'fr';
export type TranslationKey = keyof typeof translations.fr;

/** Chemin de la page d'accueil pour chaque langue. */
export const homePath: Record<Lang, string> = { fr: '/', mg: '/mg/' };

export const t = (lang: Lang, key: TranslationKey): string => translations[lang][key] ?? translations.fr[key];

const escapeHtml = (value: string) => value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Remplace, dans le HTML rendu, le texte de chaque élément marqué data-t="clé"
 * par sa traduction. Les éléments data-t ne contiennent que du texte.
 */
export const translateHtml = (html: string, lang: Lang): string =>
	html.replace(
		/(<([a-z][a-z0-9]*)\b[^>]*\sdata-t="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g,
		(match, open: string, _tag: string, key: string, _text: string, close: string) => {
			const value = (translations[lang] as Record<string, string>)[key];
			return value === undefined ? match : `${open}${escapeHtml(value)}${close}`;
		},
	);

export { translations };
