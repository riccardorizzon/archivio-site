// Dati provvisori del 17/12/2026, presi dalle didascalie e dal cartellino Instagram del negozio.
// I campi ignoti restano undefined e in pagina diventano SEGNAPOSTO.
import type { ImageMetadata } from 'astro';
import alaia from '../assets/capi/alaia-lambskin-bolero-skirt-set.jpg';
import gucciTrousers from '../assets/capi/gucci-embellished-runway-trousers.jpg';
import chloe from '../assets/capi/chloe-beaded-bracelet-bag.jpg';

export interface Capo {
	slug: string;
	marca: string[];
	collezione: string;
	nome: string;
	foto?: ImageMetadata;
	anno?: number;
	descrizione?: string;
	taglia?: string;
	composizione?: string;
	condizioni?: string;
	nota?: string;
	prezzo?: number;
	stato: 'disponibile' | 'venduto';
}

export const capi: Capo[] = [
	{
		slug: 'alaia-lambskin-bolero-skirt-set',
		marca: ['Azzedine Alaïa'],
		collezione: 'Autumn / Winter 1983',
		nome: 'Lambskin bolero & skirt set',
		foto: alaia,
		anno: 1983,
		descrizione: 'Black lambskin cropped bolero & high-waisted pencil skirt set',
		taglia: 'FR 38',
		composizione: '100% lambskin leather',
		condizioni:
			'Jacket in pristine vintage condition; skirt in very good vintage condition, shortened by a few centimetres from its original length',
		nota: "An iconic early example of Alaïa's sculptural leather tailoring, created in 1983, the year Maison Alaïa was officially established and Barneys New York featured the designer in Vogue.",
		prezzo: 8500,
		stato: 'disponibile',
	},
	{
		slug: 'gucci-embellished-runway-trousers',
		marca: ['Gucci', 'by Tom Ford'],
		collezione: 'Spring / Summer 1999',
		nome: 'Embellished runway trousers',
		foto: gucciTrousers,
		anno: 1999,
		stato: 'disponibile',
	},
	{
		slug: 'chloe-beaded-bracelet-bag',
		marca: ['Chloé', 'by Phoebe Philo'],
		collezione: 'Spring / Summer 2002',
		nome: 'Beaded bracelet bag',
		foto: chloe,
		anno: 2002,
		stato: 'disponibile',
	},
	{
		// Capo segnaposto: la foto non c'è ancora.
		slug: 'gucci-mary-jane-pumps',
		marca: ['Gucci', 'by Tom Ford'],
		collezione: 'Fall / Winter 1997',
		nome: 'Mary Jane pumps',
		anno: 1997,
		stato: 'disponibile',
	},
];

/** Nella simulazione si compra solo un capo disponibile e con il prezzo: senza prezzo resta il SEGNAPOSTO. */
export const acquistabile = (capo: Capo) => capo.stato === 'disponibile' && capo.prezzo !== undefined;
