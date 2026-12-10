import type { Lang } from './i18n';

export const siteName = 'Mpitendry Malagasy Ofisialy';
export const publisher = 'Hasina El Music';
export const contactEmail = 'razakamahefaharoavo9@gmail.com';
export const contactPhone = '+261342228551';

/** Titre et description affichés dans les résultats de recherche. */
export const seo: Record<Lang, { title: string; description: string; locale: string }> = {
	fr: {
		title: 'Mpitendry Malagasy Ofisialy — La plateforme des musiciens malgaches',
		description:
			'Mpitendry Malagasy Ofisialy rassemble les mpitendry malagasy, les musiciens de Madagascar : faire connaître leur travail, partager leurs parcours et donner plus de place à la musique malgache.',
		locale: 'fr_MG',
	},
	mg: {
		title: 'Mpitendry Malagasy Ofisialy — Sehatra ho an’ny mpitendry malagasy',
		description:
			'Mpitendry Malagasy Ofisialy: sehatra ho an’ny mpitendry malagasy rehetra eto Madagasikara, hampahafantarana ny asany sy ny tantarany ary hanomezana toerana bebe kokoa ny mozika malagasy.',
		locale: 'mg_MG',
	},
};
