// Carrello simulato (decisione del 17/12): vive solo nel localStorage del browser e non incassa nulla.
// È l'unico punto da sostituire con Stripe o Shopify: le pagine usano solo queste funzioni.
// Salva soltanto gli slug: ogni capo è un pezzo unico e prezzi e stato si leggono dal catalogo.
const CHIAVE = 'carrello';
const EVENTO = 'carrello:cambiato';

// useGrouping 'always': in italiano Intl scrive 8500 € senza punto sotto le cinque cifre.
export const euro = new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0, useGrouping: 'always' });

export function leggi(): string[] {
	try {
		const dati = JSON.parse(localStorage.getItem(CHIAVE) ?? '[]');
		return Array.isArray(dati) ? dati.filter((s): s is string => typeof s === 'string') : [];
	} catch {
		return [];
	}
}

function scrivi(slugs: string[]) {
	try {
		localStorage.setItem(CHIAVE, JSON.stringify(slugs));
	} catch {}
	dispatchEvent(new Event(EVENTO));
}

export const aggiungi = (slug: string) => !leggi().includes(slug) && scrivi([...leggi(), slug]);
export const togli = (slug: string) => scrivi(leggi().filter((s) => s !== slug));
export const svuota = () => scrivi([]);

/** Chiama `fn` subito e a ogni cambiamento, anche da un'altra scheda del browser. */
export function ascolta(fn: (slugs: string[]) => void) {
	const aggiorna = () => fn(leggi());
	addEventListener(EVENTO, aggiorna);
	// key null: localStorage svuotato da un'altra scheda.
	addEventListener('storage', (e) => (e.key === CHIAVE || e.key === null) && aggiorna());
	aggiorna();
}
